"use strict";
/* Mufrad — Lire l'arabe, planche 1 : les lettres avec leurs trois voyelles brèves.
   Elle suit la leçon 4 d'al-Qāʿida an-Nūrāniyya (« الحروف المتحركة »), PDF fourni par le responsable, page 10 du livre :
   mêmes lettres, même ordre (de la gorge vers les lèvres), et pour chaque lettre fatḥa, puis kasra, puis ḍamma.
   La première ligne du livre est la hamza (أَ إِ أُ) : elle est rangée ici sous la lettre alif de l'application.
   Ordre vérifié lettre à lettre sur la page 10 du livre (page 11 du PDF) : ... ط د ت ص س ز ظ ذ ث ف و ب م.
   Les lettres se suivent par endroit de sortie (makhraj) : « groupes » donne, dans l'ordre, l'identifiant du makhraj
   (js/makharij.js) et le nombre de lettres qui en sortent. L'écran en montre le nom arabe au-dessus de chaque groupe.
   Les makhārij au même nom (le bout de la langue : ن ر ط د ت ص س ز ظ ذ ث) forment un seul groupe.
   intro : les écrans d'explication montrés avant la planche (voir js/lecture.js, viewPlancheIntro), un par signe.
   Une planche = { id, lecon (numéro dans le livre), ar (titre arabe), fr (sous-titre), lettres (caractères, dans l'ordre du livre), groupes, signes }.
   Un identifiant de planche ne change jamais : les syllabes en tirent le leur (voir js/lecture.js). */
PLANCHES.push({
  id: "pl1", lecon: 4, ar: "الحُروفُ المُتَحَرِّكَة", fr: "Chaque lettre avec ses trois voyelles",
  lettres: ["ا", "ه", "ع", "ح", "غ", "خ", "ق", "ك", "ج", "ش", "ي", "ض", "ل", "ن", "ر", "ط", "د", "ت", "ص", "س", "ز", "ظ", "ذ", "ث", "ف", "و", "ب", "م"],
  groupes: [["halq-aqsa", 2], ["halq-wasat", 2], ["halq-adna", 2], ["lisan-qaf", 2], ["lisan-wasat", 3], ["lisan-hafa", 1], ["lisan-lam", 1],
    ["lisan-nun", 11], ["shafa-fa", 1], ["shafatan", 3]],
  signes: ["a", "i", "u"], source: "D'après al-Qāʿida an-Nūrāniyya, leçon 4.",
  // La même lettre (ب) avec ses trois voyelles sur chaque écran : celle qu'on présente est entourée
  intro: [
    { nom: "فَتْحَة", fr: "Un petit trait au-dessus de la lettre. La bouche s'ouvre.", ids: ["sy-l7-a", "sy-l7-i", "sy-l7-u"], on: "sy-l7-a" },
    { nom: "كَسْرَة", fr: "Le même trait, mais sous la lettre. La mâchoire descend.", ids: ["sy-l7-a", "sy-l7-i", "sy-l7-u"], on: "sy-l7-i" },
    { nom: "ضَمَّة", fr: "Un tout petit و au-dessus de la lettre. Les lèvres s'arrondissent.", ids: ["sy-l7-a", "sy-l7-i", "sy-l7-u"], on: "sy-l7-u" }
  ]
});
planchesInscrire();
