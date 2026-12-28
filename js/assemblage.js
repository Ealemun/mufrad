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
const isAlpha = l => l > 100;
const unitName = u => u.n === 0 ? "Pour commencer" : "Unité " + u.n;
const LESSON_TITLE = Object.fromEntries(UNITS.flatMap(u => u.lessons));
// Numéro affiché = rang de la leçon dans la liste de son unité (1, 2, 3…). Insérer une leçon entre deux autres,
// ou en ajouter une à la fin, renumérote l'affichage tout seul, sans toucher aux numéros internes.
const rangsLecons = units => Object.fromEntries(units.flatMap(u => u.lessons.map(([l], k) => [l, { u: u.n, k: k + 1 }])));
const LESSON_POS = rangsLecons(UNITS);
// « Alphabet 3 » ou « Unité 2 · Leçon 1 — manuel : leçon 10 » (numéro interne inconnu : affiché tel quel).
// Le numéro affiché est le rang dans l'unité, suivi du numéro du manuel : le numéro interne EST le numéro du manuel.
// Les leçons de l'alphabet (101-107) ne viennent pas du manuel : aucun numéro de manuel ne leur est affiché.
const lessonNum = l => !LESSON_POS[l] ? "Leçon " + l : isAlpha(l) ? "Alphabet " + LESSON_POS[l].k
  : "Unité " + LESSON_POS[l].u + " · Leçon " + LESSON_POS[l].k + " — manuel : leçon " + l;
// Version courte pour les étiquettes : « A3 » ou « 2.3 »
const lessonShort = l => !LESSON_POS[l] ? String(l) : isAlpha(l) ? "A" + LESSON_POS[l].k : LESSON_POS[l].u + "." + LESSON_POS[l].k;
const lessonLabel = l => lessonNum(l) + " · " + LESSON_TITLE[l];

// Nom arabe de chaque lettre, lu par la voix quand aucun enregistrement n'existe encore
const NAME_AR = Object.fromEntries(LETTERS.map(l => [l.id, l.nameAr]));

const ITEMS = [...LETTERS, ...WORDS];
const itemsOf = l => ITEMS.filter(it => it.l === l);


const BY_ID = Object.fromEntries(ITEMS.map(it => [it.id, it]));

// Réglages de rythme
const GOALS = { 5: 15, 10: 30, 15: 45 }; // objectif en minutes -> nombre maximal de révisions par séance
const NEW_LETTERS = 2;                   // lettres nouvelles par jour
const NEW_WORDS = 6;                     // mots nouveaux par jour

