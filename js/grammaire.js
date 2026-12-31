"use strict";
/* Mufrad — grammaire : leçons courtes (explication, vers du poème, questions) et leur révision.
   Chargé avant l'application ; les fichiers du dossier js/grammaire/ y inscrivent le contenu.
   Ce fichier n'utilise les outils de l'application (esc, AR, S, schedule…) qu'à l'intérieur de ses fonctions,
   donc après son chargement. La progression est rangée avec celle des mots, dans S.cards :
   une carte par question (identifiant « g… ») et une carte par vers mémorisé (identifiant « n… »). */

const GRAMMAIRE = [];   // chapitres, inscrits par js/grammaire/chapitre-NN.js
const NAZM = [];        // vers du poème, inscrits par js/grammaire/nazm.js, dans l'ordre du texte
const GLOSSAIRE = [];   // termes arabes de la rubrique, inscrits par js/grammaire/glossaire.js
const NATURES_MOTS = { fil: [], harf: [], hors: [] };   // sorte des mots du vocabulaire, inscrite par js/grammaire/natures.js
const SOURCES = [];     // éditions de référence consultables dans l'application, inscrites par js/grammaire/sources.js

let gs = null;          // séance de grammaire en cours (en mémoire seulement)
let gOpen = {};         // encadrés dépliés à la main dans l'onglet : nom -> true ou false
let gTerm = null;       // terme dont la définition est ouverte
let gKnown = null;      // bab pour lequel on demande confirmation de « je connais déjà »
let gSrc = null;        // édition ouverte dans la visionneuse : { id, p (image affichée), zoom }
let gSeen = {};         // termes déjà traduits dans l'écran en cours (on ne répète pas la traduction à chaque ligne)

const NATURES = [["ism", "اِسْم", "nom"], ["fil", "فِعْل", "verbe"], ["harf", "حَرْف", "particule"]];
const gLessons = () => GRAMMAIRE.slice().sort((a, b) => a.n - b.n).flatMap(c => c.lecons.map(l => ({ ...l, chap: c })));
const gVerse = id => NAZM.find(v => v.id === id);
const gNazmOn = () => S.nazm !== false;
const gPart = () => (S.gpart === "nahw" ? "nahw" : "sarf");          // partie ouverte dans l'onglet : le mot (ṣarf) d'abord, puis la phrase (naḥw)                              // mémoriser le poème : oui par défaut, réglable dans l'onglet
const gCard = id => S.cards[id];
const gIsDue = id => Boolean(gCard(id)) && gCard(id).due <= today();
const gIsKnown = id => Boolean(gCard(id)) && gCard(id).s >= 7 && gCard(id).due > today();
// Questions d'une leçon réellement posables (un mot de vocabulaire retiré depuis fait sauter sa question)
const gQuestions = l => l.questions.filter(q => !q.mot || BY_ID[q.mot]);
const gDone = l => gQuestions(l).every(q => gCard(q.id));
// Ce qui est à revoir aujourd'hui. La grammaire et le poème se révisent séparément.
// Les termes du glossaire ont aussi leur carte, « gt-<id> », et reviennent avec les questions de grammaire.
const G_TERME = "gt-";
const gramDueT = () => GLOSSAIRE.map(t => G_TERME + t.id).filter(gIsDue);
const gramDueQ = () => [...gLessons().flatMap(l => gQuestions(l).map(q => q.id)).filter(gIsDue), ...gramDueT()];
const gramDueV = () => (gNazmOn() ? NAZM.map(v => v.id).filter(gIsDue) : []);
const gramDue = () => [...gramDueQ(), ...gramDueV()];
const gWrite = () => S.ecrire !== false;                              // écrire certaines réponses au clavier arabe : oui par défaut
const gHarakat = () => S.harakat === true;                            // écrire aussi les voyelles (harakat) : non par défaut
const gLayout = () => (S.clavier === "alpha" ? "alpha" : "classique"); // disposition du clavier : celle des claviers arabes, ou l'alphabet

// --- Termes arabes. Trois réglages (S.termes) : "auto" (traduit jusqu'à la fin de la leçon qui l'introduit),
// "fr" (toujours traduit), "ar" (arabe seul). Les termes rencontrés sont notés dans S.connus.
const gTermOf = id => GLOSSAIRE.find(t => t.id === id);
const gTermMode = () => S.termes || "auto";
const gNeedsGloss = id => gTermMode() === "fr" || (gTermMode() === "auto" && !(S.connus && S.connus[id]));
// Affiche un terme. « plain » : à l'intérieur d'un bouton, où l'on ne peut pas mettre un autre bouton.
// Un terme en deux morceaux : le mot arabe, et sa traduction entre parenthèses tant qu'elle est utile
// « fem » : l'adjectif suit un nom dont la traduction est féminine ({{jidhr}} {{sahih}} : « racine saine »)
function gTermParts(id, pl, plain, fem) {
  const t = gTermOf(id); if (!t) return { html: esc(id), gloss: "" };
  const fr = fem && t.frF ? (pl ? t.frFPl || t.frF : t.frF) : pl && t.frPl ? t.frPl : t.fr;
  const ar = pl && t.pl ? t.pl : t.ar, gloss = gNeedsGloss(id) && !gSeen[id] ? esc(fr) : "";
  gSeen[id] = true;
  return { html: plain ? `<span class="ar gi" lang="ar" dir="rtl">${ar}</span>` : `<button class="term ar gi" lang="ar" dir="rtl" data-act="g-term" data-id="${id}">${ar}</button>`, gloss };
}
function gTermHtml(id, pl, plain) {
  const { html, gloss } = gTermParts(id, pl, plain);
  return html + "&lrm;" + (gloss ? ` <span class="gloss">(${gloss})</span>` : "");   // &lrm; : un mot arabe qui suit (« a pour وَزْن فَعَلَ ») ne passe pas devant le terme
}
// Plusieurs mots arabes à la suite dans une phrase française ({{jidhr}} {{mutall}}, {{madi}} [[دَرَّسَ]]) :
// chacun est isolé, donc la phrase française les rangerait de gauche à droite (« جِذْر » puis « مُعْتَلّ » à sa droite).
// On les réunit dans un seul bloc de droite à gauche, lu comme en arabe ; les traductions viennent ensemble après le bloc.
const G_JETON = String.raw`\{\{[a-z-]+(?::pl)?\}\}|\[\[.+?\]\]`;
const G_SUITE = new RegExp(`((?:${G_JETON})(?:[ \u00a0]+(?:${G_JETON}))+)`);
function gSuiteArabe(seg, plain) {
  let fem = false;
  const morceaux = seg.match(new RegExp(G_JETON, "g")).map(j => {
    const m = j.match(/^\{\{([a-z-]+)(:pl)?\}\}$/);
    if (!m) { fem = false; return { html: `<span class="ar gi" lang="ar" dir="rtl">${j.slice(2, -2)}</span>`, gloss: "" }; }
    const x = gTermParts(m[1], Boolean(m[2]), plain, fem);
    fem = (gTermOf(m[1]) || {}).frGenre === "f";
    return x;
  });
  // les traductions se lisent comme une seule expression : « (racines saines) »
  const gloses = morceaux.map(x => x.gloss).filter(Boolean);
  return `<span class="ar-suite" dir="rtl">${morceaux.map(x => x.html).join(" ")}</span>&lrm;` + (gloses.length ? ` <span class="gloss">(${gloses.join(" ")})</span>` : "");
}
// Arabe laissé tel quel dans une phrase française (sans [[ ]]) : le navigateur fusionne les mots arabes voisins
// et la ponctuation entre eux en un seul bloc de droite à gauche, ce qui brouille l'ordre de la phrase française
// (« au خَفْض : مِنْ، إِلى… » devenait illisible). Donc :
//   - une liste d'au moins trois mots arabes séparés par « ، » passe seule sur sa ligne, en arabe normal
//     (de droite à gauche, virgules arabes), sans le point qui la suit ;
//   - les autres mots arabes sont isolés un par un, collés au mot français qui les précède (pas de mot arabe
//     seul en début de ligne), et « : » reste collé à eux comme le veut la typographie française ;
//   - une virgule arabe isolée (liste de deux mots) devient une virgule française.
const G_AR = "[\u0600-\u060B\u060D-\u061A\u061C-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+";
const G_AR_MOTS = G_AR + "(?:\\s+" + G_AR + ")*";
const G_AR_RUN = new RegExp(G_AR_MOTS, "g");
const G_AR_LISTE = new RegExp("(" + G_AR_MOTS + "(?:\\s*،\\s*" + G_AR_MOTS + "){2,})\\.?", "g");
const gEnLigne = seg => seg.replace(/\s*([،؛])\s*/g, (m, p) => (p === "،" ? ", " : " ; "))
  .replace(G_AR_RUN, a => `<span class="ar gi" lang="ar" dir="rtl">${a}</span>`)
  .replace(/ (?=<span class="ar gi")/g, "&nbsp;").replace(/(<\/span>) :/g, "$1&nbsp;:");
const gIsole = seg => seg.split(G_AR_LISTE).map((x, i) => (i % 2 ? `<span class="ar gliste" lang="ar" dir="rtl">${x}</span>` : gEnLigne(x))).join("");
// Un mot ou un bloc arabe suivi d'une ponctuation : les deux restent sur la même ligne
const G_PONCT = /(<(span|button) class="(?:ar|term|ar-suite)[^"]*"[^>]*>(?:[^<]|<(?:span|button)[^>]*>[^<]*<\/(?:span|button)>)*<\/\2>(?:&lrm;)?)([.,;!?…»)]+)/g;
// Texte : échappé, avec {{terme}} du glossaire, l'arabe entre [[ ]], les mots importants entre * *,
// et l'arabe laissé sans [[ ]] isolé mot par mot (gIsole) ; ce qui est entre {{ }} ou [[ ]] n'est pas touché
function gText(t, plain) {
  return esc(t).split(G_SUITE).map((bout, k) => (k % 2 ? gSuiteArabe(bout, plain) : bout.split(/(\{\{[a-z-]+(?::pl)?\}\}|\[\[.+?\]\])/).map((seg, i) => (i % 2 ? seg : gIsole(seg))).join(""))).join("").replace(/\{\{([a-z-]+)(:pl)?\}\}/g, (m, id, pl) => gTermHtml(id, Boolean(pl), plain))
    .replace(/\[\[(.+?)\]\]/g, (m, a) => `<span class="ar gi" lang="ar" dir="rtl">${a}</span>`).replace(/\*(.+?)\*/g, "<b>$1</b>")
    .replace(G_PONCT, '<span class="nobr">$1$3</span>');
}
// Termes employés dans une leçon (pages et questions) : ils sont tenus pour connus une fois la leçon terminée
function gTermsOf(l) {
  const found = new Set(l.termes || []);
  JSON.stringify([l.titre, l.pages, l.questions]).replace(/\{\{([a-z-]+)(:pl)?\}\}/g, (m, id) => { found.add(id); return m; });
  if (l.questions.some(q => q.nature)) ["ism", "fil", "harf"].forEach(id => found.add(id));
  return [...found].filter(gTermOf);
}
// Termes qui s'opposent à celui-ci (champ « contraire » du glossaire), dans les deux sens :
// il suffit qu'un des deux termes nomme l'autre. Chacun est cliquable et ouvre sa propre fiche.
// « balise » : "small" dans les listes du glossaire, un paragraphe dans la fiche.
function gContraires(t, balise) {
  const ids = [...new Set([...(t.contraire || []), ...GLOSSAIRE.filter(x => (x.contraire || []).includes(t.id)).map(x => x.id)])].filter(id => id !== t.id && gTermOf(id));
  if (!ids.length) return "";
  const b = balise || "p";
  return `<${b} class="gcontraire">Par opposition à : ${ids.map(id => gText(`{{${id}}}`)).join(", ")}</${b}>`;
}
// Termes rencontrés : ceux d'une leçon terminée ou d'un bab validé, et ceux qui ont déjà leur carte
const gTermesConnus = () => GLOSSAIRE.filter(t => (S.connus && S.connus[t.id]) || gCard(G_TERME + t.id));
// Un terme connu sans carte en reçoit une. Pour ne pas noyer la révision (un bab validé d'un coup,
// ou des termes connus avant l'arrivée de ces cartes), cinq au plus arrivent chaque jour, à partir de demain.
function gTermCards() {
  const t = today(), ids = GLOSSAIRE.filter(x => S.connus && S.connus[x.id] && !gCard(G_TERME + x.id)).map(x => x.id);
  ids.forEach((id, k) => { S.cards[G_TERME + id] = { ...schedule(undefined, 3, t), due: addDays(t, 1 + Math.floor(k / 5)) }; });
  return ids.length;
}
const gContrairesIds = t => [...new Set([...(t.contraire || []), ...GLOSSAIRE.filter(x => (x.contraire || []).includes(t.id)).map(x => x.id)])].filter(id => id !== t.id && gTermOf(id));
// Une question sur un terme du glossaire, d'une de ces quatre sortes, tirée au hasard parmi celles qui sont possibles :
//   "fr" : le sens d'un terme montré en arabe ; "ar" : le terme arabe d'un sens ;
//   "def" : le terme d'une définition (jamais quand elle contient le terme lui-même) ; "contraire" : le terme opposé.
// Les mauvais choix viennent d'abord du même groupe, puis des termes connus. Jamais deux choix de mêmes lettres
// ni deux traductions identiques ; un terme qui a un jumeau n'est jamais montré en arabe sans traduction.
function gTermQuestion(t, sorte) {
  gSeen = {};
  const seul = x => !gTwins(x.ar).length, opp = gContrairesIds(t).map(gTermOf).filter(seul);
  const nommes = new Set((t.def.match(/\{\{[a-z-]+/g) || []).map(m => m.slice(2)));
  const defOk = !nommes.has(t.id) && !gNorm(t.def).includes(gNorm(t.ar)) && !gNorm(t.def).includes(gNorm(t.ar).replace(/^ال/, ""));
  const sortes = ["fr", ...(seul(t) ? ["ar"] : []), ...(seul(t) && defOk ? ["def"] : []), ...(opp.length ? ["contraire", "contraire"] : [])];
  if (!sortes.includes(sorte)) sorte = gMix(sortes)[0];
  const bon = sorte === "contraire" ? gMix(opp)[0] : t;
  const exclus = new Set([t.id, bon.id, ...(sorte === "contraire" ? gContrairesIds(t) : []), ...(sorte === "def" ? nommes : [])]);
  const connu = x => Number(Boolean(S.connus && S.connus[x.id]));
  // un terme dont la traduction nomme la réponse (« autre nom du خفض ») n'est pas un mauvais choix, ni l'inverse
  const renvoie = (x, y) => gNorm(x.fr).includes(gNorm(y.ar));
  const cands = gMix(GLOSSAIRE.filter(x => !exclus.has(x.id) && (sorte === "fr" || seul(x)) && !renvoie(x, bon) && !renvoie(bon, x)))
    .sort((a, b) => Number(b.groupe === bon.groupe) - Number(a.groupe === bon.groupe) || connu(b) - connu(a));
  const pris = [bon];
  cands.forEach(x => { if (pris.length < 4 && !pris.some(y => gNorm(y.ar) === gNorm(x.ar) || y.fr === x.fr)) pris.push(x); });
  const opts = gMix(pris), enFr = sorte === "fr";
  const ask = { fr: "Que veut dire ce terme ?", ar: `Quel terme arabe veut dire « ${bon.fr} » ?`, def: "Quel terme a cette définition ?", contraire: "Quel terme s'oppose à celui-ci ?" }[sorte];
  const prompt = sorte === "fr" ? AR(t.ar) : sorte === "def" ? `<span class="gdef">${gText(t.def, true)}</span>` : sorte === "contraire" ? AR(t.ar) + `<span class="tr">${esc(t.fr)}</span>` : "";
  const why = sorte === "contraire" ? `[[${t.ar}]], « ${t.fr} », s'oppose à [[${bon.ar}]], « ${bon.fr} ».` : `[[${t.ar}]] veut dire « ${t.fr} ».`;
  return { id: G_TERME + t.id, sorte, ask, prompt, opts: opts.map(x => ({ html: esc(enFr ? x.fr : x.ar), ar: !enFr })), bon: opts.indexOf(bon), why };
}
// Définition d'un terme, ouverte par un appui sur lui
// Genre du terme en arabe : c'est lui qui décide de « le » ou « la » devant le mot arabe, pas le genre de sa traduction
const gGenre = t => t.genre ? ` <span class="ggenre">· ${t.genre === "f" ? "féminin" : "masculin"} en arabe</span>` : "";
function gTermSheet() {
  const t = gTerm && gTermOf(gTerm); if (!t) return "";
  return `<button class="scrim" data-act="g-term-close" aria-label="Fermer"></button>
    <div class="sheet" role="dialog" aria-label="Définition"><div class="prompt"><span class="ar" lang="ar" dir="rtl">${t.ar}</span>${t.pl ? `<span class="tr">pluriel : <span class="ar" lang="ar" dir="rtl">${t.pl}</span></span>` : ""}</div>
      <p><b>${esc(t.fr)}</b>${gGenre(t)}</p><p>${gText(t.def)}</p>${gContraires(t)}${gSons(t)}<button class="btn ghost" data-act="g-term-close">Fermer</button></div>`;
}
// Sons d'une définition (champ « sons ») : chacun en grand, côte à côte, avec ce qu'on entend en dessous.
// Un appui fait entendre l'enregistrement ; sans enregistrement, le bouton est grisé (jamais de voix de synthèse).
// Un contributeur connecté voit en plus « Enregistrer ces sons », qui ouvre l'enregistrement guidé sur eux.
function gSons(t) {
  if (!t.sons || !t.sons.length) return "";
  const sons = t.sons.map(id => BY_ID[id]).filter(Boolean);
  const peutEnregistrer = sb && me && isContributor() && canRecord();
  return `<div class="gsons">${sons.map(son => `<button class="gson" data-act="g-son" data-id="${son.id}" ${AUDIO[son.id] ? "" : "disabled"} aria-label="Écouter « ${son.fr} »">
      <span class="ar" lang="ar" dir="rtl">${son.ar}</span><span>${AUDIO[son.id] ? ICON_SPEAK + " " : ""}${esc(son.fr)}</span></button>`).join("")}</div>
    ${peutEnregistrer ? `<button class="linkbtn" data-act="g-sons-rec" data-ids="${t.sons.join(",")}">${ICON_MIC} Enregistrer ces sons</button>` : ""}`;
}
function gMix(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// --- Préparation des questions : tout devient { id, ask, prompt, opts: [{ html, ar }], bon, why }
function gBuildQuestion(q) {
  gSeen = {};                                       // dans les choix d'une question, un terme pas encore connu est toujours traduit
  if (q.nature) {                                   // « de quelle sorte est ce mot ? » : trois choix fixes
    const it = BY_ID[q.mot];
    return { id: q.id, ask: "De quelle sorte est ce mot ?", prompt: AR(it ? it.ar : q.ar) + `<span class="tr">${esc(it ? it.fr : q.fr || "")}</span>`,
      opts: NATURES.map(([k]) => ({ html: gTermHtml(k, false, true) })), bon: NATURES.findIndex(n => n[0] === q.nature), why: q.pourquoi };
  }
  const order = gMix(q.choix.map((c, k) => k));     // les choix sont mélangés à chaque passage
  const it = q.mot ? BY_ID[q.mot] : null;
  const prompt = it ? AR(it.ar) + `<span class="tr">${esc(it.fr)}</span>` : q.ar ? AR(q.ar) + (q.fr ? `<span class="tr">${esc(q.fr)}</span>` : "") : "";
  return { id: q.id, ask: q.q, prompt, opts: order.map(k => ({ html: q.arChoix ? esc(q.choix[k]) : (gSeen = {}, gText(q.choix[k], true)), ar: Boolean(q.arChoix) })), bon: order.indexOf(q.bon), why: q.pourquoi };
}
// --- Comparer de l'arabe écrit par l'apprenant : on ne tient compte ni des voyelles ni de la ponctuation,
// et on ne distingue pas les formes de l'alif ni le ى final du ي (l'écriture est déjà assez difficile au clavier).
const gBare = t => String(t).replace(/[\u064B-\u0652\u0670\u0640«»،؛:.!؟\s]/g, "");
const gNorm = t => gBare(t).replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي");
// Avec les voyelles : on compare lettres ET voyelles, mais sans exiger ce que personne n'écrit à la main :
// le sukūn, la voyelle brève qui précède sa lettre d'allongement (ـَا ـِي ـُو ـَى), et l'ordre shadda / voyelle.
function gVocal(t) {
  return String(t).replace(/[\u0640«»،؛:.!؟\s]/g, "").replace(/[أإآٱ]/g, "ا").replace(/\u0652/g, "")
    .replace(/([\u064B-\u0650])\u0651/g, "\u0651$1")                               // la shadda d'abord, puis sa voyelle
    .replace(/\u064E(?=[اى])/g, "").replace(/\u0650(?=ي(?![\u064B-\u0651]))/g, "").replace(/\u064F(?=و(?![\u064B-\u0651]))/g, "")
    .replace(/ى/g, "ي").replace(/\u0670/g, "");
}
// Forme tolérée pour la correction : comme gNorm, unifie les formes de l'alif (avec ou sans hamza)
// et le ى final du ي. La ta marbūṭa (ة) n'est jamais confondue avec le ha (ه) : c'est une faute
// d'orthographe, comptée fausse. Retire les harakat (sauf la shadda) : celle-ci n'est pas une voyelle,
// elle double la consonne et change le mot (دَرَسَ « il a étudié » et دَرَّسَ « il a enseigné »
// n'ont le même squelette consonantique que sans elle). Le « اا » qui naît d'une hamza après un alif
// (ماء → ماا) se réduit : c'est la hamza en trop que l'apprenant omet, pas une lettre de plus.
const gTolere = t => String(t)
  .replace(/[\u064B-\u0650\u0652\u0670\u0640«»،؛:.!؟\s]/g, "")
  .replace(/[\u0621\u0622\u0623\u0625\u0671]/g, "ا")
  .replace(/اا/g, "ا")
  .replace(/ى/g, "ي");
// Jumeaux : des mots qui ont les mêmes lettres mais des voyelles différentes, donc un autre sens (مِنْ / مَنْ, نَعَمْ / نِعَم).
// On les cherche dans tout ce que l'application connaît : le vocabulaire des unités et les mots du poème.
// Règle : un mot qui a un jumeau n'est jamais demandé là où les voyelles ne comptent pas ou ne se voient pas.
// La table des mots connus, rangés par leurs lettres seules, est refaite seulement quand le vocabulaire ou le poème change.
let gTwinTable = null, gTwinStamp = "";
function gTwins(word) {
  const stamp = WORDS.length + ":" + NAZM.length + ":" + WORDS.map(w => w.ar.length).reduce((a, b) => a + b, 0);
  if (stamp !== gTwinStamp) {
    gTwinTable = {}; gTwinStamp = stamp;
    [...WORDS.map(w => w.ar), ...NAZM.flatMap(v => (v.a + " " + v.b).split(" ").map(gCore))].forEach(k => { (gTwinTable[gNorm(k)] = gTwinTable[gNorm(k)] || new Set()).add(k); });
  }
  const vo = gVocal(word);
  return [...(gTwinTable[gNorm(word)] || [])].filter(k => gVocal(k) !== vo);
}
const gCore = w => w.replace(/^[«»،؛:.!؟]+|[«»،؛:.!؟]+$/g, "").replace(/^كَـ«|»$/g, "");   // le mot sans la ponctuation qui l'entoure
// Les voyelles sont exigées si l'apprenant l'a choisi, ou si le mot a un jumeau qui ne diffère que par elles (مِنْ / مَنْ)
const voyellesExigees = it => gHarakat() || gTwins(it.ar).length > 0;
// Le mot écrit est-il juste ? Comparaison stricte d'abord (gVocal ou gNorm), puis tolérance d'écriture :
// hamza/alif, harakat omises ou ajoutées sont acceptés, jamais en silence : la note « on écrit … »
// montre la graphie correcte, et le mot est redemandé plus loin dans la séance (voir answer).
// ة tapé ه (ou l'inverse) reste faux. La shadda n'est jamais tolérée, et les mots jumeaux
// gardent la comparaison stricte : là, les voyelles portent le sens (من tapé pour مِنْ pourrait être مَنْ).
function tolereEcrit(it, typed) {
  if (voyellesExigees(it) ? gVocal(typed) === gVocal(it.ar) : gNorm(typed) === gNorm(it.ar)) return { ok: true, note: null };
  if (gTwins(it.ar).length > 0) return { ok: false, note: null };
  if (gTolere(typed) === gTolere(it.ar)) return { ok: true, note: "on écrit " + it.ar };
  return { ok: false, note: null };
}
// Les mots d'un vers qu'on peut cacher : au moins trois lettres, pour que le trou ait un intérêt
function gHoles(v) {
  const out = [];
  [["a", v.a], ["b", v.b]].forEach(([h, txt]) => txt.split(" ").forEach((w, i) => { if (gBare(gCore(w)).length >= 3) out.push({ h, i, word: gCore(w) }); }));
  return out;
}
// Le vers avec un mot remplacé par un trait (ou, une fois corrigé, par le mot mis en valeur)
function gHoleHtml(v, hole, shown) {
  const half = h => v[h].split(" ").map((w, i) => (h === hole.h && i === hole.i
    ? esc(w).replace(esc(hole.word), shown ? `<mark>${esc(hole.word)}</mark>` : `<span class="blank"></span>`) : esc(w))).join(" ");
  return `<div class="verse"><span class="ar" lang="ar" dir="rtl">${half("a")}</span><span class="ar" lang="ar" dir="rtl">${half("b")}</span></div>`;
}
// Questions de mémorisation, fabriquées à partir du texte.
// kind : "trou" (mot manquant, à choisir), "ecrit" (mot manquant, à écrire), "ajuz" (seconde moitié), "suite" (vers suivant)
function gVerseQuestion(v, kind) {
  const k = NAZM.indexOf(v), next = NAZM[k + 1];
  // Deux autres vers, les plus proches : même chapitre, et même fin de vers que celui qu'on cherche (la rime ne trahit rien)
  const cherche = kind === "suite" && next ? next.a : v.b, fin = t => gNorm(t).slice(-1);
  const proche = o => (o.bab === v.bab ? 1 : 0) + (fin(kind === "suite" ? o.a : o.b) === fin(cherche) ? 1 : 0) + Math.random() * 0.8;
  const pool = NAZM.filter(o => o.id !== v.id && (!next || o.id !== next.id)).map(o => [o, proche(o)]).sort((x, y) => y[1] - x[1]).slice(0, 2).map(x => x[0]);
  if (kind === "suite" && next) {
    const opts = gMix([next, ...pool]);
    return { id: v.id, verse: true, ask: "Quel {{bayt}} vient juste après ?", prompt: gVerseHtml(v), opts: opts.map(o => ({ html: esc(o.a), ar: true })), bon: opts.indexOf(next), why: "" };
  }
  const holes = gHoles(v);
  if ((kind === "trou" || kind === "ecrit") && holes.length) {
    const hole = holes[Math.floor(Math.random() * holes.length)];
    const base = { id: v.id, verse: true, prompt: gHoleHtml(v, hole, false), solved: gHoleHtml(v, hole, true), why: "" };
    // Écrire sans les voyelles un mot qui a un jumeau serait ambigu : on le fait choisir, voyelles visibles
    if (kind === "ecrit" && (gHarakat() || !gTwins(hole.word).length)) return { ...base, type: "ecrit", ask: "Écrivez le mot qui manque.", answer: hole.word, opts: [], bon: -1 };
    // Trois autres mots du poème, différents du bon une fois les voyelles retirées
    const seen = new Set([gNorm(hole.word)]), wrong = [];
    // Les mots du poème qui ressemblent le plus au mot caché (lettres, longueur, terminaison), un peu de hasard en plus
    NAZM.filter(o => o.id !== v.id).flatMap(gHoles).map(x => [x.word, arProche(hole.word, x.word) + Math.random() * 0.5]).sort((x, y) => y[1] - x[1])
      .forEach(([w]) => { if (wrong.length < 3 && !seen.has(gNorm(w))) { seen.add(gNorm(w)); wrong.push(w); } });
    const opts = gMix([hole.word, ...wrong]);
    return { ...base, ask: "Quel mot manque dans ce {{bayt}} ?", opts: opts.map(w => ({ html: esc(w), ar: true })), bon: opts.indexOf(hole.word) };
  }
  const opts = gMix([v, ...pool]);
  return { id: v.id, verse: true, ask: "Quel est le {{ajuz}} de ce {{bayt}} ?", prompt: `<div class="verse"><span class="ar" lang="ar" dir="rtl">${esc(v.a)}</span><span class="ar hole" lang="ar" dir="rtl">…</span></div>`,
    opts: opts.map(o => ({ html: esc(o.b), ar: true })), bon: opts.indexOf(v), why: "" };
}
// Forme de la question selon le nombre de fois où le vers a déjà été revu : on varie, et l'écriture vient après les choix
function gVerseKind(v) {
  const reps = (gCard(v.id) && gCard(v.id).reps) || 0, kind = ["trou", "suite", "trou", "ajuz"][reps % 4];
  return kind === "trou" && reps >= 2 && gWrite() ? "ecrit" : kind;
}

// --- Exercices fabriqués à volonté à partir du vocabulaire : la sorte d'un mot
function gNatureOf(it) {
  if (!it || it.type !== "word" || it.added || NATURES_MOTS.hors.includes(it.id)) return null;
  return NATURES_MOTS.fil.includes(it.id) ? "fil" : NATURES_MOTS.harf.includes(it.id) ? "harf" : "ism";
}
function gGenerated() {
  gSeen = {};
  // On pioche d'abord dans les mots déjà rencontrés ; à défaut, dans tout le vocabulaire
  const all = WORDS.filter(gNatureOf), seen = all.filter(isSeen), by = n => gMix((seen.filter(w => gNatureOf(w) === n).length >= 2 ? seen : all).filter(w => gNatureOf(w) === n));
  const target = NATURES[Math.floor(Math.random() * 3)], [k, ar] = target;
  if (Math.random() < 0.5) {                        // « de quelle sorte est ce mot ? »
    const it = by(k)[0];
    return { id: "", ask: "De quelle sorte est ce mot ?", prompt: AR(it.ar) + `<span class="tr">${esc(it.fr)}</span>`, opts: NATURES.map(([n]) => ({ html: gTermHtml(n, false, true) })),
      bon: NATURES.findIndex(n => n[0] === k), why: `[[${it.ar}]] est un {{${k}}}.` };
  }
  // « lequel de ces mots est un … ? » : un mot de la sorte demandée, un de chacune des deux autres
  // Ici les mots sont montrés sans leur traduction : on n'y met aucun mot qui a un jumeau
  const solo = n => by(n).filter(w => !gTwins(w.ar).length)[0];
  const good = solo(k), wrong = NATURES.filter(n => n[0] !== k).map(n => solo(n[0])), opts = gMix([good, ...wrong]);
  return { id: "", ask: `Lequel de ces mots est un {{${k}}} ?`, prompt: "", opts: opts.map(o => ({ html: esc(o.ar), ar: true })), bon: opts.indexOf(good),
    why: opts.map(o => `[[${o.ar}]] : {{${gNatureOf(o)}}}`).join(" · ") };
}

const gVerseHtml = v => `<div class="verse"><span class="ar" lang="ar" dir="rtl">${esc(v.a)}</span><span class="ar" lang="ar" dir="rtl">${esc(v.b)}</span></div>`;

// --- Visionneuse : une page de l'édition de référence, par-dessus l'écran, sans quitter l'application.
// Comme dans le livre, la page suivante est à gauche. Un appui sur la page l'agrandit.
function gSourceView() {
  const s = gSrc && SOURCES.find(x => x.id === gSrc.id); if (!s) return "";
  const p = gSrc.p, file = s.dossier + "p-" + String(p).padStart(2, "0") + ".webp";
  return `<div class="gsrc" role="dialog" aria-label="Édition de référence">
    <div class="gsrc-bar"><button class="icon" data-act="g-src-close" aria-label="Fermer l'édition">✕</button>
      <span><b>${esc(s.titre)}</b><small>${esc(s.edition)}</small></span></div>
    <div class="gsrc-page ${gSrc.zoom ? "zoom" : ""}"><img src="${file}" alt="Page ${p} sur ${s.pages} de l'édition" data-act="g-src-zoom"></div>
    <div class="gsrc-nav"><button class="btn small ghost" data-act="g-src-go" data-d="1" ${p >= s.pages ? "disabled" : ""}>‹ Page suivante</button>
      <span>${p} / ${s.pages}</span>
      <button class="btn small ghost" data-act="g-src-go" data-d="-1" ${p <= 1 ? "disabled" : ""}>Page précédente ›</button></div></div>`;
}
// Bouton qui ouvre l'édition à la page d'un bab (ou au début du texte)
function gSourceBtn(bab, label) {
  const s = SOURCES.find(x => x.id === "nazm"); if (!s) return "";
  return `<button class="linkbtn" data-act="g-src" data-id="nazm" data-p="${(bab && s.babs[bab]) || s.debut}">${label}</button>`;
}

// Valider un bab sans faire ses leçons : ses questions et ses vers entrent en révision dès aujourd'hui
// (une première révision réussie les rend acquis), et ses termes sont tenus pour connus.
function gMarkKnown(n) {
  const c = GRAMMAIRE.find(x => x.n === n), t = today(); if (!c) return;
  S.connus = S.connus || {};
  c.lecons.forEach(l => {
    [...gQuestions(l).map(q => q.id), ...(gNazmOn() ? l.vers || [] : [])].forEach(id => { if (!gCard(id)) S.cards[id] = { ...schedule(undefined, 4, t), due: t }; });
    gTermsOf(l).forEach(id => { S.connus[id] = true; });
  });
  gTermCards();
  saveState();
}

// --- Séances
function gStartLesson(id) {
  const l = gLessons().find(x => x.id === id); if (!l) return;
  const verses = gNazmOn() ? (l.vers || []).map(gVerse).filter(Boolean) : [];
  const steps = [
    ...l.pages.map(p => ({ t: "page", page: p, lesson: l })),
    ...(verses.length ? [{ t: "verses", verses, lesson: l }] : []),
    ...gQuestions(l).map(q => ({ t: "q", q: gBuildQuestion(q) })),
    ...verses.map(v => ({ t: "q", q: gVerseQuestion(v, "trou") }))
  ];
  gs = gSession("lesson", l.titre, steps, { lesson: l });
}
// Une séance de grammaire. t0 : début de la séance ; tq : affichage de l'étape en cours (temps de réponse).
function gSession(kind, title, steps, extra) {
  const s = { kind, title, steps, i: 0, picked: null, typed: "", checked: false, right: 0, asked: 0, over: false, t0: Date.now(), tq: Date.now(), ...extra };
  if (typeof noter === "function") noter("g_debut", kind, { l: s.lesson ? s.lesson.id : s.what || null, n: steps.filter(x => x.t === "q").length });   // statistiques
  return s;
}
// Ce qui décrit une séance de grammaire dans les statistiques
const gStats = () => ({ l: gs.lesson ? gs.lesson.id : gs.what || null, q: gs.asked, justes: gs.right, duree_s: Math.round((Date.now() - gs.t0) / 1000) });
// Révision des cartes dues : which = "q" (grammaire), "v" (poème), ou les deux si rien n'est précisé
function gStartReview(which) {
  const ids = which === "q" ? gramDueQ() : which === "v" ? gramDueV() : which === "t" ? gramDueT() : gramDue(), byId = {};
  gLessons().forEach(l => gQuestions(l).forEach(q => { byId[q.id] = q; }));
  const steps = gMix(ids.slice(0, 15)).map(id => byId[id] ? { t: "q", q: gBuildQuestion(byId[id]) }
    : id.startsWith(G_TERME) ? { t: "q", q: gTermQuestion(gTermOf(id.slice(G_TERME.length))) }
    : { t: "q", q: gVerseQuestion(gVerse(id), gVerseKind(gVerse(id))) });
  if (steps.length) gs = gSession("review", which === "v" ? "Révision du {{nazm}}" : which === "t" ? "Révision des termes" : "Révision de grammaire", steps);
}
// Entraînement libre : dix questions, autant de fois qu'on veut, sans toucher au calendrier des révisions.
// what = "q" : questions des leçons faites et questions fabriquées avec le vocabulaire ; what = "v" : les vers appris, sous toutes les formes ;
// what = "t" : les termes du glossaire déjà rencontrés (il en faut au moins quatre).
function gStartTraining(what) {
  let steps = [];
  if (what === "v") {
    const learned = NAZM.filter(v => gCard(v.id)), kinds = gWrite() ? ["trou", "ecrit", "ajuz", "suite", "trou", "ecrit"] : ["trou", "ajuz", "suite", "trou"];
    steps = Array.from({ length: learned.length ? 10 : 0 }, (x, k) => ({ t: "q", q: gVerseQuestion(gMix(learned)[0], kinds[k % kinds.length]) }));
  } else if (what === "t") {
    const connus = gTermesConnus();
    steps = connus.length >= 4 ? [...gMix(connus), ...gMix(connus)].slice(0, 10).map(x => ({ t: "q", q: gTermQuestion(x) })) : [];
  } else {
    const written = gMix(gLessons().filter(gDone).flatMap(gQuestions)).slice(0, 4).map(q => ({ t: "q", q: gBuildQuestion(q) }));
    steps = gMix([...written, ...Array.from({ length: 10 - written.length }, () => ({ t: "q", q: gGenerated() }))]);
  }
  if (steps.length) gs = gSession("train", what === "v" ? "Entraînement sur le {{nazm}}" : what === "t" ? "Entraînement sur les termes" : "Entraînement de grammaire", steps, { what });
}
// La réponse donnée est-elle la bonne ? (choix touché, ou mot écrit comparé sans les voyelles)
// Avec l'option « voyelles », le mot doit être juste lettres et voyelles comprises.
const gIsRight = q => (q.type !== "ecrit" ? gs.picked === q.bon : gHarakat() ? gVocal(gs.typed) === gVocal(q.answer) : gNorm(gs.typed) === gNorm(q.answer));
// Réponse vérifiée : la carte de la question est créée ou replanifiée, comme pour un mot. L'entraînement libre ne planifie rien.
function gCheck() {
  const st = gs.steps[gs.i], ok = gIsRight(st.q), t = today(), card = gCard(st.q.id);
  gs.checked = true; gs.ok = ok; gs.asked++; if (ok) gs.right++;
  if (gs.kind !== "train") {
    if (!card) S.cards[st.q.id] = schedule(undefined, ok ? 3 : 1, t);
    else if (card.due <= t || !ok) S.cards[st.q.id] = schedule(card, ok ? 3 : 1, t);
  }
  dayRec(t).answers++;
  saveState(); sfx(ok ? "ok" : "ko");
  // Statistiques : question, justesse, temps ; pour une réponse écrite, le clavier et l'exigence des voyelles,
  // et si la réponse n'était fausse que par ses voyelles (« presque »). Le texte tapé n'est jamais envoyé.
  const ecrit = st.q.type === "ecrit";
  if (typeof noter === "function") noter("g_reponse", st.q.id, {
    q: st.q.type || "choix", ok, ms: Math.min(Date.now() - gs.tq, 600000), s: gs.kind,
    clavier: ecrit ? gLayout() : null, harakat: ecrit ? gHarakat() : null,
    presque: ecrit && !ok && gHarakat() && gNorm(gs.typed) === gNorm(st.q.answer) ? true : null
  });
}
function gNext() {
  gs.i++; gs.picked = null; gs.typed = ""; gs.checked = false; gs.tq = Date.now();
  if (gs.i >= gs.steps.length) {
    gs.over = true;
    if (gs.kind === "lesson") { S.connus = S.connus || {}; gTermsOf(gs.lesson).forEach(id => { S.connus[id] = true; }); gTermCards(); saveState(); }
    if (gs.asked > 0) { dayRec(today()).done = true; saveState(); }   // la séance compte pour la série de jours
    if (typeof noter === "function") noter("g_fin", gs.kind, gStats());   // statistiques
    sfx("done");
  }
}

// Où en est-on : le باب et le numéro de la leçon, puis la page du cours ou le numéro et la sorte de l'exercice.
// Pendant une révision, la leçon est retrouvée à partir de la question.
function gOuLecon(l) {
  const c = l && l.chap;                            // gLessons() range chaque leçon avec son chapitre
  return c ? `${gText("{{bab}}", true)} ${c.domaine === "sarf" ? c.n - 100 : c.n} · Leçon ${c.lecons.findIndex(x => x.id === l.id) + 1}` : "";
}
function gSessInfo() {
  const st = gs.steps[gs.i], pages = gs.steps.filter(x => x.t !== "q"), qs = gs.steps.filter(x => x.t === "q");
  const l = gs.lesson || (st.t === "q" ? gLessons().find(x => gQuestions(x).some(q => q.id === st.q.id)) : null);
  const sorte = q => q.verse ? "vers à compléter" : q.type === "ecrit" ? "mot à écrire" : "à choix";
  const ou = st.t === "q" ? `Exercice ${qs.indexOf(st) + 1} sur ${qs.length}, ${sorte(st.q)}` : `Page ${pages.indexOf(st) + 1} sur ${pages.length}`;
  // chaque morceau reste entier : la ligne ne se coupe qu'entre deux morceaux
  const terme = st.t === "q" && String(st.q.id).startsWith(G_TERME) ? "Terme du glossaire" : "";
  return [gOuLecon(l) || terme || (gs.kind === "lesson" ? "" : gText(gs.title, true)), ou].filter(Boolean).map(x => `<span>${x}</span>`).join(" · ");
}
// --- Affichage d'une séance (prend tout l'écran de l'onglet Grammaire). Renvoie vrai si elle a tout dessiné.
function gramRender(r) {
  if (!gs || r !== "grammaire") return false;
  gSeen = {};
  const pct = gs.over ? 100 : 100 * gs.i / gs.steps.length;
  $top.innerHTML = gs.over ? "" : `<div class="sess-head"><button class="icon" data-act="g-quit" aria-label="Quitter la leçon">✕</button>
    <button class="icon" data-act="g-back" aria-label="Écran précédent" ${gs.i > 0 && !gs.checked && gs.steps[gs.i - 1].t !== "q" ? "" : "disabled"}>‹</button>
    <button class="ecrire-haut ${S.crayonVu ? "" : "pulse"}" data-act="t-open" aria-label="Ouvrir le tableau pour écrire">✎ Écrire</button>
    <div class="bar" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div></div><p class="sess-info">${gSessInfo()}</p>`;
  if (gs.over) {
    $view.innerHTML = `<p class="ask"><small>${gText(gs.title, true)}</small>${gs.kind === "lesson" ? "Leçon terminée" : gs.kind === "train" ? "Entraînement terminé" : "Révision terminée"}</p>
      <div class="tiles"><div><b>${gs.right} / ${gs.asked}</b>bonnes réponses</div><div><b>${streak()}</b>${streak() > 1 ? "jours de suite" : "jour de suite"}</div></div>
      <p class="muted">${gs.kind === "lesson" ? "Les questions de cette leçon reviendront dans la révision de grammaire, espacées comme les mots." : gs.kind === "train" ? "L'entraînement libre ne change pas le calendrier des révisions." : "Les prochaines révisions sont planifiées."}</p>`;
    $foot.innerHTML = `<div class="act">${gs.kind === "train" ? `<button class="btn" data-act="g-train" data-w="${gs.what}">Encore dix questions</button>` : ""}<button class="btn ${gs.kind === "train" ? "ghost" : ""}" data-act="g-quit">${gs.kind === "train" ? "Terminer" : "Continuer"}</button></div>`;
    posePhase("");   // bilan : ni découverte ni exercice
    return true;
  }
  const st = gs.steps[gs.i];
  if (st.t === "page") {
    $view.innerHTML = `<article class="gpage"><p class="ask"><small>${gText(st.lesson.titre, true)}</small>${gText(st.page.titre)}</p>${gOrdre(st.page.blocs).map(gBlock).join("")}</article>`;
    $foot.innerHTML = `<div class="act"><button class="btn" data-act="g-next">Continuer</button></div>`;
  } else if (st.t === "verses") {
    $view.innerHTML = `<article class="gpage"><p class="ask"><small>${gText("Le {{nazm}}", true)}</small>${gText(st.verses.length > 1 ? "Les {{bayt:pl}} de cette leçon" : "Le {{bayt}} de cette leçon")}</p>
      <p class="muted">${gText("Lisez à voix haute plusieurs fois, le {{sadr}} puis le {{ajuz}}. Ces lignes résument ce que vous venez de voir et reviendront en révision.")}</p>
      ${st.verses.map(v => `<div class="gverse">${gVerseHtml(v)}<p>${esc(v.fr)}</p></div>`).join("")}
      ${gSourceBtn(st.verses[0].bab, "Voir ces lignes dans l'édition")}</article>`;
    $foot.innerHTML = `<div class="act"><button class="btn" data-act="g-next">Continuer</button></div>`;
  } else {
    const q = st.q;
    const opts = q.opts.map((o, k) => {
      let cls = "opt" + (o.ar ? " ar gopt" : "");
      if (gs.checked && k === q.bon) cls += " right"; else if (gs.checked && k === gs.picked) cls += " wrong"; else if (!gs.checked && k === gs.picked) cls += " sel";
      return `<button class="${cls}"${o.ar ? ' lang="ar" dir="rtl"' : ""} data-act="g-pick" data-k="${k}" ${gs.checked ? "disabled" : ""}>${o.html}</button>`;
    }).join("");
    const prompt = gs.checked && q.solved ? q.solved : q.prompt;     // une fois corrigé, le vers s'affiche complet
    const body = q.type === "ecrit"
      ? `<div class="gfield ar ${gs.checked ? (gs.ok ? "right" : "wrong") : ""}" lang="ar" dir="rtl" aria-live="polite" aria-label="Votre réponse">${esc(gs.typed) || `<span class="muted">…</span>`}</div>${gs.checked ? "" : gKeyboard()}`
      : `<div class="opts">${opts}</div>`;
    // La bulle de consigne pointe vers le texte à lire, ou vers les réponses s'il n'y en a pas (vers-choix)
    $view.innerHTML = `<p class="ask"><small>${gText(gs.title, true)}</small><span class="consigne${prompt ? "" : " vers-choix"}">${gText(q.ask)}</span></p>${prompt ? `<div class="prompt gprompt cadre">${prompt}</div>` : ""}${body}`;
    if (gs.checked) {
      // Mot écrit et faux : on dit si seules les voyelles sont en cause, et on montre le mot attendu
      const ok = gs.ok, why = q.type === "ecrit" && !ok ? (gNorm(gs.typed) === gNorm(q.answer) ? "Les lettres sont justes, ce sont les voyelles à revoir : " : "Il fallait écrire ") + `[[${q.answer}]].` : q.why;
      // Le verdict est porté par un signe et un texte, pas seulement par la couleur ; l'explication suit toujours
      $foot.innerHTML = `<div class="act ${ok ? "ok" : "ko"}"><div class="verdict" role="status"><b>${ok ? "✓ Bien joué" : "✗ Ce n'est pas ça"}</b>${why ? `<span>${gText(why)}</span>` : ""}</div>
        <button class="btn ${ok ? "good" : "bad"}" data-act="g-next">Continuer</button></div>`;
    } else $foot.innerHTML = `<div class="act"><button class="btn" data-act="g-check" ${(q.type === "ecrit" ? gs.typed === "" : gs.picked === null) ? "disabled" : ""}>Vérifier</button></div>`;
  }
  posePhase(st.t === "page" || st.t === "verses" ? "decouverte" : "exercice");   // cours à lire, ou question (js/app.js)
  $view.innerHTML += gTermSheet() + gSourceView();
  return true;
}
// Le clavier arabe de l'application (gKeyboard) est dans js/clavier.js : il sert aussi au vocabulaire.
// Arabe d'un exemple : la partie dont parle l'explication est entre * * et ressort en couleur.
//   - lettres entre * * (ex. « *ال*كِتابُ ») : ces lettres sont en couleur ;
//   - voyelles seules entre * * (ex. « كِتاب*ٌ* ») : seule la voyelle est en couleur, pas sa lettre.
// Couper un mot en deux balises peut casser la liaison des lettres sur certains navigateurs : quand la lettre
// avant la coupure s'attache à la suivante, on pose de part et d'autre un liant invisible (U+200D) qui la maintient.
const G_NON_LIANTES = "اأإآٱدذرزوؤةء";
const gVoyelleSeule = p => /^[\u064B-\u0652\u0670]+$/.test(p);
// Lettres en couleur : les parties impaires (entre * *) sont entourées d'une balise
// fixe : classe donnée aux parties non marquées (les lettres qui ne bougent pas d'un schème)
function gMarkLettres(parts, fixe) {
  return parts.map((part, i, all) => {
    let t = part;
    const avant = [...(all[i - 1] || "").replace(/[\u064B-\u0652\u0670]/g, "")].pop();   // dernière lettre de la partie précédente
    const apres = [...t.replace(/[\u064B-\u0652\u0670]/g, "")].pop();                   // dernière lettre de cette partie
    if (i > 0 && t && avant && /[\u0621-\u064A]/.test(avant) && !G_NON_LIANTES.includes(avant) && /^[\u0621-\u064A]/.test(t)) t = "\u200D" + t;
    if (i < all.length - 1 && apres && /[\u0621-\u064A]/.test(apres) && !G_NON_LIANTES.includes(apres) && /^[\u0621-\u064A]/.test(all[i + 1] || "")) t += "\u200D";
    return i % 2 && t ? `<span class="gmark">${esc(t)}</span>` : fixe && t ? `<span class="${fixe}">${esc(t)}</span>` : esc(t);
  }).join("");
}
// Un navigateur ne sait pas colorer une voyelle sans sa lettre. On superpose donc deux fois l'exemple :
// dessous, le texte entier en couleur ; dessus, exactement le même texte en couleur normale, mais sans la voyelle visée.
// Seule cette voyelle, absente du dessus, reste visible en couleur. Le dessus est caché aux lecteurs d'écran.
function gMark(ar) {
  const parts = ar.split("*");
  if (!parts.some((p, i) => i % 2 && gVoyelleSeule(p))) return gMarkLettres(parts);
  const dessus = parts.map((p, i) => (i % 2 && gVoyelleSeule(p) ? "" : p));
  return `<span class="gvoy">${esc(parts.join(""))}<span class="gvoy-dessus" aria-hidden="true">${gMarkLettres(dessus)}</span></span>`;
}
// Ordre d'affichage d'une page : l'explication, les exemples et la règle d'abord, la citation du texte de référence à la fin.
// La citation emploie les termes arabes avant qu'on les ait expliqués : lue en dernier, elle sert de récapitulatif
// au lieu de faire peur d'emblée. Les blocs gardent leur ordre entre eux (le fichier du chapitre n'est pas modifié).
const gOrdre = blocs => [...blocs.filter(b => !b.matn), ...blocs.filter(b => b.matn)];
// Un bloc d'explication : paragraphe, citation du texte de référence, exemples, ou règle à retenir
function gBlock(b) {
  if (b.p) return `<p>${gText(b.p)}</p>`;
  if (b.matn) return `<blockquote class="matn"><span class="matn-tete">Ce qu'en dit le texte d'origine</span><span class="ar" lang="ar" dir="rtl">${esc(b.matn)}</span><p>${gText(b.fr)}</p><cite>${esc(b.source || "Ibn Ājurrūm, al-Ājurrūmiyya")}</cite></blockquote>`;
  if (b.ex) {
    // « wazn du mot : فَعَلَ » : le mot et son schème prennent les mêmes couleurs (racine en orange, lettres ajoutées en bleu)
    const W = /\{\{wazn\}\} du mot : \[\[([^\]]+)\]\]/, avecWazn = b.ex.some(e => W.test(e[2] || ""));
    // « … · جِذْر du mot : د ر س » : le جِذْر passe à la ligne, sinon les deux mots arabes se suivent et le « · » change de côté
    const note2 = n => n.split(/ · (?=\{\{jidhr\}\} du mot)/).map(x => gText(x)).join("<br>");
    const ligne = ([ar, fr, note]) => {
      const m = (note || "").match(W);
      // « هُوَ|فَعَلَ » : le pronom (ḍamīr) se place juste avant le verbe, dans sa propre couleur
      const [dam, verbe] = ar.includes("|") ? ar.split("|") : ["", ar];
      const arHtml = dam ? `<span class="gdam">${dam}</span> ${gMark(verbe)}` : gMark(ar);
      if (!m) return `<div><span class="ar${/←| · /.test(ar) || dam ? " nw" : ""}" lang="ar" dir="rtl">${arHtml}</span><span>${gText(fr)}${note ? `<small>${note2(note)}</small>` : ""}</span></div>`;
      const rac = (m[1].match(/ل/g) || []).length > 1 ? "ف ع ل ل" : "ف ع ل", [avant, apres] = [note.slice(0, m.index), note.slice(m.index + m[0].length)];
      return `<div><span class="ar" lang="ar" dir="rtl">${gMarkLettres(ar.split("*"), "gfixe")}</span><span>${gText(fr)}<small>${gText(avant)}${gTermHtml("wazn")} du mot : <span class="ar gi" lang="ar" dir="rtl">${sMotRacine(m[1], rac, true)}</span>${note2(apres)}</small></span></div>`;
    };
    const tab = `<div class="gex">${b.ex.map(ligne).join("")}</div>`;
    // Tableau complet à retenir (conjugaison…) : cadre d'une autre couleur et étiquette, pour le distinguer d'un tableau d'exemples
    if (b.coeur) return `<div class="gcoeur"><span class="gcoeur-tag">À apprendre par cœur</span>${tab}</div>`;
    return `${tab}${avecWazn ? S_LEGENDE : ""}`;
  }
  // Une règle nouvelle : cadre rouge vif et étiquette « Nouveau · Règle » posée dessus, pour la distinguer d'un paragraphe
  // une règle peut tenir sur plusieurs lignes : « \n » dans le texte commence une nouvelle ligne
  if (b.regle) return `<div class="regle"><span class="regle-tag">★ Nouveau · Règle</span>${b.regle.split("\n").map(l => `<p>${gText(l)}</p>`).join("")}</div>`;
  return sBlock(b);
}

// --- Ṣarf : blocs qui lisent le lexique (js/lexique.js) pour montrer racines, familles, schèmes et formes du verbe
const S_HAR = /[\u064B-\u0652\u0670]/;
const sLex = id => (typeof LEXIQUE !== "undefined" && LEXIQUE[id]) || null;
// Une lettre écrite et une lettre de la racine se correspondent-elles ? Les formes de la hamza comptent pour ء,
// ى pour ي, et le alif d'un mot peut cacher le و ou le ي d'une racine faible (قال vient de ق و ل).
const sNorm = l => ("أإآؤئٱء".includes(l) ? "ء" : l === "ى" ? "ي" : l);
const sMeme = (l, r) => sNorm(l) === r || ("اىوي".includes(l) && "وي".includes(r)) || (l === "ئ" && r === "ي") || (l === "ؤ" && r === "و");
// Le mot avec les lettres de sa racine en couleur. On part de la fin du mot : les ajouts y sont plus rares et plus
// courts qu'au début (مَمْلَكَة : c'est le second م qui appartient à la racine). Une lettre avec shadda peut porter
// deux lettres identiques de la racine (مَدّ, racine م د د). Si une lettre de la racine autre que و ou ي manque, le mot reste en une couleur.
// fixe : les autres lettres prennent aussi leur couleur, celle des lettres qui ne bougent pas du schème
function sMotRacine(ar, racine, fixe) {
  const r = String(racine || "").split(" ").filter(Boolean);
  const grappes = [];
  for (const c of ar) { if (S_HAR.test(c) && grappes.length) grappes[grappes.length - 1] += c; else grappes.push(c); }
  const dans = new Array(grappes.length).fill(false);
  let j = r.length - 1;
  for (let i = grappes.length - 1; i >= 0 && j >= 0; i--) {
    const l = grappes[i][0];
    if (!/[\u0621-\u064A]/.test(l)) continue;
    // Une lettre longue juste après la lettre faible de la racine est ajoutée (وَاحِد, ضُيوف : le و du schème فُعول)
    if ("اوي".includes(l) && "وي".includes(r[j]) && i > 0 && grappes[i - 1][0] === r[j]) continue;
    // Une lettre faible de la racine (و ou ي) peut disparaître du mot (أَخ, racine ء خ و) : on la saute
    if (!sMeme(l, r[j]) && "وي".includes(r[j]) && j > 0 && sMeme(l, r[j - 1])) j--;
    if (sMeme(l, r[j])) {
      dans[i] = true; j--;
      if (grappes[i].includes("\u0651") && j >= 0 && r[j] === r[j + 1]) j--;
    }
  }
  if (r.slice(0, j + 1).some(x => !"وي".includes(x))) return esc(ar);
  let s = "", ouvert = false;
  grappes.forEach((g, i) => { if (dans[i] !== ouvert) { s += "*"; ouvert = dans[i]; } s += g; });
  if (fixe) { const parts = (ouvert ? s + "*" : s).split("*"), art = (parts[0].match(/^ال[\u064B-\u0652]*/) || [""])[0];
    // L'article n'appartient pas au schème : il reste sans couleur
    // Le ا du tanwīn final (مُبَكِّراً) n'appartient pas au schème non plus
    const fin = parts.length % 2 ? (parts[parts.length - 1].match(/ا?[\u064B-\u0652]*$/) || [""])[0] : "";
    if (fin && fin.includes("ا")) parts[parts.length - 1] = parts[parts.length - 1].slice(0, -fin.length);
    if (art) parts[0] = parts[0].slice(art.length);
    return (art ? esc(art) + "\u200D" : "") + gMarkLettres(parts, "gfixe") + (fin && fin.includes("ا") ? "\u200D" + esc(fin) : ""); }
  return gMark(ouvert ? s + "*" : s);
}
// Une ligne d'exemple : le mot (racine en couleur), sa traduction, et en dessous une remarque
// Le mot avec sa racine en couleur ; un verbe « passé / présent » est colorié des deux côtés et reste sur une ligne
const sMotAr = (w, fixe) => { const f = sLex(w.id), r = f && f.racine;
  return `<span class="ar${w.ar.includes(" / ") ? " vpaire" : ""}" lang="ar" dir="rtl">${w.ar.split(" / ").map(m => r ? sMotRacine(m, r, fixe) : esc(m)).join(" / ")}</span>`; };
const sLigne = (w, note, fixe) => {
  return `<div>${sMotAr(w, fixe)}<span>${esc(w.fr)}${note ? `<small>${note}</small>` : ""}</span></div>`; };
const sRacineAr = r => `<span class="ar rac" lang="ar" dir="rtl">${esc(r)}</span>`;
// Les mots du cours, un seul par écriture, dans l'ordre des leçons
const sUniques = ws => ws.filter((w, i, a) => a.findIndex(x => x.ar === w.ar) === i).sort((a, b) => a.l - b.l);
const sSansFin = t => String(t || "").replace(/[\u064B-\u0652]+$/, "");
const S_FORMES = {
  1: ["فَعَلَ", "يَفْعُلُ", "le sens de base du {{jidhr}}"], 2: ["فَعَّلَ", "يُفَعِّلُ", "faire faire, renforcer l'action"],
  3: ["فاعَلَ", "يُفاعِلُ", "agir avec quelqu'un ou envers lui"], 4: ["أَفْعَلَ", "يُفْعِلُ", "faire faire, rendre"],
  5: ["تَفَعَّلَ", "يَتَفَعَّلُ", "l'action que l'on reçoit de la forme II"], 6: ["تَفاعَلَ", "يَتَفاعَلُ", "agir les uns avec les autres"],
  7: ["اِنْفَعَلَ", "يَنْفَعِلُ", "subir l'action"], 8: ["اِفْتَعَلَ", "يَفْتَعِلُ", "agir pour soi"],
  9: ["اِفْعَلَّ", "يَفْعَلُّ", "prendre une couleur ou un défaut"], 10: ["اِسْتَفْعَلَ", "يَسْتَفْعِلُ", "demander, chercher à obtenir"] };
// Sous un schème : ce que veulent dire les deux couleurs
const S_LEGENDE = `<p class="slegende"><span class="gmark">le <span class="ar gi" lang="ar" dir="rtl">جِذْر</span>&lrm;</span> · <span class="gfixe">les lettres qui ne bougent pas</span></p>`;
const S_ROMAIN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
function sBlock(b) {
  if (b.racine) return `<div class="gex sarf">${b.racine.map(id => BY_ID[id]).filter(Boolean).map(w => { const f = sLex(w.id) || {};
    return sLigne(w, f.racine ? `${gTermHtml("jidhr")} du mot : ${sRacineAr(f.racine)}${RACINES[f.racine] ? " · " + esc(RACINES[f.racine]) : ""}` : ""); }).join("")}</div>`;
  if (b.famille) { const ws = sUniques(WORDS.filter(w => (sLex(w.id) || {}).racine === b.famille));
    return `<div class="sfam"><p>${sRacineAr(b.famille)}${RACINES[b.famille] ? ` porte l'idée ${/^[aeiouyéèêàâîôœ]/i.test(RACINES[b.famille]) ? "d'" : "de "}<b>${esc(RACINES[b.famille])}</b>.` : ""}</p>
      <div class="gex sarf">${ws.map(w => sLigne(w, esc(lessonNum(w.l)))).join("")}</div></div>`; }
  if (b.scheme) { const cle = sSansFin(b.scheme), ws = sUniques(WORDS.filter(w => sSansFin((sLex(w.id) || {}).schema) === cle));
    const tete = `<div class="sfam"><p class="sscheme"><span class="ar" lang="ar" dir="rtl">${sMotRacine(b.scheme, "ف ع ل", true)}</span></p>${S_LEGENDE}`;
    // Mots choisis pour la leçon : [mot, جِذْر, traduction, ce que le moule lui fait dire]. Plus clair que la liste
    // du cours quand celle-ci mêle des exceptions ou des mots dont le sens s'éloigne du moule
    if (b.mots) return tete + `<div class="gex sarf">${b.mots.map(([ar, r, fr, sens]) => `<div><span class="ar" lang="ar" dir="rtl">${sMotRacine(ar, r, true)}</span><span>${esc(fr)}${sens ? `<small>${gText(sens)}</small>` : ""}</span></div>`).join("")}</div></div>`;
    return tete + `
      ${ws.length ? `<div class="gex sarf">${ws.map(w => sLigne(w, "", true)).join("")}</div>` : `<p class="muted">Pas encore de mot du cours sur ce schème.</p>`}</div>`; }
  if (b.formes) return S_LEGENDE + `<div class="sformes">${b.formes.map(n => { const [p, m, sens] = S_FORMES[n] || [], v = sUniques(WORDS.filter(w => { const f = sLex(w.id); return f && f.nature === "verbe" && f.forme === n; }))[0];
    return `<div class="sforme"><b>Forme ${S_ROMAIN[n]}</b><span class="ar" lang="ar" dir="rtl">${sMotRacine(p, "ف ع ل", true)} · ${sMotRacine(m, "ف ع ل", true)}</span><small>${gText(sens)}</small>
      ${v ? `<span class="sex">${sMotAr(v, true)} ${esc(v.fr)}</span>` : ""}</div>`; }).join("")}</div>`;
  return "";
}

// --- Onglet Grammaire : où j'en suis, les chapitres et leurs leçons, le poème, les sources
function viewGrammar() {
  gSeen = {};
  if (gTermCards()) saveState();                    // termes connus avant l'arrivée de leurs cartes
  // Deux parties dans l'onglet : la phrase (naḥw) et le mot (ṣarf). Les révisions mélangent les deux.
  const part = gPart(), dePart = c => (c.domaine || "nahw") === part;
  const lessons = gLessons().filter(l => dePart(l.chap)), done = lessons.filter(gDone).length, due = gramDueQ().length, dueV = gramDueV().length;
  const next = lessons.find(l => !gDone(l));
  const learned = NAZM.filter(v => gCard(v.id)).length;
  const chapters = GRAMMAIRE.filter(dePart).sort((a, b) => a.n - b.n).map(c => `<section class="panel"><h3>${gText("{{bab}}", true)} ${c.domaine === "sarf" ? c.n - 100 : c.n} · ${gText(c.titre, true)}</h3>
      <div class="row between"><span class="muted">${esc(c.conseil || "")}</span><span class="ar gbabname" lang="ar" dir="rtl">${esc(c.ar)}</span></div>
      ${c.lecons.map(l => { const qs = gQuestions(l), ok = qs.filter(q => gIsKnown(q.id)).length, d = gDone(l);
        return `<button class="glesson ${d ? "done" : ""}" data-act="g-lesson" data-id="${l.id}"><span><b>${gText(l.titre, true)}</b><small>${gText(l.resume, true)}</small></span>
          <span class="pill ${d ? "known" : next && next.id === l.id ? "learn" : ""}">${d ? ok + " / " + qs.length + " acquis" : next && next.id === l.id ? "à faire" : "à venir"}</span></button>`; }).join("")}
      ${c.lecons.every(gDone) ? "" : String(gKnown) === String(c.n)
        ? `<div class="row center"><button class="btn small" data-act="g-known-yes" data-n="${c.n}">Oui, tout passer en révision</button><button class="btn small ghost" data-act="g-known-no">Annuler</button></div>`
        : `<button class="linkbtn" data-act="g-known" data-n="${c.n}">${gText("Je connais déjà ce {{bab}}", true)}</button>`}
      ${c.relu ? "" : `<p class="muted">Contenu à relire par un enseignant.</p>`}</section>`).join("");
  const showPoem = gOpen.poem === true;
  const poem = `<section class="panel"><button class="lhead" data-act="g-fold" data-k="poem" aria-expanded="${showPoem}"><span>${gText("Le {{nazm}}", true)} · ${learned} / ${NAZM.length} ${gText("{{bayt:pl}}", true)} appris</span><span class="muted">${showPoem ? "▾" : "▸"}</span></button>
      <p class="muted">Nazm al-Ājurrūmiyya, de ’Ubayd Rabbih Muhammad b. Ābbah ash-Shinqiti : la grammaire d'Ibn Ājurrūm mise en vers pour être retenue. Les vers s'apprennent au fil des leçons.</p>
      <div class="seg"><button data-act="g-nazm" data-on="1" aria-pressed="${gNazmOn()}">Je l'apprends</button><button data-act="g-nazm" data-on="0" aria-pressed="${!gNazmOn()}">Sans le ${gText("{{nazm}}", true)}</button></div>
      ${gNazmOn() && dueV ? `<button class="btn gold" data-act="g-review" data-w="v">${gText("Réviser le {{nazm}}", true)} · ${plural(dueV, "ligne")}</button>` : ""}
      ${gNazmOn() && learned ? `<button class="btn ghost" data-act="g-train" data-w="v">${gText("S'entraîner sur le {{nazm}}", true)}</button>
        <p class="muted">Réponses à écrire</p>
        <div class="seg"><button data-act="g-write" data-m="non" aria-pressed="${!gWrite()}">Choix seulement</button><button data-act="g-write" data-m="lettres" aria-pressed="${gWrite() && !gHarakat()}">Sans voyelles</button><button data-act="g-write" data-m="voyelles" aria-pressed="${gWrite() && gHarakat()}">Avec voyelles</button></div>
        <p class="muted">Clavier</p>
        <div class="seg"><button data-act="g-layout" data-m="classique" aria-pressed="${gLayout() === "classique"}">Clavier arabe classique</button><button data-act="g-layout" data-m="alpha" aria-pressed="${gLayout() === "alpha"}">Ordre de l'alphabet</button></div>` : ""}
      ${showPoem ? NAZM.map((v, k) => `${k === 0 || NAZM[k - 1].bab !== v.bab ? `<p class="gbab">${AR(v.babAr)}${gSourceBtn(v.bab, "dans l'édition")}</p>` : ""}<div class="gverse ${gCard(v.id) ? "" : "todo"}">${gVerseHtml(v)}<p>${esc(v.fr)}</p></div>`).join("") : ""}</section>`;
  const showSrc = gOpen.src === true;
  const sources = `<section class="panel"><button class="lhead" data-act="g-fold" data-k="src" aria-expanded="${showSrc}"><span>Sources</span><span class="muted">${showSrc ? "▾" : "▸"}</span></button>
      ${showSrc ? `<p>Le plan et les définitions suivent <b>al-Ājurrūmiyya</b> d'Ibn Ājurrūm (m. 723 H), cité en arabe dans chaque leçon. Les vers sont ceux du <b>nazm</b> de ’Ubayd Rabbih ash-Shinqiti, recopiés de l'édition établie sur manuscrits par ’Abdallah al-Hakami (1427 H). Les explications en français sont rédigées pour Mufrad à partir des commentaires classiques du texte ; les exemples viennent du vocabulaire des unités.</p>
        ${SOURCES.map(x => `<button class="glesson" data-act="g-src" data-id="${x.id}" data-p="${x.debut}"><span><b>${esc(x.titre)} ${AR(x.ar)}</b><small>${esc(x.auteur)} — ${esc(x.edition)}</small></span><span class="pill learn">ouvrir</span></button>`).join("")}` : ""}</section>`;
  // Glossaire : les termes arabes, leur définition, et le réglage de leur traduction
  const showGlo = gOpen.glo === true, mode = gTermMode(), dueT = gramDueT().length, nbT = gTermesConnus().length;
  const terms = grp => GLOSSAIRE.filter(t => t.groupe === grp).map(t => `<div class="gterm"><span class="ar" lang="ar" dir="rtl">${t.ar}</span><span><b>${esc(t.fr)}</b>${gGenre(t)}<small>${gText(t.def)}</small>${gContraires(t, "small")}</span></div>`).join("");
  const glossary = `<section class="panel"><button class="lhead" data-act="g-fold" data-k="glo" aria-expanded="${showGlo}"><span>Glossaire · ${GLOSSAIRE.length} termes</span><span class="muted">${showGlo ? "▾" : "▸"}</span></button>
      <p class="muted">Les termes de grammaire sont donnés en arabe. Chacun est traduit à sa première rencontre, puis reste seul : un appui dessus rouvre sa définition.</p>
      <div class="seg"><button data-act="g-mode" data-m="auto" aria-pressed="${mode === "auto"}">Progressif</button><button data-act="g-mode" data-m="fr" aria-pressed="${mode === "fr"}">Toujours traduit</button><button data-act="g-mode" data-m="ar" aria-pressed="${mode === "ar"}">Arabe seul</button></div>
      ${dueT ? `<button class="btn gold" data-act="g-review" data-w="t">Réviser ${plural(dueT, "terme")}</button>` : ""}
      ${nbT >= 4 ? `<button class="btn ghost" data-act="g-train" data-w="t">S'entraîner sur les termes</button><p class="muted">${plural(nbT, "terme")} déjà ${nbT > 1 ? "rencontrés" : "rencontré"} sur ${GLOSSAIRE.length}. Ils reviennent aussi dans la révision de grammaire.</p>` : ""}
      ${showGlo ? `<p class="muted">Les mots des livres et des poèmes</p>${terms("texte")}<p class="muted">Les mots de la phrase</p>${terms("grammaire")}${terms("sarf") ? `<p class="muted">Les mots du ṣarf</p>${terms("sarf")}` : ""}` : ""}</section>`;
  const partSeg = `<div class="seg gpart"><button data-act="g-part" data-p="sarf" aria-pressed="${part === "sarf"}">Le mot <span class="ar" lang="ar" dir="rtl">صَرْف</span></button><button data-act="g-part" data-p="nahw" aria-pressed="${part === "nahw"}">La phrase <span class="ar" lang="ar" dir="rtl">نَحْو</span></button></div>`;
  const troisieme = part === "sarf" ? `<div><b>${Object.keys(typeof RACINES !== "undefined" ? RACINES : {}).length}</b>${gText("{{jidhr:pl}}", true)} dans le cours</div>` : `<div><b>${learned}</b>${gText("{{bayt:pl}}", true)} appris</div>`;
  return `<section class="card"><h3>Grammaire</h3>${partSeg}
      <div class="tiles"><div><b>${done} / ${lessons.length}</b>leçons faites</div><div><b>${due + dueV}</b>à revoir</div>${troisieme}</div>
      ${due ? `<button class="btn gold" data-act="g-review" data-w="q">Réviser ${due > 15 ? "15 questions sur " + due : plural(due, "question")}</button>` : ""}
      ${done ? `<button class="btn ghost" data-act="g-train" data-w="q">S'entraîner : dix questions</button>` : ""}
      ${next ? `<button class="btn ${due ? "ghost" : ""}" data-act="g-lesson" data-id="${next.id}">${done ? "Leçon suivante" : "Commencer"} : ${gText(next.titre, true)}</button>` : lessons.length ? `<p class="muted">Toutes les leçons disponibles sont faites. La suite arrive.</p>` : ""}</section>
    ${chapters || `<p class="muted">Les leçons de cette partie arrivent.</p>`}${part === "nahw" ? poem : ""}${glossary}${part === "nahw" ? sources : ""}${gTermSheet()}${gSourceView()}`;
}

// --- Les termes de grammaire dans l'onglet Glossaire : on y retrouve un mot oublié sans passer par la Grammaire.
// Avec une recherche, seuls les termes qui y répondent ; sans recherche, une liste repliée, rangée comme dans la Grammaire.
let gGloTab = false;   // liste des termes dépliée dans l'onglet Glossaire
const G_GROUPES = [["sarf", "Les mots du ṣarf"], ["grammaire", "Les mots de la phrase"], ["texte", "Les mots des livres et des poèmes"]];
const gTermeLigne = t => `<div class="gterm"><button class="term ar" lang="ar" dir="rtl" data-act="g-term" data-id="${t.id}">${t.ar}</button><span><b>${esc(t.fr)}</b>${gGenre(t)}<small>${gText(t.def)}</small>${gContraires(t, "small")}</span></div>`;
function gTermesGlossaire(q) {
  gSeen = {};
  if (q) {
    const hits = GLOSSAIRE.filter(t => [t.ar, t.pl, t.fr, t.frPl, t.frF, t.frFPl].some(x => x && plain(x).includes(q)));
    return hits.length ? `<section class="panel"><h3>${plural(hits.length, "terme")} de grammaire</h3>${hits.map(gTermeLigne).join("")}</section>` : "";
  }
  return `<section class="panel"><button class="lhead" data-act="g-glo-tab" aria-expanded="${gGloTab}"><span>Termes de grammaire · ${GLOSSAIRE.length}</span><span class="muted">${gGloTab ? "▾" : "▸"}</span></button>
    ${gGloTab ? G_GROUPES.map(([g, titre]) => { const ts = GLOSSAIRE.filter(t => t.groupe === g); return ts.length ? `<p class="muted">${titre}</p>${ts.map(gTermeLigne).join("")}` : ""; }).join("") : ""}</section>`;
}

// --- Clics de l'onglet et des séances de grammaire (appelé par l'application pour les actions « g-… »)
function gramClick(act, el) {
  if (act.startsWith("g-pl-")) { if (plClick(act, el)) render(); return; }   // planches de lecture (js/lecture.js)
  switch (act) {
    case "g-lesson": gStartLesson(el.dataset.id); break;
    case "g-review": gStartReview(el.dataset.w); break;
    case "g-train": gStartTraining(el.dataset.w); break;
    case "g-write": S.ecrire = el.dataset.m !== "non"; S.harakat = el.dataset.m === "voyelles"; saveState(); break;
    case "g-layout": S.clavier = el.dataset.m; saveState(); break;
    case "g-known": gKnown = el.dataset.n; break;
    case "g-known-no": gKnown = null; break;
    case "g-known-yes": gMarkKnown(Number(el.dataset.n)); noter("lecon_validee", "grammaire:" + el.dataset.n); gKnown = null; sfx("ok"); break;
    case "g-quit":
      if (gs && !gs.over) noter("g_quittee", gs.kind, { ...gStats(), pos: gs.i, total: gs.steps.length });   // statistiques
      gs = null; gTerm = null; gSrc = null; break;
    case "g-back": if (gs && gs.i > 0) { gs.i--; gs.picked = null; gs.typed = ""; gs.checked = false; gs.tq = Date.now(); } break;
    case "g-next": gNext(); break;
    case "g-pick": { const k = Number(el.dataset.k); gs.picked = gs.picked === k ? null : k; sfx("tap"); break; }
    case "g-check": if (gs.picked !== null || gs.typed) gCheck(); break;
    case "g-fold": gOpen[el.dataset.k] = !(gOpen[el.dataset.k] === true); break;
    case "g-nazm": S.nazm = el.dataset.on === "1"; saveState(); break;
    case "g-src": gSrc = { id: el.dataset.id, p: Number(el.dataset.p) || 1, zoom: false }; noter("source", el.dataset.id, { p: gSrc.p }); break;
    case "g-src-close": gSrc = null; break;
    case "g-src-zoom": gSrc.zoom = !gSrc.zoom; break;
    case "g-src-go": { const s = SOURCES.find(x => x.id === gSrc.id); gSrc.p = Math.max(1, Math.min(s.pages, gSrc.p + Number(el.dataset.d))); gSrc.zoom = false; break; }
    case "g-term": gTerm = el.dataset.id; noter("terme", el.dataset.id); break;
    case "g-term-close": gTerm = null; break;
    case "g-glo-tab": gGloTab = !gGloTab; break;
    case "g-son": if (AUDIO[el.dataset.id]) speak(el.dataset.id, "definition"); break;          // seulement un enregistrement
    case "g-sons-rec": gTerm = null; startGuide(el.dataset.ids.split(","), "#grammaire"); return;   // mode guidé sur ces sons, retour à la grammaire
    case "g-mode": S.termes = el.dataset.m; saveState(); break;
    case "g-part": S.gpart = el.dataset.p; saveState(); break;
  }
  render();
}

// --- Arabe glissé dans du français : ses voyelles (au-dessus comme au-dessous) dépassent de la ligne et touchaient la ligne voisine.
// Chaque mot arabe devient un bloc en ligne dont la hauteur couvre exactement son encre, mesurée avec la police réellement utilisée :
// la ligne qui le contient s'agrandit juste ce qu'il faut, les autres ne bougent pas. Deux lignes ne peuvent donc plus se chevaucher,
// quel que soit l'écran, la police ou le texte. Cela vaut pour tout l'arabe glissé dans une phrase, partout dans l'application.
(function () {
  if (typeof document === "undefined" || typeof MutationObserver !== "function") return;
  const ctx = document.createElement("canvas").getContext("2d"), MARGE = 2;   // 2 px d'air au-dessus et au-dessous de l'encre
  const CIBLES = ".gi, .ar";
  // un mot arabe est « glissé dans une phrase » quand du texte l'entoure dans le même bloc
  // (un mot pris dans une suite de mots arabes regarde la phrase autour de la suite)
  const dansPhrase = el => [...(el.parentNode.classList.contains("ar-suite") ? el.parentNode.parentNode : el.parentNode).childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  function espacer(el) {
    const cs = getComputedStyle(el), cle = cs.fontSize + "|" + cs.fontFamily + "|" + el.textContent;
    if (el.dataset.esp === cle) return;
    // un mot posé à part (titre, case de tableau) n'est pas concerné ; un terme cliquable (souligné en pointillé) l'est
    if (!el.dataset.esp && cs.display !== "inline" && !el.classList.contains("term")) return;
    if (!el.dataset.esp && !el.classList.contains("gi") && !dansPhrase(el)) return;
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = ctx.measureText(el.textContent);
    if (!m.actualBoundingBoxAscent && !m.actualBoundingBoxDescent) return;
    // Avec un interligne nul, la boîte du mot est une ligne sans hauteur, placée à mi-chemin entre le haut et le bas de la police
    const mi = (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
    el.style.display = "inline-block"; el.style.lineHeight = "0";
    el.style.paddingTop = Math.max(0, m.actualBoundingBoxAscent - mi + MARGE) + "px";
    el.style.paddingBottom = Math.max(0, m.actualBoundingBoxDescent + mi + MARGE) + "px";
    el.dataset.esp = cle;
  }
  // Ligne d'exemple (.gex) : quand l'arabe ne tient pas dans sa colonne, l'arabe passe au-dessus et le français en dessous,
  // chacun sur toute la largeur. Rien ne déborde ni ne se coupe, quelle que soit la longueur du mot ou la largeur de l'écran.
  const deborde = col => col.scrollWidth > col.clientWidth + 1 || [...col.querySelectorAll(CIBLES)].some(a => {
    const r = a.getBoundingClientRect(), c = col.getBoundingClientRect();
    return r.width && (r.right > c.right + 1 || r.left < c.left - 1);
  });
  function empiler(ligne) {
    ligne.classList.remove("pile");
    if ([...ligne.children].some(deborde)) ligne.classList.add("pile");
  }
  const passe = () => { document.querySelectorAll(CIBLES).forEach(espacer); document.querySelectorAll(".gex > div").forEach(empiler); };
  addEventListener("resize", passe);
  // Les écrans sont redessinés en remplaçant leur contenu : on repasse aussitôt, avant que l'écran ne s'affiche
  new MutationObserver(passe).observe(document.documentElement, { childList: true, subtree: true });
  // Une police qui finit de charger change les mesures : on mesure de nouveau
  if (document.fonts) document.fonts.addEventListener("loadingdone", () => { document.querySelectorAll("[data-esp]").forEach(e => { e.dataset.esp = "x"; }); passe(); });
})();
