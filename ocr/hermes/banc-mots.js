// Banc d'essai « mots » (01/01/2027) : compose des mots à partir des tracés de js/tableau-lettres.js
// (police Scheherazade New, tracés de l'application), les segmente et les lit avec js/ocr-mots.js
// et le modèle livré (js/ocr-lettres.bin). Les cas hamza sont écrits à la main (petits traits
// synthétiques), signalés comme tels. Lancement : node ocr/hermes/banc-mots.js [chemin du .bin]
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

// Compose un mot : lettres de droite à gauche, décalées le long de x, ligne d'écriture commune (y = 379).
// Une lettre se raccorde à sa voisine de gauche (chevauchement de 8 % de la largeur) seulement si elle
// n'est pas une des six qui ne se raccordent pas (ا د ذ ر ز و) : dans ce cas, petit écart de 10 %.
function formerMot(mot) {
  const traits = [];
  let bord = 0;                              // bord droit de la prochaine lettre (on va vers la gauche)
  mot.forEach(([lettre, role]) => {
    const formes = TB_FORMES[lettre] || {};
    const tLettre = role === "isolée" ? TB_LETTRES[lettre] : (formes[role] || TB_LETTRES[lettre]);
    let x0 = Infinity, x1 = -Infinity;
    tLettre.forEach(t => t.forEach(p => { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; }));
    const decal = bord - x1;                 // pose le bord droit de la lettre sur `bord`
    tLettre.forEach(t => traits.push(t.map(p => [p[0] + decal, p[1]])));
    const joint = OCR_NON_JOIGNANT_GAUCHE.indexOf(lettre) < 0;
    bord = joint ? x0 + decal + 0.08 * (x1 - x0)     // raccord : la suivante chevauche 8 %
                 : x0 + decal - 0.10 * (x1 - x0);    // non raccordante : petit écart
  });
  return traits;
}

// Hamza écrite à la main : petit zigzag d'une vingtaine d'unités (comme au doigt), à placer
// au-dessus ou au-dessous de la lettre. Doit rester sous les 22 % du plus grand trait (ocrSeparer).
const HAMZA = [[0, 0], [8, -12], [-4, -22], [7, -31]];
function avecHamza(lettre, role, ou) {       // ou : -1 = au-dessus, +1 = en dessous
  const formes = TB_FORMES[lettre] || {};
  const tLettre = role === "isolée" ? TB_LETTRES[lettre] : (formes[role] || TB_LETTRES[lettre]);
  let y0 = Infinity, y1 = -Infinity, x0 = Infinity, x1 = -Infinity;
  tLettre.forEach(t => t.forEach(p => { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }));
  const hz = HAMZA.map(p => [(x0 + x1) / 2 + p[0], ou < 0 ? y0 - 12 + p[1] : y1 + 12 - p[1]]);
  return tLettre.concat([hz]);
}

const CAS = [
  { nom: "كِتاب  (ك debut, ت milieu, ا fin)", traits: () => formerMot([["ك", "debut"], ["ت", "milieu"], ["ا", "fin"]]), attendu: "كتا", formes: ["debut", "milieu", "fin"] },
  { nom: "بَيْت  (ب debut, ي milieu, ت fin)", traits: () => formerMot([["ب", "debut"], ["ي", "milieu"], ["ت", "fin"]]), attendu: "بيت", formes: ["debut", "milieu", "fin"] },
  { nom: "كَلْب  (ك debut, ل milieu, ب fin)", traits: () => formerMot([["ك", "debut"], ["ل", "milieu"], ["ب", "fin"]]), attendu: "كلب", formes: ["debut", "milieu", "fin"] },
  { nom: "قَلَم  (ق debut, ل milieu, م fin)", traits: () => formerMot([["ق", "debut"], ["ل", "milieu"], ["م", "fin"]]), attendu: "قلم", formes: ["debut", "milieu", "fin"] },
  { nom: "بَاب  (ب debut, ا fin, ب isolée)", traits: () => formerMot([["ب", "debut"], ["ا", "fin"], ["ب", "isolée"]]), attendu: "باب", formes: ["debut", "fin", "isolee"] },
  { nom: "ب isolée (lettre seule)", traits: () => formerMot([["ب", "isolée"]]), attendu: "ب", formes: ["isolee"] },
  // --- hamza (traits synthétiques à la main) ---
  { nom: "ء hamza seule [synthétique]", traits: () => [HAMZA.map(p => [500 + p[0], 380 + p[1]])], attendu: "ء", formes: ["isolee"], hamza: true },
  { nom: "أ alif + hamza dessus [synthétique]", traits: () => avecHamza("ا", "isolée", -1), attendu: "أ", formes: ["isolee"], hamza: true },
  { nom: "إ alif + hamza dessous [synthétique]", traits: () => avecHamza("ا", "isolée", 1), attendu: "إ", formes: ["isolee"], hamza: true },
  { nom: "ؤ waw + hamza dessus [synthétique]", traits: () => avecHamza("و", "isolée", -1), attendu: "ؤ", formes: ["isolee"], hamza: true },
  { nom: "ئ yeh + hamza dessus [synthétique]", traits: () => avecHamza("ي", "fin", -1), attendu: "ئ", formes: ["isolee"], hamza: true }
];

let segOk = 0, lettreOk = 0, formeOk = 0, total = 0;
CAS.forEach(c => {
  const traits = c.traits();
  if (!traits.length) { console.log(`${c.nom} : TRACÉS VIDES (cas mal écrit)`); return; }
  const r = ocrMots(modele, traits, c.hamza ? { forme: "isolee" } : {});
  const lu = r.texte;
  const okLettre = lu === c.attendu;
  const okSeg = r.n === c.attendu.length;
  const okForme = okSeg && r.lettres.every((l, i) => l.forme === c.formes[i]);
  total++; segOk += okSeg; lettreOk += okLettre; formeOk += okForme;
  console.log(`${c.nom}`);
  console.log(`   attendu « ${c.attendu} » -> lu « ${lu} »  ${okLettre ? "LETTRE OK" : "ERS"}  segmentation ${okSeg ? "OK" : "KO (" + r.n + ")"}  formes ${okForme ? "OK" : "KO"}  ${r.ms} ms`);
  r.lettres.forEach((l, i) => console.log(`     ${i}: ${l.lettre || "?"} ${Math.round(l.score * 100)} %  forme=${l.forme}  refus=${Math.round(l.refus * 100)} %  points=${l.points}`));
});
console.log(`\nRésumé : segmentation ${segOk}/${total}, lettres ${lettreOk}/${total}, formes ${formeOk}/${total}`);

// --- mots du manuel (01/01/2027) : mots simples de js/unites/*.js (voyelles ôtées), composés avec les
// tracés du tableau. Rôles : les lettres qui ne se raccordent pas à la suivante (ا د ذ ر ز و) restent
// isolées — sauf en fin de mot après une lettre raccordante (« fin ») ; les autres : « debut » en tête
// ou après une non raccordante, « milieu » entre deux raccordantes, « fin » en dernière position.
const MOTS_MANUEL = [
  "اسمي", "ابن", "واحد",            // commence par ا
  "دور", "دجاج",                     // commence par د
  "ذاهب",                            // commence par ذ
  "رقم", "رمضان",                    // commence par ر
  "زوج",                             // commence par ز
  "وجبات", "وزن",                    // commence par و
  "بيت", "باب", "مسجد", "طبيب", "صديق", "طالب", "حمام", "معطف",   // courts courants
  "في", "ما", "كم", "نعم", "هذا", "مصر",                          // deux lettres
  "سوريا", "تركي", "بخير", "شكرا", "غرف", "مطبخ", "سرير",        // moyens
  "مهندس", "تلفاز", "اليوم", "لماذا", "العلوم"                    // 5 à 7 lettres
];
function rolesDuMot(mot) {
  const L = [...mot];
  return L.map((ch, i) => {
    const dernier = i === L.length - 1;
    const precedentJoint = i > 0 && OCR_NON_JOIGNANT_GAUCHE.indexOf(L[i - 1]) < 0;
    if (OCR_NON_JOIGNANT_GAUCHE.indexOf(ch) >= 0) return [ch, dernier && precedentJoint ? "fin" : "isolée"];
    if (dernier) return [ch, "fin"];
    if (i === 0 || !precedentJoint) return [ch, "debut"];
    return [ch, "milieu"];
  });
}
console.log("\n--- mots du manuel (composés avec les tracés du tableau, voyelles ôtées) ---");
let motsOk = 0, motsSegOk = 0;
MOTS_MANUEL.forEach(mot => {
  const traits = formerMot(rolesDuMot(mot));
  const r = ocrMots(modele, traits, {});
  const okL = r.texte === mot, okS = r.n === mot.length;
  motsOk += okL; motsSegOk += okS;
  console.log(`   ${mot} -> « ${r.texte} » ${okL ? "OK" : "ERS"}  segmentation ${okS ? "OK" : "KO (" + r.n + ")"}  ${r.ms} ms`
    + (okL ? "" : "  [" + r.lettres.map(l => `${l.lettre || "?"} ${Math.round(l.score * 100)}%/${l.forme}`).join(", ") + "]"));
});
console.log(`   mots du manuel : lettres ${motsOk}/${MOTS_MANUEL.length}, segmentation ${motsSegOk}/${MOTS_MANUEL.length}`);

// --- attachées : le pipeline de la lecture en direct (tracé isolé + position choisie) ---
// Le professeur écrit la lettre seule sur l'écran vierge et choisit « début / milieu / fin » ;
// ocrLettre synthétise les raccords avec ocrAttaches. On mesure ce que ça donne, lettre par lettre.
const ATTCHEES = ["ب", "ت", "ن", "ي", "م", "ك", "ل", "س", "ف", "د"];
let attOk = 0, attTotal = 0;
const attParPosition = { debut: [0, 0], milieu: [0, 0], fin: [0, 0] };
console.log("\n--- lettres attachées (tracé isolé + attaches synthétiques ocrAttaches, comme la lecture en direct) ---");
ATTCHEES.forEach(lettre => {
  const ligne = [];
  // Comme la lecture en direct (js/tableau.js) : les lettres non jointantes ne reçoivent pas de
  // raccord avant factice (sinon د en « debut » se lit ل — mesuré 01/01/2027).
  const joignant = !("ادذرزوةأإآؤىء".includes(lettre));
  ["debut", "milieu", "fin"].forEach(forme => {
    const r = ocrLettre(modele, TB_LETTRES[lettre], forme, 379, joignant);
    const lue = r.lettres.length ? r.lettres[0][0] : "";
    const score = r.lettres.length ? r.lettres[0][1] : 0;
    const ok = lue === lettre;
    attOk += ok; attTotal++; attParPosition[forme][0] += ok; attParPosition[forme][1]++;
    ligne.push(`${forme} ${ok ? "OK " : "ERS"} ${lue || "—"} ${Math.round(score * 100)}%`);
  });
  console.log(`   ${lettre} : ${ligne.join(" | ")}`);
});
console.log(`   attachées : ${attOk}/${attTotal} — début ${attParPosition.debut[0]}/${attParPosition.debut[1]}, milieu ${attParPosition.milieu[0]}/${attParPosition.milieu[1]}, fin ${attParPosition.fin[0]}/${attParPosition.fin[1]}`);

// --- vitesse : ocrPredire seul, 50 passages sur une image fixe (procuration pour téléphone) ---
const img = ocrRendre(ocrAttaches(TB_LETTRES["ب"], "debut", 379));
const t0 = process.hrtime.bigint();
for (let i = 0; i < 50; i++) ocrPredire(modele, img);
const ms = Number(process.hrtime.bigint() - t0) / 50 / 1e6;
console.log(`\nocrPredire (modèle livré) : ${ms.toFixed(1)} ms par lettre sur cette machine (node, CPU serveur)`);