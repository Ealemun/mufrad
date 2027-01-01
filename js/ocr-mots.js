/* --- ocr-mots.js : lecture d'un mot écrit (plusieurs lettres), 01/01/2027 ------------------------------
   Complète js/ocr-lettres.js (même moteur, aucune bibliothèque). Sur l'écran vierge, un mot écrit au
   doigt produit plusieurs traits : on les sépare en lettres, on déduit la position de chaque lettre
   (isolée, début, milieu, fin) du raccord graphique et des six lettres qui ne se raccordent pas à la
   suivante (ا د ذ ر ز و), puis on relit chaque lettre avec ocrLettre.
   Méthode (v2) : profil d'encre binaire (hauteur par colonne, 256 × 64) ; zones au-dessus de 0.25 ×
   maximum ; coupes aux milieux des vallées ; TOUS les traits et points sont affectés aux zones (les
   queues et fonds de « bateau » ne sont pas perdus) ; passe « fusionner si c'est mieux » (deux zones
   lues séparément moins bien que réunies = une seule lettre, par exemple un bateau coupé en deux) ;
   repli « lettre unique » si le mot entier se lit mieux que la moyenne des segments.
   API : ocrMots(modele, traits, opts) ->
     { lettres: [{ lettre, score, forme, refus, points }, …]  dans l'ordre de lecture (droite → gauche),
       texte: "بواب",       lettres concatenées dans l'ordre de lecture,
       refus,               le plus haut refus parmi les lettres,
       n,                   nombre de lettres trouvées,
       ms,                  durée du calcul,
       segments }           (si opts.debug) boîtes et traits de chaque lettre
   opts : { ligne   hauteur de la ligne d'écriture (défaut OCR_LIGNE = 379),
            forme   forme imposée quand il n'y qu'une lettre (défaut "isolee"),
            coupe   seuil de vallée 0..1 sur le profil (défaut 0.25),
            minSeg  largeur minimale d'une zone, en % de la largeur du mot (défaut 0.04),
            seuil   sous ce score, on essaie les autres positions (défaut 0.30),
            bande   épaisseur de la ligne d'écriture, en % de la hauteur du mot (défaut 0.10),
            debug   inclut les segments dans le résultat }
   Limites (v1, à valider sur des écritures réelles) : la ligne d'écriture doit être celle du tableau
   (opts.ligne) ; un mot très étiré ou très serré peut être mal coupé ; les six lettres non raccordantes
   bloquent le raccord à leur gauche. La lecture d'un mot coûte quelques lectures de lettres (le
   tableau adapte sa pause) ; la lecture d'une lettre seule reste celle d'ocr-lettres.js. */

if (typeof ocrLettre === "undefined" && typeof module !== "undefined" && typeof require === "function") {
  try { Object.assign(globalThis, require("./ocr-lettres.js")); } catch (e) { /* moteur déjà chargé ailleurs */ }
}

// Les lettres qui ne se raccordent jamais à la lettre suivante (pas de forme début ni milieu) : les six
// (ا د ذ ر ز و) plus l'alif et le waw hamzés (أ إ آ ؤ) — mêmes formes, même règle (mission hamza 01/01/2027).
const OCR_NON_JOIGNANT_GAUCHE = "ادذرزو" + "أإآؤ";

// Sépare le tracé en lettres : zones d'encre sur le profil binaire, coupes aux vallées, traits et
// points affectés aux zones. Retourne les segments de droite à gauche (ordre de lecture arabe).
function ocrSegmenter(traits, opts) {
  const o = opts || {};
  const sep = ocrSeparer(traits);
  if (!sep.corps.length) return { segments: [], petits: sep.petits };
  const c = ocrCadre(sep.corps);
  const L = 256, H = 64;
  const w = Math.max(c[2] - c[0], 16), h = Math.max(c[3] - c[1], 16);   // élargit le cadre (alif étroit)
  const sx = L / w, sy = H / h;
  const xG = (c[0] + c[2]) / 2 - w / 2, yG = (c[1] + c[3]) / 2 - h / 2;   // bord gauche/haut du cadre élargi
  const im = new Uint8Array(L * H);
  const r = Math.max(1, Math.min(sx, sy) * 1.2);
  const tamponner = (px, py) => {
    const cx = Math.round(px), cy = Math.round(py), rc = Math.ceil(r);
    for (let dy = -rc; dy <= rc; dy++) for (let dx = -rc; dx <= rc; dx++) {
      if (dx * dx + dy * dy > r * r) continue;
      const xx = cx + dx, yy = cy + dy;
      if (xx >= 0 && xx < L && yy >= 0 && yy < H) im[yy * L + xx] = 1;
    }
  };
  sep.corps.forEach(t => {
    if (!t.length) return;
    if (t.length === 1) { tamponner((t[0][0] - xG) * sx, (t[0][1] - yG) * sy); return; }
    for (let i = 0; i < t.length - 1; i++) {
      const a = t[i], b = t[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot((b[0] - a[0]) * sx, (b[1] - a[1]) * sy) * 2));
      for (let s = 0; s <= n; s++)
        tamponner((a[0] + (b[0] - a[0]) * s / n - xG) * sx, (a[1] + (b[1] - a[1]) * s / n - yG) * sy);
    }
  });
  const occ = new Float32Array(L);                       // hauteur d'encre par colonne (binaire)
  for (let x = 0; x < L; x++) { let s = 0; for (let y = 0; y < H; y++) s += im[y * L + x]; occ[x] = s; }
  const lisse = new Float32Array(L);
  for (let x = 0; x < L; x++) lisse[x] = (occ[Math.max(0, x - 1)] + occ[x] + occ[Math.min(L - 1, x + 1)]) / 3;
  const max = Math.max.apply(null, Array.from(lisse)) || 1;
  const seuil = (o.coupe === undefined ? 0.25 : o.coupe) * max;
  const minL = Math.max(2, Math.round((o.minSeg === undefined ? 0.04 : o.minSeg) * L));
  const runs = []; let cur = null;
  for (let x = 0; x < L; x++) {
    if (lisse[x] > seuil) { if (!cur) cur = { a: x, b: x, pic: lisse[x] }; else { cur.b = x; cur.pic = Math.max(cur.pic, lisse[x]); } }
    else if (cur) { runs.push(cur); cur = null; }
  }
  if (cur) runs.push(cur);
  const fusion = [];                                     // réunit les zones séparées de peu (≤ 6 colonnes)
  runs.forEach(z => {
    const der = fusion[fusion.length - 1];
    if (der && z.a - der.b <= 6) { der.b = z.b; der.pic = Math.max(der.pic, z.pic); } else fusion.push({ a: z.a, b: z.b, pic: z.pic });
  });
  // Garde : zone assez large, OU pic assez haut (alif étroite pleine hauteur, bateau de ب/ت).
  const zones = fusion.filter(z => z.b - z.a + 1 >= minL || z.pic >= 0.35 * max).sort((p, q) => q.a - p.a);
  if (!zones.length) return { segments: [], petits: sep.petits };
  // Coupes aux milieux des vallées ; chaque plage s'étend jusqu'aux milieux voisins.
  const colOf = x => (x - xG) * sx;
  const plages = zones.map((z, i) => {
    const droite = i > 0 ? (zones[i - 1].b + z.a) / 2 : Infinity;     // vallée à droite de la zone
    const gauche = i < zones.length - 1 ? (z.b + zones[i + 1].a) / 2 : -Infinity;   // vallée à gauche
    return { colD: droite, colG: gauche };
  });
  const segments = plages.map(pl => ({ x0: xG + pl.colG / sx, x1: xG + pl.colD / sx, traits: [], petits: [] }));
  const affecter = (t, liste) => {
    const cc = ocrCadre([t]), col = colOf((cc[0] + cc[2]) / 2);
    let best = null, bd = Infinity;
    segments.forEach(sg => {
      const cga = colOf(sg.x0), cgd = colOf(sg.x1);
      const d = col < cga ? cga - col : col > cgd ? col - cgd : 0;
      if (d < bd) { bd = d; best = sg; }
    });
    if (best) best[liste].push(t);
  };
  sep.corps.forEach(t => affecter(t, "traits"));
  sep.petits.forEach(t => affecter(t, "petits"));
  // Boîtes réelles DEPUIS SEULS LES CORPS (étendue de l'encre) ; les plages ne servent qu'à la coupe.
  segments.forEach(sg => {
    if (sg.traits.length) { const cc = ocrCadre(sg.traits); sg.x0 = cc[0]; sg.x1 = cc[2]; sg.y0 = cc[1]; sg.y1 = cc[3]; }
  });
  // Sauvetage : un point tombé dans une plage SANS corps (zone fine : bout de queue, vallée fantôme)
  // partirait avec le segment vide — ces points-là sont réaffectés par proximité des boîtes réelles.
  // (bug بَيْت -> « بين » : le 2e point du ت final tombait dans une plage sans corps, 01/01/2027.)
  const garde = segments.filter(sg => sg.traits.length);
  if (!garde.length) return { segments: [], petits: sep.petits };
  const ecartBoite = (p, sg) => {
    const cc = ocrCadre([p]);
    const dx = Math.max(0, sg.x0 - cc[2], cc[0] - sg.x1);   // écart horizontal à la boîte (0 si dedans)
    const dy = Math.max(0, sg.y0 - cc[3], cc[1] - sg.y1);   // écart vertical (0 si dedans)
    return Math.hypot(dx, dy);
  };
  segments.forEach(sg => {
    if (sg.traits.length) return;                          // plage avec corps : on ne touche pas à ses points
    sg.petits.forEach(p => {
      let best = null, bd = Infinity;
      garde.forEach(g => { const d = ecartBoite(p, g); if (d < bd) { bd = d; best = g; } });
      if (best) best.petits.push(p);
    });
    sg.petits = [];
  });
  return { segments: garde, petits: sep.petits };
}

// Lit un mot : sépare, fusionne si besoin, déduit les positions, relit chaque lettre. Voir l'en-tête.
function ocrMots(modele, traits, opts) {
  const o = opts || {};
  const ligne = o.ligne === undefined ? OCR_LIGNE : o.ligne;
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  const vide = { lettres: [], texte: "", refus: 0, n: 0, ms: 0, segments: [] };
  const seg = ocrSegmenter(traits, o);
  let segments = seg.segments;
  if (!segments.length) return vide;
  const seuil = o.seuil === undefined ? 0.30 : o.seuil;
  const cadre = ocrCadre(segments.reduce((acc, sg) => acc.concat(sg.traits), []));
  const hauteur = Math.max(1e-9, cadre[3] - cadre[1]);
  const bande = (o.bande === undefined ? 0.10 : o.bande) * hauteur;
  // Le raccord entre deux lettres voisines : encre qui se chevauche, ou trait traversant l'intervalle
  // à la hauteur de la ligne d'écriture. (Les boîtes réelles remplacent les plages : elles se touchent
  // toujours aux vallées, donc l'ancien test « boîtes qui se touchent » ne voulait rien dire.)
  const attache = (i, segs) => {
    const a = segs[i], b = segs[i + 1];
    if (!b) return false;
    if (b.x1 >= a.x0 - 1e-9) return true;                         // encre qui se chevauche : raccordé
    let n = 0;                                                     // sinon : un trait traverse-t-il le vide ?
    segs.forEach(sg => sg.traits.forEach(t => t.forEach(p => {
      if (p[0] > b.x1 && p[0] < a.x0 && p[1] > ligne - bande && p[1] < ligne + bande) n++;
    })));
    return n >= 2;
  };
  const lire = (sg, forme, joignant) => {
    const r = ocrLettre(modele, sg.traits.concat(sg.petits), forme, ligne, joignant);
    return { lettre: r.lettres.length ? r.lettres[0][0] : "", score: r.lettres.length ? r.lettres[0][1] : 0,
             refus: r.refus, points: r.points, forme: forme, haraka: r.haraka };
  };
  const formesPossibles = (i, segs) => {
    if (segs.length === 1 && o.forme) return [o.forme];           // lettre unique : position choisie
    const jl = i + 1 < segs.length && attache(i, segs);           // se raccorde à la lettre de gauche
    const jr = i > 0 && attache(i - 1, segs);                     // vient de la lettre de droite
    if (jl && jr) return ["milieu"];
    if (jl) return ["debut"];
    if (jr) return ["fin"];
    return ["isolee"];
  };
  // Lecture d'un segment : position déduite du voisinage, puis les autres si le score est faible.
  const lireSegment = (sg, i, segs) => {
    const cands = formesPossibles(i, segs);
    let best = lire(sg, cands[0]);
    if (best.score < seuil) {
      // Segment ISOLÉ (pas de raccord visuel avec les voisins) : les réessais en position
      // « debut »/« milieu » ajouteraient un raccord AVANT synthétique qui déforme le glyphe —
      // mesuré 01/01/2027 : ذ isolé + fatha → ذ 13 % (honnête) mais « debut » avec raccord → ن 19 %,
      // et le comparateur de scores élisait alors la FAUSSE lettre. Pour un segment isolé, on ne
      // réessaie donc qu'avec joignant=false (glyphe honnête, classes regular/end).
      const joingForce = cands[0] === "isolee" ? false : undefined;
      ["isolee", "debut", "milieu", "fin"].forEach(f => {
        if (cands.indexOf(f) >= 0) return;
        const r2 = lire(sg, f, joingForce);
        if (r2.score > best.score) best = r2;
      });
      // Lettre non jointante forcée en « debut »/« milieu » par un raccord visuel : sans le raccord
      // avant factice, le glyphe redevient celui que le réseau connaît (alif -> أ et non ل).
      // Coût borné : une lecture de plus, seulement quand la première était faible.
      if (best.score < seuil && (cands[0] === "debut" || cands[0] === "milieu")) {
        const r3 = lire(sg, cands[0], false);
        if (r3.score > best.score) best = r3;
      }
    }
    return best;
  };
  const fusionner = (a, b) => ({ x0: Math.min(a.x0, b.x0), x1: Math.max(a.x1, b.x1),
                                 y0: Math.min(a.y0, b.y0), y1: Math.max(a.y1, b.y1),
                                 traits: a.traits.concat(b.traits), petits: a.petits.concat(b.petits) });
  // Garde « ne peut pas être une lettre » : une lettre (queues de raccord compris) n'est jamais plus
  // large que ~1,7 × sa hauteur. Un MOT large lu en une seule lettre avec un score élevé = le réseau
  // qui sature sur un squelette inconnu (أحمد -> « س » 99 %, mesuré 01/01/2027) : vaut mieux garder
  // les segments et un score faible que d'inventer une lettre sûre en apparence.
  const peutEtreUneLettre = (x0, x1, y0, y1) => (x1 - x0) <= 1.7 * Math.max(y1 - y0, 1e-9);
  // Passe « fusionner si c'est mieux » : deux moitiés d'une même lettre (bateau coupé) se lisent
  // moins bien que réunies. On compare le meilleur score des deux lectures séparées au score réunies.
  let lectures = segments.map((sg, i) => lireSegment(sg, i, segments));
  let change = true;
  while (change && segments.length > 1) {
    change = false;
    for (let i = 0; i + 1 < segments.length; i++) {
      const uni = fusionner(segments[i], segments[i + 1]);
      if (!peutEtreUneLettre(uni.x0, uni.x1, uni.y0, uni.y1)) continue;   // trop large : pas une lettre
      const lu = lireSegment(uni, i, segments.slice(0, i).concat([uni], segments.slice(i + 2)));
      if (lu.score > Math.max(lectures[i].score, lectures[i + 1].score)) {
        segments = segments.slice(0, i).concat([uni], segments.slice(i + 2));
        lectures = lectures.slice(0, i).concat([lu], lectures.slice(i + 2));
        change = true;
        break;
      }
    }
  }
  // Repli « lettre unique » : si tout le tracé se lit mieux que la moyenne des segments, c'est une lettre.
  // Même garde géométrique : un mot large ne devient jamais une lettre unique.
  if (segments.length > 1 && peutEtreUneLettre(cadre[0], cadre[2], cadre[1], cadre[3])) {
    const tout = { x0: cadre[0], x1: cadre[2], traits: segments.reduce((a, sg) => a.concat(sg.traits), []),
                   petits: segments.reduce((a, sg) => a.concat(sg.petits), []) };
    let meilleur = null;
    ["isolee", "debut", "milieu", "fin"].forEach(f => {
      const r = lire(tout, f);
      if (!meilleur || r.score > meilleur.score) meilleur = r;
    });
    const moyenne = lectures.reduce((a, l) => a + l.score, 0) / lectures.length;
    if (meilleur.score > moyenne + 0.15) {
      segments = [tout]; lectures = [meilleur];
    }
  }
  // Correction d'identité : une lettre des six non raccordantes ne peut être ni début ni milieu.
  lectures.forEach((l, i) => {
    if (OCR_NON_JOIGNANT_GAUCHE.indexOf(l.lettre) >= 0 && (l.forme === "debut" || l.forme === "milieu")) {
      const r2 = lire(segments[i], "fin");
      if (r2.score > l.score) lectures[i] = r2;
    }
  });
  const sortie = lectures.map(l => ({ lettre: l.lettre, score: l.score, forme: l.forme,
                                      refus: l.refus, points: l.points, haraka: l.haraka }));
  const ms = (typeof performance !== "undefined" ? performance.now() : Date.now()) - t0;
  return { lettres: sortie, texte: sortie.map(l => l.lettre).join(""),
           refus: sortie.length ? Math.max.apply(null, sortie.map(l => l.refus)) : 0,
           n: sortie.length, ms: Math.round(ms), segments: o.debug ? segments : undefined };
}

if (typeof module !== "undefined") module.exports = { ocrMots: ocrMots, ocrSegmenter: ocrSegmenter, OCR_NON_JOIGNANT_GAUCHE: OCR_NON_JOIGNANT_GAUCHE };