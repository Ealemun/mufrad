"use strict";
/* Mufrad — reconnaissance des lettres écrites sur le tableau, sans bibliothèque.
   Les traits ([[x, y, …], …] par trait) sont rendus en 32×32 comme les images d'entraînement :
   cadre de la lettre ramené à 104 px dans une toile de 128, trait de rayon 3, puis moyenne par carrés de 4.
   Un trait plus petit que 22 % de la lettre compte comme un point ou un petit signe. */

const OCR_GRAND = 128, OCR_CADRE = 104, OCR_RAYON = 3, OCR_PETIT = 32, OCR_SEUIL_PETIT = 0.22;

// Lit le fichier binaire produit par exporter.py
function ocrLire(buf) {
  const dv = new DataView(buf), n = dv.getUint32(4, true);
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n)));
  const base = 8 + n;
  meta.couches.forEach(c => {
    const nb = c.forme.reduce((a, b) => a * b, 1), sortie = c.forme[0];
    const q = new Int8Array(buf, base + c.poids, nb), ech = new Float32Array(buf, base + c.echelles, sortie);
    c.W = new Float32Array(nb); const par = nb / sortie;
    for (let i = 0; i < nb; i++) c.W[i] = q[i] * ech[(i / par) | 0];
    c.b = new Float32Array(buf.slice(base + c.biais, base + c.biais + sortie * 4));
  });
  return meta;
}

// Cadre d'une liste de traits
function ocrCadre(traits) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  traits.forEach(t => t.forEach(p => { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }));
  return [x0, y0, x1, y1];
}

// Sépare le corps de la lettre de ses points et petits signes
function ocrSeparer(traits) {
  const dims = traits.map(t => { const c = ocrCadre([t]); return Math.max(c[2] - c[0], c[3] - c[1]); });
  const grand = Math.max(...dims, 1e-9);
  const corps = [], petits = [];
  traits.forEach((t, i) => (dims[i] >= OCR_SEUIL_PETIT * grand ? corps : petits).push(t));
  return { corps, petits };
}

// Ajoute les traits d'attache que le tableau ne demande pas d'écrire : les images d'entraînement les ont.
// forme : "isolee", "debut", "milieu" ou "fin" ; ligne : hauteur de la ligne d'écriture, dans le repère des traits.
// CALIBRAGE MESURÉ (inventaire 01/01/2027 sur les formes attachées RÉELLES des trois jeux) : le corps
// y occupe 0,47 (début) / 0,31 (milieu) / 0,50 (fin) de la hauteur d'image, largeur 0,81-0,84, centré.
// Le rendu normalise la plus grande dimension à 0,81 de la toile ; avec 0,5 × max(largeur,hauteur) par
// trait de raccord, le corps synthétique mesure 0,52 / 0,41 / 0,52 — déjà proche des cibles. Allonger
// les raccords pour coller aux cibles (coefficients 0,75/0,80/0,62) A MESURÉ DONNÉ 19/30 AU BANC DES
// ATTACHÉES CONTRE 23/30 AVEC 0,5 : la taille n'est pas le verrou, la FORME des raccords (courbes,
// hauteur par lettre) l'est — à apprendre de vraies images de mots, pas à bricoler à l'aveugle.
// joignant (optionnel, défaut vrai) : la lettre se raccorde-t-elle à la lettre suivante (à gauche) ?
// Faux pour les lettres non jointantes (ا د ذ ر ز و ة أ إ آ ؤ ى ء) : un raccord avant factice
// déforme le glyphe et le réseau le lit mal (alif en « debut » -> ل à 96 %, mesuré 01/01/2027).
function ocrAttaches(traits, forme, ligne, joignant) {
  if (forme === "isolee" || !traits.length) return traits;
  const [x0, y0, x1, y1] = ocrCadre(traits), l = 0.5 * Math.max(x1 - x0, y1 - y0);
  const extra = [];
  const avant = joignant === undefined ? true : joignant;
  if ((forme === "debut" || forme === "milieu") && avant) extra.push([[x0 + 0.05 * l, ligne], [x0 - l, ligne]]);   // vers la lettre suivante, à gauche
  if (forme === "fin" || forme === "milieu") extra.push([[x1 + l, ligne], [x1 - 0.05 * l, ligne]]);     // depuis la lettre précédente, à droite
  return traits.concat(extra);
}

// Rend des traits en 32×32 (valeurs de 0 à 1, encre = 1)
function ocrRendre(traits) {
  const [x0, y0, x1, y1] = ocrCadre(traits), w = x1 - x0, h = y1 - y0;
  const k = OCR_CADRE / Math.max(w, h, 1e-9);
  const ox = (OCR_GRAND - w * k) / 2, oy = (OCR_GRAND - h * k) / 2;
  const toile = new Uint8Array(OCR_GRAND * OCR_GRAND), r = OCR_RAYON, r2 = r * r;
  const marquer = (ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    const gx0 = Math.max(0, Math.floor(Math.min(ax, bx) - r)), gx1 = Math.min(OCR_GRAND - 1, Math.ceil(Math.max(ax, bx) + r));
    const gy0 = Math.max(0, Math.floor(Math.min(ay, by) - r)), gy1 = Math.min(OCR_GRAND - 1, Math.ceil(Math.max(ay, by) + r));
    for (let y = gy0; y <= gy1; y++) for (let x = gx0; x <= gx1; x++) {
      const t = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l2)) : 0;
      const ex = ax + t * dx - x, ey = ay + t * dy - y;
      if (ex * ex + ey * ey <= r2) toile[y * OCR_GRAND + x] = 1;
    }
  };
  traits.forEach(t => {
    const P = t.map(p => [ox + (p[0] - x0) * k, oy + (p[1] - y0) * k]);
    if (P.length === 1) marquer(P[0][0], P[0][1], P[0][0], P[0][1]);
    for (let i = 1; i < P.length; i++) marquer(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1]);
  });
  const f = OCR_GRAND / OCR_PETIT, out = new Float32Array(OCR_PETIT * OCR_PETIT);
  for (let y = 0; y < OCR_GRAND; y++) for (let x = 0; x < OCR_GRAND; x++)
    if (toile[y * OCR_GRAND + x]) out[((y / f) | 0) * OCR_PETIT + ((x / f) | 0)] += 1 / (f * f);
  return out;
}

// Passe l'image 32×32 dans le réseau ; rend les probabilités par classe
function ocrPredire(modele, img) {
  let x = img, C = 1, H = OCR_PETIT, W = OCR_PETIT;
  for (const c of modele.couches) {
    if (c.type === "conv") {
      const [Co, Ci] = c.forme, y = new Float32Array(Co * H * W);
      for (let o = 0; o < Co; o++) {
        const yo = o * H * W;
        for (let i = 0; i < Ci; i++) {
          const xi = i * H * W, wb = (o * Ci + i) * 9;
          for (let ky = 0; ky < 3; ky++) for (let kx = 0; kx < 3; kx++) {
            const wv = c.W[wb + ky * 3 + kx]; if (!wv) continue;
            for (let yy = 0; yy < H; yy++) {
              const sy = yy + ky - 1; if (sy < 0 || sy >= H) continue;
              const ligneX = xi + sy * W, ligneY = yo + yy * W;
              const xa = Math.max(0, 1 - kx), xb = Math.min(W, W + 1 - kx);
              for (let xx = xa; xx < xb; xx++) y[ligneY + xx] += wv * x[ligneX + xx + kx - 1];
            }
          }
        }
        for (let j = 0; j < H * W; j++) { const v = y[yo + j] + c.b[o]; y[yo + j] = v > 0 ? v : 0; }
      }
      x = y; C = Co;
      if (c.reduire) {
        const h2 = H >> 1, w2 = W >> 1, z = new Float32Array(C * h2 * w2);
        for (let o = 0; o < C; o++) for (let yy = 0; yy < h2; yy++) for (let xx = 0; xx < w2; xx++) {
          const a = o * H * W + 2 * yy * W + 2 * xx;
          z[o * h2 * w2 + yy * w2 + xx] = Math.max(x[a], x[a + 1], x[a + W], x[a + W + 1]);
        }
        x = z; H = h2; W = w2;
      }
    } else {
      const [No, Ni] = c.forme, y = new Float32Array(No);
      for (let o = 0; o < No; o++) {
        let s = c.b[o]; const wb = o * Ni;
        for (let i = 0; i < Ni; i++) s += c.W[wb + i] * x[i];
        y[o] = c.relu && s < 0 ? 0 : s;
      }
      x = y;
    }
  }
  const mx = Math.max(...x), ex = Array.from(x, v => Math.exp(v - mx)), tot = ex.reduce((a, b) => a + b, 0);
  return ex.map(v => v / tot);
}


/* --- De la classe reconnue à la lettre des 28 + hamza (proposition hermes-mufrad, 31/12/2026, hamza 01/01/2027) ---
   Le réseau lit le CORPS de la lettre, sans les points (variante « corps »). Les classes qui ne diffèrent que
   par leurs points sont donc, pour lui, la même image : la lettre se décide en comptant les petits traits
   au-dessus et au-dessous du corps. La hamza se lit de la même façon : ء (corps propre), أ إ آ (alif + hamza
   ou madda, au-dessus ou au-dessous), ؤ (waw + hamza), ئ (yeh + hamza). Restent refusés (pas de fausse
   lettre) : lam-alif (ligature لا) et alif maqsura (ى, pas une des 28 lettres). */

// Groupe de squelette d'une classe (le préfixe avant _regular/_begin/_middle/_end)
const OCR_GROUPES = {
  alif: "alif", alif_hamza: "alif", alif_hamza_below: "alif", alif_maqsura: "alif_maqsura",
  heh: "heh", kaf: "kaf", lam: "lam", meem: "meem", waw: "waw", waw_hamza: "waw",
  hamza: "hamza", lam_alif: "lam_alif",
  beh: "beh", teh: "beh", theh: "beh", noon: "noon", yaa: "yaa", yeh_hamza: "yaa",
  jeem: "jeem", hah: "jeem", khah: "jeem",
  dal: "dal", thal: "dal", raa: "raa", zain: "raa",
  seen: "seen", sheen: "seen", sad: "sad", dad: "sad",
  tah: "tah", zah: "tah", ain: "ain", ghain: "ain",
  feh: "feh", qaf: "feh",
};

// Lettre des 28 pour un groupe, une position et un nombre de points (haut = dessus, bas = dessous).
// "" veut dire : rien des 28 lettres (on refuse plutôt que d'inventer une lettre).
// En début et milieu de mot, ب ن ي partagent le squelette de beh (fusion de l'entraînement), ف ق celui de feh ;
// en isolé et en fin, ن et ي ont leur propre squelette.
// base (optionnel) = nom de classe sans le suffixe de position : les classes hamza portent la hamza DANS le
// corps (les images d'entraînement l'ont) — la classe décide alors directement de la lettre. Avant correctif
// (mission hamza 01/01/2027), alif_hamza était lu « ا » : la hamza se perdait même quand le réseau la lisait bien.
// hamza (optionnel) = [dessus, dessous] le nombre de hamzas DÉTACHÉES, classées par forme (ocrClasserPetits) ;
// en leur absence (anciens appels, tests), les comptes de points haut/bas font double emploi.
function ocrLettreRegle(groupe, forme, haut, bas, base, hamza) {
  if (base === "alif_hamza") return "أ";                    // أ isolée ou en fin (classes alif_hamza[_end])
  if (base === "alif_hamza_below") return "إ";              // إ isolée ou en fin (classes alif_hamza_below[_end])
  if (base === "waw_hamza") return "ؤ";
  if (base === "yeh_hamza") return "ئ";                     // ئـ milieu ou ـئ fin (classes yeh_hamza[_middle/_end])
  const hzH = hamza ? hamza[0] : haut, hzB = hamza ? hamza[1] : bas;
  const reg = forme === "isolee" || forme === "fin";
  const cle = groupe === "beh" ? (reg ? "beh_r" : "beh_m") : groupe;
  switch (cle) {
    // Hamza sur alif : une hamza détachée au-dessus -> أ, en dessous -> إ, deux au-dessus (madda) -> آ.
    // Seules les HAMZAS classées comptent : un point ou une haraka ne déclenche aucune de ces lettres
    // (اُ se lit ا). Les combinaisons mixtes (points en haut et en bas) sont refusées, jamais inventées.
    case "alif":
      if (hzH === 0 && hzB === 0) return "ا";
      if (hzH === 0 && hzB >= 1) return "إ";
      if (hzB === 0 && hzH === 1) return "أ";
      if (hzB === 0 && hzH === 2) return "آ";
      return "";
    case "beh_r": return haut === 0 && bas === 1 ? "ب" : haut === 2 && bas === 0 ? "ت" : haut === 3 && bas === 0 ? "ث" : "";
    case "beh_m": return haut === 0 && bas === 1 ? "ب" : haut === 2 && bas === 0 ? "ت" : haut === 3 && bas === 0 ? "ث"
      : haut === 1 && bas === 0 ? "ن" : haut === 0 && bas === 2 ? "ي" : "";
    case "noon": return haut === 1 && bas === 0 ? "ن" : "";
    case "yaa": return hzH >= 1 && bas <= 2 ? "ئ" : haut === 0 && bas === 2 ? "ي" : "";   // hamza seule : un point au-dessus du yaa n'est pas une hamza (plus de faux ئ)
    case "jeem": return haut === 0 && bas === 0 ? "ح" : haut === 0 && bas === 1 ? "ج" : haut === 1 && bas === 0 ? "خ" : "";
    case "dal": return haut === 0 && bas === 0 ? "د" : haut === 1 && bas === 0 ? "ذ" : "";
    case "raa": return haut === 0 && bas === 0 ? "ر" : haut === 1 && bas === 0 ? "ز" : "";
    case "seen": return haut === 0 && bas === 0 ? "س" : haut === 3 && bas === 0 ? "ش" : "";
    case "sad": return haut === 0 && bas === 0 ? "ص" : haut === 1 && bas === 0 ? "ض" : "";
    case "tah": return haut === 0 && bas === 0 ? "ط" : haut === 1 && bas === 0 ? "ظ" : "";
    case "ain": return haut === 0 && bas === 0 ? "ع" : haut === 1 && bas === 0 ? "غ" : "";
    case "feh": return haut === 1 && bas === 0 ? "ف" : haut === 2 && bas === 0 ? "ق" : "";
    case "heh": return haut === 0 && bas === 0 ? "ه" : "";
    case "kaf": return haut === 0 && bas === 0 ? "ك" : "";
    case "lam": return haut === 0 && bas === 0 ? "ل" : "";
    case "meem": return haut === 0 && bas === 0 ? "م" : "";
    case "waw": return hzH === 0 && bas === 0 ? "و" : hzH >= 1 && bas === 0 ? "ؤ" : "";   // hamza seule au-dessus du waw -> ؤ
    case "hamza": return "ء";   // hamza seule : son corps est la lettre (classe « hamza », sans points à compter)
    default: return "";   // lam_alif (ligature لا), alif_maqsura (ى) : pas une des 28 lettres, on refuse
  }
}

// Nombre de petits traits au-dessus et au-dessous du corps (points seuls — conservé pour compatibilité ;
// ocrLettre utilise désormais ocrClasserPetits, qui sépare aussi hamzas et harakats).
function ocrCompterPoints(sep) {
  if (!sep.petits.length) return [0, 0];
  const c = ocrCadre(sep.corps), milieu = (c[1] + c[3]) / 2;
  let haut = 0, bas = 0;
  sep.petits.forEach(t => { const p = ocrCadre([t]); if ((p[1] + p[3]) / 2 < milieu) haut++; else bas++; });
  return [haut, bas];
}

// Classe chaque petit trait (au-dessus/en dessous du corps) en quatre familles — mission hamza/harakat
// (01/01/2027) :
//   points (i'jam) : taps simples (le tableau enregistre un point comme UN seul point — mesuré sur les
//                    tracés du jeu) et marques courtes ouvertes ;
//   hamza          : zigzag étroit (l/h ≤ 0,7 avec ≥ 1 changement de direction) ou grand zigzag ouvert
//                    (≥ 2 changements et ≥ 16 unités de haut) ;
//   harakats       : fatha/kasra = trait oblique FIN ouvert (l/h ≥ 1,2, ≤ 4 points) ; shadda = « w » large
//                    (l/h ≥ 1,2 avec ≥ 3 changements de direction) ;
//   boucles        : petites boucles fermées (candidates damma/sukun) — JAMAIS comptées comme points :
//                    un faux point inventait des lettres (ب+damma -> « ئ » à 0 %, mesuré 01/01/2027).
//                    Non nommées pour l'instant (une boucle et un point dessiné en rond sont proches) ;
//                    les vraies écritures manuscrites (jeu Pratiwi, CC BY) permettront de les nommer.
// EFFET VOLU : اُ se lit ا et بُ se lit ب — une haraka mal placée ne fabrique jamais une autre lettre.
function ocrClasserPetits(sep) {
  const haut = [0, 0, 0], bas = [0, 0, 0];          // [points, hamzas, harakats] au-dessus, puis en dessous
  const boucles = [0, 0];                            // boucles fermées (damma/sukun candidats), non comptées
  const droits = [0, 0];                             // traits droits fins : madda si ≥ 2 du même côté, khanjariyya si 1
  const harakats = [];                               // détail de chaque haraka : { side, oblique }
  if (!sep.petits.length) return { haut, bas, boucles, harakats };
  const c = ocrCadre(sep.corps.length ? sep.corps : sep.petits), milieu = (c[1] + c[3]) / 2;
  sep.petits.forEach(t => {
    const p = ocrCadre([t]), w = p[2] - p[0], h = p[3] - p[1];
    const lh = w / Math.max(h, 1e-9);
    let inv = 0, fermee = false;
    if (t.length > 1) {
      const dx = t[t.length - 1][0] - t[0][0], dy = t[t.length - 1][1] - t[0][1];
      fermee = Math.hypot(dx, dy) <= 0.4 * Math.max(w, h, 1e-9);
      for (let i = 1; i < t.length - 1; i++) {
        const ax = t[i][0] - t[i - 1][0], ay = t[i][1] - t[i - 1][1];
        const bx = t[i + 1][0] - t[i][0], by = t[i + 1][1] - t[i][1];
        if (ax * bx + ay * by < 0) inv++;
      }
    }
    const side = (p[1] + p[3]) / 2 < milieu ? "haut" : "bas";
    const dest = side === "haut" ? haut : bas;
    if (t.length <= 1) dest[0]++;                                            // un tap seul : point (le tableau enregistre les points ainsi)
    else if (lh >= 1.2 && !fermee && t.length <= 4) { dest[2]++; harakats.push({ side, oblique: true }); }   // fatha/kasra : trait oblique fin
    else if (lh >= 1.2 && !fermee && inv >= 3) { dest[2]++; harakats.push({ side, oblique: false }); }        // shadda : « w » large
    else if ((lh <= 0.7 && inv >= 1) || (inv >= 2 && h >= 16)) dest[1]++;    // hamza : zigzag (≥ 1 changement) ou grand ouvert
    else if (fermee && t.length >= 3) boucles[side === "haut" ? 0 : 1]++;    // boucle fermée : damma/sukun candidat, non compté
    else if (lh <= 0.7 && t.length >= 2) droits[side === "haut" ? 0 : 1]++;  // trait droit fin : madda si ≥ 2, khanjariyya si 1
    else dest[0]++;                                                           // marque courte ouverte : point
  });
  // Post-pass « traits droits » : deux traits droits fins du même côté = madda (comptée hamzas -> آ) ;
  // un seul (alif khanjariyya, petit alif au-dessus) reste point — sûr : ا ne devient jamais أ.
  [0, 1].forEach(i => {
    const d = droits[i], dest2 = i === 0 ? haut : bas;
    if (d >= 2) dest2[1] += d; else dest2[0] += d;
  });
  return { haut, bas, boucles, harakats };
}

// Nomme la haraka d'une lettre d'après ses petits traits classés (mission harakat 01/01/2027).
// null = pas de haraka, ou incertain : mieux vaut ne pas nommer que mal nommer (une haraka mal placée
// ne doit pas produire de lecture fausse). Limites du classifieur conservateur : damma et sukun
// (boucles fermées) sont indiscernables de points en espace de traits -> non nommés pour l'instant ;
// l'alif khanjariyya (petit alif au-dessus) n'est pas nommée non plus (un trait droit fin compte point).
function ocrNommerHaraka(harakats) {
  if (!harakats || !harakats.length) return null;
  const hs = harakats.filter(x => x.side === "haut"), bs = harakats.filter(x => x.side === "bas");
  if (hs.length && bs.length) return null;                     // marques en haut et en bas : incertain
  const obliques = harakats.filter(x => x.oblique).length;
  const larges = harakats.length - obliques;                   // shadda en « w »
  if (larges) return larges === 1 && obliques === 0 ? "shadda" : null;
  if (obliques === 1) return hs.length ? "fatha" : "kasra";
  if (obliques === 2) return hs.length ? "fathatan" : "kasratan";
  return null;
}

// Reconnaissance d'une lettre : traits bruts du tableau ([[x, y, …], …]), forme ("isolee", "debut", "milieu", "fin").
// Rend { lettres: [[lettre, score], …] trié (score = part de la probabilité du réseau pour ce squelette),
//         refus: score des classes dont la lettre n'est pas une des 28, points: [haut, bas] points i'jam,
//         haraka: nom de la haraka détachée (« fatha », « kasra », « shadda », « fathatan », « kasratan »)
//                 ou null (damma/sukun non nommés — voir ocrNommerHaraka),
//         petits: { haut: [points, hamzas, harakats], bas: [ … ] }, image: 32×32 }.
const OCR_LIGNE = 379;   // hauteur de la ligne d'écriture dans le repère du tableau (comme js/tableau-lettres.js)
function ocrLettre(modele, traits, forme, ligne, joignant) {
  const sep = ocrSeparer(traits), rendus = ocrAttaches(sep.corps, forme, ligne === undefined ? OCR_LIGNE : ligne, joignant);
  const image = ocrRendre(rendus), p = ocrPredire(modele, image), petits = ocrClasserPetits(sep);
  const haut = petits.haut[0], bas = petits.bas[0];
  const posBrut = { isolee: "regular", debut: "begin", milieu: "middle", fin: "end" }[forme];
  // Lettre non jointante (joignant faux) : même glyphe en tête de mot (les jeux d'entraînement l'appellent
  // « regular ») et ne se raccorde qu'en arrière (« end »). Les positions begin/middle n'existent pas pour
  // elle : filtrer sur ces classes donnait ل à 96 % pour un alif en « debut » (mesuré 01/01/2027).
  const pos = joignant === false ? (posBrut === "begin" ? "regular" : posBrut === "middle" ? "end" : posBrut) : posBrut;
  const scores = {}; let refus = 0;
  modele.classes.forEach((nom, k) => {
    // Position lue dans le suffixe (_regular, _begin, _middle, _end) ; les classes sans suffixe (hamza, lam_alif,
    // alif_hamza, waw_hamza…) sont des formes isolées : elles comptent pour « isolee »
    const m = nom.match(/_(regular|begin|middle|end)$/), p2 = m ? m[1] : "regular", base = m ? nom.slice(0, m.index) : nom;
    if (p2 !== pos) return;                                   // une classe d'une autre position ne compte pas
    const lettre = ocrLettreRegle(OCR_GROUPES[base], forme, haut, bas, base, [petits.haut[1], petits.bas[1]]);
    if (lettre) scores[lettre] = (scores[lettre] || 0) + p[k]; else refus += p[k];
  });
  const lettres = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return { lettres, refus, points: [haut, bas], haraka: ocrNommerHaraka(petits.harakats),
           petits: { haut: petits.haut, bas: petits.bas }, image };
}

if (typeof module !== "undefined") module.exports = { ocrAttaches, ocrLire, ocrSeparer, ocrRendre, ocrPredire, ocrCadre, ocrLettre, ocrLettreRegle, ocrCompterPoints, ocrClasserPetits, ocrNommerHaraka, OCR_GROUPES, OCR_LIGNE };
