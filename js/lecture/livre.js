"use strict";
/* Mufrad — Lire l'arabe : la liste des leçons d'al-Qāʿida an-Nūrāniyya, dans l'ordre du livre (PDF fourni par le responsable).
   Chaque titre a été relevé sur le bandeau rouge de sa leçon, page sous les yeux, puis entièrement vocalisé.
   fr : ce que la leçon fait travailler, en français simple, sans terme technique (le titre arabe reste le titre).
   page : numéro imprimé en bas de la page du livre (le PDF a une page de plus : page 10 du livre = page 11 du PDF).
   La page « Lire l'arabe » (#lire) montre toutes ces leçons ; celles qui n'ont pas encore de planche sont « à venir ».
   Une planche se rattache à sa leçon par son champ « lecon » (js/lecture/planche-NN.js). */
const LECONS_LIVRE = [
  { n: 1, ar: "حُروفُ الهِجاءِ المُفْرَدَة", fr: "Les lettres seules", page: 6 },
  { n: 2, ar: "حُروفُ الهِجاءِ المُرَكَّبَة", fr: "Les lettres attachées entre elles", page: 7 },
  { n: 3, ar: "الحُروفُ المُقَطَّعَة", fr: "Les lettres lues une à une, au début de certaines sourates", page: 9 },
  { n: 4, ar: "الحُروفُ المُتَحَرِّكَة", fr: "Les trois voyelles brèves", page: 10 },
  { n: 5, ar: "الحُروفُ المُنَوَّنَة", fr: "Les voyelles doublées en fin de mot", page: 11 },
  { n: 6, ar: "تَدْريباتٌ عَلى الحَرَكاتِ وَالتَّنْوين", fr: "Lecture : voyelles et voyelles doublées", page: 12 },
  { n: 7, ar: "الأَلِفُ الصَّغيرَةُ وَالياءُ الصَّغيرَةُ وَالواوُ الصَّغيرَة", fr: "Les petites lettres qui allongent le son", page: 13 },
  { n: 8, ar: "حُروفُ المَدِّ وَاللّين", fr: "Les voyelles longues", page: 14 },
  { n: 9, ar: "تَدْريباتٌ عَلى التَّنْوينِ وَأَحْرُفِ المَدِّ الثَّلاثَةِ وَحَرْفَيِ اللّين", fr: "Lecture : voyelles doublées et voyelles longues", page: 16 },
  { n: 10, ar: "السُّكون", fr: "La lettre sans voyelle", page: 18 },
  { n: 11, ar: "تَدْريباتٌ عَلى السُّكون", fr: "Lecture : lettres sans voyelle", page: 19 },
  { n: 12, ar: "الشَّدَّة", fr: "La lettre doublée", page: 22 },
  { n: 13, ar: "تَدْريباتٌ عَلى الشَّدَّة", fr: "Lecture : lettres doublées", page: 23 },
  { n: 14, ar: "تَدْريباتٌ عَلى الشَّدَّةِ وَالسُّكون", fr: "Lecture : lettres doublées et sans voyelle", page: 25 },
  { n: 15, ar: "تَدْريباتٌ عَلى الشَّدَّتَيْنِ في كَلِمَة", fr: "Lecture : deux lettres doublées dans un mot", page: 25 },
  { n: 16, ar: "تَدْريباتٌ عَلى الشَّدَّةِ وَالسُّكونِ مَعَ المَدّ", fr: "Lecture : lettres doublées, sans voyelle et voyelles longues", page: 26 },
  { n: 17, ar: "تَدْريباتٌ عَلى ما سَبَق", fr: "Lecture : tout ce qui précède", page: 26, dernier: true }   // le livre l'appelle « الدَّرْسُ الأَخيرُ »
];
