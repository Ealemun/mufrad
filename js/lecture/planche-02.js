"use strict";
/* Mufrad — Lire l'arabe, planche 2 : les lettres avec un sukūn.
   Elle suit la leçon 10 d'al-Qāʿida an-Nūrāniyya (« السُّكُون »), PDF fourni par le responsable, page 18 du livre :
   chaque lettre est lue après une hamza qui porte la fatḥa, puis la kasra, puis la ḍamma (أَبْ إِبْ أُبْ).
   C'est aussi la manière dont on fait entendre le point de sortie d'une lettre (makhraj).
   La page du livre va de ب à ظ, dans l'ordre de l'alphabet : 16 lettres, vérifiées une à une sur la page 18 du livre (page 19 du PDF).
   Aucune lettre n'est ajoutée hors de la page. و et ي n'y sont pas : après une voyelle, elles s'allongent ou forment un son double,
   ce que le livre traite à part (leçon 8), et ce sera une autre planche. L'alif n'y est pas non plus : il ne porte pas de sukūn. */

PLANCHES.push({
  id: "pl2", lecon: 10, forme: "sakin", ar: "السُّكُون", fr: "Chaque lettre sans voyelle, après une hamza",
  lettres: ["ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ"],
  signes: ["a", "i", "u"], source: "D'après al-Qāʿida an-Nūrāniyya, leçon 10.",
  // Le signe, puis la même lettre avec une voyelle et avec un sukūn, pour entendre la différence
  intro: [
    { nom: "سُكون", fr: "Un petit rond au-dessus de la lettre. Elle n'a pas de voyelle, on s'arrête dessus.", ids: ["sk-l7-a", "sk-l7-i", "sk-l7-u"], on: "sk-l7-a" },
    { nom: "", fr: "Avec une voyelle, la lettre s'ouvre sur la suivante. Avec un sukūn, elle ferme la syllabe.", ids: ["sy-l7-a", "sk-l7-a"], on: "sk-l7-a" }
  ]
});
planchesInscrire();
