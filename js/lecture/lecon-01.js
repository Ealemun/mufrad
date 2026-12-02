"use strict";
/* Mufrad — Lire l'arabe, leçon 1 : les trois voyelles brèves (fatḥa, kasra, ḍamma).
   Format : celui des leçons de grammaire (en-tête de js/grammaire/chapitre-01.js). Dans un exemple, une voyelle seule
   entre * * ressort en couleur (« ب*َ* ») ; les termes s'écrivent par leur {{id}} du glossaire (js/grammaire/glossaire.js).
   Transcriptions à la française pour un débutant : « ou » pour la ḍamma, « dj » pour le jīm, ʿ pour le ʿayn.
   Questions : choisir la bonne lecture d'une syllabe ou d'un mot, ou la syllabe qui se lit d'une certaine façon.
   Un identifiant de question ne change jamais et n'est jamais réutilisé. À relire par un enseignant. */
LECTURE.push({
  id: "r1", titre: "Les trois voyelles brèves", resume: "{{fatha}}, {{kasra}} et {{damma}} : lire ses premières syllabes",
  termes: ["haraka", "fatha", "kasra", "damma"],
  pages: [
    { titre: "Des lettres et de petits signes", blocs: [
      { p: "Vous connaissez les 28 lettres. Elles notent surtout les consonnes. Les voyelles brèves s'écrivent avec de *petits signes* posés au-dessus ou au-dessous de la lettre : les {{haraka:pl}}." },
      { p: "Dans le Coran, dans les livres pour apprendre et dans cette application, ces signes sont toujours écrits. Ailleurs, on les omet souvent : le lecteur habitué les devine. Pour apprendre, on commence avec." },
      { p: "Il y en a trois. Une lettre suivie de sa {{haraka}} se lit comme une syllabe, *de droite à gauche* comme toute l'écriture arabe." },
      { regle: "Une lettre et sa {{haraka}} forment une syllabe : [[بَ]] se lit « ba »." }
    ] },
    { titre: "La {{fatha}} : « a »", blocs: [
      { p: "Un petit trait penché *au-dessus* de la lettre. Elle se prononce « a »." },
      { ex: [
        ["ب*َ*", "« ba »", ""],
        ["ت*َ*", "« ta »", ""],
        ["م*َ*", "« ma »", ""],
        ["ك*َ*", "« ka »", ""]
      ] }
    ] },
    { titre: "La {{kasra}} : « i »", blocs: [
      { p: "Le même petit trait, mais *au-dessous* de la lettre. Elle se prononce « i »." },
      { ex: [
        ["ب*ِ*", "« bi »", ""],
        ["ت*ِ*", "« ti »", ""],
        ["م*ِ*", "« mi »", ""],
        ["س*ِ*", "« si »", ""]
      ] }
    ] },
    { titre: "La {{damma}} : « ou »", blocs: [
      { p: "Un tout petit wāw posé *au-dessus* de la lettre. Elle se prononce « ou », comme dans « genou ». Les livres la transcrivent souvent « u »." },
      { ex: [
        ["ب*ُ*", "« bou »", ""],
        ["ت*ُ*", "« tou »", ""],
        ["م*ُ*", "« mou »", ""],
        ["ن*ُ*", "« nou »", ""]
      ] },
      { regle: "Trait au-dessus : « a ». Trait au-dessous : « i ». Petit wāw au-dessus : « ou »." }
    ] },
    { titre: "Lire un mot entier", blocs: [
      { p: "Un mot se lit syllabe par syllabe, de droite à gauche. Quand chaque lettre porte sa {{haraka}}, il n'y a rien à deviner." },
      { ex: [
        ["كَتَبَ", "« ka-ta-ba » : il a écrit", "trois {{fatha:pl}}"],
        ["جَلَسَ", "« dja-la-sa » : il s'est assis", ""],
        ["كُتِبَ", "« kou-ti-ba » : il a été écrit", "une {{damma}}, une {{kasra}}, une {{fatha}}"],
        ["عَلِمَ", "« ʿa-li-ma » : il a su", ""]
      ] },
      { p: "Remarquez [[كَتَبَ]] et [[كُتِبَ]] : les mêmes lettres, d'autres {{haraka:pl}}, un autre sens. C'est pour cela qu'on apprend à bien les lire." }
    ] }
  ],
  questions: [
    { id: "r1-01", q: "Comment se lit cette syllabe ?", ar: "بَ", choix: ["ba", "bi", "bou"], bon: 0,
      pourquoi: "Le petit trait au-dessus de la lettre est une {{fatha}} : « a »." },
    { id: "r1-02", q: "Comment se lit cette syllabe ?", ar: "سِ", choix: ["si", "sa", "sou"], bon: 0,
      pourquoi: "Le petit trait au-dessous de la lettre est une {{kasra}} : « i »." },
    { id: "r1-03", q: "Comment se lit cette syllabe ?", ar: "نُ", choix: ["nou", "na", "ni"], bon: 0,
      pourquoi: "Le petit wāw au-dessus de la lettre est une {{damma}} : « ou »." },
    { id: "r1-04", q: "Comment se lit cette syllabe ?", ar: "مِ", choix: ["mi", "ma", "mou"], bon: 0,
      pourquoi: "Un trait au-dessous : c'est une {{kasra}}, « i »." },
    { id: "r1-05", q: "Comment se lit cette syllabe ?", ar: "تَ", choix: ["ta", "ti", "tou"], bon: 0,
      pourquoi: "Un trait au-dessus : c'est une {{fatha}}, « a »." },
    { id: "r1-06", q: "Laquelle de ces syllabes se lit « kou » ?", arChoix: true, choix: ["كُ", "كَ", "كِ"], bon: 0,
      pourquoi: "« ou » s'écrit avec la {{damma}}, le petit wāw au-dessus : [[كُ]]." },
    { id: "r1-07", q: "Laquelle de ces syllabes se lit « fi » ?", arChoix: true, choix: ["فِ", "فَ", "فُ"], bon: 0,
      pourquoi: "« i » s'écrit avec la {{kasra}}, sous la lettre : [[فِ]]." },
    { id: "r1-08", q: "Quelle {{haraka}} porte cette lettre ?", ar: "دُ", choix: ["{{damma}}", "{{fatha}}", "{{kasra}}"], bon: 0,
      pourquoi: "Le petit wāw au-dessus est une {{damma}} : [[دُ]] se lit « dou »." },
    { id: "r1-09", q: "Comment se lit ce mot ?", ar: "كَتَبَ", choix: ["ka-ta-ba", "ki-ti-bi", "kou-tou-bou"], bon: 0,
      pourquoi: "Trois {{fatha:pl}}, donc trois « a » : « ka-ta-ba », il a écrit." },
    { id: "r1-10", q: "Comment se lit ce mot ?", ar: "كُتِبَ", choix: ["kou-ti-ba", "ka-ta-ba", "ki-tou-bi"], bon: 0,
      pourquoi: "{{damma}} sur le kāf, {{kasra}} sous le tāʾ, {{fatha}} sur le bāʾ : « kou-ti-ba », il a été écrit." }
  ]
});
