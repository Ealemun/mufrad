"use strict";
/* Mufrad — Lire l'arabe : la liste des leçons d'al-Qāʿida an-Nūrāniyya, dans l'ordre du livre (PDF fourni par le responsable).
   Chaque titre a été relevé sur le bandeau rouge de sa leçon, page sous les yeux, puis entièrement vocalisé.
   page : numéro imprimé en bas de la page du livre (le PDF a une page de plus : page 10 du livre = page 11 du PDF).
   La page « Lire l'arabe » (#lire) montre toutes ces leçons ; celles qui n'ont pas encore de planche sont « à venir ».
   Une planche se rattache à sa leçon par son champ « lecon » (js/lecture/planche-NN.js). */
const LECONS_LIVRE = [
  { n: 1, ar: "حُروفُ الهِجاءِ المُفْرَدَة", page: 6 },
  { n: 2, ar: "حُروفُ الهِجاءِ المُرَكَّبَة", page: 7 },
  { n: 3, ar: "الحُروفُ المُقَطَّعَة", page: 9 },
  { n: 4, ar: "الحُروفُ المُتَحَرِّكَة", page: 10 },
  { n: 5, ar: "الحُروفُ المُنَوَّنَة", page: 11 },
  { n: 6, ar: "تَدْريباتٌ عَلى الحَرَكاتِ وَالتَّنْوين", page: 12 },
  { n: 7, ar: "الأَلِفُ الصَّغيرَةُ وَالياءُ الصَّغيرَةُ وَالواوُ الصَّغيرَة", page: 13 },
  { n: 8, ar: "حُروفُ المَدِّ وَاللّين", page: 14 },
  { n: 9, ar: "تَدْريباتٌ عَلى التَّنْوينِ وَأَحْرُفِ المَدِّ الثَّلاثَةِ وَحَرْفَيِ اللّين", page: 16 },
  { n: 10, ar: "السُّكون", page: 18 },
  { n: 11, ar: "تَدْريباتٌ عَلى السُّكون", page: 19 },
  { n: 12, ar: "الشَّدَّة", page: 22 },
  { n: 13, ar: "تَدْريباتٌ عَلى الشَّدَّة", page: 23 },
  { n: 14, ar: "تَدْريباتٌ عَلى الشَّدَّةِ وَالسُّكون", page: 25 },
  { n: 15, ar: "تَدْريباتٌ عَلى الشَّدَّتَيْنِ في كَلِمَة", page: 25 },
  { n: 16, ar: "تَدْريباتٌ عَلى الشَّدَّةِ وَالسُّكونِ مَعَ المَدّ", page: 26 },
  { n: 17, ar: "تَدْريباتٌ عَلى ما سَبَق", page: 26, dernier: true }   // le livre l'appelle « الدَّرْسُ الأَخيرُ »
];
