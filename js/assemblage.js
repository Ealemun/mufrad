"use strict";
/* Mufrad — assemblage du contenu, chargé après tous les fichiers d'unité et avant l'application.
   Réunit l'alphabet et les unités inscrites, et prépare les index dont l'application se sert. */

UNITES.sort((a, b) => a.n - b.n); // l'ordre des fichiers dans la page n'a pas d'importance

// Tous les mots, chacun rattaché à son unité
const WORDS = UNITES.flatMap(u => u.mots.map(m => ({ note: "", ...m, u: u.n, type: "word" })));

// Découpage affiché dans le parcours : l'alphabet d'abord, puis les unités du manuel.
// Chaque leçon a un numéro interne fixe (1, 10, 19…) : la progression, les reprises et les statistiques y sont rangées,
// il ne change jamais. Le numéro affiché, lui, est calculé plus bas d'après la place de la leçon dans son unité.
const UNITS = [
  { n: 0, ar: "الحُروف", fr: "L'alphabet", relu: false,
    lessons: [[101, "ا ب ت ث"], [102, "ج ح خ"], [103, "د ذ ر ز"], [104, "س ش ص ض"], [105, "ط ظ ع غ"], [106, "ف ق ك ل"], [107, "م ن ه و ي"]] },
  ...UNITES.map(u => ({ n: u.n, ar: u.ar, fr: u.fr, relu: Boolean(u.relu), lessons: u.lecons }))
];
// Les groupes de l'alphabet portent les numéros 101 à 107 en interne et s'affichent « A1 » à « A7 »
const isAlpha = l => l > 100 && l < 200;   // 201 et plus : leçons ajoutées hors manuel (les mois…)
const unitName = u => u.n === 0 ? "Pour commencer" : u.n === U_COMPL ? "Compléments" : "Unité " + u.n;
const LESSON_TITLE = Object.fromEntries(UNITS.flatMap(u => u.lessons));
// Mots ajoutés sans leçon du manuel : ils forment l'unité « Compléments », à la fin du parcours, une leçon par thème.
// Ils arrivent aussi dans la séance du jour, un peu à chaque fois (voir js/seance.js). Le numéro 900 est la leçon « Divers »
// (mot sans thème) ; un thème a le numéro 900 + son rang dans THEMES, et + 100 par tranche au-delà de PAR_COMPLEMENT mots.
const LECON_LIBRE = 900;
LESSON_TITLE[LECON_LIBRE] = "Divers";
const estLibre = l => l >= LECON_LIBRE;
// Thèmes proposés à l'ajout d'un mot, les mêmes que ceux des mots du manuel (js/lexique.js).
// L'ordre fixe les numéros de leçon : ajouter à la fin seulement, ne jamais déplacer ni retirer.
const THEMES = ["salutations", "personnes", "famille", "études", "métiers", "pays", "ville", "maison", "meubles", "ménage",
  "repas", "quotidien", "heure", "jours", "nombres", "prière", "voyage", "loisirs", "questions", "liaison"];
const nomTheme = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : "Divers";
const themeDe = l => estLibre(l) ? THEMES[(l - LECON_LIBRE) % 100 - 1] || "" : "";   // thème d'une leçon de « Compléments »
const PAR_COMPLEMENT = 12;   // au-delà, le thème se partage en « Repas 1 », « Repas 2 »…
const U_COMPL = 90;          // numéro interne de l'unité « Compléments »
const COMPLEMENTS = { n: U_COMPL, ar: "مُفْرَدات إِضافِيَّة", fr: "Mots hors manuel, par thème", relu: true, lessons: [] };
// Numéro affiché = rang de la leçon dans la liste de son unité (1, 2, 3…). Insérer une leçon entre deux autres,
// ou en ajouter une à la fin, renumérote l'affichage tout seul, sans toucher aux numéros internes.
const rangsLecons = units => Object.fromEntries(units.flatMap(u => u.lessons.map(([l], k) => [l, { u: u.n, k: k + 1 }])));
const LESSON_POS = rangsLecons(UNITS);
// « Alphabet 3 » ou « Unité 2 · Leçon 3 » (numéro interne inconnu : affiché tel quel)
const lessonNum = l => estLibre(l) ? "Compléments" : !LESSON_POS[l] ? "Leçon " + l : isAlpha(l) ? "Alphabet " + LESSON_POS[l].k : "Unité " + LESSON_POS[l].u + " · Leçon " + LESSON_POS[l].k;
// Version courte pour les étiquettes : « A3 » ou « 2.3 »
const lessonShort = l => estLibre(l) ? "+" : !LESSON_POS[l] ? String(l) : isAlpha(l) ? "A" + LESSON_POS[l].k : LESSON_POS[l].u + "." + LESSON_POS[l].k;
const lessonLabel = l => lessonNum(l) + " · " + LESSON_TITLE[l];

// Nom arabe de chaque lettre, lu par la voix quand aucun enregistrement n'existe encore
const NAME_AR = Object.fromEntries(LETTERS.map(l => [l.id, l.nameAr]));

const ITEMS = [...LETTERS, ...WORDS];
const itemsOf = l => ITEMS.filter(it => it.l === l);


const BY_ID = Object.fromEntries(ITEMS.map(it => [it.id, it]));

// Range les mots hors manuel (dans l'ordre de leur ajout) en leçons de l'unité « Compléments » : une par thème, « Divers »
// en dernier. L'unité n'apparaît que si elle a au moins un mot. Tout le monde obtient le même rangement, puisqu'il ne
// dépend que du thème enregistré avec le mot.
function rangerComplements(mots) {
  Object.keys(LESSON_POS).filter(l => estLibre(Number(l))).forEach(l => { delete LESSON_POS[l]; if (Number(l) !== LECON_LIBRE) delete LESSON_TITLE[l]; });
  COMPLEMENTS.lessons = [];
  [...THEMES.map((t, i) => [t, i + 1]), ["", 0]].forEach(([t, rang]) => {
    const its = mots.filter(m => (m.theme || "") === t), parts = Math.ceil(its.length / PAR_COMPLEMENT);
    for (let k = 0; k < parts; k++) {
      const l = LECON_LIBRE + rang + 100 * k, titre = nomTheme(t) + (parts > 1 ? " " + (k + 1) : "");
      its.slice(k * PAR_COMPLEMENT, (k + 1) * PAR_COMPLEMENT).forEach(m => { m.l = l; m.u = U_COMPL; });
      COMPLEMENTS.lessons.push([l, titre]); LESSON_TITLE[l] = titre; LESSON_POS[l] = { u: U_COMPL, k: COMPLEMENTS.lessons.length };
    }
  });
  const i = UNITS.indexOf(COMPLEMENTS); if (i >= 0) UNITS.splice(i, 1);
  if (COMPLEMENTS.lessons.length) UNITS.push(COMPLEMENTS);
}

// Réglages de rythme
const GOALS = { 5: 15, 10: 30, 15: 45 }; // objectif en minutes -> nombre maximal de révisions par séance
const NEW_LETTERS = 2;                   // lettres nouvelles par jour
const NEW_WORDS = 6;                     // mots nouveaux par jour

