"use strict";
/* Mufrad — « Lire l'arabe » : des planches de syllabes, à la manière des méthodes classiques (al-Qāʿida an-Nūrāniyya).
   Pas de cours à lire : on touche une syllabe, on entend la voix enregistrée, on répète, puis on s'éprouve à l'oreille.
   Les planches sont inscrites dans l'ordre par js/lecture/planche-NN.js. */

// Bloc du parcours, juste sous l'alphabet : le prochain pas de lecture (la première planche non terminée) s'ouvre
// étape par étape ; la page des leçons (#lire) reste accessible, et la carte renvoie vers elle une fois tout lu.
function lectureParcours() {
  if (!PLANCHES.length) return "";
  const n = PLANCHES.reduce((t, p) => t + plSyllabes(p).length, 0), v = PLANCHES.reduce((t, p) => t + plLues(p), 0);
  const p = PLANCHES.find(x => !plFinie(x));
  const carte = p
    ? `<button class="glesson" data-act="g-pl-g-open" data-id="${p.id}"><span><b>Lire l'arabe</b>${AR("القاعِدَةُ النّورانِيَّة")}</span>
    <span class="pill ${v ? "learn" : ""}">${v} / ${n} lues</span></button><a class="lire-livre" href="#lire">Toutes les leçons ›</a>`
    : `<a class="glesson" href="#lire"><span><b>Lire l'arabe</b>${AR("القاعِدَةُ النّورانِيَّة")}</span>
    <span class="pill known">${v} / ${n}</span></a>`;
  return `<section class="panel lecture">${carte}</section>`;
}
// Arabe écrit comme dans le livre, en Amiri Quran ; un texte qui contient ے passe tout entier en Amiri, qui l'a (voir css/lecture.css)
const ARC = (txt, cls) => AR(txt, "coran" + (txt.includes("\u06D2") ? " ye" : "") + (cls ? " " + cls : ""));
// Chiffres arabes pour le numéro d'une leçon (١، ٢…)
const chiffresAr = n => String(n).replace(/\d/g, c => "٠١٢٣٤٥٦٧٨٩"[c]);
// Page « Lire l'arabe » : les leçons du livre dans l'ordre, titre arabe et sous-titre français. Une leçon avec planche s'ouvre ;
// la leçon 1 ouvre le panneau de l'alphabet, qui la couvre déjà ; une leçon dont les pages sont écrites (js/lecture/graphies.js)
// ouvre ses pages, et si elle a aussi sa planche, un lien sous la carte y mène ; les autres sont « à venir ».
function viewLire() {
  const cartes = LECONS_LIVRE.map(l => {
    const p = PLANCHES.find(x => x.lecon === l.n), num = `<span class="lire-num">${AR(l.dernier ? "الأَخير" : chiffresAr(l.n))}</span>`;
    const titre = `<span class="lire-titre">${AR(l.ar)}<small>${esc(l.fr)}</small></span>`;
    const g = GRAPHIES[l.n], adresse = l.n === 2 ? "#graphies" : "#graphies-" + l.n;
    if (p) { const n = plSyllabes(p).length, v = plLues(p);
      return `<button class="glesson lire-lecon ${plFinie(p) ? "done" : ""}" data-act="g-pl-g-open" data-id="${p.id}">${num}${titre}<span class="pill ${plFinie(p) ? "known" : v ? "learn" : ""}">${v} / ${n} lues</span></button>`
        + `<a class="lire-livre" data-act="g-pl-open" data-id="${p.id}">Voir la planche entière</a>`
        + (g ? `<a class="lire-livre" href="${adresse}">${ICON_LIVRE}${AR(g.signe)} ›</a>` : ""); }
    // La leçon 1 (les lettres seules) est déjà l'alphabet du parcours : elle ouvre le panneau des 28 lettres
    if (l.n === 1) return `<button class="glesson lire-lecon" data-act="g-pl-alpha">${num}${titre}<span class="pill known">Alphabet ›</span></button>`;
    // Les pages du livre se regardent, écrites avec ses couleurs (js/lecture/graphies.js)
    if (g) return `<a class="glesson lire-lecon" href="${adresse}">${num}${titre}<span class="pill known">${AR(g.signe)} ›</span></a>`;
    return `<div class="glesson lire-lecon a-venir" aria-disabled="true">${num}${titre}<span class="pill">à venir</span></div>`;
  }).join("");
  return `<div class="row between"><h2>Lire l'arabe</h2><a class="btn small ghost" href="#accueil">‹ Parcours</a></div>
    <p class="muted">${AR("القاعِدَةُ النّورانِيَّة")}</p><div class="lire-liste">${cartes}</div>`;
}

/* --- Planches de lecture (#planche) : la manière des méthodes classiques, comme al-Qāʿida an-Nūrāniyya.
   Pas de cours à lire : un tableau de syllabes. On touche une case, on entend la voix enregistrée, on répète.
   Sous le tableau, on peut s'enregistrer et se réécouter à côté du modèle (rien n'est gardé ni envoyé : l'essai reste en mémoire),
   puis s'exercer à l'oreille (« Je m'exerce ») : cinq syllabes à reconnaître parmi les trois voyelles de la même lettre.
   Chaque syllabe est un élément à part entière pour les voix (identifiant « sy-<lettre>-<signe> », par exemple sy-l2-a) :
   elle s'enregistre et se partage comme un mot, par l'enregistrement guidé. Elle n'entre ni dans la révision ni dans le glossaire.
   Une syllabe sans enregistrement reste muette : la voix de l'appareil lit mal une syllabe isolée, et une planche de lecture
   ne doit jamais faire entendre un son faux. */
const PLANCHES = [];
const SIGNES = { a: ["َ", "fatḥa"], i: ["ِ", "kasra"], u: ["ُ", "ḍamma"] };
const HAMZA = { a: "أَ", i: "إِ", u: "أُ" };   // l'alif porte la hamza, comme sur la première ligne du livre
let pl = null;   // planche ouverte : { id, choisi : syllabe touchée, moi : { syllabe -> mon essai }, rec : enregistrement en cours }
// Les syllabes d'une planche, dans l'ordre de lecture
// Deux formes de planche : la lettre porte la voyelle (بَ, identifiants « sy-… »), ou bien, avec forme : "sakin",
// la lettre porte un sukūn après une hamza vocalisée (أَبْ, identifiants « sk-… »).
const plId = (p, l, s) => (p.forme === "sakin" ? "sk-" : "sy-") + l.id + "-" + s;
function plSyllabes(p) {
  return p.lettres.flatMap(c => { const l = LETTERS.find(x => x.ar === c); return p.signes.map(s => plId(p, l, s)); });
}
// Inscrit les syllabes parmi les éléments connus des voix (BY_ID), sans les ajouter aux éléments à apprendre (ITEMS)
function planchesInscrire() {
  PLANCHES.forEach(p => p.lettres.forEach(c => {
    const l = LETTERS.find(x => x.ar === c);
    p.signes.forEach(s => {
      const id = plId(p, l, s), sakin = p.forme === "sakin";
      if (!BY_ID[id]) BY_ID[id] = { id, type: "syllabe", planche: p.id,
        ar: sakin ? HAMZA[s] + c + "ْ" : c === "ا" ? HAMZA[s] : c + SIGNES[s][0],
        fr: l.name + (sakin ? " · sukūn après " : " · ") + SIGNES[s][1] };
    });
  }));
}
const plVues = p => plSyllabes(p).filter(id => S.plVu && S.plVu[id]).length;
// Lecture guidée : une syllabe est « lue » quand l'élève l'a entendue ou lue à voix haute, puis validée —
// auto-évaluation binaire, sans reconnaissance vocale. S.plLu s'initialise à la première écriture, comme S.plVu ;
// la planche terminée est notée dans S.lu, clé réservée à cet emploi dans blankState (js/app.js).
const plLues = p => plSyllabes(p).filter(id => S.plLu && S.plLu[id]).length;
const plFinie = p => plLues(p) >= plSyllabes(p).length;
// Cartes des planches dans le bloc « Lire l'arabe » du parcours
function planchesParcours() {
  return PLANCHES.map(p => { const n = plSyllabes(p).length, v = plVues(p);
    return `<button class="glesson ${v >= n ? "done" : ""}" data-act="g-pl-open" data-id="${p.id}"><span><b>${AR(p.ar)}</b><small>${esc(p.fr)}</small></span>
      <span class="pill ${v >= n ? "known" : v ? "learn" : ""}">${v} / ${n}</span></button>`; }).join("");
}
function viewPlanche() {
  const p = pl && PLANCHES.find(x => x.id === pl.id);
  if (!p) return `<p><a class="btn" href="#accueil">Retour au parcours</a></p>`;
  const ids = plSyllabes(p), sansVoix = ids.filter(id => !voicesFor(id).length), miennes = ids.filter(id => CLIPS[id]);
  const caseHtml = id => `<button class="pl-case ${pl.choisi === id ? "on" : ""} ${AUDIO[id] ? "" : "muette"}" data-act="g-pl-case" data-id="${id}" aria-label="${esc(BY_ID[id].fr)}">${AR(BY_ID[id].ar)}</button>`;
  const grille = liste => `<div class="pl-grille ${p.forme || ""}" dir="rtl">${liste.map(caseHtml).join("")}</div>`;
  // Avec des groupes (planche 1), chaque groupe a pour titre le nom arabe de l'endroit d'où sortent ses lettres
  let debut = 0;
  const cases = p.groupes
    ? p.groupes.map(([m, n]) => { const part = ids.slice(debut * 3, (debut + n) * 3); debut += n;
        return `<h3 class="pl-groupe">${AR(makhrajById(m).ar)}</h3>${grille(part)}`; }).join("")
    : grille(ids);
  if (pl.quiz) return viewPlancheQuiz(p);
  if (pl.guide) return viewPlancheGuide(p);
  if (pl.intro != null && p.intro) return viewPlancheIntro(p);
  const id = pl.choisi, enCours = pl.rec && pl.rec.id === id;
  // Le pied : la syllabe touchée en grand, le modèle, puis mon essai
  const pied = !id ? `<p class="muted">Touchez une syllabe pour l'entendre, puis répétez-la.</p>`
    : `<div class="pl-pied"><span class="pl-grand">${AR(BY_ID[id].ar)}</span>
        <button class="btn small ghost" data-act="g-pl-modele" ${AUDIO[id] ? "" : "disabled"} aria-label="Écouter le modèle">${ICON_SPEAK} Modèle</button>
        ${canRecord() ? `<button class="btn small ${enCours ? "bad" : ""}" data-act="g-pl-rec" aria-label="${enCours ? "Arrêter" : "M'enregistrer"}">${enCours ? "■ Arrêter" : ICON_MIC + " À moi"}</button>` : ""}
        ${pl.moi[id] && !enCours ? `<button class="btn small ghost" data-act="g-pl-moi" aria-label="Réécouter mon essai">${ICON_SPEAK} Ma voix</button>` : ""}</div>
       ${AUDIO[id] ? "" : `<p class="muted">Cette syllabe n'a pas encore de voix.</p>`}
       ${CLIPS[id] && !enCours ? `<div class="pl-mienne"><span class="muted">Le modèle est ma voix</span>
          <button class="btn small ghost" data-act="g-pl-refaire" aria-label="Refaire mon enregistrement">↺ Refaire</button>
          <button class="btn small ghost" data-act="g-pl-suppr" aria-label="Supprimer mon enregistrement">Supprimer</button></div>` : ""}`;
  // En haut : revoir l'explication, et l'exercice d'écoute dès qu'une syllabe a une voix
  const haut = `<div class="pl-haut">${p.intro ? `<button class="btn small ghost pl-revoir" data-act="g-pl-intro" aria-label="Revoir l'explication">${AR(p.intro.filter(e => e.nom).map(e => BY_ID[e.on].ar).join(" "))}</button>` : ""}
    ${ids.some(i => AUDIO[i]) ? `<button class="btn small" data-act="g-pl-quiz">✎ Je m'exerce</button>` : ""}</div>`;
  return `<div class="row between"><h2>${AR(p.ar)}</h2><a class="btn small ghost" href="#lire">‹ Leçons</a></div>
    <p class="muted">${esc(p.fr)} · ${plVues(p)} / ${ids.length} écoutées</p>${haut}
    ${cases}
    <div class="pl-bas">${pied}${pl.msg ? `<p role="status"><b>${esc(pl.msg)}</b></p>` : ""}</div>
    <div class="pl-actions">
    ${sansVoix.length && canRecord() ? `<button class="btn small ghost" data-act="g-pl-guide">${ICON_MIC} Enregistrer les syllabes · ${sansVoix.length}</button>` : ""}
    ${miennes.length && typeof isContributor === "function" && isContributor() ? `<button class="btn small ghost" data-act="g-pl-export">Télécharger mes enregistrements · ${miennes.length}</button>` : ""}
    </div>
    <p class="muted">${esc(p.source || "")}</p>`;
}
// S'enregistrer sur la syllabe choisie : un appui démarre, le suivant arrête. L'essai reste en mémoire, il n'est ni gardé ni envoyé.
async function plEnregistrer() {
  if (pl.rec) { pl.rec.recorder.stop(); return; }
  const id = pl.choisi;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream), morceaux = [];
    recorder.ondataavailable = e => morceaux.push(e.data);
    recorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop());   // on libère le micro
      if (pl) { pl.moi[id] = URL.createObjectURL(new Blob(morceaux, { type: recorder.mimeType || "audio/webm" })); pl.rec = null; }
      render();
    };
    pl.rec = { id, recorder }; pl.msg = ""; recorder.start(); render();
  } catch (e) { pl.rec = null; pl.msg = "Micro refusé ou indisponible."; render(); }
}
// --- Téléchargement de mes enregistrements d'une planche : une archive .zip fabriquée ici, sans bibliothèque.
// Elle sert à essayer des modèles de reconnaissance sur de vraies voix. Les fichiers ne sont pas compressés (ils le sont déjà).
// Somme de contrôle exigée par le format zip
function plCrc(o) {
  let c = ~0;
  for (let i = 0; i < o.length; i++) { c ^= o[i]; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); }
  return ~c >>> 0;
}
// fichiers : [{ nom, octets (Uint8Array) }] → Blob d'une archive zip
function plZip(fichiers) {
  const enc = new TextEncoder(), morceaux = [], centre = [];
  let pos = 0;
  const entete = (sig, taille) => { const v = new DataView(new ArrayBuffer(taille)); v.setUint32(0, sig, true); return v; };
  fichiers.forEach(f => {
    const nom = enc.encode(f.nom), crc = plCrc(f.octets), n = f.octets.length;
    // En-tête placé devant le fichier (0x0800 : nom en UTF-8)
    const l = entete(0x04034b50, 30);
    l.setUint16(4, 20, true); l.setUint16(6, 0x0800, true); l.setUint32(14, crc, true); l.setUint32(18, n, true); l.setUint32(22, n, true); l.setUint16(26, nom.length, true);
    // La même description, reprise dans le sommaire en fin d'archive
    const c = entete(0x02014b50, 46);
    c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint32(16, crc, true); c.setUint32(20, n, true); c.setUint32(24, n, true); c.setUint16(28, nom.length, true); c.setUint32(42, pos, true);
    morceaux.push(l, nom, f.octets); centre.push(c, nom);
    pos += 30 + nom.length + n;
  });
  const tailleCentre = centre.reduce((t, x) => t + x.byteLength, 0), fin = entete(0x06054b50, 22);
  fin.setUint16(8, fichiers.length, true); fin.setUint16(10, fichiers.length, true); fin.setUint32(12, tailleCentre, true); fin.setUint32(16, pos, true);
  return new Blob([...morceaux, ...centre, fin], { type: "application/zip" });
}
// Rassemble mes enregistrements de la planche (ceux déposés sur cet appareil) et une liste qui dit ce que chacun contient
async function plExporter(p) {
  const ids = plSyllabes(p).filter(id => CLIPS[id]), fichiers = [], lignes = ["fichier;identifiant;syllabe;description;origine;debut;fin"];
  const ext = b => EXT[(b.type || "audio/webm").split(";")[0]] || "webm";
  for (const id of ids) {
    const c = CLIPS[id], b = c.cut, nom = id + "." + ext(b);
    fichiers.push({ nom, octets: new Uint8Array(await b.arrayBuffer()) });
    // L'enregistrement d'origine (avant rognage et conversion) part aussi, dans origine/ : c'est lui qui permet de vérifier
    // qu'aucune étape de l'application n'abîme le son, et de refaire le passage gardé (debut et fin, en secondes).
    let origine = "";
    if (c.orig && c.orig !== b) { origine = "origine/" + id + "." + ext(c.orig); fichiers.push({ nom: origine, octets: new Uint8Array(await c.orig.arrayBuffer()) }); }
    lignes.push([nom, id, BY_ID[id].ar, BY_ID[id].fr, origine, c.a != null ? c.a : "", c.b != null ? c.b : ""].join(";"));
  }
  fichiers.push({ nom: "liste.csv", octets: new TextEncoder().encode("\ufeff" + lignes.join("\n") + "\n") });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(plZip(fichiers)); a.download = "mufrad-" + p.id + "-voix.zip";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
// --- Lecture guidée : une syllabe à la fois, dans l'ordre du livre — la voir, l'entendre, la lire à voix haute, la valider.
// La boucle des leçons de l'alphabet appliquée à la planche : un seul bouton pour avancer, un feedback sonore, la
// progression est gardée (S.plLu, puis S.lu pour la planche terminée). Une syllabe sans voix reste muette : l'élève
// la lit à voix haute, puis s'auto-évalue — rien n'est enregistré ni envoyé (même choix que la grille libre).
function viewPlancheGuide(p) {
  const ids = plSyllabes(p), lues = plLues(p), id = pl.choisi;
  const entete = `<div class="row between"><h2>${AR(p.ar)}</h2><a class="btn small ghost" href="#lire">‹ Leçons</a></div>`;
  if (!id) return `${entete}<div class="pl-guide"><p class="pl-score">${lues} / ${ids.length}</p>
    <p><b>Planche lue.</b> ${ids.length} syllabes, lues à voix haute et validées une par une.</p>
    <div class="pl-actions"><button class="btn" data-act="g-pl-quiz">✎ Je m'exerce</button>${plSuivante(p) ? `<button class="btn ghost" data-act="g-pl-g-open" data-id="${plSuivante(p).id}">Planche suivante ›</button>` : ""}</div>
    <p class="muted"><button class="linkbtn" data-act="g-pl-g-libre">Voir la planche entière</button></p></div>`;
  const e = BY_ID[id], enCours = pl.rec && pl.rec.id === id;
  return `${entete}<p class="muted">Syllabe ${lues + 1} / ${ids.length} · ${lues === 1 ? "1 lue" : lues + " lues"}</p>
    <div class="pl-guide"><p class="pl-signe">${AR(e.ar)}</p><p class="muted">${esc(e.fr)}</p>
      <div class="pl-pied">
        <button class="btn small ghost" data-act="g-pl-modele" ${AUDIO[id] ? "" : "disabled"} aria-label="Écouter le modèle">${ICON_SPEAK} Modèle</button>
        ${canRecord() ? `<button class="btn small ${enCours ? "bad" : ""}" data-act="g-pl-rec" aria-label="${enCours ? "Arrêter" : "M'enregistrer"}">${enCours ? "■ Arrêter" : ICON_MIC + " À moi"}</button>` : ""}
        ${pl.moi[id] && !enCours ? `<button class="btn small ghost" data-act="g-pl-moi" aria-label="Réécouter mon essai">${ICON_SPEAK} Ma voix</button>` : ""}
      </div>
      ${AUDIO[id] ? "" : `<p class="muted">Cette syllabe n'a pas encore de voix : lisez-la à voix haute.</p>`}
      <div class="pl-guide-suivant">
        <button class="btn" data-act="g-pl-g-lu">Je l'ai lue ✓</button>
        <button class="btn ghost" data-act="g-pl-g-rev">À revoir</button>
      </div>
      ${pl.msg ? `<p role="status"><b>${esc(pl.msg)}</b></p>` : ""}
      <p class="muted"><button class="linkbtn" data-act="g-pl-g-libre">Voir la planche entière</button></p>
    </div>`;
}
// La planche écrite suivante dans l'ordre du livre, s'il en reste une
const plSuivante = p => PLANCHES.find(x => x.lecon > p.lecon) || null;

// --- Écrans d'explication avant la planche : un signe par écran, en très grand, avec son nom arabe, une phrase courte,
// et la même lettre avec chaque signe (on touche pour entendre ; sans voix, la case reste muette). Vus une fois, ils ne
// reviennent plus d'eux-mêmes : le bouton en haut de la planche les rouvre.
function viewPlancheIntro(p) {
  const k = pl.intro, e = p.intro[k], dernier = k === p.intro.length - 1;
  const cases = e.ids.map(id => `<button class="pl-case ${id === e.on ? "on" : ""} ${AUDIO[id] ? "" : "muette"}" data-act="g-pl-i-son" data-id="${id}" aria-label="${esc(BY_ID[id].fr)}">${AR(BY_ID[id].ar)}</button>`).join("");
  const points = p.intro.map((_, i) => `<i class="${i === k ? "on" : ""}"></i>`).join("");
  return `<div class="row between"><h2>${AR(LECONS_LIVRE.find(l => l.n === p.lecon).ar)}</h2><button class="btn small ghost" data-act="g-pl-i-fin">Planche ›</button></div>
    <div class="pl-intro">${e.nom ? `<p class="pl-signe">${AR(BY_ID[e.on].ar)}</p>` : ""}${e.nom ? `<p class="pl-nom">${AR(e.nom)}</p>` : ""}
    <div class="pl-grille pl-choix" dir="rtl" style="grid-template-columns: repeat(${e.ids.length}, minmax(0, 1fr))">${cases}</div>
    <p class="pl-phrase">${esc(e.fr).replace(/([\u0600-\u06FF]+)/g, m => AR(m))}</p>
    <div class="pl-points" aria-hidden="true">${points}</div>
    <div class="pl-nav">${k > 0 ? `<button class="btn ghost pl-prec" data-act="g-pl-i-prec" aria-label="Écran précédent">‹</button>` : ""}
      <button class="btn" data-act="${dernier ? "g-pl-i-fin" : "g-pl-i-suiv"}">${dernier ? "Planche ›" : "Suivant ›"}</button></div></div>`;
}

// --- « Je m'exerce » : on entend une syllabe, on la reconnaît parmi les trois voyelles de la même lettre.
// Seules les syllabes qui ont une voix sont posées (jamais de voix de synthèse). Rien n'est noté ni envoyé.
const PL_QUESTIONS = 5;
// Les trois syllabes de la lettre de la syllabe donnée (elles se suivent dans la planche : a, i, u)
const plTrio = (p, id) => { const ids = plSyllabes(p), i = ids.indexOf(id) - ids.indexOf(id) % 3; return ids.slice(i, i + 3); };
function plQuizStart(p) {
  const avec = plSyllabes(p).filter(id => AUDIO[id]);
  // Mélange simple, puis une seule syllabe par lettre tant que c'est possible
  for (let i = avec.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [avec[i], avec[j]] = [avec[j], avec[i]]; }
  const vues = new Set(), choisies = [];
  avec.forEach(id => { const t = plTrio(p, id)[0]; if (!vues.has(t)) { vues.add(t); choisies.push(id); } });
  avec.forEach(id => { if (!choisies.includes(id)) choisies.push(id); });
  pl.quiz = { cibles: choisies.slice(0, PL_QUESTIONS), i: 0, juste: 0, repondu: null };
  plQuizDire();
}
// Fait entendre la syllabe de la question en cours
function plQuizDire() { const q = pl.quiz; if (q && q.cibles[q.i] && AUDIO[q.cibles[q.i]]) speak(q.cibles[q.i], "planche"); }
function viewPlancheQuiz(p) {
  const q = pl.quiz, fin = q.i >= q.cibles.length;
  const entete = `<div class="row between"><h2>${AR(p.ar)}</h2><button class="btn small ghost" data-act="g-pl-q-fin">‹ Planche</button></div>`;
  if (fin) return `${entete}<div class="pl-quiz"><p class="pl-score">${q.juste} / ${q.cibles.length}</p>
    <div class="pl-actions"><button class="btn" data-act="g-pl-quiz">↺ Recommencer</button></div></div>`;
  const cible = q.cibles[q.i];
  const choix = plTrio(p, cible).map(id => {
    const etat = q.repondu ? (id === cible ? "bon" : id === q.repondu ? "faux" : "") : "";
    return `<button class="pl-case ${etat}" data-act="g-pl-q-choix" data-id="${id}" ${q.repondu ? "disabled" : ""} aria-label="${esc(BY_ID[id].fr)}">${AR(BY_ID[id].ar)}</button>`;
  }).join("");
  return `${entete}<div class="pl-quiz"><p class="muted">${q.i + 1} / ${q.cibles.length}</p>
    <button class="btn pl-ecoute" data-act="g-pl-q-ecoute" aria-label="Réécouter">${ICON_SPEAK}</button>
    <div class="pl-grille pl-choix ${p.forme || ""}" dir="rtl">${choix}</div>
    ${q.repondu ? `<div class="pl-actions"><button class="btn" data-act="g-pl-q-suite">Suivant ›</button></div>` : ""}</div>`;
}

// Fait entendre la syllabe mise en avant sur l'écran d'explication en cours, si elle a une voix
function plIntroDire(p) { const e = p && p.intro && p.intro[pl.intro]; if (e && AUDIO[e.on]) speak(e.on, "planche"); }
const plJouer = url => jouerUrl(url);   // même lecteur que le reste de l'appli : il suit le réglage du volume (js/app.js)
// Gestes de la planche (appelés par gramClick, js/grammaire.js)
function plClick(act, el) {
  switch (act) {
    case "g-pl-open": {
      // L'explication s'ouvre d'elle-même la première fois seulement
      const p = PLANCHES.find(x => x.id === el.dataset.id), vue = S.plIntro && S.plIntro[el.dataset.id];
      pl = { id: el.dataset.id, choisi: null, moi: {}, rec: null, msg: "", quiz: null, intro: p && p.intro && !vue ? 0 : null };
      if (pl.intro === 0) plIntroDire(p);
      location.hash = "#planche"; break;
    }
    // Écrans d'explication
    // Panneau des 28 lettres (js/app.js). Le changement d'adresse referme tout panneau : on l'ouvre donc juste après.
    case "g-pl-alpha": location.hash = "#accueil"; setTimeout(() => { sheet = "alphabet"; render(); }, 0); break;
    // Leçon 2 : la case touchée se montre en grand en bas de l'écran ; la toucher de nouveau la referme
    case "g-pl-gr": grChoisi = grChoisi === el.dataset.id ? null : el.dataset.id; break;
    case "g-pl-intro": pl.intro = 0; plIntroDire(PLANCHES.find(x => x.id === pl.id)); break;
    case "g-pl-i-son": if (AUDIO[el.dataset.id]) speak(el.dataset.id, "planche"); break;
    case "g-pl-i-suiv": pl.intro++; plIntroDire(PLANCHES.find(x => x.id === pl.id)); break;
    case "g-pl-i-prec": pl.intro--; plIntroDire(PLANCHES.find(x => x.id === pl.id)); break;
    case "g-pl-i-fin": pl.intro = null; S.plIntro = S.plIntro || {}; S.plIntro[pl.id] = 1; saveState(); break;
    // Lecture guidée : la planche s'ouvre à sa première syllabe non lue, et le modèle s'entend tout seul
    case "g-pl-g-open": {
      const p = PLANCHES.find(x => x.id === el.dataset.id);
      pl = { id: el.dataset.id, guide: true, choisi: plSyllabes(p).find(x => !(S.plLu && S.plLu[x])) || null, moi: {}, rec: null, msg: "" };
      if (pl.choisi && AUDIO[pl.choisi]) speak(pl.choisi, "planche");
      location.hash = "#planche"; break;
    }
    // « Je l'ai lue » : la syllabe est validée (S.plLu), la suivante s'affiche et son modèle s'entend ;
    // la dernière validée termine la planche (S.lu, clé réservée à cet emploi dans js/app.js)
    case "g-pl-g-lu": {
      const p = PLANCHES.find(x => x.id === pl.id);
      S.plLu = S.plLu || {}; S.plLu[pl.choisi] = 1;
      const suivante = plSyllabes(p).find(x => !S.plLu[x]);
      if (!suivante) { S.lu = S.lu || {}; S.lu[p.id] = true; }
      pl.choisi = suivante || null; pl.msg = "";
      if (suivante && AUDIO[suivante]) speak(suivante, "planche");
      sfx("ok"); saveState();
      break;
    }
    // « À revoir » : on reste sur la même syllabe, le modèle est rejoué
    case "g-pl-g-rev":
      pl.msg = AUDIO[pl.choisi] ? "Écoutez le modèle, puis relisez-la à voix haute." : "Relisez-la à voix haute, puis validez.";
      if (AUDIO[pl.choisi]) speak(pl.choisi, "planche");
      break;
    // Retour à la grille libre, avec toutes les cases
    case "g-pl-g-libre": pl.guide = false; break;
    // Écouter et choisir
    case "g-pl-quiz": plQuizStart(PLANCHES.find(x => x.id === pl.id)); break;
    case "g-pl-q-ecoute": plQuizDire(); break;
    case "g-pl-q-choix": {
      const q = pl.quiz; if (q.repondu) break;
      q.repondu = el.dataset.id;
      if (q.repondu === q.cibles[q.i]) { q.juste++; sfx("ok"); } else sfx("ko");
      break;
    }
    case "g-pl-q-suite": pl.quiz.i++; pl.quiz.repondu = null; plQuizDire(); break;
    case "g-pl-q-fin": pl.quiz = null; break;
    case "g-pl-case":
      if (pl.rec) break;                              // pas de changement de case pendant qu'on s'enregistre
      pl.choisi = el.dataset.id; pl.msg = "";
      if (AUDIO[pl.choisi]) { speak(pl.choisi, "planche"); S.plVu = S.plVu || {}; S.plVu[pl.choisi] = 1; saveState(); }
      break;
    case "g-pl-modele": if (AUDIO[pl.choisi]) speak(pl.choisi, "planche"); break;
    case "g-pl-rec": plEnregistrer(); return false;   // l'écran est redessiné quand le micro a répondu
    case "g-pl-moi": plJouer(pl.moi[pl.choisi]); break;
    // Mon enregistrement de la syllabe choisie : le refaire (écran guidé, sur cette seule syllabe) ou l'enlever de l'appareil
    case "g-pl-refaire": startGuide([pl.choisi], "#planche"); return false;
    case "g-pl-suppr": deleteClip(pl.choisi); break;
    case "g-pl-export": plExporter(PLANCHES.find(x => x.id === pl.id)); return false;
    case "g-pl-guide": { const p = PLANCHES.find(x => x.id === pl.id); startGuide(plSyllabes(p).filter(id => !voicesFor(id).length), "#planche"); return false; }
  }
  return true;
}
