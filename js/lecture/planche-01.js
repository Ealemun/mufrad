"use strict";
/* Mufrad — Lire l'arabe, planche 1 : les lettres avec leurs trois voyelles brèves.
   Elle suit la leçon 4 d'al-Qāʿida an-Nūrāniyya (« الحروف المتحركة »), PDF fourni par le responsable, page 10 du livre :
   mêmes lettres, même ordre (de la gorge vers les lèvres), et pour chaque lettre fatḥa, puis kasra, puis ḍamma.
   La première ligne du livre est la hamza (أَ إِ أُ) : elle est rangée ici sous la lettre alif de l'application.
   Une planche = { id, ar (titre arabe), fr (sous-titre), lettres (caractères, dans l'ordre du livre), signes }.
   Un identifiant de planche ne change jamais : les syllabes en tirent le leur (voir js/lecture.js). */
PLANCHES.push({
  id: "pl1", ar: "الحُروفُ المُتَحَرِّكَة", fr: "Chaque lettre avec ses trois voyelles",
  lettres: ["ا", "ه", "ع", "ح", "غ", "خ", "ق", "ك", "ج", "ش", "ي", "ض", "ل", "ن", "ر", "ط", "د", "ت", "ص", "ز", "س", "ظ", "ذ", "ث", "ف", "و", "ب", "م"],
  signes: ["a", "i", "u"], source: "D'après al-Qāʿida an-Nūrāniyya, leçon 4."
});
planchesInscrire();
