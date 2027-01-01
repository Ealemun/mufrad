// Tests unitaires de la règle hamza + du classifieur de petits traits (mission hamza/harakat 01/01/2027).
// Lancement : node ocr/hermes/regle-test.js — doit afficher « 45/45 conformes ».
// 1. classes hamza lues dans le corps : la classe décide de la lettre (avant correctif : alif_hamza -> ا) ;
// 2. hamzas détachées comptées par forme (ocrClasserPetits) -> argument hamza de la règle ;
// 3. classifieur : fatha (oblique) / shadda (« w ») / hamza (zigzag) / point / tap / damma-sukun (boucle à part) ;
// 4. rétrocompatibilité : les appels à 4 arguments (tests/simulation.js) gardent leur comportement.
"use strict";
const fs = require("fs"), path = require("path");
const racine = path.join(__dirname, "..", "..");
Object.assign(globalThis, require(path.join(racine, "js", "ocr-lettres.js")));
let ok = 0, total = 0;
function verif(nom, lu, attendu) {
  total++; const o = lu === attendu; ok += o;
  console.log(`${o ? "OK " : "KO "} ${nom} -> « ${lu || "∅ (refus)"} »  attendu « ${attendu} »`);
}
console.log("--- 1. classes hamza (base = nom de classe, hamza dans le corps) ---");
verif("alif_hamza (isolée/fin)", ocrLettreRegle("alif", "isolee", 0, 0, "alif_hamza"), "أ");
verif("alif_hamza_below", ocrLettreRegle("alif", "isolee", 0, 0, "alif_hamza_below"), "إ");
verif("waw_hamza", ocrLettreRegle("waw", "isolee", 0, 0, "waw_hamza"), "ؤ");
verif("yeh_hamza (middle/fin)", ocrLettreRegle("yaa", "milieu", 0, 0, "yeh_hamza"), "ئ");
verif("hamza", ocrLettreRegle("hamza", "isolee", 0, 0, "hamza"), "ء");
console.log("--- 2. hamzas détachées (comptes classés par forme) ---");
verif("alif + hamza dessus [1,0]", ocrLettreRegle("alif", "isolee", 0, 0, "alif", [1, 0]), "أ");
verif("alif + 2 dessus (madda) [2,0]", ocrLettreRegle("alif", "isolee", 0, 0, "alif", [2, 0]), "آ");
verif("alif + hamza dessous [0,1]", ocrLettreRegle("alif", "isolee", 0, 0, "alif", [0, 1]), "إ");
verif("alif seul (haraka non comptée) [0,0]", ocrLettreRegle("alif", "isolee", 0, 0, "alif", [0, 0]), "ا");
verif("alif (3,2) refusé — assertion tests/simulation.js", ocrLettreRegle("alif", "isolee", 3, 2), "");
verif("waw + hamza [1,0]", ocrLettreRegle("waw", "isolee", 0, 0, "waw", [1, 0]), "ؤ");
verif("yaa + hamza [1,0]", ocrLettreRegle("yaa", "isolee", 0, 0, "yaa", [1, 0]), "ئ");
verif("beh + fatha (oblique pas un point) haut=0 bas=1", ocrLettreRegle("beh", "isolee", 0, 1), "ب");
console.log("--- 3. classifieur ocrClasserPetits ---");
const corps = [[0, 0], [0, 100]];                                  // corps type alif (100 unités)
const cas = [
  ["fatha (oblique l/h 1,3)", [[40, -7], [48, -13]], "haut", [0, 0, 1]],
  ["kasra (oblique dessous)", [[40, 107], [48, 113]], "bas", [0, 0, 1]],
  ["shadda (« w », 3 inversions)", [[40, -4], [43, -10], [46, -5], [49, -10], [52, -5], [55, -10]], "haut", [0, 0, 1]],
  ["hamza (zigzag étroit)", [[45, 0], [53, -12], [41, -22], [52, -31]], "haut", [0, 1, 0]],
  ["point (rond court)", [[46, -5], [49, -8]], "haut", [1, 0, 0]],
  ["tap seul (1 point)", [[47, -6]], "haut", [1, 0, 0]],
  ["khanjariyya (trait droit fin = point, pas hamza)", [[46, -2], [46, -14]], "haut", [1, 0, 0]],
  // Choix conservateur : une boucle fermée (damma/sukun) est une famille À PART — jamais comptée
  // comme un point (un faux point inventait des lettres : ب+damma -> « ئ » à 0 %, mesuré 01/01/2027).
  ["damma (boucle fermée = non comptée)", [[42, -9], [45, -14], [49, -10], [46, -5], [42, -9]], "haut", [0, 0, 0]],
  ["sukun (boucle dessous = non comptée)", [[42, 109], [45, 114], [49, 110], [46, 105], [42, 109]], "bas", [0, 0, 0]]
];
cas.forEach(([nom, trait, ou, attendu]) => {
  const r = ocrClasserPetits({ corps: [corps], petits: [trait] });
  verif(nom, JSON.stringify(r[ou]), JSON.stringify(attendu));
});
const rD = ocrClasserPetits({ corps: [corps], petits: [[[42, -9], [45, -14], [49, -10], [46, -5], [42, -9]]] });
verif("damma -> boucles [1,0], pas un point", JSON.stringify(rD.boucles) + JSON.stringify(rD.haut), "[1,0][0,0,0]");
const rM = ocrClasserPetits({ corps: [corps], petits: [[[42, -8], [46, -17]], [[50, -8], [54, -17]]] });
verif("madda (2 traits droits) -> hamzas [0,2,0]", JSON.stringify(rM.haut), "[0,2,0]");
verif("yaa + (1,1) en 4 arguments (rétrocompat : ئ)", ocrLettreRegle("yaa", "isolee", 1, 1), "ئ");
console.log("--- 4. rétrocompatibilité (appels à 4 arguments, tests/simulation.js) ---");
verif("alif + haut=1 (ancien comportement)", ocrLettreRegle("alif", "isolee", 1, 0), "أ");
verif("alif + haut=2 (madda)", ocrLettreRegle("alif", "isolee", 2, 0), "آ");
verif("alif + bas=1", ocrLettreRegle("alif", "isolee", 0, 1), "إ");
verif("waw + haut=1", ocrLettreRegle("waw", "isolee", 1, 0), "ؤ");
verif("waw seul", ocrLettreRegle("waw", "isolee", 0, 0), "و");
verif("beh + bas=1", ocrLettreRegle("beh", "isolee", 0, 1), "ب");
verif("beh + haut=2", ocrLettreRegle("beh", "isolee", 2, 0), "ت");
verif("beh + haut=3", ocrLettreRegle("beh", "isolee", 3, 0), "ث");
verif("beh_m + haut=1", ocrLettreRegle("beh", "debut", 1, 0), "ن");
verif("beh_m + bas=2", ocrLettreRegle("beh", "debut", 0, 2), "ي");
verif("yaa + bas=2", ocrLettreRegle("yaa", "isolee", 0, 2), "ي");
verif("noon + haut=1", ocrLettreRegle("noon", "isolee", 1, 0), "ن");
verif("hamza (4 args)", ocrLettreRegle("hamza", "isolee", 0, 0), "ء");
console.log("--- 5. noms de harakats (ocrNommerHaraka) ---");
verif("fatha", ocrNommerHaraka([{ side: "haut", oblique: true }]), "fatha");
verif("kasra", ocrNommerHaraka([{ side: "bas", oblique: true }]), "kasra");
verif("fathatan (2 obliques haut)", ocrNommerHaraka([{ side: "haut", oblique: true }, { side: "haut", oblique: true }]), "fathatan");
verif("kasratan (2 obliques bas)", ocrNommerHaraka([{ side: "bas", oblique: true }, { side: "bas", oblique: true }]), "kasratan");
verif("shadda (« w »)", ocrNommerHaraka([{ side: "haut", oblique: false }]), "shadda");
verif("haut + bas (incertain -> null)", ocrNommerHaraka([{ side: "haut", oblique: true }, { side: "bas", oblique: true }]), null);
verif("rien (-> null)", ocrNommerHaraka([]), null);
console.log(`\n${ok}/${total} conformes.`);
process.exit(ok === total ? 0 : 1);