// Clavier arabe de l'application, pour qui n'a pas de clavier arabe sur son appareil.
// Il sert à toutes les réponses écrites : les vers du poème (onglet Grammaire) et les mots du vocabulaire.
// Ses réglages sont ceux de la grammaire (js/grammaire.js) :
//  - S.clavier (gLayout) : « classique », la disposition des claviers arabes de téléphone et d'ordinateur (ض en haut à gauche),
//    pour s'y habituer ; ou « alpha », les lettres dans l'ordre de l'alphabet, de droite à gauche ;
//  - S.harakat (gHarakat) : avec les voyelles, une rangée de harakat s'ajoute.
// Les touches portent des actions « kb-… », traitées ici par kbClick (appelé par js/app.js).
// Le tuto du clavier (cartes par-dessus l'écran) porte des actions « kt-… », traitées ici par ktClick.

const G_KEYS = ["ا", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"];   // les 28 lettres
const G_ROWS = { classique: [["ض", "ص", "ث", "ق", "ف", "غ", "ع", "ه", "خ", "ح", "ج"], ["ش", "س", "ي", "ب", "ل", "ا", "ت", "ن", "م", "ك", "ط"], ["ذ", "ء", "ؤ", "ر", "ى", "ة", "و", "ز", "ظ", "د"], ["أ", "إ", "آ", "ئ"]],
  alpha: [["ا", "ب", "ت", "ث", "ج", "ح", "خ"], ["د", "ذ", "ر", "ز", "س", "ش", "ص"], ["ض", "ط", "ظ", "ع", "غ", "ف", "ق"], ["ك", "ل", "م", "ن", "ه", "و", "ي"], ["ء", "أ", "إ", "آ", "ؤ", "ئ", "ة", "ى"]] };
const G_HARAKAT = [["َ", "fatha"], ["ُ", "damma"], ["ِ", "kasra"], ["ْ", "sukun"], ["ّ", "shadda"], ["ً", "deux fatha"], ["ٌ", "deux damma"], ["ٍ", "deux kasra"]];

// Le clavier. voyelles = vrai : la rangée des harakat est montrée même si l'apprenant les a masquées,
// parce que la réponse les exige (un mot qui a un jumeau, voir gTwins dans js/grammaire.js).
function gKeyboard(voyelles) {
  const lay = gLayout(), avecVoyelles = gHarakat() || Boolean(voyelles);
  const key = k => `<button class="gkey ar" lang="ar" data-act="kb-key" data-k="${k}">${k}</button>`;
  const del = `<button class="gkey wide" data-act="kb-del" aria-label="Effacer le dernier signe">⌫</button>`;
  const rows = G_ROWS[lay].map((r, n) => `<div class="gkrow" dir="${lay === "alpha" ? "rtl" : "ltr"}">${r.map(key).join("")}${n === G_ROWS[lay].length - 1 ? del : ""}</div>`).join("");
  // Une voyelle se pose sur la lettre qu'on vient d'écrire. Sur la touche, le signe est posé sur un petit trait (ـ, la tatwīl)
  // plutôt que sur le rond pointillé ◌ : le rond prenait toute la place et le signe restait petit.
  // Classe « haraka » : ces touches sont écrites plus grand (css/grammaire.css)
  // La barre d'espace, tout en bas (sous les voyelles quand elles sont affichées), sans libellé comme sur un vrai clavier (le nom reste lu par les lecteurs d'écran) : pour les expressions de plusieurs mots (السَّلامُ عَلَيْكُم)
  const espace = `<div class="gkrow"><button class="gkey espace" data-act="kb-espace" aria-label="Espace"></button></div>`;
  const marks = avecVoyelles ? `<div class="gkrow" dir="rtl">${G_HARAKAT.map(([m, nom]) => `<button class="gkey ar haraka" lang="ar" data-act="kb-key" data-k="${m}" aria-label="${nom}">ـ${m}</button>`).join("")}</div>` : "";
  // Consigne : elle dit si les voyelles comptent, et pourquoi quand c'est le mot qui les impose
  const note = voyelles && !gHarakat() ? "Ce mot a un jumeau aux voyelles près : écrivez aussi ses voyelles."
    : avecVoyelles ? "Écrivez chaque lettre, puis sa voyelle." : "Inutile d'écrire les voyelles.";
  // En tête du clavier : la consigne, et un engrenage qui ouvre ses réglages sur place (pas besoin de quitter l'exercice)
  const head = `<div class="gkb-head"><p class="muted gkb-note">${note}</p>
    <button class="gear" data-act="kb-opts" aria-expanded="${gKbOpts}" aria-label="Réglages du clavier">${typeof ICON_GEAR === "string" ? ICON_GEAR : "⚙"}</button></div>`;
  ktOuvrirSiDu(Boolean(voyelles));   // première apparition du clavier, ou premier mot à jumeau qui impose les voyelles
  return `${head}${gKbOpts ? gKbSettings() : ""}<div class="gkb ${lay}" role="group" aria-label="Clavier arabe">${rows}${marks}${espace}</div>${ktVue()}`;
}
// Réglages du clavier, ouverts par l'engrenage : les mêmes que dans le panneau du poème.
// Ici pas de « Choix seulement » : on est déjà en train d'écrire. Le changement vaut tout de suite, mot en cours compris.
let gKbOpts = false;
function gKbSettings() {
  return `<div class="gkb-opts">
    <p class="muted">Voyelles</p>
    <div class="seg"><button data-act="g-write" data-m="lettres" aria-pressed="${!gHarakat()}">Sans voyelles</button><button data-act="g-write" data-m="voyelles" aria-pressed="${gHarakat()}">Avec voyelles</button></div>
    <p class="muted">Disposition</p>
    <div class="seg"><button data-act="g-layout" data-m="classique" aria-pressed="${gLayout() === "classique"}">Clavier arabe classique</button><button data-act="g-layout" data-m="alpha" aria-pressed="${gLayout() === "alpha"}">Ordre de l'alphabet</button></div>
    <button class="linkbtn kt-revoir" data-act="kt-revoir">Comment utiliser le clavier ?</button></div>`;
}

// --- Tuto du clavier : trois courtes cartes par-dessus l'écran.
//   0 : taper les lettres, ⌫ efface le dernier signe ;
//   1 : une voyelle se pose après sa lettre (ب puis ◌َ donne بَ) ;
//   2 : la shadda se tape avant la voyelle, et le tanwīn est une voyelle doublée.
// Il s'ouvre tout seul :
//   - la première fois que le clavier apparaît (vu : S.tutoClavier) ;
//   - la première fois qu'un mot à jumeau impose les voyelles à un élève qui les a masquées (vu : S.tutoVoyelles),
//     car en vocabulaire les harakat peuvent changer le sens ; si le premier tuto a déjà été vu, seules les cartes 1 et 2 reviennent.
// On le revoit en entier depuis l'engrenage du clavier (« Comment utiliser le clavier ? ») ou depuis les Réglages (Aide) ;
// hors d'un exercice, c'est viewSettings (js/app.js) qui affiche les cartes, puisqu'il n'y a pas de clavier à l'écran.
// kt : tuto ouvert, ou null. { cartes : numéros des cartes montrées, i : carte affichée, jumeau : ouvert par un mot à jumeau }
let kt = null;
function ktOuvrirSiDu(voyelles) {
  if (kt) return;
  const jumeau = voyelles && !gHarakat() && !S.tutoVoyelles;   // le mot impose des voyelles que l'élève a masquées
  if (!S.tutoClavier) kt = { cartes: [0, 1, 2], i: 0, jumeau };
  else if (jumeau) kt = { cartes: [1, 2], i: 0, jumeau };
}
// Une touche dessinée comme celles du clavier, pour les exemples des cartes (elle ne fait rien)
// ◌… : une voyelle, montrée comme sur le clavier (sur la tatwīl ـ, en plus grand)
const ktTouche = (k, cls) => k.startsWith("◌") ? `<span class="gkey kt-touche haraka ${cls || ""}" lang="ar">ـ${k.slice(1)}</span>`
  : `<span class="gkey kt-touche ${cls || ""}" lang="ar">${k}</span>`;
// L'exemple se lit de droite à gauche comme l'arabe : les touches, puis la flèche vers le résultat, à gauche
const ktEgal = res => `<span class="kt-egal" aria-hidden="true">←</span><span class="kt-res ar" lang="ar">${res}</span>`;
// Contenu des cartes : titre, exemple (des touches puis le résultat), explication
function ktCarte(n) {
  if (n === 0) return { titre: "Touchez les lettres",
    exemple: `<span class="kt-suite">${ktTouche("ك")}${ktTouche("ت")}${ktTouche("ب")}</span>${ktEgal("كتب")}`,
    texte: `Le mot s'écrit de droite à gauche, comme sur le papier. ${ktTouche("⌫", "wide")} efface le dernier signe.` };
  if (n === 1) return { titre: "La voyelle vient après sa lettre",
    exemple: `<span class="kt-suite">${ktTouche("ب")}${ktTouche("◌َ")}</span>${ktEgal("بَ")}`,
    texte: "Tapez d'abord la lettre, puis sa voyelle : elle se pose dessus." +
      (gHarakat() || (kt && kt.jumeau) ? "" : ` <span class="muted">Les voyelles sont masquées : l'engrenage du clavier les affiche.</span>`) };
  return { titre: "Shadda et tanwin",
    exemple: `<span class="kt-ligne"><span class="kt-suite">${ktTouche("ر")}${ktTouche("◌ّ")}${ktTouche("◌َ")}</span>${ktEgal("رَّ")}</span>
      <span class="kt-ligne"><span class="kt-suite">${ktTouche("ب")}${ktTouche("◌ٌ")}</span>${ktEgal("بٌ")}</span>`,
    texte: "La shadda (lettre doublée) se tape avant la voyelle. Le tanwin, c'est la voyelle doublée, en une seule touche." };
}
// Les cartes, par-dessus tout l'écran ; rien si le tuto est fermé
function ktVue() {
  if (!kt) return "";
  const c = ktCarte(kt.cartes[kt.i]), dernier = kt.i === kt.cartes.length - 1;
  // Ouvert par un mot à jumeau : on dit d'abord pourquoi les voyelles sont demandées (exemple hors de la leçon, pour ne rien souffler)
  const pourquoi = kt.jumeau && kt.i === 0 ? `<p class="kt-pourquoi">Ce mot a un jumeau qui ne diffère que par ses harakat (ses voyelles), comme
      <span class="ar" lang="ar">نَعَمْ</span> «&nbsp;oui&nbsp;» et <span class="ar" lang="ar">نِعْمَ</span> «&nbsp;quel excellent…&nbsp;». Ici, il faut donc les écrire.</p>` : "";
  const points = kt.cartes.map((_, k) => `<i class="${k === kt.i ? "on" : ""}"></i>`).join("");
  return `<div class="kt-scrim" aria-hidden="true"></div>
    <div class="kt-carte" role="dialog" aria-modal="true" aria-labelledby="kt-titre">
      <p class="tag">Tuto du clavier</p>${pourquoi}<h2 id="kt-titre">${c.titre}</h2>
      <div class="kt-exemple" dir="rtl">${c.exemple}</div>
      <p>${c.texte}</p>
      <div class="kt-points" aria-label="Carte ${kt.i + 1} sur ${kt.cartes.length}">${points}</div>
      <div class="row between kt-nav">${dernier ? "<span></span>" : `<button class="linkbtn" data-act="kt-fin">Passer</button>`}
        <span class="row">${kt.i > 0 ? `<button class="btn small ghost" data-act="kt-precedent">Précédent</button>` : ""}
        <button class="btn small" data-act="${dernier ? "kt-fin" : "kt-suivant"}">${dernier ? "J'ai compris" : "Suivant"}</button></span></div></div>`;
}
// Fin du tuto (dernière carte ou « Passer ») : il est noté comme vu, et ne revient plus de lui-même
function ktFermer() {
  if (!kt) return;
  S.tutoClavier = true;
  if (kt.jumeau) S.tutoVoyelles = true;
  kt = null; saveState();
}
// Appuis sur les boutons du tuto
function ktClick(act) {
  if (act === "kt-suivant" && kt) kt.i = Math.min(kt.i + 1, kt.cartes.length - 1);
  else if (act === "kt-precedent" && kt) kt.i = Math.max(kt.i - 1, 0);
  else if (act === "kt-fin") ktFermer();
  else if (act === "kt-revoir") { gKbOpts = false; kt = { cartes: [0, 1, 2], i: 0, jumeau: false }; }   // depuis l'engrenage
  render();
}

// La saisie que le clavier remplit en ce moment, ou null s'il n'y en a pas :
//  { obj } : l'objet dont on complète le champ « typed » ; { valider } : ce que fait la touche Entrée.
//  - dans l'onglet Grammaire : la question écrite en cours (gs) ;
//  - ailleurs : la question « écrire le mot » ou la dictée de la séance de vocabulaire en cours (sess.cur).
function kbCible() {
  const q = route() === "grammaire" && gs && !gs.over && !gs.checked && gs.steps[gs.i] && gs.steps[gs.i].q;
  if (q && q.type === "ecrit") return { obj: gs, valider: gCheck };
  const t = sess && !sess.over && sess.peek === null && sess.tasks[sess.i];
  return t && t.kind === "q" && (t.ex === "ecrire" || t.ex === "dictee") && sess.cur && !sess.cur.checked ? { obj: sess.cur, valider: verifier } : null;
}
const kbTaper = (c, k) => { if ([...c.obj.typed].length < 40) c.obj.typed += k; };     // 40 signes au plus
// Une espace seulement entre deux mots : jamais au début, jamais deux de suite
const kbEspace = c => { if (c.obj.typed && !c.obj.typed.endsWith(" ")) kbTaper(c, " "); };
const kbEffacer = c => { c.obj.typed = [...c.obj.typed].slice(0, -1).join(""); };   // retire le dernier signe (lettre ou voyelle)

// Appuis sur les touches du clavier et sur son engrenage
function kbClick(act, el) {
  const c = kbCible();
  if (act === "kb-key" && c) { kbTaper(c, el.dataset.k); sfx("tap"); }
  else if (act === "kb-espace" && c) { kbEspace(c); sfx("tap"); }
  else if (act === "kb-del" && c) kbEffacer(c);
  else if (act === "kb-opts") gKbOpts = !gKbOpts;                          // engrenage : ouvre ou ferme les réglages
  render();
}

// Un clavier arabe branché à l'ordinateur fonctionne aussi
if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", e => {
  if (kt && document.querySelector && document.querySelector(".kt-carte")) {   // tuto affiché : il passe avant la saisie
    if (e.key === "Enter") ktClick(kt.i === kt.cartes.length - 1 ? "kt-fin" : "kt-suivant");
    else if (e.key === "Escape") ktClick("kt-fin");
    e.preventDefault(); return;
  }
  const c = kbCible(); if (!c) return;
  if (e.key === "Backspace") { kbEffacer(c); render(); e.preventDefault(); }
  else if (e.key === " ") { kbEspace(c); render(); e.preventDefault(); }
  else if (e.key === "Enter" && c.obj.typed) { c.valider(); render(); }
  else if (/^[ء-ْ]$/.test(e.key)) { kbTaper(c, e.key); render(); }
});
