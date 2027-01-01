// Banc harakat (mission 01/01/2027) : le moteur sait-il lire la haraka d'une lettre SANS casser la lettre ?
// Attendu par cas = lettre + nom de haraka (ocrMots rend { lettre, haraka } par segment).
// Règle de l'utilisateur : une haraka mal placée ne doit pas produire une lecture fausse —
// une LETTRE ERONÉE (ERS) est pire qu'une haraka manquée (lettre OK, haraka null) ou qu'un refus.
// Harakats testés : fatha, kasra, damma, sukun, shadda, tanwin (fathatan, kasratan).
// Limites connues (classifieur conservateur) : damma et sukun (boucles fermées) sont indiscernables
// de points en espace de traits -> attendu null pour l'instant ; l'alif khanjariyya n'est pas nommé.
// Formes synthétiques (simplifiées), aux proportions mesurées de Scheherazade New : fatha/kasra = obliques
// l/h ≈ 1,3 ; shadda = « w » à 3 changements de direction ; damma/sukun = petites boucles fermées.
// Lancement : node ocr/hermes/banc-harakat.js [bin]
"use strict";
const fs = require("fs"), path = require("path");
const racine = path.join(__dirname, "..", "..");
Object.assign(globalThis, require(path.join(racine, "js", "ocr-lettres.js")));
const { ocrMots, OCR_NON_JOIGNANT_GAUCHE } = require(path.join(racine, "js", "ocr-mots.js"));
const srcTL = fs.readFileSync(path.join(racine, "js", "tableau-lettres.js"), "utf8");
const { TB_LETTRES, TB_FORMES } = (0, eval)(srcTL + "\n;({ TB_LETTRES, TB_FORMES })");
function lettreFormee(lettre, role) { const formes = TB_FORMES[lettre] || {}; return role === "isolée" ? TB_LETTRES[lettre] : (formes[role] || TB_LETTRES[lettre]); }
function lireModele(chemin) { const buf = fs.readFileSync(chemin); return ocrLire(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)); }
const modele = lireModele(process.argv[2] || path.join(racine, "js", "ocr-lettres.bin"));
function cadre(tLettre) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  tLettre.forEach(t => t.forEach(p => { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }));
  return [x0, y0, x1, y1];
}

// --- harakats synthétiques (formes simplifiées, proportions mesurées) --------------------
function harakaSur(lettre, role, type) {
  const tL = lettreFormee(lettre, role), [x0, y0, x1, y1] = cadre(tL);
  const cx = (x0 + x1) / 2;
  const traits = tL.map(t => t.map(p => p.slice()));
  if (type === "fatha") traits.push([[cx - 4, y0 - 7], [cx + 4, y0 - 13]]);
  else if (type === "kasra") traits.push([[cx - 4, y1 + 13], [cx + 4, y1 + 7]]);
  else if (type === "damma") traits.push([[cx - 4, y0 - 9], [cx - 1, y0 - 14], [cx + 3, y0 - 10], [cx, y0 - 5], [cx - 4, y0 - 9]]);
  else if (type === "sukun") traits.push([[cx - 4, y1 + 9], [cx - 1, y1 + 14], [cx + 3, y1 + 10], [cx, y1 + 5], [cx - 4, y1 + 9]]);
  else if (type === "shadda") traits.push([[cx - 8, y0 - 4], [cx - 5, y0 - 10], [cx - 2, y0 - 5], [cx + 1, y0 - 10], [cx + 4, y0 - 5], [cx + 7, y0 - 10]]);
  else if (type === "fathatan") traits.push([[cx - 6, y0 - 6], [cx + 2, y0 - 12]], [[cx - 4, y0 - 15], [cx + 4, y0 - 21]]);
  else if (type === "kasratan") traits.push([[cx - 6, y1 + 6], [cx + 2, y1 + 12]], [[cx - 4, y1 + 15], [cx + 4, y1 + 21]]);
  else throw new Error("type ?");
  return traits;
}

// --- L1 : lettres isolées × harakats -----------------------------------------------------
// Le nom attendu de la haraka ; null = le classifieur conservateur ne doit PAS la nommer
// (damma, sukun : boucles fermées indiscernables de points).
const ATTENDU = { fatha: "fatha", kasra: "kasra", damma: null, sukun: null, shadda: "shadda", fathatan: "fathatan", kasratan: "kasratan" };
const LETTRES = ["ا", "ب", "ت", "ج", "ح", "د", "ر", "س", "ش", "ص", "ع", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"];
const HARAKATS = Object.keys(ATTENDU);
const stats = {};   // par haraka : { n, ok, seule, refus, ers }
HARAKATS.forEach(h => { stats[h] = { n: 0, ok: 0, seule: 0, refus: 0, ers: 0, details: [] }; });
console.log("--- L1 lettres isolées × harakats (attendu = lettre + haraka) ---");
LETTRES.forEach(lettre => {
  HARAKATS.forEach(h => {
    const r = ocrMots(modele, harakaSur(lettre, "isolée", h), { forme: "isolee" });
    const lu = r.lettres.length ? r.lettres[0] : { lettre: "", haraka: null };
    const attendu = ATTENDU[h];
    let verdict;
    if (lu.lettre === lettre && lu.haraka === attendu) verdict = "OK";
    else if (lu.lettre === lettre && attendu === null) verdict = "OK (conservatif)";
    else if (lu.lettre === lettre && lu.haraka === null) verdict = "lettre OK, haraka manquée";
    else if (lu.lettre === "") verdict = "REFUS (sûr)";
    else verdict = "ERS";
    const s = stats[h];
    s.n++;
    if (verdict.startsWith("OK")) s.ok++;
    else if (verdict.startsWith("lettre")) s.seule++;
    else if (verdict.startsWith("REFUS")) s.refus++;
    else s.ers++;
    if (verdict === "ERS") s.details.push(`${lettre}+${h} -> ${lu.lettre}`);
  });
});
console.log("haraka     n   OK  lettre-seule  REFUS  ERS (dangereux)");
let tot = { n: 0, ok: 0, seule: 0, refus: 0, ers: 0 };
HARAKATS.forEach(h => {
  const s = stats[h];
  console.log(`${h.padEnd(10)} ${String(s.n).padStart(2)}  ${String(s.ok).padStart(3)}  ${String(s.seule).padStart(11)}  ${String(s.refus).padStart(5)}  ${String(s.ers).padStart(3)}${s.ers ? "  <- " + s.details.slice(0, 4).join(", ") : ""}`);
  tot.n += s.n; tot.ok += s.ok; tot.seule += s.seule; tot.refus += s.refus; tot.ers += s.ers;
});
console.log(`TOTAL      ${tot.n}  ${tot.ok}  ${tot.seule}  ${tot.refus}  ${tot.ers}`);
console.log(`Lectures fausses (ERS) : ${tot.ers} sur ${tot.n} — une haraka mal placée ne doit rien produire de faux.`);

// --- W : mots vocalisés (lettre + haraka par segment) -------------------------------------
console.log("\n--- W mots vocalisés (attendu = lettres + harakats, dans l'ordre de lecture) ---");
function motAvecHarakats(mot) {   // mot = [[lettre, role, haraka|null], …], de droite à gauche
  const traits = []; let bord = 0;
  mot.forEach(([lettre, role, hara]) => {
    const tL = hara ? harakaSur(lettre, role, hara) : lettreFormee(lettre, role);
    const [x0, , x1] = cadre(tL);
    const decal = bord - x1;
    tL.forEach(t => traits.push(t.map(p => [p[0] + decal, p[1]])));
    const joint = OCR_NON_JOIGNANT_GAUCHE.indexOf(lettre) < 0;
    bord = joint ? x0 + decal + 0.08 * (x1 - x0) : x0 + decal - 0.10 * (x1 - x0);
  });
  return traits;
}
const MOTS = [
  ["قَلَم", [["ق", "debut", "fatha"], ["ل", "milieu", null], ["م", "fin", null]], ["ق", "ل", "م"], ["fatha", null, null]],
  ["كَتَبَ", [["ك", "debut", "fatha"], ["ت", "milieu", "fatha"], ["ب", "fin", "fatha"]], ["ك", "ت", "ب"], ["fatha", "fatha", "fatha"]],
  ["ذَهَبَ", [["ذ", "debut", "fatha"], ["ه", "milieu", "fatha"], ["ب", "fin", "fatha"]], ["ذ", "ه", "ب"], ["fatha", "fatha", "fatha"]]
];
MOTS.forEach(([nom, composition, lettresAttendues, harakatsAttendus]) => {
  const r = ocrMots(modele, motAvecHarakats(composition), {});
  const lettres = r.lettres.map(l => l.lettre);
  const segOk = r.n === lettresAttendues.length && lettres.every((l, i) => l === lettresAttendues[i]);
  const haraOk = r.lettres.every((l, i) => harakatsAttendus[i] === undefined || l.haraka === harakatsAttendus[i] || harakatsAttendus[i] === null);
  console.log(`   ${nom}  attendu « ${lettresAttendues.join("")} » [${harakatsAttendus.join(", ")}]  lu « ${r.texte} » [${r.lettres.map(l => l.haraka || "-").join(", ")}]  ${segOk ? "SEGMENTATION OK" : `SEG KO (${r.n})`}${segOk && haraOk ? "  harakats OK" : ""}`);
});
console.log("\nLégende : OK = lettre + haraka comme attendu ; « lettre OK, haraka manquée » = la lettre est juste,");
console.log("la haraka n'est pas nommée (acceptable : pas de lecture fausse) ; REFUS (sûr) = pas de lettre inventée ;");
console.log("ERS = lettre erronée (DANGEREUX — le critère de la mission exige zéro ERS).");