"use strict";
/* Mufrad — Lire l'arabe, planche 2 : les lettres avec un sukūn.
   Elle suit la leçon 10 d'al-Qāʿida an-Nūrāniyya (« السُّكُون »), PDF fourni par le responsable, page 18 du livre :
   chaque lettre est lue après une hamza qui porte la fatḥa, puis la kasra, puis la ḍamma (أَبْ إِبْ أُبْ).
   C'est aussi la manière dont on fait entendre le point de sortie d'une lettre (makhraj).
   La page du livre va de ب à ظ, dans l'ordre de l'alphabet (16 lettres, vérifiées une à une sur la page).
   Les lettres suivantes (ع غ ف ق ك ل م ن ه) sont ajoutées ici sur le même modèle : elles ne figurent pas sur cette page.
   و et ي n'y sont pas : après une voyelle, elles s'allongent ou forment un son double, ce que le livre traite à part (leçon 8).
   L'alif n'y est pas non plus : il ne porte pas de sukūn. */
PLANCHES.push({
  id: "pl2", forme: "sakin", ar: "السُّكُون", fr: "Chaque lettre sans voyelle, après une hamza",
  lettres: ["ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه"],
  signes: ["a", "i", "u"], source: "D'après al-Qāʿida an-Nūrāniyya, leçon 10 (de ب à ظ)."
});
planchesInscrire();
