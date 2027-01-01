// Banc hamza (mission 01/01/2027) : MESURE précise de ce qui marche et de ce qui ne marche pas.
// Cinq sections :
//   S1 hamza isolée DÉTACHÉE (petit trait séparé, comme au doigt quand on écrit la lettre puis le signe) ;
//   S2 hamza isolée RACCORDÉE (un seul trait continu : la hamza touche le corps) + sensibilité à la taille ;
//   S3 positions attachées (début/milieu/fin) via ocrLettre, comme la lecture en direct ;
//   S4 mots réels du manuel porteurs de hamza (أحمد، سألت، ملجأ) ;
//   S5 FAUX POSITIFS : lettres vocalisées (fatha/damma/kasra simplifiées en un trait) — la règle actuelle
//      compte les traits SANS regarder leur forme : une haraka au-dessus de ا peut être lue أ.
// Les traits de hamza/harakat sont synthétiques (formes simplifiées) ; les formes réelles seront mesurées
// sur la police Scheherazade New (banc harakat, mission harakat). Lancement : node ocr/hermes/banc-hamza.js [bin]
"use strict";
const fs = require("fs"), path = require("path");
const racine = path.join(__dirname, "..", "..");
Object.assign(globalThis, require(path.join(racine, "js", "ocr-lettres.js")));
const { ocrMots, OCR_NON_JOIGNANT_GAUCHE } = require(path.join(racine, "js", "ocr-mots.js"));
const srcTL = fs.readFileSync(path.join(racine, "js", "tableau-lettres.js"), "utf8");
const { TB_LETTRES, TB_FORMES } = (0, eval)(srcTL + "\n;({ TB_LETTRES, TB_FORMES })");

function lireModele(chemin) {
  const buf = fs.readFileSync(chemin);
  return ocrLire(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
}
const modele = lireModele(process.argv[2] || path.join(racine, "js", "ocr-lettres.bin"));

// --- outils de composition -------------------------------------------------
function cadre(tLettre) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  tLettre.forEach(t => t.forEach(p => { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }));
  return [x0, y0, x1, y1];
}
function lettreFormee(lettre, role) {           // role : "isolée", "debut", "milieu", "fin"
  const formes = TB_FORMES[lettre] || {};
  return role === "isolée" ? TB_LETTRES[lettre] : (formes[role] || TB_LETTRES[lettre]);
}
// Hamza détachée : petit zigzag d'une vingtaine d'unités (comme au doigt), échelle 1 = ~31 d'unité.
const HAMZA_BASE = [[0, 0], [8, -12], [-4, -22], [7, -31]];   // [0,0] = bas du zigzag, y négatif = vers le haut
function hamzaDetachee(lettre, role, ou, echelle) {
  const tL = lettreFormee(lettre, role), [x0, y0, x1, y1] = cadre(tL);
  const e = echelle === undefined ? 1 : echelle;
  const hz = HAMZA_BASE.map(p => [e * p[0], e * p[1]]);
  const cx = (x0 + x1) / 2;
  return tL.concat([hz.map(p => [cx + p[0], ou < 0 ? y0 - 10 + p[1] : y1 + 10 - p[1]])]);
}
// Hamza raccordée : la hamza et le corps en UN SEUL trait continu (la hamza touche le corps).
function hamzaRaccordee(lettre, role, ou) {
  const tL = lettreFormee(lettre, role);
  // plus grand trait = le corps ; la hamza se greffe sur son sommet (au-dessus) ou sa base (en dessous)
  let grand = tL[0], gd = 0;
  tL.forEach(t => { const d = Math.max(...t.map(p => Math.hypot(p[0] - t[0][0], p[1] - t[0][1]))); if (d > gd) { gd = d; grand = t; } });
  const [gx0, gy0, gx1, gy1] = cadre([grand]);
  const cx = (gx0 + gx1) / 2;
  let joint;
  if (ou < 0) {
    // hamza au-dessus : du sommet de la hamza vers le corps (y négatif = vers le haut), puis le corps
    const hz = HAMZA_BASE.map(p => [cx + p[0] * 0.8, gy0 - 10 + p[1] * 0.8]).reverse();
    joint = hz.concat([[cx, gy0 + 2]], grand);
  } else {
    // hamza en dessous : le corps, puis la hamza retournée vers le bas
    const hz = HAMZA_BASE.map(p => [cx + p[0] * 0.8, gy1 + 10 - p[1] * 0.8]);
    joint = grand.concat([[cx, gy1 - 2]], hz);
  }
  return tL.map(t => (t === grand ? joint : t));
}
// Madda (آ) : deux petits traits courts côte à côte au-dessus de la lettre.
function madda(lettre, role) {
  const tL = lettreFormee(lettre, role), [x0, y0, x1, y1] = cadre(tL);
  const cx = (x0 + x1) / 2;
  return tL.concat([
    [[cx - 7, y0 - 8], [cx - 3, y0 - 17]],
    [[cx + 3, y0 - 8], [cx + 7, y0 - 17]]
  ]);
}
// Haraka simplifiée en UN trait (pour mesurer les faux positifs de la règle qui ne compte que les traits) :
// fatha = trait oblique au-dessus ; kasra = trait oblique en dessous ; damma = petit creux au-dessus.
function haraka(lettre, role, type) {
  const tL = lettreFormee(lettre, role), [x0, y0, x1, y1] = cadre(tL);
  const cx = (x0 + x1) / 2;
  // Proportions mesurées sur Scheherazade New (01/01/2027) : fatha/kasra = trait oblique l/h ≈ 1,3 ;
  // damma = petite boucle fermée (l/h ≈ 0,9). ocrClasserPetits doit les classer « harakats ».
  if (type === "fatha") return tL.concat([[[cx - 4, y0 - 7], [cx + 4, y0 - 13]]]);
  if (type === "kasra") return tL.concat([[[cx - 4, y1 + 13], [cx + 4, y1 + 7]]]);
  if (type === "damma") return tL.concat([[[cx - 4, y0 - 9], [cx - 1, y0 - 14], [cx + 3, y0 - 10], [cx, y0 - 5], [cx - 4, y0 - 9]]]);
  throw new Error("type ?");
}

// --- lecture ---------------------------------------------------------------
function lireIsole(traits) {
  const r = ocrMots(modele, traits, { forme: "isolee" });
  return { lu: r.texte || "?", meilleure: r.lettres.length ? `${r.lettres[0][0]} ${Math.round(r.lettres[0][1] * 100)}%` : "—", refus: Math.round(r.refus * 100) };
}
function lirePosition(traits, forme, joignant) {
  const r = ocrLettre(modele, traits, forme, 379, joignant);
  return { lu: r.lettres.length ? r.lettres[0][0] : "?", score: r.lettres.length ? Math.round(r.lettres[0][1] * 100) : 0, points: r.points.join("/") };
}

let nOk = 0, nTotal = 0;
function ligne(section, nom, attendu, r, verdict) {
  nTotal++; const ok = verdict === "OK"; nOk += ok;
  console.log(`   ${nom}  attendu « ${attendu} »  lu « ${r.lu} »  ${verdict}${ok ? "" : `  (${r.meilleure || r.score + "%"} refus ${r.refus !== undefined ? r.refus + "%" : ""})`}`);
}

// --- S1 : hamza isolée détachée --------------------------------------------
console.log("--- S1 hamza isolée, détachée (petit trait séparé) ---");
const S1 = [
  ["ء hamza seule", () => [HAMZA_BASE.map(p => [500 + p[0], 380 + p[1]])], "ء"],
  ["أ alif + hamza dessus", () => hamzaDetachee("ا", "isolée", -1), "أ"],
  ["إ alif + hamza dessous", () => hamzaDetachee("ا", "isolée", 1), "إ"],
  ["آ alif + madda (deux traits)", () => madda("ا", "isolée"), "آ"],
  ["ؤ waw + hamza dessus", () => hamzaDetachee("و", "isolée", -1), "ؤ"],
  ["ئ yeh + hamza dessus", () => hamzaDetachee("ي", "isolée", -1), "ئ"]
];
S1.forEach(([nom, fab, attendu]) => {
  const r = lireIsole(fab());
  const verdict = r.lu === attendu ? "OK" : (r.lu === "?" || r.refus >= 50 ? "REFUS (sûr)" : "ERS");
  ligne("S1", nom, attendu, r, verdict);
});

// --- S2 : hamza isolée raccordée + sensibilité à la taille ------------------
console.log("--- S2 hamza isolée, RACCORDÉE (un seul trait continu) + taille ---");
const S2 = [
  ["أ raccordée", () => hamzaRaccordee("ا", "isolée", -1), "أ"],
  ["إ raccordée", () => hamzaRaccordee("ا", "isolée", 1), "إ"],
  ["ؤ raccordée", () => hamzaRaccordee("و", "isolée", -1), "ؤ"],
  ["ئ raccordée", () => hamzaRaccordee("ي", "isolée", -1), "ئ"],
  ["أ détachée 50 % (petite)", () => hamzaDetachee("ا", "isolée", -1, 0.5), "أ"],
  ["أ détachée 150 % (grande)", () => hamzaDetachee("ا", "isolée", -1, 1.5), "أ"]
];
S2.forEach(([nom, fab, attendu]) => {
  const r = lireIsole(fab());
  const verdict = r.lu === attendu ? "OK" : (r.lu === "?" || r.refus >= 50 ? "REFUS (sûr)" : "ERS");
  ligne("S2", nom, attendu, r, verdict);
});

// --- S3 : positions attachées (lecture en direct : ocrLettre + ocrAttaches) --
console.log("--- S3 hamza en position attachée (ocrLettre, comme la lecture en direct) ---");
// 5e élément (optionnel) : joignant = faux pour les lettres non jointantes (أ إ ؤ) en position
// début/milieu — sans ce drapeau le raccord avant factice déformait le glyphe (alif -> ل à 96 %).
const S3 = [
  ["أ début", () => hamzaDetachee("ا", "isolée", -1), "debut", "أ", false],
  ["أ milieu", () => hamzaDetachee("ا", "isolée", -1), "milieu", "أ", false],
  ["أ fin", () => hamzaDetachee("ا", "isolée", -1), "fin", "أ"],
  ["إ début", () => hamzaDetachee("ا", "isolée", 1), "debut", "إ", false],
  ["إ fin", () => hamzaDetachee("ا", "isolée", 1), "fin", "إ"],
  ["ؤ début", () => hamzaDetachee("و", "isolée", -1), "debut", "ؤ", false],
  ["ؤ fin", () => hamzaDetachee("و", "isolée", -1), "fin", "ؤ"],
  ["ئ début", () => hamzaDetachee("ي", "isolée", -1), "debut", "ئ"],
  ["ئ milieu", () => hamzaDetachee("ي", "isolée", -1), "milieu", "ئ"],
  ["ئ fin", () => hamzaDetachee("ي", "isolée", -1), "fin", "ئ"],
  ["آ fin", () => madda("ا", "isolée"), "fin", "آ"],
  ["أ raccordée début", () => hamzaRaccordee("ا", "isolée", -1), "debut", "أ", false],
  ["ؤ raccordée fin", () => hamzaRaccordee("و", "isolée", -1), "fin", "ؤ"],
  ["ئ raccordée milieu", () => hamzaRaccordee("ي", "isolée", -1), "milieu", "ئ"]
];
S3.forEach(([nom, fab, forme, attendu, joignant]) => {
  const r = lirePosition(fab(), forme, joignant);
  const verdict = r.lu === attendu ? "OK" : (r.lu === "?" ? "REFUS (sûr)" : "ERS");
  nTotal++; const ok = verdict === "OK"; nOk += ok;
  console.log(`   ${nom}  attendu « ${attendu} »  lu « ${r.lu} » ${r.score}%  points=${r.points}  ${verdict}`);
});

// --- S4 : mots réels du manuel porteurs de hamza ----------------------------
console.log("--- S4 mots réels (composés comme banc-mots.js) ---");
const OCR_NON_JOIGNANT = OCR_NON_JOIGNANT_GAUCHE;
function formerMot(mot) {
  const traits = [];
  let bord = 0;
  mot.forEach(([lettre, role]) => {
    const tLettre = lettreFormee(lettre, role);
    const [x0, , x1] = cadre(tLettre);
    const decal = bord - x1;
    tLettre.forEach(t => traits.push(t.map(p => [p[0] + decal, p[1]])));
    const joint = OCR_NON_JOIGNANT.indexOf(lettre) < 0;
    bord = joint ? x0 + decal + 0.08 * (x1 - x0) : x0 + decal - 0.10 * (x1 - x0);
  });
  return traits;
}
// hamza ajoutée après coup, au-dessus d'une lettre donnée du mot (par index, à partir de la droite)
function motAvecHamza(mot, indexHamza, ou) {
  const traits = [];
  let bord = 0, cible = null;
  mot.forEach(([lettre, role], i) => {
    const tLettre = lettreFormee(lettre, role);
    const [x0, y0, x1, y1] = cadre(tLettre);
    const decal = bord - x1;
    tLettre.forEach(t => traits.push(t.map(p => [p[0] + decal, p[1]])));
    if (i === indexHamza) cible = [x0 + decal, y0, x1 + decal, y1];
    const joint = OCR_NON_JOIGNANT.indexOf(lettre) < 0;
    bord = joint ? x0 + decal + 0.08 * (x1 - x0) : x0 + decal - 0.10 * (x1 - x0);
  });
  if (cible) {
    const [x0, y0, x1, y1] = cible, cx = (x0 + x1) / 2;
    const hz = HAMZA_BASE.map(p => [cx + p[0], ou < 0 ? y0 - 10 + p[1] : y1 + 10 - p[1]]);
    traits.push(hz);
  }
  return traits;
}
const S4 = [
  ["أحمد (أ en tête, hamza dessus)", () => motAvecHamza([["ا", "isolée"], ["ح", "debut"], ["م", "milieu"], ["د", "fin"]], 0, -1), "أحمد"],
  ["سألت (أ au milieu, hamza dessus)", () => motAvecHamza([["س", "debut"], ["ا", "isolée"], ["ل", "milieu"], ["ت", "fin"]], 1, -1), "سألت"],
  ["ملجأ (أ en fin, hamza dessus)", () => motAvecHamza([["م", "debut"], ["ل", "milieu"], ["ج", "milieu"], ["ا", "fin"]], 3, -1), "ملجأ"]
];
S4.forEach(([nom, fab, attendu]) => {
  const r = ocrMots(modele, fab(), {});
  const verdict = r.texte === attendu ? "OK" : (r.n !== attendu.length ? `SEG KO (${r.n})` : "ERS");
  nTotal++; const ok = verdict === "OK"; nOk += ok;
  console.log(`   ${nom}  attendu « ${attendu} »  lu « ${r.texte} »  ${verdict}  [${r.lettres.map(l => `${l.lettre || "?"}/${Math.round(l.score * 100)}%`).join(", ")}]`);
});

// --- S5 : faux positifs — lettres vocalisées lues comme hamza ? -------------
// La règle actuelle compte les traits sans regarder leur forme. Une haraka (un trait) au-dessus de
// ا donne haut=1 -> أ ; en dessous de ا -> إ ; au-dessus de و -> ؤ ; au-dessus de ي -> ئ. À MESURER.
console.log("--- S5 FAUX POSITIFS : lettres vocalisées (haraka = un trait simplifié) ---");
const S5 = [
  ["ا + fatha (au-dessus)", () => haraka("ا", "isolée", "fatha"), "اُ", "FAUX POSITIF ATTENDU (أ)"],
  ["ا + kasra (dessous)", () => haraka("ا", "isolée", "kasra"), "اِ", "FAUX POSITIF ATTENDU (إ)"],
  ["ا + damma (au-dessus)", () => haraka("ا", "isolée", "damma"), "اُ", "boucle conservatoire : lettre ا OK, haraka non nommée"],
  ["و + damma (au-dessus)", () => haraka("و", "isolée", "damma"), "وُ", "FAUX POSITIF ATTENDU (ؤ)"],
  ["و + fatha (au-dessus)", () => haraka("و", "isolée", "fatha"), "وَ", "FAUX POSITIF ATTENDU (ؤ)"],
  ["ي + fatha (au-dessus)", () => haraka("ي", "isolée", "fatha"), "يَ", "FAUX POSITIF ATTENDU (ئ)"],
  ["ب + fatha (au-dessus)", () => haraka("ب", "isolée", "fatha"), "بَ", "REFUS SÛR ATTENDU"],
  ["ت + damma (au-dessus)", () => haraka("ت", "isolée", "damma"), "تُ", "boucle conservatoire : lettre ت OK (mieux que le refus d'avant)"],
  ["س + fatha (au-dessus)", () => haraka("س", "isolée", "fatha"), "سَ", "REFUS SÛR ATTENDU"],
  ["م + damma (au-dessus)", () => haraka("م", "isolée", "damma"), "مُ", "boucle conservatoire : lettre م OK (mieux que le خ d'avant)"]
];
let fp = 0, refusSur = 0;
S5.forEach(([nom, fab, attendu, attente]) => {
  const r = lireIsole(fab());
  const estFp = ["أ", "إ", "ؤ", "ئ"].indexOf(r.lu) >= 0;
  const estRefus = r.lu === "?" || r.refus >= 50;
  if (estFp) fp++; if (estRefus) refusSur++;
  const verdict = estFp ? `FAUX POSITIF (lu « ${r.lu} »)` : estRefus ? "REFUS (sûr)" : `AUTRE LECTURE « ${r.lu} »`;
  nTotal++;
  console.log(`   ${nom}  attendu « ${attendu} »  lu « ${r.lu} »  ${verdict}  [attente : ${attente}]  refus=${r.refus}%`);
});

console.log(`\nRésumé hamza : ${nOk}/${nTotal} cas conformes au attendu.`);
console.log(`S5 : ${fp} faux positifs de hamza sur ${S5.length} lettres vocalisées ; ${refusSur} refus sûr.`);
console.log("Légende : OK = lu comme attendu ; ERS = lu comme une AUTRE lettre (dangereux) ; REFUS (sûr) = pas de lettre inventée.");