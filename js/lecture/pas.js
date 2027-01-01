"use strict";
/* Mufrad — Lire l'arabe : les pas de lecture (#pas).
   Chaque leçon est découpée en petits pas d'une à deux minutes, que la séance du jour pioche dans l'ordre :
   - une leçon qui a sa planche de syllabes (js/lecture/planche-NN.js) : l'explication du signe, puis quelques lettres
     à la fois, puis deux mélanges ;
   - une leçon qui n'a que ses pages du livre (js/lecture/graphies.js) : trois rangées d'un tableau, ou trois lignes ;
   - une leçon d'après le livre (js/lecture/regles.js) : une règle par pas, puis les mots à lire.
   Un pas de syllabes se fait en deux temps. D'abord la voix enregistrée : on touche chaque syllabe, on écoute, on répète.
   Puis l'exercice, sans la voix : chaque syllabe vient seule, on la lit, on dit soi-même « Bien lu » ou « À revoir ».
   Sur « À revoir », la voix enregistrée revient, et la syllabe repasse une fois à la fin.
   Sans enregistrement réel, le pas se passe de son (jamais de voix de synthèse) : la description de la syllabe s'affiche.
   Le micro est facultatif : l'essai se réécoute, et il passe par lectureCorriger (js/lecture/correction.js), qui jugera
   chaque phonème quand le modèle existera.

   Progression, dans S.lec :
     pas : { identifiant du pas -> date où il a été fait }
     el  : { identifiant de la syllabe -> { e : écoutes de la voix, b : « Bien lu », r : « À revoir » } }
   Les résultats du modèle s'ajouteront dans el (une case de plus par syllabe), sans rien changer à ce qui est gardé.
   Statistiques : « lecture_essai » pour chaque syllabe jugée, « lecture_pas » pour chaque pas terminé. */

// L'ordre du parcours, par identifiant de leçon (1 à 17 : le livre ; 18 à 26 : les règles ajoutées).
// Ce n'est pas l'ordre du livre : chaque notion vient quand tout ce qu'elle suppose a déjà été vu.
//   25 (deux temps pour une longue) suit les voyelles longues (7, 8) et précède leur lecture (9) ;
//   19 (ة, ت, ى) suit le sukūn (10, 11) ; 21 (shadda avec tanwin) suit la shadda (12) ;
//   18 (lām solaire, qui double la lettre suivante) suit la lecture des shadda (13) ;
//   26 (quatre et six temps) suit la shadda et le sukūn, et précède la leçon 16 qui les mêle au madd ;
//   3 (les lettres qui ouvrent les sourates) vient après 26 : leurs noms se tiennent deux ou six temps ;
//   17 clôt le livre, puis viennent la hamza, la rencontre de deux sukūn, l'arrêt et les sons proches.
const LEC_ORDRE = [1, 2, 4, 5, 6, 7, 8, 25, 9, 10, 11, 19, 12, 21, 13, 18, 14, 15, 26, 16, 3, 17, 20, 22, 23, 24];
// Les leçons de lecture dans cet ordre. « rang » est le numéro montré à l'élève ; « n » reste l'identifiant (clé de la progression).
let LEC_LECONS = null;
function lecLecons() {
  if (LEC_LECONS) return LEC_LECONS;
  const toutes = LECONS_LIVRE.concat(typeof REGLES_LECTURE === "undefined" ? [] : REGLES_LECTURE);
  const place = l => { const i = LEC_ORDRE.indexOf(l.n); return i < 0 ? LEC_ORDRE.length + l.n : i; };   // une leçon oubliée va à la fin
  LEC_LECONS = toutes.slice().sort((a, b) => place(a) - place(b));
  LEC_LECONS.forEach((l, i) => { l.rang = i + 1; });
  return LEC_LECONS;
}
// Les chapitres du sommaire (page « Lire l'arabe ») : les leçons de LEC_ORDRE regroupées, sans changer leur ordre.
// « signe » : ce qu'on y apprend, montré en arabe à côté du nom du chapitre.
const LEC_CHAPITRES = [
  { fr: "Les lettres", signe: "ا ب ت", lecons: [1] },
  { fr: "Les lettres attachées", signe: "ـبـ", lecons: [2] },
  { fr: "Les voyelles brèves", signe: "بَ بِ بُ", lecons: [4] },
  { fr: "Les voyelles doublées", signe: "بً بٍ بٌ", lecons: [5, 6] },
  { fr: "Les voyelles longues", signe: "بَا بُو بِي", lecons: [7, 8, 25, 9] },
  { fr: "La lettre sans voyelle", signe: "أَبْ", lecons: [10, 11, 19] },
  { fr: "La lettre doublée", signe: "أَبَّ", lecons: [12, 21, 13] },
  { fr: "Le lām de l'article", signe: "ال", lecons: [18, 14, 15] },
  { fr: "Les longues tenues", signe: "الٓمٓ", lecons: [26, 16, 3] },
  { fr: "Les dernières règles", signe: "ٱقْرَأْ", lecons: [17, 20, 22, 23, 24] },
];
const lecChapDe = n => { const i = LEC_CHAPITRES.findIndex(c => c.lecons.includes(n)); return i < 0 ? null : i; };
const lecRang = n => (lecLecons().find(l => l.n === n) || { rang: n }).rang;

// --- Le découpage. Les identifiants sont stables : ils servent de clé à la progression.
function lecPasPlanche(p, l, pas) {
  const lettres = p.lettres.map(c => LETTERS.find(x => x.ar === c));
  const syl = ls => ls.flatMap(x => p.signes.map(s => plId(p, x, s)));
  if (p.intro) pas.push({ id: p.id + "-intro", lecon: l.n, type: "intro", pl: p.id });
  // Quatre lettres au plus par pas, sans couper un groupe de lettres qui sortent du même endroit
  const morceaux = []; let i = 0;
  (p.groupes || [[null, lettres.length]]).forEach(([m, n]) => {
    const gr = lettres.slice(i, i + n); i += n;
    for (let d = 0; d < gr.length; d += 4) morceaux.push({ m, ls: gr.slice(d, d + 4) });
  });
  // Une lettre seule rejoint le pas suivant
  for (let k = 0; k < morceaux.length - 1; k++) if (morceaux[k].ls.length === 1 && morceaux[k + 1].ls.length < 4) {
    morceaux[k + 1] = { m: null, ls: morceaux[k].ls.concat(morceaux[k + 1].ls) }; morceaux.splice(k, 1); k--;
  }
  morceaux.forEach((mo, k) => pas.push({ id: p.id + "-" + k, lecon: l.n, type: "syl", pl: p.id, m: mo.m, ids: syl(mo.ls) }));
  // Deux mélanges : une syllabe sur sept (ou sur quatre), prises à travers toute la planche
  const ids = plSyllabes(p), ecart = Math.max(2, Math.round(ids.length / 12));
  [1, ecart - 2].forEach((k, j) => pas.push({ id: p.id + "-m" + (j + 1), lecon: l.n, type: "syl", pl: p.id, melange: true,
    ids: ids.filter((_, n) => n % ecart === k) }));
}
function lecPasGraphies(g, l, pas) {
  let lignes = null;   // pas en cours, fait de lignes sans traits d'une même page
  g.blocs.forEach((bl, b) => {
    if (bl.lignes) {
      if (!lignes || lignes.page !== bl.page || lignes.parts.length >= 3) { lignes = { id: `g${l.n}-b${b}`, lecon: l.n, type: "gr", page: bl.page, parts: [] }; pas.push(lignes); }
      lignes.parts.push([b, 0, bl.cases.length]); return;
    }
    lignes = null;
    // Un tableau : trois rangées par pas ; une dernière rangée seule rejoint le pas d'avant
    const coupes = [0]; let larg = 0;
    bl.cases.forEach((c, i) => { larg += (c[3] || "").includes("l2") ? 2 : 1; if (larg >= 3 * bl.cols && i < bl.cases.length - 1) { coupes.push(i + 1); larg = 0; } });
    if (coupes.length > 1 && larg <= bl.cols) coupes.pop();
    coupes.forEach((de, t) => pas.push({ id: `g${l.n}-b${b}-${t}`, lecon: l.n, type: "gr", page: bl.page,
      parts: [[b, de, coupes[t + 1] || bl.cases.length]], fin: t === coupes.length - 1 }));
  });
}
let LEC_PAS = null;
function lecPas() {
  if (LEC_PAS) return LEC_PAS;
  const pas = [];
  lecLecons().forEach(l => {
    const debut = pas.length, p = PLANCHES.find(x => x.lecon === l.n);
    if (p) lecPasPlanche(p, l, pas);
    else if (GRAPHIES[l.n]) lecPasGraphies(GRAPHIES[l.n], l, pas);
    else if (l.regles) {
      l.regles.forEach((_, r) => pas.push({ id: `r${l.n}-${r}`, lecon: l.n, type: "regle", r }));
      pas.push({ id: `r${l.n}-mots`, lecon: l.n, type: "mots" });
    }
    pas.slice(debut).forEach((x, k) => { x.k = k + 1; x.sur = pas.length - debut; });
  });
  return LEC_PAS = pas;
}
const lecPasDe = n => lecPas().filter(x => x.lecon === n);

// --- La progression
function lecEtat() {
  if (!S.lec) S.lec = {};
  S.lec.pas = S.lec.pas || {}; S.lec.el = S.lec.el || {};
  return S.lec;
}
const lecEl = id => { const el = lecEtat().el; return el[id] || (el[id] = { e: 0, b: 0, r: 0 }); };
// Fait : noté comme tel, ou déjà couvert par la planche d'avant (explication vue, syllabes toutes écoutées)
function lecFait(x) {
  if (S.lec && S.lec.pas && S.lec.pas[x.id]) return true;
  if (x.type === "intro") return Boolean(S.plIntro && S.plIntro[x.pl]);
  return x.type === "syl" && !x.melange && Boolean(S.plVu) && x.ids.every(id => S.plVu[id]);
}
// Ce que l'élève peut déjà déchiffrer : des mots du livre dont chaque lettre et chaque signe ont été vus dans une leçon finie.
// Un alif, un wāw ou un yā' sans signe au milieu d'un mot allonge la voyelle d'avant : ces mots attendent la leçon des voyelles
// longues (8), même si chacune de leurs lettres est connue. L'alif qui porte un tanwīn (ـًا) n'allonge rien.
// Les mots des leçons de lecture à venir passent d'abord (ils sont neufs), puis ceux des leçons faites, la dernière en tête.
// Le choix tourne avec la progression. Aucun son : ces mots se regardent.
const LEC_LECTURES = [6, 9, 11, 13, 14, 15, 16, 17];
function lecLisibles(max = 3) {
  const faite = n => { const ps = lecPasDe(n); return ps.length > 0 && ps.every(lecFait); };
  const cases = n => GRAPHIES[n] ? GRAPHIES[n].blocs.flatMap(bl => bl.cases) : [];
  const connus = new Set();
  Object.keys(GRAPHIES).forEach(n => { if (faite(+n)) cases(+n).forEach(c => { for (const ch of c[0]) connus.add(ch); }); });
  if (!connus.size) return [];
  const longue = t => /[\u064E-\u0650\u0651][اوىي](?![\u064B-\u0652\u0670])/.test(t);
  const lisible = c => (faite(8) || !longue(c[0])) && !(c[3] || "").includes("libre") && !/[~ ]/.test(c[0]) && grBases(c[0]).length >= 3
    && grBases(c[0]).every(l => /[\u0621-\u064A\u0671]/.test(l)) && GR_SIGNE.test(c[0]) && [...c[0]].every(ch => connus.has(ch));
  const ordre = LEC_ORDRE.filter(n => LEC_LECTURES.includes(n));
  const vus = new Set(), pris = c => !vus.has(c[0]) && Boolean(vus.add(c[0]));
  let choix = ordre.filter(n => !faite(n)).flatMap(n => cases(n).filter(lisible)).filter(pris);
  if (choix.length < max) choix = choix.concat(ordre.filter(faite).reverse().flatMap(n => cases(n).filter(lisible)).filter(pris));
  if (choix.length <= max) return choix;
  const de = lecPas().filter(lecFait).length * max % choix.length;
  return choix.concat(choix).slice(de, de + max);
}
const lecSuivant = () => lecPas().find(x => !lecFait(x)) || null;
// La séance ne propose la lecture qu'une fois les 28 lettres vues
const LEC_ALPHABET = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي";
const lecPret = () => [...LEC_ALPHABET].every(c => { const l = LETTERS.find(y => y.ar === c); return !l || isSeen(l); });
// Ce que la séance annonce pour un pas
const lecTitre = x => `leçon ${lecRang(x.lecon)}, étape ${x.k} sur ${x.sur}`;

// --- L'écran d'un pas
let lp = null;   // pas ouvert : { id, seance, t : départ, phase, k : écran de l'explication, choisi, vu, file, i, revoir, repris, moi, rec, msg, res }
// Les étapes d'un chapitre, à la suite : un chapitre se parcourt d'un trait, sans choisir de leçon
const lecPasChap = c => LEC_CHAPITRES[c].lecons.flatMap(lecPasDe);
function lecOuvrir(id, seance) {
  const x = lecPas().find(y => y.id === id); if (!x) return;
  lp = { id, seance: Boolean(seance), t: Date.now(), te: Date.now(), phase: "voir", k: 0, choisi: null, vu: {}, file: [], i: 0,
    revoir: null, repris: {}, moi: {}, rec: null, msg: "", res: null, liste: false };
  if (x.type === "intro") lecIntroDire(x);
  location.hash = "#pas";
}
function lecIntroDire(x) { const p = PLANCHES.find(y => y.id === x.pl), e = p && p.intro[lp.k]; if (e && AUDIO[e.on]) speak(e.on, "planche"); }
// Ordre de l'exercice : les mêmes syllabes, dans un autre ordre que celui de la planche (toujours le même pour un pas)
function lecOrdre(ids) {
  const n = ids.length, pgcd = (a, b) => b ? pgcd(b, a % b) : a;
  let m = 5; while (n > 1 && pgcd(m, n) !== 1) m++;
  return ids.map((_, i) => ids[(i * m + 1) % n]);
}
const lecVerdict = () => `<div class="lp-verdict"><button class="btn ghost" data-act="g-pl-p-non">À revoir</button><button class="btn" data-act="g-pl-p-oui">Bien lu</button></div>`;
// Le résultat du modèle, phonème par phonème (quand il existera)
const lecResultat = r => r && r.dispo ? `<p class="lp-phonemes" dir="rtl">${r.phonemes.map(f => `<i class="${f.juste ? "bon" : "faux"}">${esc(f.p)}</i>`).join("")}</p>` : "";

function lecVueIntro(x) {
  const p = PLANCHES.find(y => y.id === x.pl), e = p.intro[lp.k], dernier = lp.k === p.intro.length - 1;
  const cases = e.ids.map(id => `<button class="pl-case ${id === e.on ? "on" : ""} ${AUDIO[id] ? "" : "muette"}" data-act="g-pl-p-son" data-id="${id}" aria-label="${esc(BY_ID[id].fr)}">${AR(BY_ID[id].ar)}</button>`).join("");
  return `<div class="pl-intro">${e.nom ? `<p class="pl-signe">${AR(BY_ID[e.on].ar)}</p><p class="pl-nom">${AR(e.nom)}</p>` : ""}
    <div class="pl-grille pl-choix" dir="rtl" style="grid-template-columns: repeat(${e.ids.length}, minmax(0, 1fr))">${cases}</div>
    <p class="pl-phrase">${esc(e.fr).replace(/([\u0600-\u06FF]+)/g, m => AR(m))}</p></div>
    <div class="lp-bas"><div class="pl-points" aria-hidden="true">${p.intro.map((_, i) => `<i class="${i === lp.k ? "on" : ""}"></i>`).join("")}</div>
    <div class="pl-nav">${lp.k > 0 ? `<button class="btn ghost pl-prec" data-act="g-pl-p-prec" aria-label="Écran précédent">‹</button>` : ""}
      <button class="btn" data-act="${dernier ? "g-pl-p-fini" : "g-pl-p-suiv"}">${dernier ? "Compris ›" : "Suivant ›"}</button></div></div>`;
}
function lecVueSyllabes(x) {
  const p = PLANCHES.find(y => y.id === x.pl), voix = x.ids.some(id => AUDIO[id]);
  const grand = id => `<div class="lp-grand">${AR(BY_ID[id].ar)}</div>`;
  if (lp.phase === "voir") {
    const id = lp.choisi, toutes = x.ids.every(i => lp.vu[i]);
    return `${x.m ? `<h3 class="pl-groupe">${AR(makhrajById(x.m).ar)}</h3>` : ""}
      <div class="pl-grille ${p.forme || ""}" dir="rtl">${x.ids.map(i => `<button class="pl-case ${id === i ? "on" : ""} ${AUDIO[i] ? "" : "muette"}" data-act="g-pl-p-case" data-id="${i}" aria-label="${esc(BY_ID[i].fr)}">${AR(BY_ID[i].ar)}</button>`).join("")}</div>
      ${id ? `${grand(id)}<p class="muted lp-dit">${esc(BY_ID[id].fr)}</p>`
        : `<p class="muted">${voix ? "Touchez chaque syllabe, écoutez, puis répétez." : "Ces syllabes n'ont pas encore de voix. Touchez-en une pour voir comment elle se lit."}</p>`}
      <div class="lp-bas"><button class="btn ${toutes ? "" : "ghost"}" data-act="g-pl-p-lire">Je lis seul ›</button></div>`;
  }
  const id = lp.file[lp.i];
  // Après « À revoir » : la voix enregistrée revient (ou, sans voix, la description)
  if (lp.revoir) return `<p class="muted">${AUDIO[id] ? "Écoutez, répétez, puis continuez." : "Voici comment elle se lit."}</p>${grand(id)}
    <p class="muted lp-dit">${esc(BY_ID[id].fr)}</p>
    <div class="lp-bas">${AUDIO[id] ? `<button class="btn ghost" data-act="g-pl-p-modele">${ICON_SPEAK} Réécouter</button>` : ""}
      <button class="btn" data-act="g-pl-p-suite">Suivant ›</button></div>`;
  const enCours = Boolean(lp.rec);
  return `<p class="muted">Lisez à voix haute · ${lp.i + 1} / ${lp.file.length}</p>${grand(id)}${lecResultat(lp.res)}
    ${canRecord() ? `<div class="lp-micro"><button class="btn small ${enCours ? "bad" : "ghost"}" data-act="g-pl-p-rec" aria-label="${enCours ? "Arrêter" : "M'enregistrer"}">${enCours ? "■ Arrêter" : ICON_MIC + " M'enregistrer"}</button>
      ${lp.moi[id] && !enCours ? `<button class="btn small ghost" data-act="g-pl-p-moi" aria-label="Réécouter mon essai">${ICON_SPEAK} Ma voix</button>` : ""}</div>` : ""}
    ${lp.msg ? `<p role="status"><b>${esc(lp.msg)}</b></p>` : ""}
    <div class="lp-bas">${lecVerdict()}</div>`;
}
function lecVueGraphies(x) {
  const g = GRAPHIES[x.lecon];
  const partie = ([b, de, a]) => { const bl = g.blocs[b];
    return `<div class="gr-page${bl.lignes ? " gr-lignes" : ""}" dir="rtl" style="grid-template-columns: ${bl.colonnes || `repeat(${bl.cols}, minmax(0, 1fr))`}">${bl.cases.slice(de, a).map((c, i) => grCase(c, b + "-" + (de + i), lp.choisi, "g-pl-p-gr")).join("")}${x.fin ? grLegende(bl) : ""}</div>`; };
  const pages = x.parts.map(partie).join(""), bl = g.blocs[x.parts[0][0]];
  const [b, i] = (lp.choisi || "").split("-"), choix = lp.choisi && g.blocs[+b].cases[+i];
  return `${bl.lignes ? `<div class="gr-feuille">${pages}</div>` : pages}
    ${x.fin && bl.legende ? `<div class="gr-legende" dir="rtl">${grFamilles(GR_FAMILLES.slice(bl.cases.length % bl.cols ? 2 : 0))}</div>` : ""}
    ${choix ? `<div class="lp-zoom"><div class="gr-case gr-grand ${choix[3] || ""}">${grMot(choix)}</div></div>`
      : `<p class="muted">Lisez chaque case à voix haute. Touchez-en une pour l'agrandir.</p>`}
    <div class="lp-bas">${lecVerdict()}</div>`;
}
function lecVueRegle(x, l) {
  // Le rythme d'une règle : un point par temps, allumés un à un (ce que la voix ferait entendre)
  const ry = x.type === "regle" && l.rythmes && l.rythmes[x.r];
  const rythme = ry ? `<div class="lp-rythme" dir="rtl">${ry.map(([ar, n]) => `<div class="lp-temps">${AR(ar)}<span aria-hidden="true">${
    Array.from({ length: n }, (_, k) => `<i style="animation-duration:${(n + 3) * 0.5}s;animation-delay:${k * 0.5}s"></i>`).join("")}</span><small dir="ltr">${n} temps</small></div>`).join("")}</div>` : "";
  if (x.type === "regle") return `<p class="lp-regle${ry ? " avec" : ""}">${lecRegleFr(l.regles[x.r])}</p>${rythme}
    <div class="lp-bas"><button class="btn" data-act="g-pl-p-fini">Compris ›</button></div>`;
  const vu = lp.choisi == null ? null : l.ex[+lp.choisi];
  return `<div class="lp-liste" dir="rtl">${l.ex.map(([ar], i) => `<button class="lp-mot ${lp.vu[i] ? "vu" : ""} ${String(i) === lp.choisi ? "on" : ""}" data-act="g-pl-p-mot" data-id="${i}">${AR(ar)}</button>`).join("")}</div>
    <p class="muted lp-dit">${vu ? `<b>${esc(vu[1])}</b> · ${esc(vu[2])}` : "Lisez chaque mot à voix haute, puis touchez-le pour vérifier."}</p>
    <div class="lp-bas">${lecVerdict()}</div>`;
}
function viewPas() {
  const x = lp && lecPas().find(y => y.id === lp.id);
  if (!x) return `<p><a class="btn" href="#lire">Retour aux leçons de lecture</a></p>`;
  const l = lecLecons().find(y => y.n === x.lecon);
  const c = lecChapDe(x.lecon), tous = lecPasChap(c), ou = `Étape ${tous.indexOf(x) + 1} sur ${tous.length}`;
  const corps = lp.liste && !lp.seance ? lecVueEtapes(x, c) : x.type === "intro" ? lecVueIntro(x) : x.type === "syl" ? lecVueSyllabes(x) : x.type === "gr" ? lecVueGraphies(x) : lecVueRegle(x, l);
  // Le compteur ouvre la liste des étapes du chapitre ; en séance, il reste un simple repère
  return `<div class="lp lp-${x.type}"><div class="lp-tete"><div><h2>${esc(LEC_CHAPITRES[c].fr)}</h2>
    ${lp.seance ? `<p class="muted lp-ou">${ou}</p>` : `<button class="lp-ou lp-compteur" data-act="g-pl-p-etapes" aria-expanded="${lp.liste}">${ou}<span class="lp-chevron" aria-hidden="true"></span></button>`}</div>
    ${lp.seance ? `<a class="btn small ghost" href="#accueil">‹ Ma séance</a>` : `<a class="btn small ghost" href="#lire" aria-label="Retour aux chapitres">‹<span class="lire-quoi"> Chapitres</span></a>`}</div>${corps}</div>`;
}
// La liste des étapes du chapitre : une pastille par étape, rangées sous le nom de leur leçon. Celle qu'on touche s'ouvre.
// La page du livre et la planche entière de la leçon en cours se trouvent ici aussi.
function lecVueEtapes(x, c) {
  const ls = lecLecons(); let i = 0;
  const groupes = LEC_CHAPITRES[c].lecons.map(n => {
    const l = ls.find(y => y.n === n), ps = lecPasDe(n);
    return `<section class="lp-groupe"><small>${esc(l.fr)}</small><div class="lp-puces">${ps.map(y => { i++;
      return `<button class="lp-puce${lecFait(y) ? " done" : ""}${y.id === x.id ? " ici" : ""}" data-act="g-pl-p-aller" data-id="${y.id}" aria-label="Étape ${i}${lecFait(y) ? ", faite" : ""}">${i}</button>`; }).join("")}</div></section>`; }).join("");
  const p = PLANCHES.find(y => y.lecon === x.lecon);
  const livre = (GRAPHIES[x.lecon] ? `<a class="lire-livre" href="${x.lecon === 2 ? "#graphies" : "#graphies-" + x.lecon}">${ICON_LIVRE} Page du livre</a>` : "")
    + (p ? `<button class="lire-livre" data-act="g-pl-open" data-id="${p.id}">Toute la planche</button>` : "");
  return `<div class="lp-etapes">${groupes}${livre ? `<div class="lire-liens">${livre}</div>` : ""}</div>
    <div class="lp-bas"><button class="btn" data-act="g-pl-p-etapes">Reprendre l'étape</button></div>`;
}

// --- Les gestes
// Une syllabe jugée : par l'élève (source « eleve ») ou, plus tard, par le modèle (source « modele »)
function lecNoterEssai(id, juste, source, plus) {
  if (typeof noter === "function") noter("lecture_essai", id, { pas: lp.id, source, juste, duree_s: Math.round((Date.now() - lp.te) / 1000), voix: Boolean(AUDIO[id]), ...plus });
}
function lecAvancer(x) {
  lp.i++; lp.te = Date.now(); lp.msg = ""; lp.res = null;
  if (lp.i >= lp.file.length) lecFinir(x, true);
}
// Fin d'un pas. « À revoir » sur un pas entier le laisse à faire : il reviendra. Lancé par la séance, il rend la main à l'accueil.
function lecFinir(x, juste) {
  const seance = lp.seance;
  if (juste) { lecEtat().pas[x.id] = today(); if (x.type === "intro") { S.plIntro = S.plIntro || {}; S.plIntro[x.pl] = 1; } sfx("ok"); }
  if (typeof noter === "function") noter("lecture_pas", x.id, { juste, duree_s: Math.round((Date.now() - lp.t) / 1000), type: x.type,
    voix: x.type === "syl" ? x.ids.some(id => AUDIO[id]) : null, seance });
  saveState();
  if (seance) { lp = null; jourFait("lire"); location.hash = "#accueil"; return; }
  // La suite du chapitre s'enchaîne ; chapitre fini : retour au sommaire
  const suite = juste && lecPasChap(lecChapDe(x.lecon)).find(y => !lecFait(y));
  if (suite) { lecOuvrir(suite.id); return; }
  lp = null; location.hash = "#lire";
}
// S'enregistrer sur la syllabe de l'exercice : un appui démarre, le suivant arrête. L'essai reste en mémoire, il n'est ni gardé
// ni envoyé ; il est confié à lectureCorriger, qui ne répond pour l'instant que « non disponible ».
async function lecEnregistrer() {
  if (lp.rec) { lp.rec.recorder.stop(); return; }
  const id = lp.file[lp.i], ouvert = lp;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream), morceaux = [];
    recorder.ondataavailable = e => morceaux.push(e.data);
    recorder.onstop = async () => {
      stream.getTracks().forEach(t => t.stop());   // on libère le micro
      const essai = new Blob(morceaux, { type: recorder.mimeType || "audio/webm" });
      if (lp === ouvert) { lp.moi[id] = URL.createObjectURL(essai); lp.rec = null; }
      render();
      const r = await lectureCorriger(essai, lecAttendu(id));
      if (lp !== ouvert || lp.file[lp.i] !== id || !r.dispo) return;
      lp.res = r;
      const el = lecEl(id); el.m = el.m || []; el.m.push(r.phonemes.map(f => f.juste ? 1 : 0).join(""));
      lecNoterEssai(id, r.phonemes.every(f => f.juste), "modele", { modele: r.modele, confiance: r.confiance });
      saveState(); render();
    };
    lp.rec = { id, recorder }; lp.msg = ""; recorder.start(); render();
  } catch (e) { lp.rec = null; lp.msg = "Micro refusé ou indisponible."; render(); }
}
// Appelé par plClick (js/lecture.js) pour tous les gestes « g-pl-p-… »
function lecClick(act, el) {
  const x = lp && lecPas().find(y => y.id === lp.id), id = el && el.dataset ? el.dataset.id : null;
  switch (act) {
    // Page « Lire l'arabe »
    // Un chapitre touché lance sa prochaine étape, sans écran entre les deux ; les lettres seules s'apprennent dans l'alphabet.
    // Un chapitre fini n'a plus de suite : il s'ouvre sur la liste de ses étapes, pour revoir celle qu'on veut.
    case "g-pl-p-chap": { const ps = lecPasChap(+el.dataset.c), s = ps.find(y => !lecFait(y));
      if (s) lecOuvrir(s.id); else if (ps.length) { lecOuvrir(ps[0].id); lp.liste = true; } else plClick("g-pl-alpha", el); break; }
    // Une leçon trouvée par la recherche s'ouvre de la même façon
    case "g-pl-p-voir": { const ps = lecPasDe(+el.dataset.n), s = ps.find(y => !lecFait(y)) || ps[0];
      if (s) lecOuvrir(s.id); else plClick("g-pl-alpha", el); break; }
    // Dans une étape : la liste des étapes du chapitre, cachée derrière le compteur
    case "g-pl-p-etapes": if (lp) lp.liste = !lp.liste; break;
    case "g-pl-p-aller": lecOuvrir(el.dataset.id); break;
  }
  if (!x) return true;
  switch (act) {
    // Explication du signe
    case "g-pl-p-son": if (AUDIO[id]) speak(id, "planche"); break;
    case "g-pl-p-suiv": lp.k++; lecIntroDire(x); break;
    case "g-pl-p-prec": lp.k--; lecIntroDire(x); break;
    case "g-pl-p-fini": lecFinir(x, true); break;
    // Premier temps : la voix enregistrée
    case "g-pl-p-case":
      lp.choisi = id; lp.vu[id] = 1; lecEl(id).e++;
      if (AUDIO[id]) { speak(id, "planche"); S.plVu = S.plVu || {}; S.plVu[id] = 1; }
      saveState(); break;
    case "g-pl-p-lire": lp.phase = "lire"; lp.file = lecOrdre(x.ids); lp.i = 0; lp.te = Date.now(); break;
    // Second temps : l'exercice, sans la voix
    case "g-pl-p-oui": case "g-pl-p-non": {
      const oui = act === "g-pl-p-oui";
      if (x.type !== "syl") { lecFinir(x, oui); break; }
      if (lp.rec) break;
      const s = lp.file[lp.i], e = lecEl(s);
      if (oui) e.b++; else e.r++;
      lecNoterEssai(s, oui, "eleve");
      if (oui) { lecAvancer(x); break; }
      lp.revoir = s;
      if (!lp.repris[s]) { lp.repris[s] = 1; lp.file.push(s); }   // elle repasse une fois, à la fin
      if (AUDIO[s]) speak(s, "planche");
      saveState(); break;
    }
    case "g-pl-p-modele": if (AUDIO[lp.file[lp.i]]) speak(lp.file[lp.i], "planche"); break;
    case "g-pl-p-suite": lp.revoir = null; lecAvancer(x); break;
    case "g-pl-p-rec": lecEnregistrer(); return false;   // l'écran est redessiné quand le micro a répondu
    case "g-pl-p-moi": jouerUrl(lp.moi[lp.file[lp.i]]); break;
    // Pages du livre et mots à lire
    case "g-pl-p-gr": lp.choisi = lp.choisi === id ? null : id; break;
    case "g-pl-p-mot": lp.vu[id] = 1; lp.choisi = id; break;
  }
  return true;
}
