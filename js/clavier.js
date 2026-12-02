// Clavier arabe de l'application, pour qui n'a pas de clavier arabe sur son appareil.
// Il sert à toutes les réponses écrites : les vers du poème (onglet Grammaire) et les mots du vocabulaire.
// Ses réglages sont ceux de la grammaire (js/grammaire.js) :
//  - S.clavier (gLayout) : « classique », la disposition des claviers arabes de téléphone et d'ordinateur (ض en haut à gauche),
//    pour s'y habituer ; ou « alpha », les lettres dans l'ordre de l'alphabet, de droite à gauche ;
//  - S.harakat (gHarakat) : avec les voyelles, une rangée de harakat s'ajoute.
// Les touches portent des actions « kb-… », traitées ici par kbClick (appelé par js/app.js).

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
  // Une voyelle se pose sur la lettre qu'on vient d'écrire ; le petit rond montre où elle se place
  const marks = avecVoyelles ? `<div class="gkrow" dir="rtl">${G_HARAKAT.map(([m, nom]) => `<button class="gkey ar" lang="ar" data-act="kb-key" data-k="${m}" aria-label="${nom}">◌${m}</button>`).join("")}</div>` : "";
  // Consigne : elle dit si les voyelles comptent, et pourquoi quand c'est le mot qui les impose
  const note = voyelles && !gHarakat() ? "Ce mot a un jumeau aux voyelles près : écrivez aussi ses voyelles."
    : avecVoyelles ? "Écrivez chaque lettre, puis sa voyelle." : "Inutile d'écrire les voyelles.";
  // En tête du clavier : la consigne, et un engrenage qui ouvre ses réglages sur place (pas besoin de quitter l'exercice)
  const head = `<div class="gkb-head"><p class="muted gkb-note">${note}</p>
    <button class="gear" data-act="kb-opts" aria-expanded="${gKbOpts}" aria-label="Réglages du clavier">${typeof ICON_GEAR === "string" ? ICON_GEAR : "⚙"}</button></div>`;
  return `${head}${gKbOpts ? gKbSettings() : ""}<div class="gkb ${lay}" role="group" aria-label="Clavier arabe">${rows}${marks}</div>`;
}
// Réglages du clavier, ouverts par l'engrenage : les mêmes que dans le panneau du poème.
// Ici pas de « Choix seulement » : on est déjà en train d'écrire. Le changement vaut tout de suite, mot en cours compris.
let gKbOpts = false;
function gKbSettings() {
  return `<div class="gkb-opts">
    <p class="muted">Voyelles</p>
    <div class="seg"><button data-act="g-write" data-m="lettres" aria-pressed="${!gHarakat()}">Sans voyelles</button><button data-act="g-write" data-m="voyelles" aria-pressed="${gHarakat()}">Avec voyelles</button></div>
    <p class="muted">Disposition</p>
    <div class="seg"><button data-act="g-layout" data-m="classique" aria-pressed="${gLayout() === "classique"}">Clavier arabe classique</button><button data-act="g-layout" data-m="alpha" aria-pressed="${gLayout() === "alpha"}">Ordre de l'alphabet</button></div></div>`;
}

// La saisie que le clavier remplit en ce moment, ou null s'il n'y en a pas :
//  { obj } : l'objet dont on complète le champ « typed » ; { valider } : ce que fait la touche Entrée.
//  - dans l'onglet Grammaire : la question écrite en cours (gs) ;
//  - ailleurs : la question « écrire le mot » de la séance de vocabulaire en cours (sess.cur).
function kbCible() {
  const q = route() === "grammaire" && gs && !gs.over && !gs.checked && gs.steps[gs.i] && gs.steps[gs.i].q;
  if (q && q.type === "ecrit") return { obj: gs, valider: gCheck };
  const t = sess && !sess.over && sess.peek === null && sess.tasks[sess.i];
  return t && t.kind === "q" && t.ex === "ecrire" && sess.cur && !sess.cur.checked ? { obj: sess.cur, valider: verifier } : null;
}
const kbTaper = (c, k) => { if ([...c.obj.typed].length < 40) c.obj.typed += k; };     // 40 signes au plus
const kbEffacer = c => { c.obj.typed = [...c.obj.typed].slice(0, -1).join(""); };   // retire le dernier signe (lettre ou voyelle)

// Appuis sur les touches du clavier et sur son engrenage
function kbClick(act, el) {
  const c = kbCible();
  if (act === "kb-key" && c) { kbTaper(c, el.dataset.k); sfx("tap"); }
  else if (act === "kb-del" && c) kbEffacer(c);
  else if (act === "kb-opts") gKbOpts = !gKbOpts;                          // engrenage : ouvre ou ferme les réglages
  render();
}

// Un clavier arabe branché à l'ordinateur fonctionne aussi
if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", e => {
  const c = kbCible(); if (!c) return;
  if (e.key === "Backspace") { kbEffacer(c); render(); e.preventDefault(); }
  else if (e.key === "Enter" && c.obj.typed) { c.valider(); render(); }
  else if (/^[ء-ْ]$/.test(e.key)) { kbTaper(c, e.key); render(); }
});
