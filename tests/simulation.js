// Test de bout en bout, sans navigateur : charge le contenu et l'application avec un faux document,
// puis joue une leçon, une révision avec une erreur et des révisions du jour, en vérifiant les règles clés.
// Lancement : node tests/simulation.js
const fs = require("fs"), path = require("path"), assert = require("assert");
const lire = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const unites = fs.readdirSync(path.join(__dirname, "..", "js", "unites")).filter(f => f.endsWith(".js")).sort();
const gram = fs.readdirSync(path.join(__dirname, "..", "js", "grammaire")).filter(f => f.endsWith(".js")).sort();
const lect = fs.readdirSync(path.join(__dirname, "..", "js", "lecture")).filter(f => f.endsWith(".js")).sort();   // leçons de « Lire l'arabe »
const code = [lire("js/contenu.js"), ...unites.map(f => lire("js/unites/" + f)), lire("js/assemblage.js"), lire("js/lexique.js"), lire("js/suites.js"),
  lire("js/clavier.js"), lire("js/grammaire.js"), ...gram.map(f => lire("js/grammaire/" + f)), lire("js/lecture.js"), ...lect.map(f => lire("js/lecture/" + f)), lire("js/tableau-lettres.js"), lire("js/tableau.js"), lire("js/makharij.js"), lire("js/statistiques.js"), lire("js/accueil.js"), lire("js/textes.js"), lire("js/seance.js"), lire("js/app.js")].join("\n");
gram.forEach(f => assert.ok(lire("index.html").includes("js/grammaire/" + f), "index.html ne charge pas js/grammaire/" + f));
// Chaque fichier d'unité doit aussi être déclaré dans la page, sinon il ne serait jamais chargé
unites.forEach(f => assert.ok(lire("index.html").includes("js/unites/" + f), "index.html ne charge pas js/unites/" + f));
// Hors ligne : tout ce que charge index.html doit être copié à l'installation du service worker, et chaque fichier listé doit exister
{
  const sw = lire("sw.js"), base = JSON.parse(sw.slice(sw.indexOf("const BASE = ") + 13, sw.indexOf("];", sw.indexOf("const BASE = ")) + 1));
  const charges = [...lire("index.html").matchAll(/(?:src|href)="([^"#:]+)"/g)].map(m => m[1]);
  assert.deepStrictEqual(charges.filter(f => !base.includes(f)), [], "fichiers chargés par index.html absents de la copie hors ligne (BASE de sw.js)");
  assert.deepStrictEqual(base.filter(f => f !== "./" && !fs.existsSync(path.join(__dirname, "..", f))), [], "fichiers de BASE (sw.js) introuvables");
  assert.ok(sw.includes(lire("index.html").match(/src="(https:[^"]+supabase[^"]+)"/)[1]), "la bibliothèque de la base chargée par index.html est celle que garde le service worker");
}

// Audit du lexique (outils/audit-lexique.js) : aucune erreur bloquante (identifiant en double, champ vide, leçon inconnue,
// mot écrit deux fois). Le reste du rapport est à relire par un humain et ne bloque pas.
{
  const { chargerUnites, auditer } = require("../outils/audit-lexique.js");
  const audit = auditer(chargerUnites());
  assert.deepStrictEqual(audit.erreurs, [], "audit du lexique : erreurs bloquantes");
  assert.ok(audit.total > 300 && audit.relire.memeSens.some(x => x.mots.some(m => m.startsWith("x08 "))), "audit du lexique : les doublons de sens sont repérés");
  // L'audit voit bien ce qu'on lui demande de voir, sur des mots inventés
  const essai = auditer([{ n: 1, lecons: [[1, "a"]], mots: [
    { id: "t1", l: 1, ar: "بَيْت", fr: "maison" }, { id: "t1", l: 2, ar: "دار", fr: "maison" }, { id: "t3", l: 1, ar: "الشَمْس", fr: "" }] }]);
  assert.deepStrictEqual([essai.erreurs.length, essai.relire.sansVoyelles.length, essai.relire.shadda.filter(x => x.article).length, essai.relire.memeSens.length],
    [3, 1, 1, 1], "audit du lexique : double identifiant, champ vide, leçon inconnue, mot sans voyelles, shadda perdue après l'article, même sens");
}

// Faux environnement de navigateur, réduit à ce que l'application utilise
const store = {};
const el = () => ({ innerHTML: "", textContent: "", setAttribute() {}, removeAttribute() {}, dataset: {}, focus() { document.activeElement = this; }, querySelector: () => null });
global.localStorage = { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } };
// Les écouteurs posés par l'application sont gardés, pour pouvoir simuler un appui sur un bouton (data-act)
const ecouteurs = {};
global.document = { getElementById: el, querySelectorAll: () => [], addEventListener(t, f) { (ecouteurs[t] = ecouteurs[t] || []).push(f); },
  dispatchSaisie: (type, cible) => (ecouteurs[type] || []).forEach(f => f({ target: cible })),   // input / change d'un curseur ou d'un champ
  dispatchClic: (act, data) => (ecouteurs.click || []).forEach(f => f({ target: { closest: () => ({ dataset: { act, ...(data || {}) } }) } })),
  dispatchChange: target => (ecouteurs.change || []).forEach(f => f({ target })) };   // choix de fichiers, menus
global.window = { addEventListener() {} };
global.location = { hash: "" };
global.speechSynthesis = { getVoices: () => [] };
global.navigator = {};
global.indexedDB = { open() { throw new Error("absent"); } };
global.URL = { createObjectURL: () => "blob:x", revokeObjectURL() {} };
// Images des makhārij présentes dans le dépôt : le test vérifie que chaque lettre a la sienne
global.IMAGES_MAKHARIJ = fs.readdirSync(path.join(__dirname, "..", "sources", "makharij"));

const r = new Function(code + `
// Joue la séance en cours jusqu'au bout ; si failOnce est vrai, rate volontairement la première question
const run = failOnce => {
  let n = 0, failed = false, firstFail = null;
  while (!sess.over && n < 3000) {
    const t = sess.tasks[sess.i], c = sess.cur; n++;
    sessHead(); viewTask(); sessFoot();                       // chaque écran doit pouvoir s'afficher
    if (t.kind === "q" && t.ex === "ecrire") {                 // mot à écrire : on tape le mot juste (ou une lettre fausse)
      c.typed = failOnce && !failed ? "ب" : BY_ID[t.id].ar;
      if (failOnce && !failed) { failed = true; firstFail = t.id; }
      verifier(); sessFoot();                                   // comme le bouton « Vérifier »
    } else if (t.kind === "q") {
      const good = c.opts.findIndex(o => o.id === t.id);
      c.picked = failOnce && !failed ? (good + 1) % c.opts.length : good;
      if (failOnce && !failed) { failed = true; firstFail = t.id; }
      c.checked = true; answer(t, c.opts[c.picked].id === t.id, 4000, c.opts[c.picked].id); sessFoot();   // comme le bouton « Vérifier »
    }
    if (t.kind === "match") t.ids.forEach(id => { c.done[id] = true; });
    if (t.kind === "ordre") { c.slots = suiteIds(suiteParId(t.suite)).slice(); c.pool = []; verifierOrdre(); sessFoot(); }   // cartes posées dans l'ordre
    sess.hist.push({ task: t, cur: c }); sess.i++; showTask();
  }
  sess.peek = 0; viewTask(); sessFoot(); sess.peek = null;   // la relecture d'une carte passée s'affiche aussi
  return { n, firstFail };
};
const out = {};
out.items = ITEMS.length;
out.options = ITEMS.map(it => distractors(it).length);        // nombre de mauvaises réponses proposées pour chaque élément
viewHome(); viewWords(); viewVoices(); viewSettings(); viewAdvanced(); viewSheet(1); viewSheet(101);
// Alphabet : un groupe entier par séance, avec une question sur les formes ; une lettre non liante n'a que deux dessins
startLearn(101); out.formes = sess.tasks.filter(t => t.ex === "f2l").length; run(false);
// Makhārij : dix-sept endroits, chaque lettre de l'alphabet dans un seul, et un repère qui tient dans le dessin ;
// la fiche d'une lettre montre le dessin, le nom arabe de l'endroit, et le second endroit de و et ي
out.makharij = MAKHARIJ.length; out.makharijIds = new Set(MAKHARIJ.map(m => m.id)).size;
out.makharijLettres = LETTERS.map(l => MAKHARIJ.filter(m => m.lettres.includes(l.ar)).length);
// chaque lettre a son image, et chaque image nommée existe dans sources/makharij/
out.makharijHors = [...LETTERS.map(l => MAKHRAJ_IMAGE[l.ar] || "(" + l.ar + ")"), ...Object.values(MAKHRAJ_MADD)].filter(n => !IMAGES_MAKHARIJ.includes(n + ".webp"));
out.makharijInconnues = MAKHARIJ.flatMap(m => m.lettres).filter(c => c !== "ء" && !LETTERS.some(l => l.ar === c));
out.makharijFiche = [viewIntro(BY_ID.l7).includes("sources/makharij/"), viewIntro(BY_ID.l7).includes("الشَّفَتان"), viewIntro(BY_ID.l1).includes("alif-madd.webp"),
  viewIntro(BY_ID.l6).includes("الجَوْف"), viewIntro(BY_ID.l7).includes("الجَوْف"), makhrajHtml({ ar: "x" })];
out.lettres = Object.keys(S.cards).length; out.alif = Object.values(formsOf(BY_ID.l1)).join("|"); out.ba = Object.values(formsOf(BY_ID.l7)).join("|");
S.cards = {}; S.days = {}; S.log = [];
// Rognage : un son entouré de silence est proposé sans ses bords, et le fichier produit a la bonne taille
const faux = new Float32Array(16000); for (let i = 4000; i < 8000; i++) faux[i] = Math.sin(i / 5) * 0.5;
const [ta, tb] = autoTrim(faux, 16000); out.rognage = [ta, tb];
out.wav = wavBytes(faux, 16000, ta, tb).byteLength; out.pics = peaksOf(faux, 8).map(v => v > 0.1);
// Valider sans faire : les éléments entrent en révision dès aujourd'hui, et une révision réussie les rend acquis
out.valides = markKnown(itemsOf(13)); out.dusValides = itemsOf(13).filter(isDue).length;
startDaily(); run(false); out.acquisValides = itemsOf(13).filter(isKnown).length;
S.cards = {}; S.days = {}; S.log = [];
// Pliage : par défaut seule l'unité en cours est dépliée ; un choix fait à la main l'emporte
out.ouvertes = UNITS.filter(x => isOpen(x, nextLesson())).map(x => x.n);
S.fold = { 0: true, 2: false }; out.ouvertesChoix = UNITS.filter(x => isOpen(x, nextLesson())).map(x => x.n); S.fold = {};
viewHome();
startLearn(1); run(false);
out.apresLecon = Object.keys(S.cards).length;
out.echeanceReussi = diffDays(today(), S.cards.w01.due);
startDrill(itemsOf(12), "Leçon 12"); const d = run(true);
out.rate = d.firstFail; out.echeanceRate = diffDays(today(), S.cards[d.firstFail].due);
out.apresRevision = Object.keys(S.cards).length;
out.serie = streak();
S.offset = 3; out.dus = ITEMS.filter(isDue).length; startDaily(); run(false);
out.dusApres = ITEMS.filter(isDue).length;
S.offset = 40; startDaily(); if (sess && !sess.over) run(false); S.offset = 41;
out.acquis = ITEMS.filter(isKnown).length;
// Voix : un fichier choisi attend d'être écouté ; seul le dépôt confirmé le rend audible
addPending("w01", { faux: true }); addPending("w02", { faux: true });
out.attente = pending.length; out.avantDepot = Boolean(AUDIO.w01); out.vueAttente = viewVoices().includes("À écouter avant de déposer");
dropPending("w02"); out.deposes = confirmPending(); out.apresDepot = Boolean(AUDIO.w01) && !AUDIO.w02;
// Reprise du rognage : l'enregistrement déposé garde son fichier d'origine et peut repasser en liste d'attente
out.origine = Boolean(CLIPS.w01 && CLIPS.w01.orig && CLIPS.w01.cut);
addPending("w01", CLIPS.w01.orig, { a: 0.1, b: 0.4 }); out.reprise = pending.length === 1 && pending[0].preset.b === 0.4; dropPending("w01");
// Plusieurs voix pour un même élément : ordre fixe, bouton « autre voix », choix des lecteurs dans les réglages
READERS.push("A", "B"); SHARED.w05 = [{ vid: "1", url: "u-A", auteur: "A" }, { vid: "2", url: "u-B", auteur: "B" }];
refreshAudio("w05"); out.voix1 = AUDIO.w05; S.voiceIdx = { w05: 1 }; refreshAudio("w05"); out.voix2 = AUDIO.w05;
S.voiceIdx = {}; S.readers = ["B"]; refreshAudio("w05"); out.voixChoisie = [voicesFor("w05").length, AUDIO.w05];
S.readers = ["Z"]; out.voixRepli = voicesFor("w05").length; S.readers = [];
out.maVoixDabord = voicesFor("w01")[0].vid; out.boutonAutre = speakBtn("w05").includes("voice-next") && !speakBtn("w01").includes("voice-next");
delete SHARED.w05; READERS.length = 0; refreshAudio("w05");
// Vocabulaire : une correction publiée remplace la valeur, un mot ajouté rejoint sa leçon, et tout se défait
const frAvant = BY_ID.w01.fr, nbAvant = ITEMS.length, nbLecon = itemsOf(1).length;
applyContent([{ element: "w01", champ: "traduction", valeur: "essai", etat: "publie" }, { element: "w02", champ: "traduction", valeur: "ignoré", etat: "recommande" }],
  [{ id: "abc", lecon: 1, arabe: "كِتابٌ", translitteration: "kitābun", traduction: "un livre", note: "", etat: "publie" }, { id: "def", lecon: 999, arabe: "x", traduction: "y", etat: "publie" }]);
out.voc = [BY_ID.w01.fr, BY_ID.w02.fr !== "ignoré", ITEMS.length - nbAvant, itemsOf(1).length - nbLecon, Boolean(BY_ID["m-abc"])];
// Un mot publié sans leçon du manuel n'est plus écarté : il est rangé hors manuel
out.vocLibre = [BY_ID["m-def"] && BY_ID["m-def"].l, itemsOf(LECON_LIBRE).length];
viewWords(); viewHome();
applyContent([], []); out.vocDefait = [BY_ID.w01.fr === frAvant, ITEMS.length === nbAvant, !BY_ID["m-abc"]];
// Liste des mots : seule la leçon en cours est dépliée ; la recherche ignore voyelles, accents et majuscules
S.cards = {}; S.fold = {}; listOpen = {};
out.listeRepliee = (wordList().match(/class="wrow"/g) || []).length;
wordQuery = "سلام"; out.rechercheAr = (wordList().match(/class="wrow"/g) || []).length > 0;
wordQuery = "FRERE"; out.rechercheFr = (wordList().match(/class="wrow"/g) || []).length > 0; wordQuery = "";
// Deux appareils progressent chacun hors ligne, puis se synchronisent avec le compte :
// aucune réponse n'est perdue, l'ordre de synchronisation ne change rien, et refusionner ne change plus rien.
const copie = () => JSON.parse(JSON.stringify({ cards: S.cards, log: S.log, days: S.days }));
S.cards = {}; S.days = {}; S.log = []; S.offset = 0;
startLearn(1); run(false); const tel = copie();                     // le téléphone apprend la leçon 1
S.cards = {}; S.days = {}; S.log = [];
startLearn(2); run(false); S.offset = 1; startDrill(itemsOf(1).slice(0, 2), "x"); run(true); const pc = copie(); S.offset = 0;  // l'ordinateur, la leçon 2 et deux mots de la 1
const compte1 = mergeProgress(tel, {}), compte2 = mergeProgress(pc, compte1);                         // le téléphone synchronise, puis l'ordinateur
const autreOrdre = mergeProgress(tel, mergeProgress(pc, {}));
out.fusion = {
  rienPerdu: compte2.log.length === tel.log.length + pc.log.length,
  cartes: Object.keys(compte2.cards).length === new Set([...Object.keys(tel.cards), ...Object.keys(pc.cards)]).size,
  plusRecente: compte2.cards.w01.last === [tel.cards.w01, pc.cards.w01].map(c => c.last).sort().pop(),
  ordre: JSON.stringify(compte2) === JSON.stringify(autreOrdre),
  stable: JSON.stringify(mergeProgress(compte2, compte2)) === JSON.stringify(compte2) && JSON.stringify(mergeProgress(tel, compte2)) === JSON.stringify(compte2)
};
S.cards = {}; S.days = {}; S.log = [];
// Statistiques : les événements attendent en file ; un refus vide la file, efface l'identifiant et arrête le comptage ;
// l'identifiant d'appareil est stable dans la journée, puis renouvelé le lendemain
fileMesure = []; S.mesure = true;
noter("clic", "learn:3"); startLearn(2); const fileAvant = fileMesure.map(e => e.type + "/" + e.detail);
const id1 = appareilId(), id2 = appareilId();
localStorage.setItem(APPAREIL_KEY, JSON.stringify({ id: id1, jour: addDays(today(), -1) })); const id3 = appareilId();
// Une séance jouée avec une erreur : chaque réponse est notée avec son exercice, sa justesse, son rang et le choix faux
fileMesure = []; run(true);
const reps = fileMesure.filter(e => e.type === "reponse"), faux1 = reps.find(e => !e.donnees.ok), fin = fileMesure.find(e => e.type === "seance_fin");
// Séance quittée en cours de route
startLearn(3); fileMesure = []; sess.i = 2; document.dispatchClic("quit");
const quittee = fileMesure.find(e => e.type === "seance_quittee");
// Reprise : une leçon quittée après quelques cartes repart de la carte suivante, avec ses compteurs,
// le panneau de la leçon le propose, et une fois la leçon finie il n'y a plus rien à reprendre
startLearn(4); const tachesAvant = sess.tasks.map(t => t.id + (t.ex || t.kind)).join();
showTask(); sess.hist.push({}); sess.i++; showTask();                                  // fiche du premier mot passée
{ const t = sess.tasks[sess.i], c = sess.cur; answer(t, c.opts.findIndex(o => o.id === t.id) < 0, 4000, null); }   // une erreur
document.dispatchClic("quit");
const repriseVue = viewSheet(4).includes('data-act="resume"');
const repriseAccueil = viewHome().includes('data-act="resume" data-l="4">Reprendre');   // bouton en haut du parcours
resumeLearn(4);
out.reprise4 = { carte: sess.i === 2, taches: sess.tasks.length === tachesAvant.split(",").length + 1, compteurs: sess.answers === 1 && sess.correct === 0,
  erreur: Object.values(sess.st).some(x => x.err), panneau: repriseVue, accueil: repriseAccueil };
run(false); out.reprise4.finie = !(S.reprise || {})[4] && !viewSheet(4).includes('data-act="resume"') && !viewHome().includes('data-l="4">Reprendre');
// Ouverture : contexte calculé sur l'appareil ; la deuxième ouverture du jour n'est plus « première du jour »
fileMesure = []; localStorage.removeItem(MESURE_KEY); noterOuverture(); noterOuverture();
const ouv = fileMesure.filter(e => e.type === "ouverture").map(e => e.donnees);
const texteTape = JSON.stringify(fileMesure).includes("سِرّ");   // aucun texte tapé ne doit partir
choisirMesure(false); noter("clic", "x");
out.mesure = { file: fileAvant.slice(0, 2), stable: Boolean(id1) && id1 === id2, renouvele: id3 !== id1,
  refus: fileMesure.length === 0 && localStorage.getItem(APPAREIL_KEY) === null && localStorage.getItem(MESURE_KEY) === null,
  reglage: viewAdvanced().includes("Ne pas me compter") && !viewSettings().includes("Ne pas me compter") && viewSettings().includes('href="#avance"'),   // dans les paramètres avancés
  reponses: reps.length > 0 && reps.every(e => e.detail && e.donnees.ex && typeof e.donnees.ok === "boolean" && e.donnees.rang >= 1 && e.donnees.etat),
  choixFaux: Boolean(faux1 && faux1.donnees.choix && faux1.donnees.choix !== faux1.detail),
  fin: Boolean(fin && fin.donnees.l === "2" && fin.donnees.rep === reps.length && fin.donnees.justes === reps.length - 1),
  quittee: Boolean(quittee && quittee.donnees.pos === 2 && quittee.donnees.l === "3"),
  ouverture: ouv.length === 2 && ouv[0].njour === true && ouv[1].njour === false && ouv[0].anc === 0 && "serie" in ouv[0],
  tranches: [tranche(5, T_JOURS), tranche(20, T_JOURS), tranche(400, T_JOURS), tranche(-1, T_JOURS)].join(","),
  sansTexte: !texteTape };
choisirMesure(true); fileMesure = []; sess = null;
// Grammaire : cohérence du contenu, puis une leçon et une révision jouées jusqu'au bout, chaque écran affiché
const gq = gLessons().flatMap(l => l.questions), gids = [...gq.map(x => x.id), ...NAZM.map(v => v.id), ...gLessons().map(l => l.id)];
// Édition de référence : chaque page annoncée existe, chaque bab du poème y a sa page, et la visionneuse s'affiche
const srcN = SOURCES.find(x => x.id === "nazm");
out.srcPages = Array.from({ length: srcN.pages }, (x, k) => srcN.dossier + "p-" + String(k + 1).padStart(2, "0") + ".webp");
out.srcBabs = [...new Set(NAZM.map(v => v.bab))].filter(b => !srcN.babs[b]);
gSrc = { id: "nazm", p: srcN.debut, zoom: false }; out.srcVue = gSourceView().includes("p-07.webp"); gSrc = null;
// Le premier vers, tel qu'il figure dans l'édition de référence
out.premierVers = NAZM[0].a;
// Exemples : la partie dont on parle ressort en couleur, sans astérisque visible ; la liaison des lettres est gardée
// seulement quand la lettre coupée s'attache à la suivante (pas après un alif) ; la règle porte « À retenir »
const pageSignes = gLessons().find(l => l.id === "g1b").pages[0].blocs.map(gBlock).join("");
out.marques = { n: (pageSignes.match(/class="gmark"/g) || []).length, sansEtoile: !/<span class="ar"[^>]*>[^<]*\\*/.test(pageSignes),
  liant: gMark("البَيْ*تِ*") === 'البَيْ\\u200D<span class="gmark">\\u200Dتِ</span>', sansLiant: gMark("كِتا*بٌ*") === 'كِتا<span class="gmark">بٌ</span>',
  // Voyelle seule : texte entier dessous, le même sans la voyelle dessus
  voyelle: gMark("كِتاب*ٌ*") === '<span class="gvoy">كِتابٌ<span class="gvoy-dessus" aria-hidden="true">كِتاب</span></span>',
  regle: pageSignes.includes('class="regle"><span class="regle-tag">★ Nouveau · Règle</span>') };
// Citation du texte de référence en fin de page : sur chaque page, plus rien d'autre ne la suit ; sur « Les signes du ism »,
// elle vient après les exemples et la règle
const pagesG = gLessons().flatMap(l => l.pages || []), signesOrd = gOrdre(gLessons().find(l => l.id === "g1b").pages[0].blocs).map(gBlock).join("");
out.citationFin = { partout: pagesG.every(pg => { const o = gOrdre(pg.blocs), k = o.findIndex(b => b.matn); return k < 0 || o.slice(k).every(b => b.matn); }),
  apresRegle: signesOrd.indexOf('class="matn"') > signesOrd.indexOf('class="regle"'), memesBlocs: pagesG.every(pg => gOrdre(pg.blocs).length === pg.blocs.length) };
out.gramDoubles = gids.filter((id, i) => gids.indexOf(id) !== i);
out.gramFautes = [
  ...gq.filter(x => x.nature ? !["ism", "fil", "harf"].includes(x.nature) || !BY_ID[x.mot] : !(x.q && x.choix && x.choix.length >= 2 && x.bon >= 0 && x.bon < x.choix.length)).map(x => x.id),
  ...gq.filter(x => !x.pourquoi).map(x => x.id + " (sans explication)"),
  ...gLessons().flatMap(l => (l.vers || []).filter(v => !gVerse(v)).map(v => l.id + " -> " + v)),
  ...NAZM.filter(v => !(v.a && v.b && v.fr && v.bab && v.babAr)).map(v => v.id)];
// Tout {{terme}} cité existe dans le glossaire ; aucune translittération savante ne reste dans les textes
const gTxt = JSON.stringify(GRAMMAIRE) + JSON.stringify(GLOSSAIRE.map(t => t.def));
out.gramTermes = [...gTxt.matchAll(/\{\{([a-z-]+)(:pl)?\}\}/g)].filter(m => !gTermOf(m[1]) || (m[2] && !gTermOf(m[1]).pl)).map(m => m[0]);
// Un terme est traduit tant que sa leçon n'est pas terminée, puis reste seul ; les réglages forcent l'un ou l'autre
S.connus = {}; S.termes = "auto"; gSeen = {}; out.termeAvant = gText("{{ism}}").includes("gloss");
S.connus = { ism: true }; gSeen = {}; out.termeApres = !gText("{{ism}}").includes("gloss");
S.termes = "fr"; gSeen = {}; out.termeFr = gText("{{ism}}").includes("gloss"); S.termes = "ar"; S.connus = {}; gSeen = {}; out.termeAr = !gText("{{ism}}").includes("gloss");
S.termes = "auto"; gTerm = "bayt"; out.termeFiche = gTermSheet().includes("أَبْيات"); gTerm = null;
// Contraires : chaque id nommé existe, et la fiche des deux termes montre l'autre, cliquable
out.contrairesFaux = GLOSSAIRE.flatMap(t => (t.contraire || []).filter(id => !gTermOf(id) || id === t.id).map(id => t.id + " -> " + id));
gTerm = "madi"; const ficheMadi = gTermSheet(); gTerm = "mudari"; const ficheMudari = gTermSheet(); gTerm = null;
out.contraireFiche = ficheMadi.includes("Par opposition à") && ficheMadi.includes('data-id="mudari"') && ficheMudari.includes('data-id="madi"') && !gContraires(gTermOf("ism"));
S.cards = {}; S.days = {}; location.hash = "#grammaire"; viewGrammar(); gOpen = { poem: true, src: true }; viewGrammar();
const gJoue = rate => { let n = 0; while (gs && !gs.over && n < 500) { n++; render(); const st = gs.steps[gs.i];
  if (st.t === "q") { if (st.q.type === "ecrit") gs.typed = rate && n % 3 === 0 ? "خطا" : gBare(st.q.answer); else gs.picked = rate && n % 3 === 0 ? (st.q.bon + 1) % st.q.opts.length : st.q.bon; gCheck(); render(); } gNext(); } render(); return gs.asked; };
gStartLesson("g1a"); out.gramEtapes = gs.steps.map(s => s.t[0]).join(""); out.gramPosees = gJoue(false); gs = null;
out.termesAppris = ["ism", "fil", "harf", "kalam", "bayt", "ajuz"].every(id => S.connus[id]) && !S.connus.tanwin;
out.gramFaite = gDone(gLessons()[0]); out.gramCartes = Object.keys(S.cards).filter(k => /^[gn]/.test(k) && !k.startsWith("gt-")).length;
// Les termes de la leçon ont reçu leur carte, à revoir à partir de demain
out.cartesTermes = gTermsOf(gLessons()[0]).every(id => S.cards["gt-" + id] && S.cards["gt-" + id].due > today()) && !S.cards["gt-tanwin"]; out.gramSerie = streak();
S.offset = (S.offset || 0) + 3; out.gramDues = gramDue().length; gStartReview(); out.gramRevues = gJoue(true); gs = null; S.offset -= 3;
// Mot manquant : pour chaque vers et chaque forme, la question est bien formée ; l'écriture sans voyelles est acceptée
out.trous = NAZM.filter(v => { const a = gVerseQuestion(v, "trou"), b = gVerseQuestion(v, "ecrit");
  return !(a.opts.length === 4 && a.bon >= 0 && a.prompt.includes("blank") && (b.type === "ecrit" ? b.answer && (v.a + " " + v.b).includes(b.answer) : b.opts.length === 4)); }).map(v => v.id);   // un mot qui a un jumeau est donné à choisir
gs = { typed: "الكلام", picked: null }; out.ecritOk = gIsRight({ type: "ecrit", answer: "الْكَلَامَ" }); gs.typed = "الكلم"; out.ecritFaux = !gIsRight({ type: "ecrit", answer: "الْكَلَامَ" }); gs = null;
// Avec les voyelles : le mot vocalisé comme on l'écrit à la main est accepté, une voyelle fausse est refusée
S.harakat = true; gs = { typed: "الكَلامَ", picked: null }; out.vocalOk = gIsRight({ type: "ecrit", answer: "الْكَلَامَ" });
gs.typed = "الكَلامُ"; out.vocalFaux = !gIsRight({ type: "ecrit", answer: "الْكَلَامَ" }); gs.typed = "مُرَكَّبٌ"; out.vocalShadda = gIsRight({ type: "ecrit", answer: "مُرَكَّبٌ" });
out.clavierVoyelles = gKeyboard().includes("fatha") && gKeyboard().includes('class="gkey ar haraka"'); S.harakat = false; out.clavierSans = !gKeyboard().includes("fatha"); gs = null;
// Écoute : avec la seule voix de synthèse de l'appareil, aucune question d'écoute ; avec une voix enregistrée, oui
{
  const mot = WORDS.find(w => !AUDIO[w.id]), garde = speakFn, carte = S.cards[mot.id];
  speakFn = () => {}; S.cards[mot.id] = { ...schedule(undefined, 3, today()), s: 1 };
  const sansVoix = Array.from({ length: 60 }, () => reviewExercise(mot));
  AUDIO[mot.id] = "blob:essai"; const avecVoix = Array.from({ length: 60 }, () => reviewExercise(mot)); delete AUDIO[mot.id];
  speakFn = garde; if (carte) S.cards[mot.id] = carte; else delete S.cards[mot.id];
  out.ecoute = { synthese: !sansVoix.includes("listen"), enregistree: avecVoix.includes("listen") };
}
// Volume : un curseur de 0 à 100 % dans les réglages et dans l'engrenage d'une séance ; « 0 » fait taire voix et bruitages
{
  const curseur = h => h.includes('type="range"') && h.includes('data-vol="1"') && h.includes('min="0"') && h.includes('max="100"');
  out.volume = { reglages: curseur(viewSettings()) && viewSettings().includes('value="100"') && !viewSettings().includes('data-v='), defaut: volume() === 1 };
  startDrill(WORDS.filter(w => w.l === 1), "Leçon 1");
  out.volume.engrenage = sessHead().includes('data-act="s-opts"') && !sessHead().includes('class="sess-opts"');
  document.dispatchClic("s-opts"); out.volume.ouvert = sessHead().includes('class="sess-opts"') && curseur(sessHead());
  // Panneau en bas d'écran, avec un voile qui le referme au toucher, au lieu d'un bloc qui pousse la carte vers le bas
  out.volume.panneau = sessHead().includes('<button class="scrim" data-act="s-opts"') && sessHead().includes('class="sess-opts" role="dialog"');
  // Faux moteur audio : compte les notes réellement lancées
  let notes = 0; const gardeCtx = window.AudioContext, gardeActx = actx;
  window.AudioContext = function () { this.currentTime = 0; this.state = "running"; this.destination = {};
    this.createOscillator = () => ({ frequency: {}, connect() {}, start() { notes++; }, stop() {} });
    this.createGain = () => ({ gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }); };
  actx = null; S.sfx = false;   // bruitages coupés : la note de contrôle du curseur doit quand même s'entendre
  const cible = { dataset: { vol: "1" }, value: "40" };
  document.dispatchSaisie("input", cible);   // en glissant : la valeur change, aucun son, rien n'est encore gardé
  out.volume.glisse = S.volume === 0.4 && notes === 0 && !(localStorage.getItem(KEY) || "").includes('"volume":0.4');
  document.dispatchSaisie("change", cible);  // au relâchement : gardé, et on entend le niveau
  out.volume.relache = notes > 0 && (localStorage.getItem(KEY) || "").includes('"volume":0.4') && viewSettings().includes('value="40"');
  cible.value = "250"; document.dispatchSaisie("input", cible); out.volume.borne = S.volume === 1;   // valeur hors limites : ramenée à 100 %
  cible.value = "0"; document.dispatchSaisie("input", cible); notes = 0; document.dispatchSaisie("change", cible);
  out.volume.coupe = S.volume === 0 && volume() === 0 && notes === 0;
  let joue = false; const garde = window.Audio; window.Audio = function () { joue = true; this.play = () => Promise.resolve(); };
  jouerUrl("blob:essai"); window.Audio = garde; out.volume.silence = !joue;
  window.AudioContext = gardeCtx; actx = gardeActx; delete S.sfx;
  document.dispatchClic("quit"); out.volume.referme = sessOpts === false; delete S.volume;
}
// Engrenage du clavier : fermé, il n'affiche que lui ; ouvert, les réglages voyelles et disposition, sans « Choix seulement »
out.clavierEngrenage = gKeyboard().includes('data-act="kb-opts"') && !gKeyboard().includes('class="gkb-opts"');
gKbOpts = true; { const k = gKeyboard(); out.clavierReglages = k.includes('data-act="g-layout" data-m="alpha"') && k.includes('data-m="voyelles"') && !k.includes('data-m="non"'); } gKbOpts = false;
// Tuto du clavier : trois cartes à la première apparition du clavier, puis plus jamais d'elles-mêmes ;
// les cartes des voyelles reviennent la première fois qu'un mot à jumeau impose des voyelles masquées ; l'engrenage le rouvre
{
  kt = null; delete S.tutoClavier; delete S.tutoVoyelles; S.harakat = false;
  const t = {};
  t.premier = gKeyboard().includes('class="kt-carte"') && kt.cartes.length === 3 && !kt.jumeau;
  document.dispatchClic("kt-suivant"); t.deuxieme = kt.i === 1 && ktVue().includes("kt-touche haraka") && ktVue().includes("ـَ");
  // « Précédent » revient d'une carte (absent sur la première), et chaque carte dit de quel tuto il s'agit
  t.precedent = ktVue().includes("kt-precedent") && ktVue().includes("Tuto du clavier");
  document.dispatchClic("kt-precedent"); t.precedent = t.precedent && kt.i === 0 && !ktVue().includes("kt-precedent");
  document.dispatchClic("kt-suivant");
  document.dispatchClic("kt-suivant"); t.dernier = gKeyboard().includes("J'ai compris") && !gKeyboard().includes("kt-suivant");
  document.dispatchClic("kt-fin"); t.vu = S.tutoClavier === true && !S.tutoVoyelles && kt === null && !gKeyboard().includes("kt-carte");
  t.jumeau = gKeyboard(true).includes("kt-pourquoi") && kt.cartes.join() === "1,2";
  document.dispatchClic("kt-fin"); t.jumeauVu = S.tutoVoyelles === true && !gKeyboard(true).includes("kt-carte");
  // Un élève qui écrit déjà les voyelles n'a pas de tuto pour un mot à jumeau
  delete S.tutoVoyelles; S.harakat = true; t.avecVoyelles = !gKeyboard(true).includes("kt-carte") && !S.tutoVoyelles; S.harakat = false; S.tutoVoyelles = true;
  // Premier clavier montré pour un mot à jumeau : les trois cartes, avec la raison en tête, et les deux tutos sont notés vus
  delete S.tutoClavier; delete S.tutoVoyelles; gKeyboard(true); t.ensemble = kt.cartes.length === 3 && kt.jumeau;
  document.dispatchClic("kt-fin"); t.ensembleVu = S.tutoClavier === true && S.tutoVoyelles === true;
  // « Passer » dès la première carte compte comme vu
  delete S.tutoClavier; gKeyboard(); document.dispatchClic("kt-fin"); t.passer = S.tutoClavier === true;
  gKbOpts = true; t.ligne = gKeyboard().includes('data-act="kt-revoir">Comment utiliser le clavier ?');
  document.dispatchClic("kt-revoir"); t.revoir = !gKbOpts && kt.cartes.length === 3 && gKeyboard().includes("kt-carte");
  document.dispatchClic("kt-fin");
  // Depuis les Réglages (Aide), sans clavier à l'écran : les cartes s'affichent par-dessus les réglages
  t.aide = viewSettings().includes('data-act="kt-revoir"') && !viewSettings().includes("kt-carte");
  document.dispatchClic("kt-revoir"); t.aide = t.aide && viewSettings().includes("kt-carte");
  document.dispatchClic("kt-fin");
  out.tutoClavier = t;
}
// Écrire un mot du vocabulaire : un mot seul ou une expression courte dont toutes les lettres sont au clavier ; un mot installé est parfois demandé à l'écrit, jamais si l'apprenant
// a choisi « Choix seulement » ; un mot sans jumeau s'écrit sans voyelles, un mot à jumeau les exige et montre leur rangée
{
  const seul = WORDS.find(w => peutEcrire(w)), phrase = WORDS.find(w => /\\s/.test(w.ar.trim()));
  const jum = WORDS.find(w => peutEcrire(w) && gTwins(w.ar).length), sans = WORDS.find(w => peutEcrire(w) && !gTwins(w.ar).length && !/\\s/.test(w.ar.trim()));
  const garde = S.cards[seul.id]; S.cards[seul.id] = { ...schedule(undefined, 3, today()), s: 30 };
  const sessAvant = sess; sess = null;   // hors séance : pas de plafond d'écriture au clavier
  const exs = Array.from({ length: 200 }, () => reviewExercise(seul)); S.ecrire = false;
  const exsSans = Array.from({ length: 60 }, () => reviewExercise(seul)); S.ecrire = true;
  // En séance : jamais plus de MAX_CLAVIER questions au clavier, et bien moins d'une sur deux hors séance
  sess = blankSession("daily", "Révision du jour"); const enSeance = Array.from({ length: 200 }, () => reviewExercise(seul)).filter(auClavier).length;
  sess = null; const plafond = enSeance <= MAX_CLAVIER && exs.filter(auClavier).length < 90;
  if (garde) S.cards[seul.id] = garde; else delete S.cards[seul.id];
  const autres = Array.from({ length: 200 }, () => otherWay({ id: seul.id, ex: "ar2fr" }));   // révision d'une leçon : seconde question
  sess = sessAvant;
  out.vocabEcrit = { plafond, revisionLecon: autres.includes("ecrire") && autres.includes("fr2ar"), seul: Boolean(seul), phrase: WORDS.filter(peutEcrire).every(w => [...gNorm(w.ar)].every(ch => G_ROWS.classique.flat().includes(ch))) && Boolean(phrase), demande: exs.includes("ecrire"), jamaisSiChoix: !exsSans.includes("ecrire"),
    lettresSeules: ecritJuste(sans, gBare(sans.ar)), jumeauStrict: !ecritJuste(jum, gBare(jum.ar)) && ecritJuste(jum, jum.ar),
    rangeeJumeau: viewEcrire(jum, { typed: "" }, false).includes("fatha") && !viewEcrire(sans, { typed: "" }, false).includes("fatha") };
  // Les touches remplissent le champ de la carte en cours, et « Vérifier » corrige le mot
  sess = blankSession("daily", "Révision du jour"); sess.st[sans.id] = { need: 1, err: false }; sess.tasks.push({ kind: "q", id: sans.id, ex: "ecrire" }); sess.n = 1; showTask();
  [...gBare(sans.ar)].forEach(k => document.dispatchClic("kb-key", { k })); document.dispatchClic("kb-key", { k: "ب" }); document.dispatchClic("kb-del");
  out.vocabEcrit.touches = sess.cur.typed === gBare(sans.ar); document.dispatchClic("check"); out.vocabEcrit.corrige = sess.cur.checked && sess.cur.ok && sessFoot().includes("Bien joué");
  sess = null;
}
// La barre d'espace : une expression de plusieurs mots s'écrit mot par mot ; l'espace n'est jamais en tête ni doublée ;
// sans espace, la réponse est fausse
{
  const expr = WORDS.find(w => peutEcrire(w) && /\\s/.test(w.ar.trim()) && !gTwins(w.ar).length && !voyellesExigees(w));
  const ecrire = (espaces) => {
    sess = blankSession("daily", "Révision du jour"); sess.st[expr.id] = { need: 1, err: false }; sess.tasks.push({ kind: "q", id: expr.id, ex: "ecrire" }); sess.n = 1; showTask();
    document.dispatchClic("kb-espace");                                         // en tête : ignorée
    gBare(expr.ar.replace(/\\s+/g, "_")).split("_").filter(Boolean).forEach((m, i) => {
      if (i && espaces) { document.dispatchClic("kb-espace"); document.dispatchClic("kb-espace"); }   // la seconde est ignorée
      [...m].forEach(k => document.dispatchClic("kb-key", { k }));
    });
    const typed = sess.cur.typed; document.dispatchClic("check"); const r = { typed, ok: sess.cur.ok }; sess = null; return r;
  };
  const avec = ecrire(true), sans = ecrire(false);
  out.espace = { expr: Boolean(expr), touche: gKeyboard(false).includes("kb-espace"), sousVoyelles: gKeyboard(true).indexOf("kb-espace") > gKeyboard(true).lastIndexOf("haraka"), pasEnTete: !avec.typed.startsWith(" "), pasDoublee: !avec.typed.includes("  "),
    juste: avec.ok === true, collee: sans.ok === false, nbExpressions: WORDS.filter(w => peutEcrire(w) && /\\s/.test(w.ar.trim())).length > 10 };
}
// Après une erreur écrite, le bandeau annonce « La bonne réponse était : », pour qu'on ne lise pas « Bonne réponse » comme un succès
{
  const mot = WORDS.find(w => peutEcrire(w));
  sess = blankSession("daily", "Révision du jour"); sess.st[mot.id] = { need: 1, err: false }; sess.tasks.push({ kind: "q", id: mot.id, ex: "ecrire" }); sess.n = 1; showTask();
  [...gBare("ث")].forEach(k => document.dispatchClic("kb-key", { k }));   // une lettre seule ne peut pas être le mot écrit demandé
  document.dispatchClic("check");
  out.mauvaiseReponse = sess.cur.checked && !sess.cur.ok && sessFoot().includes("La bonne réponse était :") && !sessFoot().includes("✗ Bonne réponse :");
  sess = null;
}
// Le focus clavier suit le changement d'écran : il est porté par la nouvelle vue (son titre, ou la zone principale),
// pas perdu en haut du document ; rester sur le même écran ne le déplace pas.
{
  document.activeElement = null;
  placeEcran("focus-test", 0);
  out.focusEcran = { pose: document.activeElement === $view };
  document.activeElement = null;
  placeEcran("focus-test", 0);            // même clé : le focus ne bouge pas
  out.focusEcran.memeEcran = document.activeElement === null;
  placeEcran(null, 0);                     // on remet l'état d'origine (écran « accueil »)
}
// Accueil guidé : il s'ouvre au tout premier lancement (aucune progression), pas pour qui a déjà commencé ni après l'avoir vu ;
// « Suivant » avance, « Passer » le termine et le note vu ; à la dernière étape, toucher le premier rond le termine ; Réglages le rouvre
{
  const gardeCartes = S.cards, gardeHash = location.hash, t = {};
  accueilEnCours = null; delete S.accueilVu; delete S.betaVu; S.cards = {}; location.hash = ""; sess = null;
  render(); t.premier = Boolean(accueilEnCours) && accueilEnCours.i === 0 && accueilBulle().includes("مُفْرَد") && accueilBulle().includes("singulier");
  // Sans base joignable, la carte du compte est sautée : « Suivant » mène droit à la bulle sur la barre de progression
  document.dispatchClic("ac-suivant"); t.suivant = accueilEnCours.i === 2 && !accueilBulle().includes("ac-titre");
  // Avec la base et sans compte, la carte du compte vient juste après la bienvenue : un champ pour l'adresse, et en petit
  // « M'inscrire plus tard » à la place de « Suivant » ; une adresse incomplète est refusée ; une fois le lien envoyé,
  // l'enveloppe invite à ouvrir ses courriels et « Suivant » revient. Pour un élève connecté, la carte n'existe pas.
  {
    const gardeSb = sb, gardeMe = me; sb = {}; me = null;
    accueilOuvrir(); document.dispatchClic("ac-suivant"); const b = accueilBulle();
    t.compte = accueilEnCours.i === 1 && b.includes('id="ac-email"') && b.includes("M'inscrire plus tard") && !b.includes(">Suivant<");
    accueilInscrire(); t.compte = t.compte && /adresse complète/.test(accueilMsg);
    accueilEnvoye = true; const e = accueilBulle();
    t.compte = t.compte && e.includes("Ouvrez vos courriels") && e.includes(">Suivant<") && !e.includes('id="ac-email"');
    // Connecté pendant la visite (lien ouvert dans un autre onglet) : la carte l'annonce et « Suivant » revient
    accueilEnvoye = false; me = { id: "x", email: "a@b.c" }; const c = accueilBulle();
    t.compte = t.compte && c.includes("Vous êtes connecté avec a@b.c") && c.includes(">Suivant<") && !c.includes('id="ac-email"') && c.includes("Étape 2 sur");
    // L'étape atteinte est gardée : un nouvel onglet sans progression reprend la visite là
    delete S.accueilVu; S.cards = {}; location.hash = ""; S.accueilEtape = 3; accueilEnCours = null; accueilSiPremier();
    t.compte = t.compte && accueilEnCours.i === 3;
    document.dispatchClic("ac-passer"); t.compte = t.compte && S.accueilEtape === undefined;
    me = { id: "x" }; accueilOuvrir(); document.dispatchClic("ac-suivant"); t.compte = t.compte && accueilEnCours.i === 2 && S.accueilEtape === 2;
    sb = gardeSb; me = gardeMe; accueilOuvrir(); document.dispatchClic("ac-suivant");
  }
  // Le lien de connexion revient avec ses jetons dans l'adresse : c'est toujours le parcours
  { const h = location.hash; location.hash = "#access_token=abc&type=magiclink"; t.jetons = route() === "accueil"; location.hash = h; }
  // Chaque bulle dit ce que c'est ; « Précédent » ramène à l'étape d'avant, et n'existe pas sur la première
  t.precedent = accueilBulle().includes("Découvrir Mufrad") && accueilBulle().includes("ac-precedent");
  document.dispatchClic("ac-precedent"); t.precedent = t.precedent && accueilEnCours.i === 0 && !accueilBulle().includes("ac-precedent");
  document.dispatchClic("ac-suivant");
  document.dispatchClic("ac-passer"); t.passer = accueilEnCours === null && S.accueilVu === true;
  render(); t.pasDeuxFois = accueilEnCours === null;
  delete S.accueilVu; S.cards = { l1: schedule(undefined, 3, today()) }; render(); t.dejaCommence = accueilEnCours === null;
  // Version Beta : qui a déjà une progression et ne l'a pas vue reçoit la visite, avec une première carte qui dit ce qui change,
  // sans la carte du compte ; une fois passée, elle ne revient pas
  {
    const gardeSb = sb, gardeMe = me; sb = {}; me = null;
    delete S.betaVu; render(); const b = accueilEnCours ? accueilBulle() : "";
    t.beta = Boolean(accueilEnCours && accueilEnCours.beta) && b.includes("Mufrad passe en Beta") && b.includes("Nouveautés") && !b.includes("Découvrir Mufrad");
    document.dispatchClic("ac-suivant"); t.beta = t.beta && accueilEnCours.i === 2;
    document.dispatchClic("ac-passer"); render(); t.beta = t.beta && accueilEnCours === null && S.betaVu === true;
    sb = gardeSb; me = gardeMe;
  }
  // Dernière étape : pas de « Suivant », et toucher « Commencer » termine l'accueil et lance la séance du jour
  delete S.accueilVu; delete S.betaVu; S.cards = {}; delete S.jour; render(); accueilEnCours.i = ACCUEIL.length - 1;
  t.derniere = !accueilBulle().includes("ac-suivant") && accueilBulle().includes("Touchez Commencer") && !accueilBulle().includes("C'est parti");
  document.dispatchClic("j-go", {}); t.rond = accueilEnCours === null && S.accueilVu === true && S.betaVu === true && Boolean(sess) && sess.kind === "jour";
  sess = null; delete S.jour;
  sheet = null; t.reglages = viewSettings().includes('data-act="ac-revoir"');
  // Revu depuis les Réglages alors que l'unité en cours est pliée : elle est dépliée, pour que son rond soit à l'écran
  S.fold = { [accueilUnite()]: true };
  document.dispatchClic("ac-revoir"); t.revoir = Boolean(accueilEnCours) && accueilEnCours.i === 0 && isOpen(UNITS.find(u => u.n === accueilUnite()), nextLesson());
  accueilFermer(); S.cards = gardeCartes; location.hash = gardeHash;
  out.accueil = t;
}
// Les deux dispositions du clavier portent les 28 lettres
out.clavier = ["classique", "alpha"].map(l => G_KEYS.every(k => G_ROWS[l].flat().includes(k)));
// « Je connais déjà ce bab » : tout entre en révision aujourd'hui, les termes sont connus
const gardeCartes = S.cards, gardeConnus = S.connus; S.cards = {}; S.connus = {}; gMarkKnown(1);
out.babConnu = [GRAMMAIRE.find(c => c.n === 1).lecons.every(gDone), gramDueQ().length, gramDueV().length, Boolean(S.connus.tanwin)]; S.cards = gardeCartes; S.connus = gardeConnus;
// Questions fabriquées : sur un grand nombre de tirages, chacune a un seul bon choix et des choix tous différents.
// « Lequel de ces mots est un … ? » : un seul des mots proposés est de la sorte demandée.
out.ambigues = [];
for (let k = 0; k < 400; k++) {
  const g = gGenerated(), txt = g.opts.map(o => o.html.replace(/<[^>]+>/g, "")), mots = g.prompt ? [] : txt.map(t => WORDS.find(w => w.ar === t));
  const cible = (g.ask.match(/\{\{([a-z]+)\}\}/) || [])[1];
  if (new Set(txt).size !== txt.length || g.bon < 0 || (mots.length && mots.filter(w => gNatureOf(w) === cible).length !== 1)) out.ambigues.push(g.ask + " " + txt.join(" / "));
}
// Questions sur les termes du glossaire : pour chaque terme et chaque sorte, sur plusieurs tirages,
// quatre choix de lettres et de traductions toutes différentes, un seul bon, aucun jumeau montré sans traduction,
// et jamais une définition qui donne la réponse.
out.termesQ = []; out.termesSortes = {};
GLOSSAIRE.forEach(t => { for (let k = 0; k < 6; k++) ["fr", "ar", "def", "contraire"].forEach(sorte => {
  const g = gTermQuestion(t, sorte), txt = g.opts.map(o => gNorm(o.html)), faute = m => out.termesQ.push(t.id + " " + g.sorte + " : " + m);
  out.termesSortes[g.sorte] = (out.termesSortes[g.sorte] || 0) + 1;
  if (g.opts.length !== 4) faute(g.opts.length + " choix");
  if (new Set(txt).size !== txt.length) faute("choix en double " + txt.join(" / "));
  if (g.bon < 0 || g.bon >= g.opts.length) faute("pas de bon choix");
  if (g.opts.some(o => o.ar && gTwins(o.html).length)) faute("jumeau sans traduction");
  const termesOpts = g.opts.map(o => GLOSSAIRE.find(x => (o.ar ? x.ar : esc(x.fr)) === o.html)), bonT = termesOpts[g.bon];
  if (termesOpts.some(x => x && bonT && x !== bonT && (gNorm(x.fr).includes(gNorm(bonT.ar)) || gNorm(bonT.fr).includes(gNorm(x.ar))))) faute("un mauvais choix renvoie à la réponse");
  if (g.sorte === "def" && (g.prompt.includes(t.ar) || t.def.includes("{{" + t.id + "}}") || t.def.includes("{{" + t.id + ":"))) faute("la définition donne la réponse");
  if (g.sorte === "contraire" && !gContrairesIds(t).includes((GLOSSAIRE.find(x => x.ar === (g.opts[g.bon] || {}).html) || {}).id)) faute("le bon choix n'est pas un contraire");
  if (g.sorte === "contraire" && g.opts.filter(o => gContrairesIds(t).some(id => gTermOf(id).ar === o.html)).length !== 1) faute("deux contraires proposés");
}); });
// Entraînement et révision des termes : dix questions sur les termes connus, la révision ne reprend que les termes dus
{
  const gardeC = S.cards, gardeK = S.connus;
  S.cards = {}; S.connus = { ism: true, fil: true, harf: true };
  gStartTraining("t"); out.termesTrainPeu = gs === null || !gs.steps.length;
  S.connus = { ism: true, fil: true, harf: true, kalam: true, bayt: true, sadr: true, ajuz: true };
  gStartTraining("t"); out.termesTrain = gs.steps.length === 10 && gs.steps.every(st => st.q.id.startsWith("gt-") && S.connus[st.q.id.slice(3)]) && gs.kind === "train";
  gs = null; const n = gTermCards(), demain = addDays(today(), 1);
  out.termesCartes = n === 7 && gramDueT().length === 0 && Object.values(S.cards).filter(c => c.due === demain).length === 5 && gTermCards() === 0;
  S.cards["gt-ism"].due = today(); S.cards["gt-sadr"].due = today();
  gStartReview("t"); out.termesRevue = gs.steps.map(st => st.q.id).sort().join(",") === "gt-ism,gt-sadr" && gramDueQ().includes("gt-ism");
  gs = null; S.cards = gardeC; S.connus = gardeK;
}
// Vers : pour chaque vers et chaque forme, les choix sont tous différents une fois les voyelles retirées, et un seul est le bon
NAZM.forEach(v => { for (let k = 0; k < 12; k++) ["trou", "ajuz", "suite"].forEach(kind => {
  const g = gVerseQuestion(v, kind), txt = g.opts.map(o => gNorm(o.html));
  if (new Set(txt).size !== txt.length || g.bon < 0 || g.bon >= txt.length) out.ambigues.push(v.id + " " + kind);
}); });
// Jumeaux (mêmes lettres, voyelles différentes) : jamais à écrire sans voyelles, jamais dans un choix sans traduction
out.jumeaux = [...new Set([...WORDS.map(w => w.ar), ...NAZM.flatMap(v => (v.a + " " + v.b).split(" ").map(gCore))].filter(w => gTwins(w).length).map(w => w + " ≠ " + gTwins(w).join(" , ")))];
S.harakat = false; out.jumeauxEcrits = [];
NAZM.forEach(v => { for (let k = 0; k < 40; k++) { const g = gVerseQuestion(v, "ecrit"); if (g.type === "ecrit" && gTwins(g.answer).length) out.jumeauxEcrits.push(g.answer); } });
out.jumeauxChoix = [];
for (let k = 0; k < 400; k++) { const g = gGenerated(); if (!g.prompt) g.opts.forEach(o => { if (gTwins(o.html).length) out.jumeauxChoix.push(o.html); }); }
out.jumeauReconnu = gTwins("مِنْ").includes("مَنْ") && gTwins("نَعَمْ").length === 0;
// Deux mots du vocabulaire qui s'écrivent pareil ne doivent pas être de sortes différentes
out.homographes = WORDS.filter(a => gNatureOf(a) && WORDS.some(b => b !== a && gNatureOf(b) && gNorm(b.ar) === gNorm(a.ar) && gNatureOf(b) !== gNatureOf(a))).map(w => w.id);
// Sorte des mots : identifiants valables, aucun mot dans deux listes ; l'entraînement libre ne crée ni ne déplace aucune carte
const nm = [...NATURES_MOTS.fil, ...NATURES_MOTS.harf, ...NATURES_MOTS.hors];
out.naturesFautes = nm.filter((id, i) => !BY_ID[id] || nm.indexOf(id) !== i);
const avantTrain = JSON.stringify(S.cards);
gStartTraining("q"); out.trainQ = gJoue(true); gs = null; gStartTraining("v"); out.trainV = gJoue(true); gs = null;
out.trainSansEffet = JSON.stringify(S.cards) === avantTrain;
// Les révisions sont séparées : la grammaire d'un côté, le poème de l'autre
S.offset += 60; gStartReview("v"); out.revueV = gs ? gs.steps.every(s => s.q.verse) : false; gs = null; gStartReview("q"); out.revueQ = gs ? gs.steps.every(s => !s.q.verse) : false; gs = null; S.offset -= 60;
S.nazm = false; gStartLesson("g1b"); out.gramSansPoeme = gs.steps.every(s => s.t !== "verses" && !(s.q && s.q.verse)); gs = null; S.nazm = true;
// Défilement : en ouvrant une leçon depuis le bas de la liste, on arrive en haut de la page ; une réponse vérifiée ne fait pas bouger ;
// en quittant la leçon, la liste revient là où on l'avait laissée
location.hash = "#grammaire"; render(); $view.scrollTop = 900; render();
gStartLesson("g1b"); render(); const hautLecon = $view.scrollTop;
$view.scrollTop = 300; render(); const resteLa = $view.scrollTop;
gs.i++; render(); const pageSuivante = $view.scrollTop;
gs = null; render();
out.defilement = { hautLecon, resteLa, pageSuivante, retourListe: $view.scrollTop };
// Phase : « Je découvre » sur une page de cours, « Je m'exerce » sur une question ; le bandeau ne s'anime qu'au changement
gStartLesson("g1b"); render(); const phCours = $view.dataset.phase, bandeauCours = $view.innerHTML.startsWith('<div class="phase neuf" data-phase="decouverte"');
render(); const sansRejouer = $view.innerHTML.startsWith('<div class="phase" data-phase="decouverte"');
gs.i = gs.steps.findIndex(x => x.t !== "page" && x.t !== "verses"); render(); const phQuestion = $view.dataset.phase, bandeauQ = $view.innerHTML.includes('class="phase neuf" data-phase="exercice"');
const ambDefaut = $view.dataset.ambiance;
gs = null; render();
out.phase = { ambDefaut, reglages: viewSettings().includes('data-act="ambiance" data-a="sable" aria-pressed="true"'), phCours, bandeauCours, sansRejouer, phQuestion, bandeauQ, horsSeance: $view.dataset.phase === "" && !$view.innerHTML.includes('class="phase') };
// Lire l'arabe : le bloc apparaît sous l'alphabet avec une carte par planche ; il n'y a plus de leçon rédigée
location.hash = "#parcours"; render();
const lireVu = $view.innerHTML.includes('href="#lire"') && !$view.innerHTML.includes('data-act="g-pl-open"') && !$view.innerHTML.includes("Je sais déjà lire");
// Page « Lire l'arabe » : dix chapitres, une notion chacun, qui couvrent les 26 leçons dans l'ordre du parcours. Toucher un chapitre
// lance sa prochaine étape sans rien demander ; la liste de ses étapes reste cachée derrière le compteur, avec la page du livre et
// la planche entière ; un chapitre fini s'ouvre sur cette liste ; celui des lettres ouvre l'alphabet
location.hash = "#lire"; lp = null; render(); const pageLire = $view.innerHTML;
out.alphaOuvert = () => sheet === "alphabet";
{
  const gardeLec0 = JSON.stringify(S.lec || null), gardePl0 = [S.plVu, S.plIntro], file0 = fileMesure.slice(), mes0 = S.mesure;
  S.mesure = false; S.lec = { pas: {}, el: {} }; S.plVu = {}; S.plIntro = {};
  const ouvre = c => (lp = null, plClick("g-pl-p-chap", { dataset: { c: String(c) } }), lp ? lp.id + (lp.liste ? "+" : "") : location.hash);
  const faire = ps => ps.forEach(x => { S.lec.pas[x.id] = today(); });
  const ch = i => lecPasChap(i);
  out.pageLire = { chapitres: (pageLire.match(/class="lire-chap /g) || []).length,
    sansChoix: !/Leçon [0-9]/.test(pageLire) && !pageLire.includes("lire-lecon") && !pageLire.includes("lire-carte") && !pageLire.includes("g-pl-p-lecon") && !pageLire.includes("g-pl-open"),
    couvre: LEC_CHAPITRES.flatMap(c => c.lecons).join(",") === LEC_ORDRE.join(","), noms: LEC_CHAPITRES.every(c => pageLire.includes(esc(c.fr)) && pageLire.includes(c.signe)),
    uneNotion: LEC_CHAPITRES[2].lecons.join() + " " + LEC_CHAPITRES[3].lecons.join(), etapes: LEC_CHAPITRES.map((c, i) => ch(i).length).join(","),
    direct: LEC_CHAPITRES.every((c, i) => !i || ouvre(i) === ch(i)[0].id) && location.hash === "#pas",
    alphabet: pageLire.includes('class="lire-chap  ici" data-act="g-pl-alpha"') || pageLire.includes('data-act="g-pl-alpha" aria-label="Les lettres'),
    ordre: lecLecons().every((l, i) => l.rang === i + 1) && lecLecons().map(l => l.n).join(",") === LEC_ORDRE.join(","), rattachees: PLANCHES.map(p => p.lecon).join(","),
    recherche: (allerQuery = "sans voyelle", allerResultats().includes('data-act="g-pl-p-voir" data-n="10"')) && (allerQuery = "lecture 18", allerResultats().includes('data-n="15"')) && (allerQuery = "quatre ou six", allerResultats().includes('data-n="26"')) };
  allerQuery = "";
  // Le compteur discret, la liste qu'il ouvre, et le saut à une autre étape
  ouvre(4); const ferme = viewPas(); plClick("g-pl-p-etapes", {}); const liste = viewPas();
  plClick("g-pl-p-aller", { dataset: { id: ch(4)[9].id } }); const saute = lp.id === ch(4)[9].id && !lp.liste && viewPas().includes("Étape 10 sur 20");
  plClick("g-pl-p-etapes", {}); plClick("g-pl-p-etapes", {}); const referme = !lp.liste;
  ouvre(2); plClick("g-pl-p-etapes", {}); const liste2 = viewPas(); ouvre(1); plClick("g-pl-p-etapes", {}); const liste1 = viewPas();
  lecOuvrir(ch(4)[0].id, true); const enSeance = viewPas();
  out.pageLire.compteur = ferme.includes('data-act="g-pl-p-etapes" aria-expanded="false"') && ferme.includes("Étape 1 sur 20") && ferme.includes("<h2>Les voyelles longues</h2>") && !ferme.includes("lp-puce") && !ferme.includes("g-pl-open");
  out.pageLire.liste = (liste.match(/class="lp-puce[ "]/g) || []).length + ":" + (liste.match(/class="lp-groupe"/g) || []).length + ":" + (liste.match(/class="lp-puce ici"/g) || []).length;
  out.pageLire.saute = saute; out.pageLire.referme = referme;
  out.pageLire.liens = liste2.includes('href="#graphies-4"') && liste2.includes('data-act="g-pl-open" data-id="pl1"') && liste1.includes('href="#graphies"') && !liste1.includes("g-pl-open");
  out.pageLire.seance = !enSeance.includes("g-pl-p-etapes") && enSeance.includes("Étape 1 sur 20");
  // Reprise là où l'on s'est arrêté ; la leçon finie, la suivante du chapitre s'enchaîne ; le chapitre fini, retour au sommaire
  faire(ch(2).slice(0, 3)); out.pageLire.reprise = ouvre(2) === ch(2)[3].id;
  faire(ch(2)); out.pageLire.fini = ouvre(2) === ch(2)[0].id + "+";
  const d7 = lecPasDe(7); faire(d7.slice(0, -1)); lecOuvrir(d7[d7.length - 1].id); lecFinir(d7[d7.length - 1], true); out.pageLire.enchaine = lp && lp.id === lecPasDe(8)[0].id;
  const c3 = ch(3); faire(c3.slice(0, -1)); lecOuvrir(c3[c3.length - 1].id); lecFinir(c3[c3.length - 1], true); out.pageLire.finChapitre = lp === null && location.hash === "#lire";
  lp = null; plClick("g-pl-p-voir", { dataset: { n: "10" } }); out.pageLire.voir = location.hash === "#pas" && lp.id === lecPasDe(10)[0].id && viewPas().includes("La lettre sans voyelle");
  lp = null; plClick("g-pl-p-chap", { dataset: { c: "0" } }); out.pageLire.lettres = lp === null && location.hash === "#parcours";
  S.lec = JSON.parse(gardeLec0) || undefined; if (S.lec === undefined) delete S.lec; S.plVu = gardePl0[0]; S.plIntro = gardePl0[1];
  ["plVu", "plIntro"].forEach(k => { if (S[k] === undefined) delete S[k]; });
  fileMesure.splice(0, fileMesure.length, ...file0); S.mesure = mes0;
  // « Vous pouvez déjà déchiffrer » : rien tant qu'aucune leçon n'est finie ; après les voyelles brèves, des mots de la leçon de
  // lecture à venir, sans aucun signe qui n'a pas été vu
  const gardeLec = JSON.stringify(S.lec || null), gardePl = [S.plVu, S.plIntro];
  S.lec = { pas: {}, el: {} }; S.plVu = {}; S.plIntro = {};
  const vide = lecLisibles().length; const bientot = viewLire().includes("lire-bientot") && !viewLire().includes("lire-deja");
  lecPasDe(4).forEach(x => { S.lec.pas[x.id] = today(); });
  const m4 = lecLisibles(), texte6 = GRAPHIES[6].blocs.flatMap(bl => bl.cases).map(c => c[0]);
  lecPasDe(5).forEach(x => { S.lec.pas[x.id] = today(); });
  const m5 = lecLisibles(9);
  out.lisibles = { vide, bientot, trois: m4.length, de6: m4.every(c => texte6.includes(c[0])), brefs: m4.every(c => !/[\u064B-\u064D\u0651\u0652\u0670]/.test(c[0])),
    tanwin: m5.some(c => /[\u064B-\u064D]/.test(c[0])), sansLongue: m5.every(c => !/[\u064E-\u0650][اوي]/.test(c[0])), sansSukun: m5.every(c => !/[\u0651\u0652\u06E1]/.test(c[0])),
    encart: viewLire().includes("Vous pouvez déjà déchiffrer") && (viewLire().match(/class="gr-case /g) || []).length === 3 };
  S.lec = JSON.parse(gardeLec) || undefined; S.plVu = gardePl[0]; S.plIntro = gardePl[1]; lp = null; location.hash = "#lire";
}
// Les pas de lecture : chaque leçon découpée en étapes courtes, qui couvrent tout sans rien répéter ; la voix d'abord, puis
// l'exercice sans la voix, la voix revient sur « À revoir » ; la progression et les statistiques gardent chaque syllabe
{
  const sauve = fileMesure.splice(0), mes = S.mesure, avant = [S.lec, S.plVu, S.plIntro, S.jour];
  S.mesure = true; delete S.lec; S.plVu = {}; S.plIntro = {};
  const pas = lecPas(), syl = p => pas.filter(x => x.pl === p && x.type === "syl" && !x.melange).flatMap(x => x.ids);
  const casesGr = n => lecPasDe(n).flatMap(x => x.parts.flatMap(([b, d, f]) => Array.from({ length: f - d }, (_, i) => b + "-" + (d + i))));
  const avant_ = (a, b) => LEC_ORDRE.indexOf(a) < LEC_ORDRE.indexOf(b);
  out.pas = { lecons: lecLecons().length, ordre: LEC_ORDRE.join(","),
    progressif: [[8, 25], [25, 9], [11, 19], [12, 21], [13, 18], [12, 26], [10, 26], [26, 16], [26, 3], [16, 17], [18, 20], [20, 22], [19, 23]].every(([a, b]) => avant_(a, b)), parLecon: lecLecons().map(l => lecPasDe(l.n).length).join(","), uniques: new Set(pas.map(x => x.id)).size === pas.length,
    rangs: pas.every(x => x.k >= 1 && x.k <= x.sur && x.sur === lecPasDe(x.lecon).length),
    pl1: syl("pl1").join() === plSyllabes(PLANCHES[0]).join(), pl2: syl("pl2").join() === plSyllabes(PLANCHES[1]).join(),
    tailles: [...new Set(pas.filter(x => x.type === "syl").map(x => x.ids.length))].sort((x, y) => x - y).join(","),
    melanges: pas.filter(x => x.melange).map(x => x.ids.length + "/" + new Set(x.ids.map(i => i.slice(0, -2))).size).join(" "),
    graphies: Object.keys(GRAPHIES).filter(n => !PLANCHES.some(p => p.lecon === +n)).every(n => casesGr(+n).join() === GRAPHIES[n].blocs.flatMap((bl, i) => bl.cases.map((_, k) => i + "-" + k)).join()),
    grMax: Math.max(...pas.filter(x => x.type === "gr").map(x => x.parts.reduce((t, [, d, f]) => t + f - d, 0))),
    premier: lecSuivant().id, pret: lecPret() };
  // Un pas de syllabes, hors séance
  const x = pas.find(y => y.id === "pl1-0"), ec = () => fileMesure.filter(e => e.type === "ecoute").length, dit0 = 0;
  x.ids.forEach(id => { AUDIO[id] = "voix-" + id; });
  lecOuvrir("pl1-0"); const hash = location.hash; render();
  const voir = viewPas(); x.ids.forEach(id => plClick("g-pl-p-case", { dataset: { id } }));
  const entendues = ec() - dit0, phVoir = $view.dataset.phase;
  plClick("g-pl-p-lire", {}); render(); const file = lp.file.slice(), exo = viewPas(), phLire = $view.dataset.phase, dit1 = ec();
  plClick("g-pl-p-non", {}); const revoir = viewPas(), rallonge = lp.file.length, redit = ec() - dit1;
  plClick("g-pl-p-non", {}); plClick("g-pl-p-suite", {});
  let tours = 0; while (lp && lp.id === "pl1-0" && tours++ < 20) plClick("g-pl-p-oui", {});
  const el = S.lec.el[file[0]], essais = fileMesure.filter(e => e.type === "lecture_essai"), fin = fileMesure.filter(e => e.type === "lecture_pas");
  out.pasSyllabes = { hash, ecran: voir.includes("Étape 2 sur 13") && voir.includes("<h2>Les voyelles brèves</h2>") && voir.includes('class="pl-grille') && (voir.match(/data-act="g-pl-p-case"/g) || []).length === 6,
    entendues, phVoir, phLire, melangee: file.join() !== x.ids.join() && file.slice().sort().join() === x.ids.slice().sort().join(),
    sansVoix: !exo.includes("g-pl-p-modele") && !exo.includes("pl-grille") && exo.includes("1 / 6") && exo.includes('data-act="g-pl-p-oui"'),
    revoir: revoir.includes('data-act="g-pl-p-suite"') && !revoir.includes("g-pl-p-oui"), rallonge, redit, tours,
    el: JSON.stringify(el), vues: x.ids.every(id => S.plVu[id] === 1), fait: S.lec.pas["pl1-0"] === today() && lecFait(x),
    essais: essais.length + ":" + essais.filter(e => e.donnees.juste).length, source: essais.every(e => e.donnees.source === "eleve" && e.donnees.pas === "pl1-0" && e.donnees.voix === true),
    fin: fin.length === 1 && fin[0].detail === "pl1-0" && fin[0].donnees.juste === true && fin[0].donnees.type === "syl", suite: lp && lp.id };
  // L'explication du signe, puis le pas suivant
  const intro = viewPas(); plClick("g-pl-p-suiv", {}); plClick("g-pl-p-suiv", {}); const dernier = viewPas(); plClick("g-pl-p-fini", {});
  out.pasIntro = { ecran: intro.includes('class="pl-intro"') && intro.includes("Suivant ›"), dernier: dernier.includes("Compris ›"), vue: S.plIntro.pl1 === 1, suite: lp && lp.id };
  // Une page du livre : la case touchée vient en grand ; « À revoir » laisse l'étape à refaire
  const g = pas.find(y => y.type === "gr"); lecOuvrir(g.id); const page = viewPas();
  plClick("g-pl-p-gr", { dataset: { id: "0-1" } }); const grand = viewPas().includes("gr-grand"); plClick("g-pl-p-non", {});
  out.pasGraphies = { id: g.id, cases: (page.match(/data-act="g-pl-p-gr"/g) || []).length, grand, pasFait: !lecFait(g) && lp === null && location.hash === "#lire" };
  lecOuvrir(g.id); plClick("g-pl-p-oui", {}); out.pasGraphies.fait = lecFait(g); out.pasGraphies.suite = lp && lp.id;
  // Une leçon d'après le livre : une règle par étape, puis les mots à lire
  lecOuvrir("r18-0"); const regle = viewPas(); plClick("g-pl-p-fini", {}); plClick("g-pl-p-fini", {}); plClick("g-pl-p-fini", {});
  const mots = viewPas(); plClick("g-pl-p-mot", { dataset: { id: "0" } }); const revele = viewPas(); plClick("g-pl-p-oui", {});
  out.pasRegles = { regle: regle.includes('class="lp-regle"') && regle.includes("Étape 1 sur 9"), mots: (mots.match(/class="lp-mot /g) || []).length,
    cache: !mots.includes(REGLES_LECTURE[0].ex[0][1]), revele: revele.includes(esc(REGLES_LECTURE[0].ex[0][1])), faite: lecPasDe(18).every(lecFait), enchaine: Boolean(lp) && lp.id === lecPasDe(14)[0].id };
  // Les temps du madd : un point par temps sous la syllabe, et aucun son
  { const ec3 = ec(); lecOuvrir("r25-1"); const deux = viewPas(); lecOuvrir("r26-2"); const six = viewPas(); lecOuvrir("r26-0"); const sans = viewPas();
    out.pasMadd = { deux: (deux.match(/<i style=/g) || []).length + ":" + (deux.match(/2 temps/g) || []).length, six: (six.match(/<i style=/g) || []).length + ":" + (six.match(/6 temps/g) || []).length,
      sans: !sans.includes("lp-rythme"), titre: deux.includes("Étape 11 sur 20") && six.includes("Étape 3 sur 9"), muet: ec() === ec3,
      source: REGLES_LECTURE.every(l => l.source && l.ex.length >= 3 && Object.keys(l.rythmes || {}).every(k => l.regles[k])) }; }
  // Lancé par la séance : l'étape « lire » est cochée et l'accueil revient
  x.ids.forEach(id => { delete AUDIO[id]; }); const ec2 = ec();
  S.jour = { d: today(), fait: {} }; lecOuvrir("pl1-2", true); const muet = viewPas(), retourSeance = muet.includes("‹ Ma séance");
  plClick("g-pl-p-case", { dataset: { id: lp && lecPas().find(y => y.id === "pl1-2").ids[0] } }); const decrit = viewPas().includes(esc(BY_ID[lecPas().find(y => y.id === "pl1-2").ids[0]].fr));
  plClick("g-pl-p-lire", {}); plClick("g-pl-p-non", {}); const muetRevoir = viewPas(); plClick("g-pl-p-suite", {});
  tours = 0; while (lp && tours++ < 20) plClick("g-pl-p-oui", {});
  out.pasSeance = { retourSeance, sansSon: ec() === ec2 && muet.includes("pas encore de voix") && decrit && !muetRevoir.includes("g-pl-p-modele") && muetRevoir.includes("Voici comment elle se lit"), fait: S.jour.fait.lire === true, accueil: location.hash === "#accueil", ferme: lp === null };
  // La séance du jour prend le prochain pas une fois les 28 lettres vues, et l'annonce
  { const vus = LETTERS.filter(l => !isSeen(l)), cartes = S.cards, lus = S.textes; S.cards = { ...cartes }; vus.forEach(l => { S.cards[l.id] = schedule(undefined, 3, today()); });
    S.textes = {}; TEXTES.forEach(t => { S.textes[t.id] = { n: 1, d: today() }; });
    const l = lectureDuJour(); out.pasSeance.pret = lecPret(); out.pasSeance.pioche = Boolean(l && l.pas && l.pas.id === lecSuivant().id); out.pasSeance.cout = l && l.pas ? coutLecture(l) / rythme("lire") : 0;
    out.pasSeance.annonce = l && l.pas ? lecTitre(l.pas) : ""; S.cards = cartes; S.textes = lus; if (lus === undefined) delete S.textes; }
  // Le point d'entrée de la correction : sans modèle, « non disponible »
  out.correction = { modele: LEC_MODELE, inconnu: lecAttendu("sy-zz-i").phonemes.length, ba: lecAttendu(plId(PLANCHES[0], LETTERS.find(l => l.ar === "ب"), "i")).phonemes.join(" "), alif: lecAttendu(x.ids[0]).phonemes.join(" "), sk: lecAttendu(plSyllabes(PLANCHES[1])[0]).phonemes.join(" ") };
  out.corrige = lectureCorriger({ size: 1 }, lecAttendu(x.ids[0]));
  fileMesure.splice(0, fileMesure.length, ...sauve); S.mesure = mes; [S.lec, S.plVu, S.plIntro, S.jour] = avant;
  ["lec", "plVu", "plIntro", "jour"].forEach(k => { if (S[k] === undefined) delete S[k]; });
  lp = null; location.hash = "#lire"; render();
}
// Pages du livre : chaque leçon écrite a ses tableaux, une couleur par lettre (les signes à part) ; toucher une case la montre en grand,
// la retoucher la ferme ; une voyelle « auto » prend la couleur de la famille de sa lettre, dans la couche du dessous
{
  location.hash = "#graphies"; render(); const v = $view.innerHTML;
  plClick("g-pl-gr", { dataset: { id: "0-16" } }); render(); const grand = $view.innerHTML;
  plClick("g-pl-gr", { dataset: { id: "0-16" } }); render(); const ferme = !$view.innerHTML.includes("gr-grand");
  const vues = {};
  for (const n of Object.keys(GRAPHIES)) { location.hash = n === "2" ? "#graphies" : "#graphies-" + n; render();
    vues[n] = { cases: ($view.innerHTML.match(/class="gr-case /g) || []).length, titre: $view.innerHTML.includes(LECONS_LIVRE[n - 1].ar) }; }
  location.hash = "#graphies-4"; render(); const v4 = $view.innerHTML;
  location.hash = "#graphies-5"; render(); const v5 = $view.innerHTML;
  location.hash = "#graphies-99"; render(); const inconnue = location.hash;
  out.graphies = { tableaux: Object.entries(GRAPHIES).map(([n, g]) => n + "=" + g.blocs.map(bl => bl.page + ":" + bl.cases.length).join(",")).join(" "),
    cases: Object.values(vues).map(x => x.cases).join(","), titres: Object.values(vues).every(x => x.titre),
    couleurs: Object.values(GRAPHIES).every(g => g.blocs.every(bl => bl.cases.every(c => !c[1] || c[1].length === grBases(c[0]).length && /^[rgbknop]+$/.test(c[1])))),
    grand: grand.includes("gr-grand") && grand.includes('data-id="0-16"'), ferme,
    // أَ : voyelle d'or sous la lettre noire (écrite avec ses signes, dans la police aux signes vides) ; بَ : bleue ; قَ : violette ;
    // leçon 2 sans couche de signes
    familles: v4.includes('<span class="gr-v gr-o">أَ</span>') && v4.includes('<span class="gr-v gr-b">بَ</span>') && v4.includes('<span class="gr-v gr-p">قَ</span>')
      && v4.includes('<span class="gr-l"><span class="gr-k">أَ</span></span>') && !v.includes("gr-v"),
    // مًا : pas de liant après le alif final, ni avant (le alif ne s'attache pas à la suite) ; la légende sous la leçon 5 seulement
    liant: v5.includes('<span class="gr-k">مً\u200D</span><span class="gr-k">ا</span>'), legende: v5.includes("gr-legende") && !v4.includes("gr-legende"),
    // لا : par-dessus le mot, la couche de l'alif (police « Mufrad Alif ») où le lam prend la couleur de l'alif ; rien quand les deux
    // ont la même couleur
    alif: grMot(["لا", "rk"]).includes('<span class="gr-la"><span class="gr-k">ل</span><span class="gr-k">ا</span></span>')
      && !grMot(["لا", "kk"]).includes("gr-la") && !grMot(["با", "gk"]).includes("gr-la"),
    // Les cinq لا de la page 7 dessinés comme dans le livre : la case « laN » met le sélecteur de variante N après l'alif,
    // dans le mot et dans sa couche
    la: (v.match(/class="gr-case la[1-5] /g) || []).length
      + (v.includes('<span class="gr-k">ا\uFE01</span><span class="gr-la"><span class="gr-k">ل</span><span class="gr-k">ا\uFE01</span></span>') ? 0 : 100),
    // Mim posé sur la ligne : seulement dans les cases où le livre l'écrit ainsi (يم ثم ـم لم تم de la leçon 2)
    mligne: (v.match(/class="gr-case [^"]*mligne/g) || []).length,
    inconnue };
}
location.hash = "";
// Planche de lecture : 84 syllabes dans l'ordre du livre, connues des voix mais hors révision ; une case muette reste muette
// (jamais la voix de l'appareil), une case avec voix se joue et se compte ; l'écran montre toutes les cases
{
  const p = PLANCHES[0], ids = plSyllabes(p); let dit = 0; const garde = speakFn; speakFn = () => { dit++; };
  // Première ouverture : les trois écrans d'explication (fatḥa, kasra, ḍamma) viennent avant la planche, puis ne reviennent plus seuls
  plClick("g-pl-open", { dataset: { id: p.id } });
  const intro1 = viewPlanche(); plClick("g-pl-i-suiv", {}); plClick("g-pl-i-suiv", {}); const intro3 = viewPlanche();
  plClick("g-pl-i-fin", {}); const apresIntro = viewPlanche().includes('class="pl-grille');
  plClick("g-pl-open", { dataset: { id: p.id } }); const sansIntro = pl.intro === null;
  plClick("g-pl-intro", {}); const rouverte = pl.intro === 0; plClick("g-pl-i-fin", {});
  out.intro = { premier: intro1.includes(esc("فَتْحَة")) && (intro1.match(/data-act="g-pl-i-son"/g) || []).length === 3, troisieme: intro3.includes(esc("ضَمَّة")) && intro3.includes('data-act="g-pl-i-fin"'),
    apresIntro, vue: S.plIntro.pl1 === 1, sansIntro, rouverte, muet: dit === 0 };
  const ecran0 = viewPlanche(); plClick("g-pl-case", { dataset: { id: ids[3] } }); const muette = dit === 0 && !(S.plVu && S.plVu[ids[3]]);
  AUDIO[ids[4]] = "blob:voix"; plClick("g-pl-case", { dataset: { id: ids[4] } });
  // Ordre de la page 10 du livre pour la fin de la planche (س avant ز) et groupes par makhraj, avec leur nom arabe à l'écran
  const lettresOrdre = p.lettres.join(""), ordreLivre = lettresOrdre.includes("طدتصسزظذثفوبم");
  const nomsGroupes = p.groupes.map(([m]) => makhrajById(m).ar), nbGroupes = p.groupes.reduce((n, g) => n + g[1], 0);
  const groupesJustes = p.groupes.every(([m, n], k) => { const debut = p.groupes.slice(0, k).reduce((t, g) => t + g[1], 0);
    return p.lettres.slice(debut, debut + n).every(c => makhrajById(makhrajOf(c === "ا" ? "ء" : c).id).ar === makhrajById(m).ar); });
  out.groupes = { ordreLivre, nbGroupes, groupesJustes, titres: ecran0.match(/class="pl-groupe"/g).length === p.groupes.length, nomAr: ecran0.includes(esc(nomsGroupes[0])) };
  out.planche = { n: ids.length, uniques: new Set(ids).size, premieres: ids.slice(0, 6).map(id => BY_ID[id].ar).join(" "), dernieres: ids.slice(-3).map(id => BY_ID[id].ar).join(" "),
    horsRevision: ids.every(id => BY_ID[id].type === "syllabe" && !ITEMS.includes(BY_ID[id])), cases: (ecran0.match(/class="pl-case/g) || []).length,
    muette, comptee: S.plVu[ids[4]] === 1 && dit === 0, choisie: viewPlanche().includes('pl-case on'), carte: planchesParcours().includes("1 / 84") };
  // Onglet Voix : la planche y a sa pastille, ses 84 lignes, et l'enregistrement guidé prend ses syllabes dans l'ordre
  const leconAvant = voiceLesson; voiceLesson = p.id; const voix = viewVoices();
  out.plancheVoix = { pastille: voix.includes('data-act="voice-lesson" data-l="pl1" aria-pressed="true"'), lignes: (voix.match(/class="vrow /g) || []).length,
    titre: voix.includes("· 1 / 84</h3>"), file: guideQueue(p.id).length === 84 && guideQueue(p.id)[0] === ids[0], total: voix.includes("/ " + (ITEMS.length + PLANCHES.reduce((n, x) => n + plSyllabes(x).length, 0)) + "</b>"),
    lecon: voiceItems(101).length === itemsOf(101).length };
  // Import groupé de fichiers nommés par identifiant, dans le désordre : chacun va à sa syllabe
  const pendAvant = pending.slice(); pending.length = 0; const ajouts = [];
  const gardeAdd = addPending; addPending = (id, f) => ajouts.push([id, f.name]);
  const melange = ids.slice().reverse().map(i => ({ name: i + ".wav" }));
  document.dispatchChange({ dataset: { bulk: "pl1" }, files: melange });
  out.importNom = ajouts.length === 84 && ajouts.every(([id, n]) => n === id + ".wav");
  addPending = gardeAdd; pending.push(...pendAvant);
  voiceLesson = leconAvant;
  // Planche 2 : les lettres avec un sukūn après une hamza vocalisée (أَبْ إِبْ أُبْ), de ب à ه, sans alif, wāw ni yāʾ
  const p2 = PLANCHES.find(x => x.id === "pl2"), ids2 = plSyllabes(p2);
  pl = { id: "pl2", choisi: null, moi: {}, rec: null, msg: "" };
  out.planche2 = { n: ids2.length, uniques: new Set(ids2).size, distinctes: ids2.every(i => !ids.includes(i)),
    premieres: ids2.slice(0, 6).map(id => BY_ID[id].ar).join(" "), seizieme: ids2.slice(45, 48).map(id => BY_ID[id].ar).join(" "), dernieres: ids2.slice(-3).map(id => BY_ID[id].ar).join(" "),
    nom: BY_ID[ids2[0]].fr, cases: (viewPlanche().match(/class="pl-case/g) || []).length, source: viewPlanche().includes("leçon 10"),
    source1: (pl = { id: "pl1", choisi: null, moi: {}, rec: null, msg: "" }, viewPlanche().includes("leçon 4")), carte: planchesParcours().includes("0 / 48") };
  // Écouter et choisir : sans voix, le bouton n'existe pas ; avec des voix, 5 questions au plus, posées sur des syllabes qui ont une voix,
  // trois choix = les trois voyelles de la même lettre ; une bonne réponse compte, la fin donne le score
  pl = { id: "pl1", choisi: null, moi: {}, rec: null, msg: "", quiz: null };
  delete AUDIO[ids[4]];
  const sansBouton = !viewPlanche().includes('data-act="g-pl-quiz"');
  [ids[0], ids[4], ids[7], ids[10], ids[13], ids[16]].forEach(i => { AUDIO[i] = "blob:voix"; });
  const avecBouton = viewPlanche().includes('data-act="g-pl-quiz"');
  dit = 0; plClick("g-pl-quiz", {}); const qz = pl.quiz; let bonnes = 0, ecrans = 0;
  const cibles = qz.cibles.slice(), lettresDistinctes = new Set(cibles.map(id => plTrio(p, id)[0])).size === cibles.length;
  for (let k = 0; k < qz.cibles.length; k++) {
    const cible = qz.cibles[qz.i], ecran = viewPlanche(); ecrans += (ecran.match(/data-act="g-pl-q-choix"/g) || []).length === 3 ? 1 : 0;
    const faux = plTrio(p, cible).find(i => i !== cible);
    plClick("g-pl-q-choix", { dataset: { id: k === 0 ? faux : cible } });       // la première réponse est fausse
    plClick("g-pl-q-choix", { dataset: { id: cible } });                           // une seconde réponse n'est pas prise en compte
    if (k === 0) bonnes = qz.juste;
    plClick("g-pl-q-suite", {});
  }
  const fini = viewPlanche().includes("4 / 5");
  render(); location.hash = "#planche"; render(); const phaseExo = $view.dataset.phase; plClick("g-pl-q-fin", {}); render(); const phaseTableau = $view.dataset.phase;
  out.phases = { phaseExo, phaseTableau }; plClick("g-pl-quiz", {}); pl.quiz.i = qz.cibles.length; pl.quiz.juste = qz.juste;
  out.quiz = { sansBouton, avecBouton, n: cibles.length, ecrans, lettresDistinctes, premiereFausse: bonnes === 0, score: qz.juste, fini, synthese: dit === 0 };
  plClick("g-pl-q-fin", {}); out.quiz.retour = pl.quiz === null && viewPlanche().includes('class="pl-grille');
  // Écriture du livre : Amiri Quran, sauf un texte qui contient ے, écrit tout entier en Amiri (Amiri Quran n'a pas cette lettre)
  out.arc = { coran: ARC("نَجْم").includes('class="ar coran"'), ye: ARC("بے").includes('class="ar coran ye"'), cls: ARC("لا", "x").includes('class="ar coran x"') };
  // Le bouton d'archive n'est offert qu'aux contributeurs
  CLIPS[ids[0]] = { cut: new Blob([]) }; const niveauAvant = myLevel;
  myLevel = "utilisateur"; const exportUtilisateur = viewPlanche().includes('data-act="g-pl-export"');
  myLevel = "contributeur"; const exportContributeur = viewPlanche().includes('data-act="g-pl-export"');
  myLevel = niveauAvant; delete CLIPS[ids[0]];
  out.exportReserve = { exportUtilisateur, exportContributeur };
  [0, 4, 7, 10, 13, 16].forEach(k => { delete AUDIO[ids[k]]; });
  delete AUDIO[ids[4]]; speakFn = garde; pl = null; location.hash = "#accueil";
}
out.lecture = { lireVu };
S.cards = {}; S.days = {}; location.hash = "";
// « Réviser au choix » (panneau du parcours) : les unités sont repliées sauf celle en cours ;
// le bouton de départ, collé en bas, s'active dès qu'une leçon est cochée. Le glossaire ne contient plus ce choix.
drillSel = {}; drillOpen = {};
const vide = viewPick(), deplies = (vide.match(/data-act="drill-unit"[^>]*aria-expanded="true"/g) || []).length;
drillSel[1] = true; const coche = viewPick();
sheet = "choix"; const accueil = viewHome(); sheet = null;
out.reviser = { unitesRepliees: deplies === 1 && (vide.match(/data-act="drill-unit"/g) || []).length > 2,
  inactif: /data-act="drill-start" disabled/.test(vide), actif: /data-act="drill-start" >Réviser/.test(coche),
  boutonParcours: viewHome().includes('data-act="pick-open"'), panneau: accueil.includes('aria-label="Réviser au choix"'),
  glossaire: !viewWords().includes("drill-toggle") };
drillSel = {};
// Partage des voix (#partage) : ouverte par la roue dentée de l'onglet Voix ; chacun y voit l'accord et ses envois,
// les contributeurs y gèrent en plus les voix ; une pastille rouge compte ce qui est à traiter.
// On simule une base et un administrateur, avec une recommandation en attente et trois envois à lui.
{
  const sauf = { sb, me, myLevel, hasConsent, recos, voixRows };
  const idA = ITEMS.find(it => it.type === "word").id;
  sb = {}; me = { id: "adm" }; myLevel = "administrateur"; hasConsent = true;
  recos = [{ id: "r1", element: idA, auteur: "lect", chemin: "lect/x.wav", etat: "recommande", cree_le: "2026-11-16T10:00:00Z" }];
  voixRows = recos.concat(["publie", "refuse", "retire"].map((e, i) => ({ id: "m" + i, element: idA, auteur: "adm", chemin: "adm/" + i + ".wav", etat: e, cree_le: "2026-11-1" + i + "T10:00:00Z" })));
  adminTab = null; const ouverture = viewPartage();
  adminTab = "lecteurs"; const lect = viewPartage();
  adminTab = "voix"; adminLesson = String(BY_ID[idA].l); adminState = "none"; const voix = viewPartage();
  adminTab = "envois"; const envois = viewPartage();
  const ongletVoix = viewVoices();
  out.admin = { attente: adminTab && ouverture.includes('data-act="reco-ok" data-id="r1"'), lecteurs: lect.includes('data-act="admin-reader" data-a="lect"'),
    filtres: voix.includes('data-adm="lesson"') && voix.includes("sans voix"),
    envois: envois.includes(">publié<") && envois.includes(">refusé<") && !envois.includes("adm/2.wav"),
    roue: ongletVoix.includes('class="gear" href="#partage"') && ongletVoix.includes('<i class="tbadge">1</i>'),
    plusDansVoix: !ongletVoix.includes("Suivi des voix") && !ongletVoix.includes("reco-ok") && !ongletVoix.includes('data-act="consent-off"') };
  // Un simple utilisateur : pas de vues de gestion, pas de pastille
  myLevel = "utilisateur"; recos = [];
  const simple = viewPartage();
  out.adminSimple = !simple.includes('data-act="admin-tab"') && simple.includes("Mes envois") && !viewVoices().includes("tbadge");
  ({ sb, me, myLevel, hasConsent, recos, voixRows } = sauf);
  adminTab = null; adminLesson = "all"; adminState = "all";
}
// Voix : chaque élément affiche son état (moi / autre voix / à enregistrer) ; la leçon où j'ai enregistré a un point doré
const idV = itemsOf(voiceLesson)[0].id, avantV = voiceState(idV);
CLIPS[idV] = { url: "blob:essai" }; const pageV = viewVoices(); delete CLIPS[idV];
out.voixEtat = { aucun: avantV === "aucun", moi: pageV.includes('class="vrow v-moi"'), badge: pageV.includes('class="vstat aucun"'), point: pageV.includes('class="dot-moi"') };
// Nouvel enregistrement d'un mot déjà enregistré : on peut écouter l'ancien et le nouveau, et garder l'ancien ;
// sans ancien, seul « Écarter » est proposé ; une reprise du rognage n'est pas un nouvel enregistrement
{
  const idC = itemsOf(voiceLesson)[0].id;
  pending = [{ id: idC, url: "blob:nouveau", data: null, preset: null }];
  const sansAncien = viewVoices();
  CLIPS[idC] = { url: "blob:ancien" }; const avecAncien = viewVoices();
  pending[0].preset = { a: 0, b: 1 }; const rognage = viewVoices();
  delete CLIPS[idC]; pending = [];
  out.choixVoix = { sansAncien: sansAncien.includes(">Écarter<") && !sansAncien.includes("Garder l'ancien"),
    avecAncien: avecAncien.includes('data-url="blob:ancien"') && avecAncien.includes("Garder l'ancien"),
    rognage: !rognage.includes("Garder l'ancien") };
}
// Version d'essai : le client de la base enveloppé lit normalement mais refuse toute écriture, sans appeler le serveur
{
  const appels = [];
  const faux = n => new Proxy(function () {}, { get: (t, p) => (p === "then" ? ok => ok({ data: ["lu"], error: null }) : (appels.push(n + "." + String(p)), faux(n))), apply: () => faux(n) });
  const client = { from: () => faux("table"), storage: { from: () => faux("fichiers") }, rpc: nom => (appels.push("rpc." + nom), faux("rpc")), auth: { essai: true } };
  const ls = lectureSeule(client), res = {};
  ls.from("voix").update({ etat: "retire" }).eq("id", "x").then(r => { res.update = r.error && r.error.message; });
  ls.from("voix").delete().eq("id", "x").then(r => { res.delete = r.error && r.error.message; });
  ls.storage.from("voix").remove(["a"]).then(r => { res.remove = r.error && r.error.message; });
  ls.rpc("noter_evenements", {}).then(r => { res.rpcEcrit = r.error && r.error.message; });
  ls.from("voix").select("id").then(r => { res.select = r.data; });
  ls.rpc("lecteurs").then(r => { res.rpcLu = r.data; });
  ls.rpc("noter_evenements_v2", {}).then(r => { res.stats = !r.error; });   // les statistiques partent, marquées « essai »
  out.essai = () => ({ refus: [res.update, res.delete, res.remove, res.rpcEcrit].every(m => m === ESSAI_REFUS), lecture: res.select && res.rpcLu && true,
    jamaisAppele: !appels.some(a => /update|delete|remove|noter_evenements$/.test(a)), auth: ls.auth.essai === true,
    stats: res.stats === true && appels.includes("rpc.noter_evenements_v2") });
}
// Le bouton du tableau est dans l'en-tête ou, sur une fiche, dans le pied : on regarde les deux
const sessHeadPulse = vu => { S.crayonVu = vu; startLearn(101); const h = (sessHead() + sessFoot()).includes("pulse"); sess = null; return h; };
// Tableau d'écriture : ce qu'on écrit est déduit de l'écran ; le modèle ne s'affiche pas quand il donnerait la réponse
S.cards = {}; location.hash = ""; startLearn(101); render();
const tc1 = tbContext(); const ficheBas = sessFoot().includes('data-act="t-open"') && !sessHead().includes('data-act="t-open"');
sess.tasks[sess.i] = { kind: "q", id: "w37", ex: "fr2ar" }; const tc2 = tbContext();
// Bouton « Écrire » : sur une fiche, dans le pied (pas dans l'en-tête) ; dans une question, dans l'en-tête et jamais au milieu
const ecrireQ = !["ar2fr", "fr2ar", "listen", "f2l", "l2n", "n2l"].some(ex => viewQuestion({ kind: "q", id: ["f2l", "l2n", "n2l"].includes(ex) ? "l2" : "w37", ex },
  { opts: [], form: "ب", picked: null, checked: false }, false).includes('data-act="t-open"'));
out.ecrire = { fiche: ficheBas, questions: ecrireQ, entete: sessHead().includes("✎ Écrire") && !sessFoot().includes('data-act="t-open"') }; sess.tasks[sess.i] = { kind: "q", id: "w37", ex: "ar2fr" }; const tc3 = tbContext(); sess = null;
out.tableau = [tc1.contexte, tc1.montre, Boolean(tc1.lettre), tc2.contexte, tc2.montre, tc2.text === BY_ID.w37.ar, tc3.montre];
const trec = tbRecord(tc2, "isolee", [[[10, 20, 0], [30, 40, 16]]], 400, "touch", false, false, false);
// Un chemin du fichier est ramené au cadre de la lettre à l'écran ; une lettre sans largeur (ا) est centrée
const fit = tbFit(TB_LETTRES["ب"], [400, 300, 600, 420]).flat(); out.cadre = [Math.min(...fit.map(p => p[0])), Math.max(...fit.map(p => p[0])), Math.min(...fit.map(p => p[1])), Math.max(...fit.map(p => p[1]))];
out.alifCentre = tbFit(TB_LETTRES["ا"], [480, 200, 520, 400])[0].map(p => p[0]);
out.crayon = [sessHeadPulse(false), sessHeadPulse(true)];
out.tableauFiche = [trec.element, trec.forme, trec.hauteur, trec.contexte, trec.modele, trec.traits[0].length];
// Sens d'écriture : chacune des 28 lettres a son tracé, dans les limites du tableau, et le nombre de points attendu
const PTS = { "ب": 1, "ت": 2, "ث": 3, "ج": 1, "خ": 1, "ذ": 1, "ز": 1, "ش": 3, "ض": 1, "ظ": 1, "غ": 1, "ف": 1, "ق": 2, "ن": 1, "ي": 2 };
out.lettresFautes = LETTERS.filter(l => { const t = TB_LETTRES[l.ar];
  return !t || !t.length || t[0].length < 2 || t.flat().some(p => p[0] < 0 || p[0] > 1000 || p[1] < 0 || p[1] > 600) || t.filter(x => x.length === 1).length !== (PTS[l.ar] || 0); }).map(l => l.ar);
// Formes de début, milieu et fin : présentes pour chaque lettre (seulement la fin pour les six qui ne s'attachent pas),
// dans les limites du tableau, avec les mêmes points que la forme isolée
out.formesFautes = LETTERS.flatMap(l => (l.join ? ["debut", "milieu", "fin"] : ["fin"]).filter(f => { const t = (TB_FORMES[l.ar] || {})[f];
  return !t || !t.length || t[0].length < 2 || t.flat().some(p => p[0] < 0 || p[0] > 1000 || p[1] < 0 || p[1] > 600) || t.filter(x => x.length === 1).length !== (PTS[l.ar] || 0); }).map(f => l.ar + ":" + f));
out.courbe = tbSpline([[0, 0], [100, 50], [200, 0]]).length;
// Longueur du chemin : régulière le long d'un trait, avec un temps de pose pour un point de lettre
const mes = tbMeasure({ traits: [[[0, 0], [30, 40], [60, 80]], [[500, 500]]] }); out.cheminMesure = [mes.cumul[0], mes.longueurs, mes.total];
S.cards = {};
// Voix retirées : un contributeur les retrouve dans la page Partage (filtre « Voix retirées ») et peut les remettre ;
// une voix retirée puis remplacée par un envoi plus récent du même lecteur n'est pas proposée
{
  const sauf = { sb, me, myLevel, voixRows };
  const [i1, i2] = ITEMS.filter(it => it.type === "word").slice(0, 2).map(it => it.id);
  sb = {}; me = { id: "adm" }; myLevel = "administrateur";
  voixRows = [
    { id: "a", element: i1, auteur: "lect", chemin: "lect/a.wav", etat: "retire", cree_le: "2026-11-10T10:00:00Z" },
    { id: "b", element: i2, auteur: "lect", chemin: "lect/b.wav", etat: "retire", cree_le: "2026-11-10T10:00:00Z" },
    { id: "c", element: i2, auteur: "lect", chemin: "lect/c.wav", etat: "publie", cree_le: "2026-11-12T10:00:00Z" }];
  adminTab = "voix"; adminState = "retire"; adminLesson = "all";
  const page = viewPartage();
  out.retirees = { liste: retiredVoices().map(v => v.id).join(), bouton: page.includes('data-act="voice-restore" data-vid="a"') && !page.includes('data-vid="b"') };
  ({ sb, me, myLevel, voixRows } = sauf); adminTab = null; adminState = "all";
}
// Onglet Voix : un mot que j'ai retiré du partage montre « Remettre dans le partage » sur sa ligne
{
  const sauf = { sb, me, myLevel, hasConsent, voixRows };
  const idR = itemsOf(voiceLesson)[0].id;
  sb = {}; me = { id: "moi" }; hasConsent = true; myLevel = "utilisateur";
  voixRows = [{ id: "v1", element: idR, auteur: "moi", chemin: "moi/1.wav", etat: "retire", cree_le: "2026-11-10T10:00:00Z" }];
  CLIPS[idR] = { url: "blob:local" };
  const local = remettre(idR);                       // enregistrement encore sur l'appareil : on le renvoie
  delete CLIPS[idR];
  const sansLocal = remettre(idR);                   // plus sur l'appareil, simple utilisateur : rien à remettre
  myLevel = "administrateur"; const admin = remettre(idR);   // contributeur : on republie le fichier gardé
  hasConsent = false; CLIPS[idR] = { url: "blob:local" }; myLevel = "utilisateur"; const sansAccord = remettre(idR); delete CLIPS[idR];
  out.remettre = { local: local.includes('data-act="share-one"') && local.includes("Remettre dans le partage"), sansLocal: sansLocal === "",
    admin: admin.includes('data-act="voice-restore" data-vid="v1"'), sansAccord: sansAccord === "" };
  ({ sb, me, myLevel, hasConsent, voixRows } = sauf);
}
// Après une action sur les voix, un message bref s'affiche au-dessus des onglets
toast("Voix remise dans le partage."); render(); out.toast = $foot.innerHTML.includes('class="toast"') && $foot.innerHTML.includes("Voix remise"); toastMsg = ""; render();
// Enregistrement guidé : les mots sans voix d'abord, un mot à la fois ; ✓ garde ce mot seulement et passe au suivant
{
  const l = UNITS[1].lessons[0][0], q = guideQueue(l), autreId = ITEMS.find(it => !q.includes(it.id)).id;
  const ordreOk = q.every((id, k) => k === 0 || !(voiceState(id) === "aucun" && voiceState(q[k - 1]) === "autre"));
  startGuide(q); location.hash = "#enregistrer";
  const v1 = viewGuide();
  pending = [{ id: q[0], url: "blob:g", data: null, preset: null }, { id: autreId, url: "blob:x", data: null, preset: null }];
  const v2 = viewGuide();
  // Enregistrement analysé : « Éditer l'audio » ouvre la piste et les poignées, comme dans l'onglet Voix
  pending[0].data = new Float32Array(100); pending[0].rate = 100; pending[0].dur = 1; pending[0].a = 0.1; pending[0].b = 0.9;
  const vLien = viewGuide(); guide.edit = true; const vPiste = viewGuide(); guide.edit = false; pending[0].data = null;
  out.guideEdit = vLien.includes('data-act="rg-edit"') && !vLien.includes('data-trim="a"') && vPiste.includes('id="wv-' + q[0] + '"') && vPiste.includes('data-trim="b"');
  const avantClips = Object.keys(CLIPS).length;
  keepOne(q[0]); guide.faits++; guide.i++;
  out.guide = { ordre: ordreOk && q.length > 0, micro: v1.includes(BY_ID[q[0]].ar) && (v1.includes('data-act="rec"') || v1.includes("micro n'est pas disponible")),
    choix: v2.includes('data-act="rg-keep"') && v2.includes('data-act="rg-redo"'), garde: Object.keys(CLIPS).length === avantClips + 1 && pending.length === 1 && pending[0].id === autreId,
    suite: guide.i === 1 && viewGuide().includes((2) + "/" + q.length) };
  guide.i = q.length; out.guideFin = viewGuide().includes("1 mot enregistré");
  // Aucune action du mode guidé ne doit commencer par « g- », réservé à la grammaire (sinon le clic n'arrive jamais)
  pending = []; out.guidePrefixe = !/data-act="g-(start|keep|redo|skip)"/.test(v1 + v2 + voixCarte() + viewVoices());
  delete CLIPS[q[0]]; pending = []; guide = null; location.hash = "";
}
// Refaire une leçon déjà vue : toutes ses fiches reviennent ; tout réussir ne change pas le calendrier des éléments déjà connus
{
  const l = UNITS[1].lessons[0][0], its = itemsOf(l), sauf = JSON.stringify(S.cards);
  markKnown(its);
  its.forEach(it => { S.cards[it.id].due = addDays(today(), 5); });   // connus et pas encore dus
  const avant = JSON.stringify(its.map(it => S.cards[it.id]));
  const feuille = viewSheet(l);
  startLearn(l, true);
  const fiches = sess.tasks.filter(t => t.kind === "intro").length, ficheTitre = viewIntro(its[0]).includes("Rappel");
  // Fiche de rappel : ni invitation (ce n'est pas une nouveauté) ni bouton « Écrire » au milieu
  out.ecrireRappel = !viewIntro(its[0]).includes('data-act="t-open"');
  run(false);                                        // tout juste
  out.refaire = { bouton: feuille.includes('data-act="redo"'), fiches: fiches === its.length && ficheTitre, titre: sess.redo === true,
    calendrier: JSON.stringify(its.map(it => S.cards[it.id])) === avant };
  S.cards = JSON.parse(sauf); sess = null;
}
// Revoir les fiches sans exercice : seulement des fiches, rien de noté (calendrier et réponses inchangés),
// puis retour au panneau ; le tableau de l'alphabet range les 28 lettres dans l'ordre, puis la hamza, et n'ouvre que les lettres vues
{
  const l = UNITS[0].lessons[0][0], its = itemsOf(l), sauf = JSON.stringify(S.cards), journal = S.log.length;
  markKnown(its.slice(0, 2));
  const lien = viewSheet(l).includes('data-act="fiches-l"');
  const avant = JSON.stringify(S.cards);
  startFiches(its.filter(isSeen), lessonLabel(l));
  const queFiches = sess.tasks.length === 2 && sess.tasks.every(t => t.kind === "intro") && viewIntro(its[0]).includes("Rappel");
  while (sess) { sess.hist.push({ task: sess.tasks[sess.i], cur: sess.cur }); sess.i++; showTask(); }   // « Continuer » jusqu'au bout
  const grille = viewAlphabet(), lettres = lettresAlphabet();
  out.fiches = { lien, queFiches, rienNote: JSON.stringify(S.cards) === avant && S.log.length === journal,
    alphabet: lettres.length === 29 && lettres[0].ar === "ا" && lettres[1].ar === "ب" && lettres[27].ar === "ي" && lettres[28].ar === "ء",
    ouvrables: (grille.match(/data-act="fiches-a"/g) || []).length === its.slice(0, 2).length };
  S.cards = JSON.parse(sauf);
}
// La hamza : lettre l29, dernière de l'alphabet, seule dans son groupe, expliquée en quatre pages courtes
{
  const g = viewAlphabet(), it29 = BY_ID["l29"], der = UNITS[0].lessons[UNITS[0].lessons.length - 1];
  const pages = [0, 1, 2, 3].map(k => viewIntro(it29, k));
  const taches = [...introTasks(it29), { kind: "q", id: "l29", ex: letterEx(it29, 1) }, { kind: "q", id: "l29", ex: letterEx(it29, 2) }];
  const contient = (id, c) => Boolean(BY_ID[id]) && BY_ID[id].ar.includes(c);
  const aqsa = MAKHARIJ.find(m => m.lettres.includes("ء"));
  out.hamza = {
    derniere: LETTERS.length === 29 && LETTERS[28].id === "l29" && it29.ar === "ء" && der[0] === 108 && itemsOf(108).length === 1 && lessonShort(108) === "A8",
    grille: (g.match(/class="alpha-case/g) || []).length === 29,
    pages: taches.filter(t => t.kind === "intro").map(t => t.page).join(",") === "0,1,2,3" && introTasks(BY_ID["l1"]).length === 1,
    sansForme: !taches.some(t => t.ex === "f2l") && reviewExercise(it29) !== "f2l",
    son: pages[0].includes("Page 1 sur 4") && pages[0].includes("coup de glotte") && pages[0].includes("D'où sort la lettre") && pages[0].includes("28 lettres") && pages[0].includes("29"),
    appuis: pages[1].includes("Cinq appuis") && ["أ", "إ", "ؤ", "ئ", "ء"].every(x => pages[1].includes(x)),
    sortes: pages[2].includes("Deux sortes de hamza") && pages[2].includes("هَمْزَةُ الوَصْل") && pages[2].includes("هَمْزَةُ القَطْع"),
    alif: pages[3].includes("Page 4 sur 4") && pages[3].includes(BY_ID.w03.ar) && pages[3].includes(BY_ID.w12.ar),
    typo: pages.every(p => !p.includes("—") && !p.includes('"ah')),
    exemples: contient("w12", "أ") && contient("x33", "إ") && contient("u3-51", "ؤ") && contient("u5-44", "ئ") && contient("u5-23", "ء") && Boolean(BY_ID.w03) && !/[أإؤئء]/.test(BY_ID.w03.ar),
    makhraj: Boolean(aqsa) && aqsa.lettres.includes("ه"),
    // La lecture n'attend pas la hamza : ses planches s'ouvrent dès les 28 lettres vues
    lecture: !LEC_ALPHABET.includes("ء"),
  };
}
// Lām suivi d'un alif dans les pages de graphies : jamais de liant entre les deux, même avec une voyelle sur le lām,
// sinon l'alif se colle au lām au lieu de former لا comme dans le livre
{
  const colles = [];
  lecPas().filter(x => x.type === "gr").forEach(x => { lecOuvrir(x.id); const h = lecVueGraphies(x);
    if (/ل[\u064B-\u0652\u0670]*\u200D[\u064B-\u0652\u0670]*[اأإآ]/.test(h)) colles.push(x.id); });
  lp = null;
  out.lamAlif = colles;
}
// Numéros de leçons affichés : rang dans l'unité ; une leçon insérée ou ajoutée renumérote l'affichage, pas les numéros internes
{
  const u2 = UNITS.find(u => u.n === 2), [l1, t1] = u2.lessons[0], [l2] = u2.lessons[1];
  const insere = rangsLecons([{ n: 2, lessons: [u2.lessons[0], [999, "Nouvelle"], ...u2.lessons.slice(1), [998, "À la fin"]] }]);
  out.numeros = { label: lessonLabel(l1) === "Unité 2 · Leçon 1 · " + t1, court: lessonShort(l2) === "2.2", alphabet: lessonLabel(101).startsWith("Alphabet 1 · "),
    insertion: insere[999].k === 2 && insere[l2].k === 3 && insere[998].k === u2.lessons.length + 2, interne: itemsOf(l1).length > 0 };
}
// Arabe brut dans une phrase française de la grammaire : une liste de trois mots ou plus passe seule sur sa ligne
// (arabe normal, virgules arabes), un mot arabe isolé reste collé au mot qui le précède et à « : »,
// une liste de deux mots prend une virgule française, et ce qui est balisé ([[ ]]) reste tel quel
{
  const h = gText("au خَفْض : مِنْ، إِلى، بِـ. Ou bien عَنْ، في. Puis [[قامَ زَيْدٌ، وَجَلَسَ]].");
  out.bidi = { liste: h.includes('<span class="ar gliste" lang="ar" dir="rtl">مِنْ، إِلى، بِـ</span>'),
    colle: h.includes('au&nbsp;<span class="ar gi" lang="ar" dir="rtl">خَفْض</span>&nbsp;:'),
    deux: h.includes('<span class="nobr"><span class="ar gi" lang="ar" dir="rtl">عَنْ</span>,</span>&nbsp;<span class="nobr"><span class="ar gi" lang="ar" dir="rtl">في</span>.</span>'),   // la virgule reste collée au mot arabe
    balise: h.includes(">قامَ زَيْدٌ، وَجَلَسَ</span>"), francais: gText("Un texte sans arabe.") === "Un texte sans arabe." };
}
// Sons du tanwīn : trois grands boutons dans la définition, grisés sans enregistrement (jamais de synthèse) ;
// un contributeur peut les enregistrer en mode guidé ; ils ont leur propre identifiant, connu de BY_ID
{
  const sauf = { sb, me, myLevel };
  gTerm = "tanwin"; const pour = gTermSheet();
  sb = {}; me = { id: "c" }; myLevel = "contributeur"; const contrib = gTermSheet();
  ({ sb, me, myLevel } = sauf); gTerm = null;
  out.sons = { trois: (pour.match(/class="gson"/g) || []).length === 3, grises: (pour.match(/data-act="g-son"[^>]*disabled/g) || []).length === 3,
    pasEnregistrer: !pour.includes("g-sons-rec"), contributeur: contrib.includes('data-act="g-sons-rec" data-ids="son-tanwin-un,son-tanwin-an,son-tanwin-in"') || !canRecord(),
    connus: ["son-tanwin-un", "son-tanwin-an", "son-tanwin-in"].every(id => BY_ID[id] && BY_ID[id].type === "son"),
    // le texte de la définition, lui, ne contient plus le signe brut (il est dans les boutons)
    sansSigneDansLeTexte: !gText(GLOSSAIRE.find(t => t.id === "tanwin").def).includes("ـٌ") };
}
// Sans bibliothèque ni réseau, l'encadré de partage s'affiche quand même et le compte est simplement absent
out.partage = viewShare().includes("Partage indisponible"); out.compte = viewAccount() === "";
out.dieu = JSON.stringify(ITEMS).includes("Dieu");
// Cohérence du contenu : identifiants uniques, champs remplis, chaque mot rattaché à une leçon de son unité
out.doublons = ITEMS.length - new Set(ITEMS.map(i => i.id)).size;
out.incomplets = WORDS.filter(m => !m.id || !m.ar || !m.fr || !m.tr || typeof m.l !== "number").map(m => m.id);
// Lexique : chaque mot a sa fiche, aux valeurs permises, et chaque lien mène à un mot existant
out.lexiqueVide = Object.keys(LEXIQUE).length === 0;
out.lexique = [];
if (!out.lexiqueVide) {
  const ids = new Set(WORDS.map(m => m.id)), err = m => out.lexique.push(m);
  const NATURES = ["nom", "adjectif", "verbe", "pronom", "particule", "interrogatif", "nombre", "ordinal", "adverbe", "nom propre", "expression"];
  const THEMES = ["salutations", "personnes", "pays", "famille", "maison", "meubles", "ville", "jours", "heure", "nombres", "quotidien", "ménage",
    "loisirs", "repas", "voyage", "prière", "études", "métiers", "questions", "liaison", "autre"];
  const utilisees = new Set();
  ids.forEach(id => { if (!LEXIQUE[id]) err(id + " : pas de fiche dans le lexique"); });
  Object.entries(LEXIQUE).forEach(([id, f]) => {
    if (!ids.has(id)) err(id + " : fiche pour un mot qui n'existe pas");
    if (!NATURES.includes(f.nature)) err(id + " : nature absente ou inconnue (" + f.nature + ")");
    if (!THEMES.includes(f.theme)) err(id + " : thème absent ou inconnu (" + f.theme + ")");
    if (f.genre !== undefined && !["m", "f"].includes(f.genre)) err(id + " : genre inconnu (" + f.genre + ")");
    if (f.nombre !== undefined && !["s", "d", "p"].includes(f.nombre)) err(id + " : nombre inconnu (" + f.nombre + ")");
    if (f.temps !== undefined && !["accompli", "inaccompli", "impératif"].includes(f.temps)) err(id + " : temps inconnu (" + f.temps + ")");
    if (f.forme !== undefined && !(Number.isInteger(f.forme) && f.forme >= 1 && f.forme <= 10)) err(id + " : forme verbale hors de 1 à 10 (" + f.forme + ")");
    if (f.nature !== "expression" && !f.lemme) err(id + " : lemme absent");
    // Un verbe se donne au passé et au présent, comme dans les dictionnaires : كَنَسَ يَكْنُسُ (balayer) n'est pas كَنَسَ يَكْنِسُ
    if (f.nature === "verbe" && !/^[يتنأ][\u064B-\u0652]?[\u0621-\u0652\u0670]+$/.test(f.mudari || "")) err(id + " : verbe sans présent (mudari) ou présent mal écrit");
    if (f.nature !== "verbe" && f.mudari !== undefined) err(id + " : mudari donné pour un mot qui n'est pas un verbe");
    // Un verbe s'apprend en « passé / présent » traduit par l'infinitif, sauf une forme conjuguée relevée telle quelle (conjugue: true)
    const mot = WORDS.find(w => w.id === id);
    if (f.nature === "verbe" && !f.conjugue && mot) {
      if (mot.ar !== f.lemme + " / " + f.mudari) err(id + " : un verbe s'écrit « passé / présent » (" + f.lemme + " / " + f.mudari + "), pas « " + mot.ar + " »");
      if (/^(il|elle|je|j'|tu|nous|vous|ils|elles) /i.test(mot.fr) || !mot.tr.includes(" / ")) err(id + " : traduire un verbe par l'infinitif et translittérer les deux formes (" + mot.fr + ", " + mot.tr + ")");
    }
    if (f.conjugue !== undefined && (f.conjugue !== true || f.nature !== "verbe")) err(id + " : conjugue vaut true et seulement pour un verbe");
    if (f.pluriel !== undefined && !["brisé", "sain"].includes(f.pluriel)) err(id + " : pluriel inconnu (" + f.pluriel + "), attendu brisé ou sain");
    if (f.emprunt !== undefined && f.emprunt !== true) err(id + " : emprunt doit valoir true (" + f.emprunt + ")");
    // Liens vers d'autres mots (« mot_pluriel » : id du pluriel de ce mot)
    ["feminin", "masculin", "singulier", "contraire", "mot_pluriel"].forEach(k => {
      if (f[k] === undefined) return;
      if (!ids.has(f[k])) err(id + " : lien « " + k + " » vers un mot inexistant (" + f[k] + ")");
    });
    (f.mots || []).forEach(m => { if (m.id !== undefined && !ids.has(m.id)) err(id + " : mot de l'expression lié à un id inexistant (" + m.id + ")"); });
    if (f.racine) { utilisees.add(f.racine); if (!RACINES[f.racine]) err(id + " : la racine « " + f.racine + " » n'a pas de sens dans RACINES"); }
  });
  Object.keys(RACINES).forEach(r => { if (!utilisees.has(r)) err("racine « " + r + " » : aucun mot ne l'utilise"); });
}
out.horsLecon = WORDS.filter(m => !UNITS.find(x => x.n === m.u).lessons.some(([l]) => l === m.l)).map(m => m.id);
const nums = UNITS.flatMap(x => x.lessons.map(([l]) => l)); out.leconsDoubles = nums.length - new Set(nums).size;
out.leconsVides = nums.filter(l => l !== 108 && itemsOf(l).length < 3);   // la hamza est seule dans son groupe, sa fiche tient en quatre pages
const vus = {}; out.traductionsDoubles = WORDS.filter(m => (vus[m.fr] = (vus[m.fr] || 0) + 1) > 1).map(m => m.id + " : " + m.fr);
// Statistiques : une vue qui dépasse le délai de la base ne doit pas empêcher d'afficher les autres
out.statsLent = async () => {
  const sauf = { sb, me, myLevel };
  me = { id: "adm" }; myLevel = "administrateur";
  const faux = lente => ({ from: v => ({ select: () => ({ limit: () => Promise.resolve(!lente || v === lente
    ? { data: null, error: { message: "canceling statement due to statement timeout" } } : { data: [], error: null }) }) }) });
  sb = faux("stats_lecons"); statsData = null; statsMsg = "";
  await statsCharger();
  const partiel = { donnees: statsData !== null, msg: /Lecture incomplète/.test(statsMsg) && statsMsg.includes("stats_lecons"), page: viewStats().includes("En bref"), legende: viewStats().includes("st-legende") };
  sb = faux("stats_en_ligne"); statsData = null; statsMsg = "";
  await statsCharger();
  const facultative = { donnees: statsData !== null, msg: statsMsg === "", tuile: viewStats().includes("en ligne maintenant") };
  sb = faux(null); statsData = null; statsMsg = "";
  await statsCharger();
  const total = { rien: statsData === null, msg: /Lecture impossible/.test(statsMsg) };
  ({ sb, me, myLevel } = sauf); statsData = null; statsMsg = "";
  return { partiel, total, facultative };
};
// Pastille « en ligne » : visible seulement s'il y a au moins une personne ; sa lecture passe par la fonction en_ligne
out.enLigne = async () => {
  const sauf = { sb, enLigne };
  const html = n => { enLigne = n; return enLigneHtml(); };
  const res = { trois: html(3).includes("3") && html(3).includes("en ligne"), zero: html(0) === "", inconnu: html(null) === "" };
  sb = { rpc: nom => Promise.resolve({ data: nom === "en_ligne" ? 7 : null, error: null }) };
  enLigne = null; lireEnLigne(); await new Promise(r => setTimeout(r, 0));
  res.lu = enLigne === 7;
  sb = { rpc: () => Promise.resolve({ data: null, error: { message: "function public.en_ligne() does not exist" } }) };
  enLigne = 5; lireEnLigne(); await new Promise(r => setTimeout(r, 0));
  res.absente = enLigne === null;   // fonction absente : la pastille disparaît, rien ne casse
  res.essai = RPC_LECTURE.includes("en_ligne");   // lecture seule : permise aussi en version d'essai
  // Dès que l'appareil a envoyé ses événements, le total est relu : la personne se voit compter sans attendre une minute
  const appels = [];
  sb = { rpc: nom => { appels.push(nom); return Promise.resolve({ data: nom === "en_ligne" ? 1 : null, error: null }); } };
  const fileAvantEnvoi = fileMesure, mesureAvant = S.mesure; S.mesure = true;
  fileMesure = [{ type: "ouverture", detail: null, donnees: null, quand: new Date().toISOString() }];
  enLigne = null; envoyerMesure(); await new Promise(r => setTimeout(r, 0)); await new Promise(r => setTimeout(r, 0));
  res.relu = appels.join(",") === "noter_evenements_v2,en_ligne" && enLigne === 1;
  fileMesure = fileAvantEnvoi; S.mesure = mesureAvant;
  ({ sb, enLigne } = sauf);
  return res;
};
// Statistiques progressives : chaque partie apparaît dès que sa vue est arrivée, et « Voir plus » relit une liste plus longue
out.statsProgressif = async () => {
  const sauf = { sb, me, myLevel };
  me = { id: "adm" }; myLevel = "administrateur";
  let pendant = "";
  sb = { from: v => ({ select: () => ({ limit: n => {
    if (v === "stats_confusions") { try { pendant = viewStats(); } catch (e) { console.log("ERR", e.message); } }
    return Promise.resolve({ data: Array.from({ length: n }, () => ({ jour: today(), heure: 12, ouvertures: 1, element: "w01", pris_pour: "w02", fois: 1, message: "x", version: "1", derniere_fois: "" })), error: null });
  } }) }) };
  statsData = null; statsMsg = "";
  await statsCharger();
  const res = {
    // à ce moment-là : « Visiteurs par jour » est déjà là, « Confusions » attend encore
    progressif: (sec => sec("Visiteurs par jour") !== "" && !sec("Visiteurs par jour").includes("Chargement") && sec("Confusions").includes("Chargement"))(t => pendant.split("<section").find(x => x.includes("<h3>" + t)) || ""),
    voirPlus: viewStats().includes('data-act="stats-plus" data-v="stats_erreurs"'),
    sansPlus: !viewStats().includes('data-v="stats_lecons"')   // les vues de 200 lignes n'ont pas de bouton
  };
  await statsPlus("stats_erreurs");
  res.triple = statsLimite.stats_erreurs === 30 && statsData.stats_erreurs.length === 30 && statsEtat.stats_erreurs === "ok";
  ({ sb, me, myLevel } = sauf); statsData = null; statsMsg = "";
  return res;
};
// Séance du jour, « Aller à… », mots hors manuel et textes (js/seance.js, js/textes.js)
{
  const g = { goal: S.goal, cards: S.cards, days: S.days, jour: S.jour, tete: S.tete, textes: S.textes, hash: location.hash, beta: S.betaVu, vu: S.accueilVu }, t = {};
  const vue = it => { S.cards[it.id] = schedule(undefined, 3, today()); };
  S.cards = {}; S.days = {}; delete S.jour; delete S.tete; S.textes = {}; sess = null; gs = null; tx = null; S.betaVu = true; S.accueilVu = true; location.hash = "";
  S.goal = 15;   // objectif large : la règle et la lecture tiennent dans la même séance
  // Débutant : une seule étape, un groupe de lettres ; le lien pour passer l'alphabet demande une confirmation
  let e = jourEtapes(), n = nouveautesDuJour();
  t.debutant = e.length === 1 && e[0].id === "mots" && n.length === Math.min(CHUNK_LETTERS, itemsOf(101).length) && n.every(i => i.type === "letter") && n.every(i => i.l === 101);
  render(); t.ecran = $view.innerHTML.includes('id="jour-carte"') && $view.innerHTML.includes('data-act="j-go">Commencer') && $view.innerHTML.includes('data-act="j-sait"') && !$view.innerHTML.includes('class="node');
  document.dispatchClic("j-sait"); t.ecran = t.ecran && $view.innerHTML.includes('data-act="known-unit-yes" data-u="0"');
  document.dispatchClic("j-sait-non"); t.ecran = t.ecran && !$view.innerHTML.includes("known-unit-yes");
  // Les anciens onglets sont dans « Aller à… » ; le manuel est à #parcours
  t.onglets = TABS.map(x => x[0]).join() === "accueil,aller,reglages";
  location.hash = "#aller"; render();
  t.aller = ["#parcours", "#mots", "#grammaire", "#lire", "#texte", "#voix"].every(h => $view.innerHTML.includes('href="' + h + '"')) && $view.innerHTML.includes('data-aq="1"');
  allerQuery = "2.3"; t.cherche = allerResultats().includes('data-act="node" data-l="' + UNITS[2].lessons[2][0] + '"');
  allerQuery = "egypte"; t.cherche = t.cherche && allerResultats().includes('data-act="j-mot" data-id="w24"');
  allerQuery = "rencontre"; t.cherche = t.cherche && allerResultats().includes('data-act="tx-ouvrir" data-id="tx-01"');
  allerQuery = "zzzz"; t.cherche = t.cherche && allerResultats().includes("Rien ne correspond"); allerQuery = "";
  location.hash = "#parcours"; render(); t.manuel = $view.innerHTML.includes('class="node');
  location.hash = "";
  // Alphabet vu : six mots du manuel, dans l'ordre ; aucun mot hors manuel avant une vingtaine de mots connus
  LETTERS.forEach(vue);
  applyContent([], [{ id: "lib1", lecon: null, arabe: "قَمَرٌ", traduction: "une lune", etat: "publie" }, { id: "lib2", lecon: 900, arabe: "نَجْمٌ", traduction: "une étoile", etat: "publie" },
    { id: "lib3", lecon: 900, arabe: "شَمْسٌ", traduction: "un soleil", etat: "publie" }]);
  n = nouveautesDuJour(); const premiers = itemsOf(leconsManuel()[0]).slice(0, CHUNK_WORDS).map(i => i.id);
  t.manuelDabord = n.length === CHUNK_WORDS && n.map(i => i.id).join() === premiers.join();
  // Une leçon mise en tête passe devant, sans rien valider
  document.dispatchClic("j-tete", { l: "3" }); n = nouveautesDuJour();
  t.tete = S.tete === 3 && n.every(i => i.l === 3) && Object.keys(S.cards).length === LETTERS.length;
  document.dispatchClic("j-tete", { l: "3" }); t.tete = t.tete && S.tete === undefined;
  // Après une vingtaine de mots : deux places pour les mots hors manuel, les autres au manuel
  WORDS.filter(w => !w.added).slice(0, LIBRES_APRES).forEach(vue); n = nouveautesDuJour();
  t.libres = n.length === CHUNK_WORDS && n.filter(i => i.l === LECON_LIBRE).length === LIBRES_PAR_SEANCE && n.filter(i => i.l !== LECON_LIBRE).length === CHUNK_WORDS - LIBRES_PAR_SEANCE;
  // Glossaire : les mots hors manuel ont leur section
  t.glossaire = wordList().includes("Mots ajoutés, hors manuel") && lessonNum(LECON_LIBRE) === "Hors manuel";
  // La séance : les cartes dues d'abord, puis les nouveautés ; la terminer coche l'étape
  S.cards.w01 = { ...S.cards.w01, due: today() };
  startJour(); const ordre = sess.tasks.map(x => x.kind + ":" + (x.id || ""));
  t.seance = sess.kind === "jour" && ordre[0] === "q:w01" && ordre[1].startsWith("intro:") && sess.n === 1 + CHUNK_WORDS && sess.tasks.some(x => x.kind === "match");
  finishSession(); t.seance = t.seance && S.jour.fait.mots === true && viewSummary().includes("Mots du jour"); sess = null;
  // Étapes suivantes : une règle (la première leçon de grammaire), puis de la lecture
  e = jourEtapes(); t.etapes = e.map(x => x.id + (x.fait ? "+" : "")).join() === "mots+,regle,lire";
  // Objectif de 10 minutes : la règle et la lecture ne tiennent pas ensemble, une seule est proposée, et le choix tient toute la journée
  S.goal = 10; e = jourEtapes(); const une = e.map(x => x.id).join();
  t.uneSeule = (une === "mots,regle" || une === "mots,lire") && jourEtapes().map(x => x.id).join() === une && Boolean(S.jour.sans);
  // La séance tient dans l'objectif, et l'écran annonce la durée de ce qui est servi
  delete S.jour.fait.mots; for (const obj of [5, 10, 15]) {
    S.goal = obj; delete S.jour.sans; e = jourEtapes(); const total = e.reduce((a, x) => a + x.s, 0); render();
    t["duree" + obj] = total > 0 && total <= obj * 60 + 30 && $view.innerHTML.includes("Environ " + Math.max(1, Math.round(total / 60)) + " minute") && coutMots(e.mots) === e[0].s;
  }
  // 5 minutes : une leçon de grammaire entière n'y entre pas ; les cartes de grammaire à revoir, un quart du temps au plus
  S.goal = 5; t.court = regleDuJour() === null;
  // Chaque étape est chronométrée : le rythme de l'élève suit la durée réelle, et une durée invraisemblable est écartée
  S.goal = 15; const prevu = coutRegle(regleDuJour());
  S.jour.en = { id: "regle", t: Date.now() - 2 * prevu * 1000, s: prevu }; jourMesure("regle");
  t.rythme = S.rythme.regle === 1.4 && !S.jour.en && coutRegle(regleDuJour()) === Math.round(prevu * 1.4);
  S.jour.en = { id: "regle", t: Date.now() - 9 * prevu * 1000, s: prevu }; jourMesure("regle"); t.rythme = t.rythme && S.rythme.regle === 1.4;
  delete S.rythme;
  S.jour.fait.mots = true; delete S.jour.sans; S.goal = 15;
  document.dispatchClic("j-go"); t.regle = Boolean(gs) && gs.jour === true && location.hash === "#grammaire";
  gs.over = true; document.dispatchClic("g-quit"); t.regle = t.regle && gs === null && S.jour.fait.regle === true && location.hash === "#accueil";
  // Texte : proposé seulement quand presque tous ses mots sont vus ; sans son ; les règles seulement si la leçon est étudiée
  const T1 = TEXTES[0];
  t.texteVerrou = !txPret(T1) && texteDuJour() === null && txMots(T1).every(id => BY_ID[id]);
  txMots(T1).forEach(id => vue(BY_ID[id])); t.textePret = txPret(T1) && texteDuJour() === T1;
  t.sansRegle = txQuestions(T1).every(q => !q.regle) && txQuestions(T1).length === 5;
  gQuestions(gLessons().find(l => l.id === "g1a")).forEach(q => { S.cards[q.id] = { ...schedule(undefined, 3, today()), due: addDays(today(), 5) }; });
  t.avecRegle = txQuestions(T1).filter(q => q.regle).length === 2;
  location.hash = ""; document.dispatchClic("j-go");
  t.texte = Boolean(tx) && tx.jour && location.hash === "#texte"; render();
  t.texte = t.texte && $view.innerHTML.includes('data-act="tx-mot" data-id="w24"') && !$view.innerHTML.includes('data-act="speak"') && $view.innerHTML.includes("pas encore relu");
  document.dispatchClic("tx-mot", { id: "w24" }); t.texte = t.texte && $view.innerHTML.includes(esc(BY_ID.w24.fr));
  document.dispatchClic("tx-trad", { i: "5" }); t.texte = t.texte && $view.innerHTML.includes("Je suis d'Égypte.");
  document.dispatchClic("tx-questions"); const nq = tx.qs.length; let justes = 0;
  for (let k = 0; k < nq; k++) { document.dispatchClic("tx-choix", { k: String(tx.qs[k].bon) }); document.dispatchClic("tx-verifier"); justes += tx.pick === tx.qs[k].bon ? 1 : 0; document.dispatchClic("tx-suite"); }
  t.questions = nq === 7 && tx.temps === "bilan" && tx.juste === nq && justes === nq && S.textes["tx-01"].n === 1 && S.jour.fait.lire === true && S.days[today()].done === true;
  document.dispatchClic("tx-fin"); t.questions = t.questions && tx === null && location.hash === "#accueil";
  // Tout est fait : l'écran le dit et propose une séance de plus ; elle recompose un programme
  render(); t.fini = $view.innerHTML.includes("Séance du jour terminée") && $view.innerHTML.includes('data-act="j-plus"') && !$view.innerHTML.includes('data-act="j-go"');
  document.dispatchClic("j-plus"); t.plus = S.jour.tours === 1 && Boolean(sess) && sess.kind === "jour"; sess = null;
  // Le lendemain, le programme repart de zéro
  S.jour.d = addDays(today(), -1); t.lendemain = Object.keys(jourEtat().fait).length === 0 && S.jour.tours === 0;
  applyContent([], []);
  S.goal = g.goal; S.cards = g.cards; S.days = g.days; S.jour = g.jour; S.tete = g.tete; S.textes = g.textes; S.betaVu = g.beta; S.accueilVu = g.vu; location.hash = g.hash; sess = null; gs = null; tx = null;
  ["jour", "tete", "textes", "betaVu", "accueilVu"].forEach(k => { if (S[k] === undefined) delete S[k]; });
  // Les nouveautés apprises se retrouvent en tête du glossaire, jour par jour
  { const garde = S.days, k = today(), hier = new Date(k + "T12:00:00"); hier.setDate(hier.getDate() - 1);
    S.days = { [k]: { newIds: [WORDS[0].id, WORDS[0].id, WORDS[1].id] }, [keyOf(hier)]: { newIds: [WORDS[2].id, "inconnu"] } };
    const r = apprisRecemment();
    t.recents = r.length === 2 && r[0].nom === "Aujourd'hui" && r[0].its.length === 2 && r[1].nom === "Hier" && r[1].its.length === 1
      && recentsGlossaire().includes("2 aujourd'hui") && wordList().includes("Appris récemment");
    S.days = {}; t.recents = t.recents && recentsGlossaire() === ""; S.days = garde; }
  out.jour = t;
}
// Remettre dans l'ordre : chaque élément des suites existe ; la suite s'ouvre une fois ses mots vus ; une carte touchée va
// dans la première case libre ; les cartes mal placées reviennent dans la pioche ; après trois réussites du premier coup,
// on écrit toute la suite, dans l'ordre, sans que les erreurs ne la mélangent
S.cards = {}; S.days = {}; S.log = []; S.ordre = {};
out.ordre = { inconnus: SUITES.flatMap(s => s.ids).filter(id => !BY_ID[id]) };
out.ordre.fermee = viewSheet(4).includes('data-s="nombres-5"') === false && viewSheet(4).includes("une fois tous ces mots vus");
markKnown(itemsOf(4));
out.ordre.ouverte = viewSheet(4).includes('data-s="nombres-5"') && !viewSheet(4).includes('data-s="nombres-10"');
document.dispatchClic("ordre", { s: "nombres-5" });
{
  const c = sess.cur, ids = suiteParId("nombres-5").ids;
  out.ordre.melange = c.pool.length === 5 && !c.pool.every((id, k) => id === ids[k]) && viewTask().includes('data-ocase="4"');
  document.dispatchClic("o-pose", { oid: ids[4] });
  out.ordre.toucher = c.slots[0] === ids[4] && c.pool.length === 4;
  ids.slice(0, 4).reverse().forEach((id, k) => ordrePoser(c, id, k + 1));   // tout à l'envers : seule la case du milieu est juste
  document.dispatchClic("o-check");
  out.ordre.faux = { faux: c.faux, pioche: c.pool.length, fixe: Object.keys(c.fixes).join(), verdict: sessFoot().includes("4 cartes mal placées") };
  ordrePoser(c, ids[1], 2);                                                 // case validée : la carte ne s'y pose pas
  out.ordre.fixeGarde = c.slots[2] === ids[2];
  [0, 1, 3, 4].forEach(k => ordrePoser(c, ids[k], k)); verifierOrdre();
  out.ordre.fini = { fini: c.fini, essais: c.essais, compte: S.ordre["nombres-5"].cartes };
}
for (let i = 0; i < 3; i++) { startOrdre("nombres-5"); run(false); }
out.ordre.reussites = S.ordre["nombres-5"].cartes; out.ordre.bilan = viewSummary().includes("Réussites du premier coup");
startOrdre("nombres-5");
out.ordre.ecrire = sess.tasks.map(t => t.kind === "q" ? t.ex + ":" + t.id : t.kind).join();
sess.i = 3; showTask(); out.ordre.deja = viewTask().includes("suite-deja") && viewTask().includes("Écrivez la suite dans l'ordre"); sess.i = 0; showTask();
run(true); out.ordre.apresFaute = { taches: sess.tasks.length, ecrit: S.ordre["nombres-5"].ecrit };
startOrdre("nombres-5"); run(false); out.ordre.sansFaute = { ecrit: S.ordre["nombres-5"].ecrit, titre: viewSummary().includes("Suite écrite sans faute") };
S.cards = {}; S.days = {}; S.log = []; S.ordre = {};
return out;`)();

assert.ok(r.items >= 110, "au moins 110 éléments attendus (28 lettres, 82 mots des unités 1 et 2)");
assert.strictEqual(r.formes, 4, "le premier groupe de l'alphabet pose une question de forme par lettre");
assert.strictEqual(r.lettres, 4, "une séance d'alphabet introduit tout le groupe");
assert.strictEqual(r.alif, "ا|ا|ـا|ـا", "alif ne s'attache pas à la lettre suivante");
assert.ok(r.makharij === 17 && r.makharijIds === 17, "dix-sept makhārij, aux identifiants tous différents");
assert.ok(r.makharijLettres.length === 29 && r.makharijLettres.every(n => n === 1), "chaque lettre de l'alphabet a un makhraj et un seul : " + r.makharijLettres);
assert.deepStrictEqual(r.makharijHors, [], "makhārij : lettre sans image, ou image absente de sources/makharij/");
assert.deepStrictEqual(r.makharijInconnues, [], "makhārij : lettre absente de l'alphabet");
assert.deepStrictEqual(r.makharijFiche, [true, true, true, true, false, ""], "la fiche d'une lettre montre son makhraj ; و rappelle le جَوْف, ب non ; une lettre inconnue ne montre rien");
assert.strictEqual(r.ba, "ب|بـ|ـبـ|ـب", "bāʾ a quatre formes");
assert.ok(Math.abs(r.rognage[0] - 0.19) < 0.02 && Math.abs(r.rognage[1] - 0.58) < 0.02, "le rognage proposé encadre le son : " + r.rognage);
assert.strictEqual(r.wav, 44 + 2 * (Math.ceil(r.rognage[1] * 16000) - Math.floor(r.rognage[0] * 16000)), "taille du fichier rogné");
assert.deepStrictEqual(r.pics, [false, false, true, true, false, false, false, false], "la piste montre le son au bon endroit");
assert.ok(r.options.every(n => n === 3), "chaque question doit proposer trois mauvaises réponses");
assert.ok(r.valides === 5 && r.dusValides === 5 && r.acquisValides === 5, "une leçon validée sans la faire passe en révision, puis en acquis après une révision réussie");
assert.deepStrictEqual(r.ouvertes, [0], "au départ, seul l'alphabet est déplié");
assert.deepStrictEqual(r.ouvertesChoix, [2], "le pliage choisi à la main l'emporte");
assert.strictEqual(r.apresLecon, 6, "une séance d'apprentissage introduit 6 mots");
assert.strictEqual(r.echeanceReussi, 3, "un mot nouveau réussi revient dans 3 jours");
assert.strictEqual(r.echeanceRate, 1, "un mot raté revient le lendemain");
assert.strictEqual(r.apresRevision, 6 + 18, "réviser une leçon entière fait entrer ses 18 éléments dans le calendrier");
assert.strictEqual(r.serie, 1, "une séance terminée fait compter le jour");
assert.ok(r.dus > 0 && r.dusApres < r.dus, "la révision du jour doit faire baisser le nombre d'éléments dus");
assert.ok(r.acquis > 0, "des éléments doivent devenir acquis après plusieurs révisions espacées");
assert.ok(r.attente === 2 && r.avantDepot === false && r.vueAttente, "un fichier choisi attend en liste, sans être déposé");
assert.ok(r.deposes === 1 && r.apresDepot, "seuls les enregistrements gardés sont déposés à la confirmation");
assert.ok(r.origine && r.reprise, "un enregistrement déposé peut être rogné de nouveau à partir de son fichier d'origine");
assert.ok(r.voix1 === "u-A" && r.voix2 === "u-B", "les voix se suivent dans un ordre fixe");
assert.deepStrictEqual(r.voixChoisie, [1, "u-B"], "seuls les lecteurs choisis sont entendus");
assert.strictEqual(r.voixRepli, 2, "si aucun lecteur choisi n'a enregistré l'élément, on entend quand même les autres");
assert.ok(r.maVoixDabord === "local" && r.boutonAutre, "sa propre voix passe d'abord ; le bouton « autre voix » n'apparaît que s'il y en a plusieurs");
assert.deepStrictEqual(r.voc, ["essai", true, 2, 1, true], "seuls les corrections et les mots publiés s'appliquent");
assert.deepStrictEqual(r.vocLibre, [900, 1], "un mot publié sans leçon du manuel est rangé hors manuel, pas écarté");
assert.deepStrictEqual(r.vocDefait, [true, true, true], "retirer une correction ou un mot remet le contenu d'origine");
assert.strictEqual(r.listeRepliee, 4, "sans progression, la liste ne déroule que le premier groupe de lettres");
assert.ok(r.rechercheAr && r.rechercheFr, "la recherche trouve un mot sans ses voyelles ni ses accents");
assert.deepStrictEqual(r.fusion, { rienPerdu: true, cartes: true, plusRecente: true, ordre: true, stable: true },
  "deux appareils hors ligne qui se synchronisent ne perdent aucune réponse, dans n'importe quel ordre");
assert.deepStrictEqual(r.mesure, { file: ["clic/learn:3", "seance_debut/learn"], stable: true, renouvele: true, refus: true, reglage: true,
  reponses: true, choixFaux: true, fin: true, quittee: true, ouverture: true, tranches: "5,14,365,", sansTexte: true },
  "statistiques : file d'événements, identifiant du jour, réponses, fin et abandon de séance, ouverture, tranches, refus respecté");
assert.deepStrictEqual(r.srcPages.filter(f => !fs.existsSync(path.join(__dirname, "..", f))), [], "édition de référence : image de page absente");
assert.deepStrictEqual(r.srcBabs, [], "édition de référence : un bab du poème n'a pas de page");
assert.ok(r.srcVue, "la visionneuse affiche la page demandée");
assert.strictEqual(r.premierVers, "قَالَ عُبَيْدُ رَبِّهِ مُحَمَّدُ", "le premier vers doit être celui de l'édition de référence");
assert.deepStrictEqual(r.marques, { n: 2, sansEtoile: true, liant: true, sansLiant: true, voyelle: true, regle: true }, "exemples : lettres ou voyelle seule en couleur, liaison gardée ; règle « Nouveau · Règle »");
assert.deepStrictEqual(r.citationFin, { partout: true, apresRegle: true, memesBlocs: true }, "Grammaire : la citation du texte de référence vient en fin de page, sans perdre de bloc");
assert.deepStrictEqual(r.defilement, { hautLecon: 0, resteLa: 300, pageSuivante: 0, retourListe: 900 },
  "Défilement : chaque nouvel écran s'ouvre en haut, la liste de grammaire se retrouve à sa place en revenant");
assert.deepStrictEqual(r.planche, { n: 84, uniques: 84, premieres: "أَ إِ أُ هَ هِ هُ", dernieres: "مَ مِ مُ", horsRevision: true, cases: 84, muette: true, comptee: true, choisie: true, carte: true },
  "Planche de lecture : 84 syllabes dans l'ordre d'al-Qāʿida an-Nūrāniyya, muettes sans enregistrement");
assert.deepStrictEqual(r.planche2, { n: 48, uniques: 48, distinctes: true, premieres: "أَبْ إِبْ أُبْ أَتْ إِتْ أُتْ", seizieme: "أَظْ إِظْ أُظْ", dernieres: "أَظْ إِظْ أُظْ",
  nom: "bāʾ · sukūn après fatḥa", cases: 48, source: true, source1: true, carte: true },
  "Planche 2 : 48 syllabes à sukūn, les 16 lettres de la page du livre (ب à ظ), distinctes de celles de la planche 1, chaque planche cite sa leçon");
assert.deepStrictEqual(r.groupes, { ordreLivre: true, nbGroupes: 28, groupesJustes: true, titres: true, nomAr: true },
  "Planche 1 : ordre de la page 10 du livre (ص س ز ظ), lettres rangées par makhraj, nom arabe du makhraj au-dessus de chaque groupe");
assert.deepStrictEqual(r.quiz, { sansBouton: true, avecBouton: true, n: 5, ecrans: 5, lettresDistinctes: true, premiereFausse: true, score: 4, fini: true, synthese: true, retour: true },
  "Écouter et choisir : 5 questions sur des syllabes qui ont une voix, trois voyelles au choix, une seule réponse comptée par question, score à la fin");
assert.strictEqual(r.importNom, true, "Import groupé : des fichiers nommés par identifiant vont chacun à leur syllabe, quel que soit l'ordre");
assert.deepStrictEqual(r.arc, { coran: true, ye: true, cls: true }, "écriture du livre : police choisie selon la présence de ے");
// Polices de l'écriture du livre : servies avec l'application, gardées hors ligne, et leur licence à côté
{
  const sw = lire("sw.js"), css = lire("css/lecture.css");
  ["css/polices/amiri-quran.woff2", "css/polices/mufrad-livre.woff2", "css/polices/mufrad-lettres.woff2", "css/polices/mufrad-petits.woff2", "css/polices/mufrad-alif.woff2", "css/polices/amiri.woff2"].forEach(f => {
    assert.ok(fs.statSync(path.join(__dirname, "..", f)).size > 10000, f + " absente ou vide");
    assert.ok(sw.includes('"' + f + '"'), f + " n'est pas gardée hors ligne (sw.js)");
    assert.ok(css.includes("url(" + f.replace("css/", "") + ")"), f + " n'est pas déclarée dans css/lecture.css");
  });
  assert.ok(lire("css/polices/OFL.txt").includes("SIL Open Font License"), "licence des polices absente");
  assert.ok(lire("css/polices/OFL-Scheherazade.txt").includes("SIL Open Font License"), "licence de Scheherazade New absente");
}
// Polices de l'interface (Fredoka, Scheherazade New) : servies avec l'application, plus rien chez Google
{
  const sw = lire("sw.js"), css = lire("css/app.css");
  ["fredoka-latin", "fredoka-latin-ext", "scheherazade-arabe", "scheherazade-latin", "scheherazade-latin-ext", "scheherazade-gras-arabe", "scheherazade-gras-latin", "scheherazade-gras-latin-ext"].forEach(n => {
    const f = "css/polices/" + n + ".woff2";
    assert.ok(fs.statSync(path.join(__dirname, "..", f)).size > 1500, f + " absente ou vide");
    assert.ok(sw.includes('"' + f + '"'), f + " n'est pas gardée hors ligne (sw.js)");
    assert.ok(css.includes("url(polices/" + n + ".woff2)"), f + " n'est pas déclarée dans css/app.css");
  });
  ["index.html", "confidentialite.html"].forEach(p => assert.ok(!/fonts\.(googleapis|gstatic)/.test(lire(p)), p + " charge encore des polices chez Google"));
  assert.ok(lire("css/polices/OFL-Fredoka.txt").includes("SIL Open Font License"), "licence de Fredoka absente");
}
// Tout fichier gardé hors ligne doit être mis en ligne : la mise en ligne (.github/workflows/site.yml) ne copie que certains
// fichiers et dossiers, pour le site comme pour les versions d'essai. Un fichier ailleurs donnerait une erreur 404 en ligne.
{
  const copie = (lire(".github/workflows/site.yml").match(/cp -r ([^\n]*?) _site\//) || [])[1].split(/\s+/);
  const BASEsw = JSON.parse(lire("sw.js").match(/const BASE = (\[[^\]]*\])/)[1]);
  const absents = BASEsw.filter(f => f !== "./" && !copie.includes(f.split("/")[0]));
  assert.deepStrictEqual(absents, [], "fichiers gardés hors ligne mais jamais mis en ligne (absents de la copie de site.yml)");
}
assert.deepStrictEqual(r.ordre, { inconnus: [], fermee: true, ouverte: true, melange: true, toucher: true,
  faux: { faux: 4, pioche: 4, fixe: "2", verdict: true }, fixeGarde: true, fini: { fini: true, essais: 2, compte: 0 },
  reussites: 3, bilan: true, ecrire: "ordre,ecrire:w40,ecrire:w41,ecrire:w42,ecrire:w43,ecrire:w44", deja: true,
  apresFaute: { taches: 6, ecrit: 0 }, sansFaute: { ecrit: 1, titre: true } },
  "Remettre dans l'ordre : suites valides, cartes touchées et glissées, retour des cartes fausses, puis écriture de la suite après trois réussites");
assert.deepStrictEqual(r.phases, { phaseExo: "exercice", phaseTableau: "decouverte" }, "Planche : « Je m'exerce » prend l'ambiance des exercices, le tableau celle de la découverte");
assert.deepStrictEqual(r.exportReserve, { exportUtilisateur: false, exportContributeur: true }, "L'archive des enregistrements n'est offerte qu'aux contributeurs");
assert.deepStrictEqual(r.plancheVoix, { pastille: true, lignes: 84, titre: true, file: true, total: true, lecon: true },
  "Onglet Voix : la planche de lecture a sa pastille, ses 84 syllabes, et l'enregistrement guidé les propose dans l'ordre");
assert.deepStrictEqual(r.pageLire, { chapitres: 10, sansChoix: true, couvre: true, noms: true, uneNotion: "4 5,6", etapes: "0,8,13,7,20,24,13,9,9,30", direct: true, alphabet: true, ordre: true, rattachees: "4,10", recherche: true,
  compteur: true, liste: "20:4:1", saute: true, referme: true, liens: true, seance: true, reprise: true, fini: true, enchaine: true, finChapitre: true, voir: true, lettres: true },
  "Page Lire l'arabe : dix chapitres d'une seule notion qui couvrent les 26 leçons dans l'ordre ; toucher un chapitre lance sa prochaine étape sans aucun choix ; le compteur ouvre la liste des étapes, la page du livre et la planche ; un chapitre fini s'ouvre sur cette liste ; la recherche ouvre la leçon");
assert.deepStrictEqual(r.lisibles, { vide: 0, bientot: true, trois: 3, de6: true, brefs: true, tanwin: true, sansLongue: true, sansSukun: true, encart: true },
  "Vous pouvez déjà déchiffrer : rien avant la première leçon finie, puis trois mots du livre faits des seuls signes déjà vus");
assert.deepStrictEqual(r.pas, { lecons: 26, ordre: "1,2,4,5,6,7,8,25,9,10,11,19,12,21,13,18,14,15,26,16,3,17,20,22,23,24", progressif: true,
  parLecon: "0,8,13,4,3,2,7,5,6,7,13,4,3,4,6,4,3,2,6,2,1,13,4,4,5,4", uniques: true, rangs: true, pl1: true, pl2: true, tailles: "6,9,12",
  melanges: "12/12 12/12 12/12 12/12", graphies: true, grMax: 28, premier: "g2-b0-0", pret: false },
  "Pas de lecture : 26 leçons découpées dans un ordre où chaque notion suit ce qu'elle suppose, chaque syllabe des planches et chaque case du livre une fois et une seule, 2 à 4 lettres par pas, deux mélanges de 12 lettres différentes");
assert.deepStrictEqual(r.pasSyllabes, { hash: "#pas", ecran: true, entendues: 6, phVoir: "decouverte", phLire: "exercice", melangee: true, sansVoix: true, revoir: true, rallonge: 7, redit: 1, tours: 6,
  el: '{"e":1,"b":1,"r":2}', vues: true, fait: true, essais: "8:6", source: true, fin: true, suite: "pl1-intro" },
  "Pas de syllabes : la voix à chaque case, puis l'exercice sans la voix dans un autre ordre ; « À revoir » rejoue la voix et fait repasser la syllabe une seule fois ; chaque essai est compté et noté");
assert.deepStrictEqual(r.pasIntro, { ecran: true, dernier: true, vue: true, suite: "pl1-1" }, "Pas d'explication : les écrans du signe, puis l'étape suivante de la leçon");
assert.deepStrictEqual(r.pasGraphies, { id: "g2-b0-0", cases: 18, grand: true, pasFait: true, fait: true, suite: "g2-b0-1" },
  "Pas du livre : trois rangées, la case touchée en grand, « À revoir » laisse l'étape à refaire, « Bien lu » passe à la suivante");
assert.deepStrictEqual(r.pasRegles, { regle: true, mots: 6, cache: true, revele: true, faite: true, enchaine: true },
  "Leçons d'après le livre : une règle par étape, puis les mots à lire, dont la lecture ne se montre qu'au toucher");
assert.deepStrictEqual(r.pasMadd, { deux: "6:3", six: "6:1", sans: true, titre: true, muet: true, source: true },
  "Temps du madd : deux temps après les voyelles longues, quatre et six après la shadda et le sukūn, un point par temps, aucun son, chaque leçon a sa source");
assert.deepStrictEqual(r.pasSeance, { retourSeance: true, sansSon: true, fait: true, accueil: true, ferme: true, pret: true, pioche: true, cout: 75, annonce: "leçon 2, étape 2 sur 8" },
  "Pas lancé par la séance : sans enregistrement aucun son n'est joué, la description remplace la voix ; à la fin l'étape « lire » est cochée et l'accueil revient");
assert.deepStrictEqual(r.correction, { modele: null, inconnu: 0, ba: "ب i", alif: "ء a", sk: "ء a ب sukun" }, "Correction : les phonèmes attendus d'une syllabe, aucun modèle pour l'instant");
r.corrige.then(v => assert.deepStrictEqual({ ...v }, { dispo: false }, "Correction : sans modèle, la réponse est « non disponible »"));
assert.deepStrictEqual(r.graphies, { tableaux: "2=7:54,8:60,9:10,9:3 3=9:14 4=10:72,11:12 5=11:64,12:20 6=12:36,13:18 7=13:35 8=14:63,15:70,16:7 9=16:42,17:57,18:2 10=18:48 "
    + "11=19:6,19:6,19:6,19:5,19:6,19:6,19:6,19:5,19:5,20:5,20:5,20:5,20:5,20:5,20:4,20:5,20:4,20:4,20:5,21:5,21:4,21:5,21:4,21:4,21:5,21:5,21:3,21:3,21:2,22:2,22:2,22:2,22:1,22:1,22:2 "
    + "12=22:21,23:49 13=23:5,23:6,24:5,24:5,24:5,24:5,24:6,24:5,24:4,24:3,24:3,24:3,25:2 14=25:6,25:4,25:4,25:4,25:3,25:2,25:2 15=25:2,26:4,26:3,26:2 "
    + "16=26:4,26:3,26:3,26:2 17=26:4,27:7,27:3,27:3,27:2,27:2,27:6,27:5,27:3,27:4,27:3,28:3,28:4,28:3,28:4,28:68",
  cases: "127,14,84,84,54,35,140,101,48,148,70,57,25,11,12,124", titres: true, couleurs: true,
  grand: true, ferme: true, familles: true, liant: true, legende: true, alif: true, la: 5, mligne: 1, inconnue: "#lire" },
  "Pages du livre : leçons 2 à 17 avec leurs tableaux, une couleur par lettre, voyelles aux couleurs des familles, la case touchée en grand puis refermée");
assert.ok(lire("sw.js").includes('"js/lecture/graphies.js"') && lire("index.html").includes('src="js/lecture/graphies.js"'), "Leçon 2 : le fichier est chargé par la page et gardé hors ligne");
["regles", "correction", "pas"].forEach(f => assert.ok(lire("sw.js").includes(`"js/lecture/${f}.js"`) && lire("index.html").includes(`src="js/lecture/${f}.js"`), "Pas de lecture : " + f + ".js est chargé par la page et gardé hors ligne"));
assert.deepStrictEqual(r.intro, { premier: true, troisieme: true, apresIntro: true, vue: true, sansIntro: true, rouverte: true, muet: true },
  "Explication : trois écrans avant la planche à la première ouverture, plus ensuite, réouverts par le bouton, muets sans voix");
assert.deepStrictEqual(r.lecture, { lireVu: true }, "Lire l'arabe : le bloc s'affiche sous l'alphabet avec une carte par planche, sans leçon rédigée");
assert.deepStrictEqual(r.phase, { ambDefaut: "sable", reglages: true, phCours: "decouverte", bandeauCours: true, sansRejouer: true, phQuestion: "exercice", bandeauQ: true, horsSeance: true },
  "Phase : bandeau « Je découvre » sur le cours, « Je m'exerce » sur les questions, animé seulement quand la phase change");
assert.deepStrictEqual(r.gramDoubles, [],"grammaire : identifiant en double");
assert.deepStrictEqual(r.gramFautes, [], "grammaire : question, vers ou renvoi incomplet");
assert.deepStrictEqual(r.gramTermes, [], "grammaire : terme absent du glossaire");
assert.deepStrictEqual(r.contrairesFaux, [], "glossaire : contraire qui ne nomme pas un autre terme");
assert.ok(r.contraireFiche, "la fiche d'un terme donne son contraire, cliquable, dans les deux sens");
assert.ok(r.termeAvant && r.termeApres && r.termeFr && r.termeAr && r.termeFiche, "un terme est traduit à la première rencontre, puis reste seul, selon le réglage");
assert.ok(r.termesAppris, "les termes d'une leçon terminée sont tenus pour connus, pas ceux des leçons suivantes");
assert.deepStrictEqual(r.termesQ, [], "termes : question de glossaire mal formée");
assert.ok(["fr", "ar", "def", "contraire"].every(k => r.termesSortes[k] > 0), "termes : les quatre sortes de questions sont posées");
assert.ok(r.termesTrainPeu && r.termesTrain, "termes : l'entraînement demande quatre termes connus et pose dix questions sur eux");
assert.ok(r.termesCartes, "termes : un terme connu reçoit sa carte, cinq par jour au plus, à partir de demain");
assert.ok(r.termesRevue, "termes : la révision des termes reprend les termes dus, qui comptent aussi dans la révision de grammaire");
assert.ok(r.cartesTermes, "une leçon terminée donne une carte à chacun de ses termes, pas à ceux des leçons suivantes");
assert.ok(/^p+vq+$/.test(r.gramEtapes), "une leçon enchaîne les pages, les vers, puis les questions");
assert.ok(r.gramPosees === 19 && r.gramFaite && r.gramCartes === 19 && r.gramSerie === 1, "la leçon faite crée une carte par question et par vers, et compte pour la série");
assert.ok(r.gramDues > 0 && r.gramRevues === Math.min(15, r.gramDues), "les cartes de grammaire reviennent en révision");
assert.deepStrictEqual(r.trous, [], "mot manquant : question mal formée pour ce vers");
assert.ok(r.ecritOk && r.ecritFaux, "un mot écrit sans voyelles est accepté, un mot faux est refusé");
assert.ok(r.vocalOk && r.vocalFaux && r.vocalShadda, "avec les voyelles : l'écriture courante est acceptée, une voyelle fausse est refusée");
assert.ok(r.clavierVoyelles && r.clavierSans, "la rangée des voyelles suit le réglage");
assert.deepStrictEqual(r.ecoute, { synthese: true, enregistree: true }, "pas de question d'écoute sans voix enregistrée");
assert.deepStrictEqual(r.volume, { reglages: true, defaut: true, engrenage: true, ouvert: true, panneau: true, glisse: true, relache: true, borne: true, coupe: true, silence: true, referme: true }, "réglage du volume ; réglages de séance dans un panneau en bas d'écran");
// Textes arabes : l'encre ne doit pas déborder de sa boîte (sinon elle recouvre ce qui suit : boutons de réponse, translittération…).
// Mesures de Scheherazade New, en em : montée de la police 1,343, descente 0,694 ; encre la plus basse d'une lettre seule (ي final) 0,574,
// la plus haute 0,833 ; avec hamza et voyelle empilées (أَ, ex. الأُولى) 1,41. Une boîte d'interligne L offre, au-dessus de la ligne de base,
// L/2 + (1,343 - 0,694)/2 em, et au-dessous L/2 - (1,343 - 0,694)/2 em ; le remplissage s'y ajoute.
{
  const css = ["css/app.css", "css/lecture.css"].map(lire).join("\n"), nombre = v => parseFloat(v);
  const regle = sel => { const m = css.match(new RegExp("^" + sel.replace(/\./g, "\\.") + " \\{([^}]*)\\}", "m")); return m ? m[1] : ""; };
  // [sélecteur, place minimale dessous, place minimale dessus] en em
  [[".prompt .glyph", 0.574, 0.833], [".fiche .glyph", 0.574, 0.833], [".opt.glyph", 0.574, 0.833], [".alpha-case .ar", 0.574, 0.833],
   [".prompt .ar", 0.574, 0.833], [".fiche .ar", 0.574, 0.833], [".formes .ar", 0.574, 0.833], [".opt.ar", 0.76, 1.41],
   // planches de lecture et réponses en arabe : une lettre avec sa voyelle (hamza + ḍamma de أُ en haut ; kasra sous ع ج ح خ : 0,76 em sous la ligne)
   [".pl-case .ar", 0.76, 1.41], [".pl-choix .pl-case .ar", 0.76, 1.41], [".pl-grand .ar", 0.76, 1.41]].forEach(([sel, minBas, minHaut]) => {
    const r = regle(sel), taille = nombre((r.match(/font-size:\s*([\d.]+)px/) || [])[1]), L = nombre((r.match(/line-height:\s*([\d.]+)/) || [])[1]);
    const em = v => /em$/.test(v) ? nombre(v) : /px$/.test(v) ? nombre(v) / taille : 0;
    let haut = 0, bas = 0;
    r.split(";").forEach(d => {            // les déclarations se lisent dans l'ordre : la dernière l'emporte
      const [p, v] = d.split(":").map(x => (x || "").trim()), t = (v || "").replace(/!important/, "").trim().split(/\s+/);
      if (p === "padding") { haut = em(t[0]); bas = em(t.length === 1 ? t[0] : t.length === 2 ? t[0] : t[2]); }
      if (p === "padding-top") haut = em(t[0]);
      if (p === "padding-bottom") bas = em(t[0]);
    });
    assert.ok(L > 0, sel + " : règle introuvable ou sans interligne");
    assert.ok(L / 2 - (1.343 - 0.694) / 2 + bas >= minBas - 0.002, sel + " : la queue des lettres (ج ع ي…) déborde sous la boîte et recouvre ce qui suit");
    assert.ok(L / 2 + (1.343 - 0.694) / 2 + haut >= minHaut - 0.002, sel + " : le haut des lettres (ك ل, ou hamza et voyelle) déborde au-dessus de la boîte");
  });
}
// Glossaire : rien n'est collé. Un écart entre deux leçons (au moins 4 px), plus grand encore entre deux unités.
{
  const css = lire("css/app.css"), marge = sel => { const m = css.match(new RegExp("^" + sel.replace(/[.>#]/g, "\\$&") + " \\{[^}]*margin-top:\\s*(\\d+)px", "m")); return m ? Number(m[1]) : 0; };
  assert.ok(marge("#wlist > .panel") >= 4, "glossaire : les leçons se touchent");
  assert.ok(marge(".unit-banner.slim") > marge("#wlist > .panel"), "glossaire : l'écart entre deux unités doit dépasser celui entre deux leçons");
}
assert.ok(r.clavierEngrenage && r.clavierReglages, "les réglages du clavier s'ouvrent depuis son engrenage");
assert.deepStrictEqual(r.tutoClavier, { premier: true, deuxieme: true, dernier: true, vu: true, jumeau: true, jumeauVu: true, avecVoyelles: true,
  ensemble: true, ensembleVu: true, passer: true, ligne: true, revoir: true, precedent: true, aide: true }, "Tuto du clavier");
assert.deepStrictEqual(r.vocabEcrit, { plafond: true, revisionLecon: true, seul: true, phrase: true, demande: true, jamaisSiChoix: true, lettresSeules: true, jumeauStrict: true, rangeeJumeau: true, touches: true, corrige: true }, "Écrire un mot du vocabulaire au clavier");
assert.deepStrictEqual(r.espace, { expr: true, touche: true, sousVoyelles: true, pasEnTete: true, pasDoublee: true, juste: true, collee: true, nbExpressions: true }, "Barre d'espace : expressions de plusieurs mots écrites au clavier, espaces comptées");
assert.ok(r.mauvaiseReponse, "après une erreur, le bandeau dit « La bonne réponse était : », pas « Bonne réponse : »");
assert.deepStrictEqual(r.focusEcran, { pose: true, memeEcran: true }, "le focus suit le changement d'écran (nouvelle vue ciblée) et reste en place quand l'écran ne change pas");
assert.deepStrictEqual(r.clavier, [true, true], "une disposition du clavier n'a pas toutes les lettres");
assert.deepStrictEqual(r.accueil, { premier: true, suivant: true, compte: true, jetons: true, precedent: true, passer: true, pasDeuxFois: true, dejaCommence: true, beta: true, derniere: true, rond: true, reglages: true, revoir: true }, "Accueil guidé et visite de la version Beta");
assert.deepStrictEqual(r.babConnu, [true, 36, 7, true], "un bab validé sans le faire entre en entier en révision");
assert.deepStrictEqual([...new Set(r.ambigues)], [], "question fabriquée ambiguë");
assert.deepStrictEqual([...new Set(r.jumeauxEcrits)], [], "un mot qui a un jumeau est demandé à l'écrit sans voyelles");
assert.deepStrictEqual([...new Set(r.jumeauxChoix)], [], "un mot qui a un jumeau figure dans un choix sans traduction");
assert.ok(r.jumeauReconnu, "مِنْ et مَنْ doivent être reconnus comme jumeaux");
console.log("Jumeaux connus :", r.jumeaux.join(" | "));
assert.deepStrictEqual(r.homographes, [], "deux mots de même écriture sont classés dans des sortes différentes");
assert.deepStrictEqual(r.naturesFautes, [], "sorte des mots : identifiant inconnu ou en double");
assert.ok(r.trainQ === 10 && r.trainV === 10 && r.trainSansEffet, "l'entraînement libre pose dix questions et ne touche pas au calendrier");
assert.ok(r.revueV && r.revueQ, "la révision du poème et celle de la grammaire sont séparées");
assert.ok(r.gramSansPoeme, "sans le poème, la leçon ne montre ni vers ni question de mémorisation");
assert.deepStrictEqual(r.reviser, { unitesRepliees: true, inactif: true, actif: true, boutonParcours: true, panneau: true, glossaire: true },
  "Réviser au choix : panneau du parcours, unités repliées, bouton de départ ; le glossaire n'a plus ce choix");
assert.deepStrictEqual(r.admin, { attente: true, lecteurs: true, filtres: true, envois: true, roue: true, plusDansVoix: true },
  "Partage des voix : vues de gestion, mes envois, roue dentée et pastille ; l'onglet Voix allégé");
assert.ok(r.adminSimple, "Partage des voix : un utilisateur voit seulement l'accord et ses envois");
assert.deepStrictEqual(r.voixEtat, { aucun: true, moi: true, badge: true, point: true }, "Voix : état de chaque élément visible (moi, autre, à enregistrer)");
assert.deepStrictEqual(r.choixVoix, { sansAncien: true, avecAncien: true, rognage: true }, "Voix : choisir entre l'ancien et le nouvel enregistrement");
// Les réponses de la base factice arrivent après coup (promesses) : on vérifie au tour suivant
setTimeout(() => assert.strictEqual(r.alphaOuvert(), true, "Chapitre des lettres de la page Lire l'arabe : le panneau de l'alphabet s'ouvre sur le parcours"), 0);
setTimeout(() => assert.deepStrictEqual(r.essai(), { refus: true, lecture: true, jamaisAppele: true, auth: true, stats: true }, "Version d'essai : lecture seule de la vraie base, sauf les statistiques"), 0);
assert.deepStrictEqual(r.fiches, { lien: true, queFiches: true, rienNote: true, alphabet: true, ouvrables: true }, "revoir les fiches : sans exercice ni note ; alphabet dans l'ordre, seules les lettres vues s'ouvrent");
assert.deepStrictEqual(r.numeros, { label: true, court: true, alphabet: true, insertion: true, interne: true }, "numéros de leçons : rang dans l'unité, recalculé quand on insère ou ajoute une leçon");
assert.deepStrictEqual(r.ecrire, { fiche: true, questions: true, entete: true }, "bouton « Écrire » : en bas sur une fiche, en haut dans les exercices, jamais au milieu");
assert.strictEqual(r.ecrireRappel, true, "fiche de rappel : pas de bouton « Écrire » au milieu");
assert.deepStrictEqual(r.tableau, ["cours", true, true, "exo:fr2ar", false, true, true], "tableau : la cible suit l'écran, et le modèle ne donne pas la réponse");
assert.deepStrictEqual(r.formesFautes, [], "sens d'écriture des formes de position : tracé absent, hors du tableau, ou nombre de points incorrect");
assert.deepStrictEqual(r.lettresFautes, [], "sens d'écriture : tracé absent, hors du tableau, ou nombre de points de la lettre incorrect");
assert.deepStrictEqual(r.cadre, [400, 600, 300, 420], "un chemin est ramené au cadre de la lettre");
assert.deepStrictEqual(r.alifCentre, [500, 500], "une lettre sans largeur est centrée dans son cadre");
assert.deepStrictEqual(r.crayon, [true, false], "le crayon clignote tant qu'il n'a jamais été touché");
assert.deepStrictEqual(r.cheminMesure, [[0, 50, 100], [100, 70], 170], "longueur du chemin");
assert.ok(r.courbe > 15, "un trait est arrondi en courbe");
assert.deepStrictEqual(r.tableauFiche, ["w37", null, 240, "exo:fr2ar", false, 2], "tableau : fiche d'un tracé");
assert.deepStrictEqual(r.retirees, { liste: "a", bouton: true }, "Voix retirées : seules celles qui n'ont pas été remplacées peuvent être remises");
assert.deepStrictEqual(r.remettre, { local: true, sansLocal: true, admin: true, sansAccord: true }, "Onglet Voix : remettre dans le partage un enregistrement retiré");
assert.ok(r.toast, "Message bref visible après une action sur les voix");
assert.deepStrictEqual(r.guide, { ordre: true, micro: true, choix: true, garde: true, suite: true }, "Enregistrement guidé : ordre, micro, choix, garder un seul mot, mot suivant");
assert.ok(r.guideFin, "Enregistrement guidé : écran de fin");
assert.ok(r.guideEdit, "Enregistrement guidé : « Éditer l'audio » ouvre la piste et le rognage");
assert.ok(r.guidePrefixe, "Enregistrement guidé : actions hors du préfixe de la grammaire");
assert.deepStrictEqual(r.reprise4, { carte: true, taches: true, compteurs: true, erreur: true, panneau: true, accueil: true, finie: true },
  "Reprise : une leçon quittée en cours de route repart de la carte suivante, avec ses réponses, puis disparaît une fois finie ; le parcours propose « Reprendre » en haut");
assert.deepStrictEqual(r.refaire, { bouton: true, fiches: true, titre: true, calendrier: true }, "Refaire une leçon : fiches, et calendrier inchangé si tout est juste");
assert.deepStrictEqual(r.bidi, { liste: true, colle: true, deux: true, balise: true, francais: true }, "Grammaire : arabe brut dans les phrases françaises (liste à la ligne, mots isolés)");
assert.deepStrictEqual(r.sons, { trois: true, grises: true, pasEnregistrer: true, contributeur: true, connus: true, sansSigneDansLeTexte: true }, "Sons du tanwīn dans la définition");
assert.ok(r.partage && r.compte, "sans réseau, l'application fonctionne sans le partage");
assert.strictEqual(r.doublons, 0, "deux éléments portent le même identifiant");
assert.deepStrictEqual(r.incomplets, [], "mots incomplets (id, ar, tr, fr, l obligatoires)");
assert.deepStrictEqual(r.horsLecon, [], "mots rattachés à une leçon absente de leur unité");
assert.strictEqual(r.leconsDoubles, 0, "un numéro de leçon est utilisé deux fois");
assert.deepStrictEqual(r.leconsVides, [], "une leçon doit compter au moins 3 éléments");
assert.deepStrictEqual(r.hamza, { derniere: true, grille: true, pages: true, sansForme: true, son: true, appuis: true, sortes: true, alif: true, typo: true, exemples: true, makhraj: true, lecture: true },
  "Hamza : lettre l29, dernière de l'alphabet, quatre pages courtes, aucune question de forme, exemples pris au lexique");
assert.deepStrictEqual(r.lamAlif, [], "Pages de graphies : un liant sépare un lām de son alif (l'alif serait collé au lām)");
assert.deepStrictEqual(r.traductionsDoubles, [], "deux mots ont exactement la même traduction : préciser entre parenthèses");
if (r.lexiqueVide) console.log("Lexique vide : contrôle des fiches sauté.");
else assert.deepStrictEqual(r.lexique, [], "Lexique : fiches fautives\n  " + r.lexique.join("\n  "));
assert.strictEqual(r.dieu, false);
assert.deepStrictEqual(Object.entries(r.jour).filter(([, v]) => v !== true).map(([k]) => k), [], "Séance du jour, Aller à…, mots hors manuel et textes");
// Deux termes arabes collés ({{x}} {{y}}, {{x}} [[y]]…) forment un seul bloc lu de droite à gauche :
// le lecteur français les lit à l'envers. On les sépare toujours par du français.
{
  const dossier = path.join(__dirname, "..", "js", "grammaire");
  const colles = [];
  for (const f of fs.readdirSync(dossier).filter(n => n.endsWith(".js"))) {
    fs.readFileSync(path.join(dossier, f), "utf8").split(/\r?\n/).forEach((l, i) => {
      if (/(\{\{[a-z0-9:-]+\}\}|\]\])[ \u00a0]+\{\{[a-z0-9:-]+\}\}|\{\{[a-z0-9:-]+\}\}[ \u00a0]+\[\[/.test(l)) colles.push(f + ":" + (i + 1));
    });
  }
  assert.deepStrictEqual(colles, [], "termes arabes collés, à séparer par du français");
}
console.log("Simulation réussie :", JSON.stringify({ elements: r.items, dus: r.dus, dusApres: r.dusApres, acquis: r.acquis }));
r.statsLent().then(x => {
  assert.deepStrictEqual(x.facultative, { donnees: true, msg: true, tuile: true }, "Statistiques : la vue facultative « en ligne » peut manquer sans rien casser");
  assert.deepStrictEqual(x.partiel, { donnees: true, msg: true, page: true, legende: true }, "Statistiques : une vue trop lente n'empêche pas d'afficher les autres");
  assert.deepStrictEqual(x.total, { rien: true, msg: true }, "Statistiques : si toutes les vues échouent, message d'erreur");
}).then(() => r.enLigne()).then(x => assert.deepStrictEqual(x, { trois: true, zero: true, inconnu: true, lu: true, absente: true, essai: true, relu: true }, "Pastille « en ligne » (relue dès que l'appareil est compté)"))
  .then(() => r.statsProgressif()).then(x => assert.deepStrictEqual(x, { progressif: true, voirPlus: true, sansPlus: true, triple: true }, "Statistiques : affichage progressif et « Voir plus »"))
  .catch(e => { console.error(e); process.exit(1); });
