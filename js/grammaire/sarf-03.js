"use strict";
/* Mufrad — ṣarf, chapitre 3 : le verbe et ses formes (ṣarf al-fiʿl).
   Source : Shifaa, « Les cours de Shifaa » (Sarf), pages du PDF 27 à 35 (livre 25 à 33) et la synthèse p. 36 à 41
   (fiches par forme, règle du أمر p. 38). La conjugaison complète viendra plus tard : ici, seulement de quoi
   reconnaître un verbe, son temps et sa forme.
   Explications rédigées pour Mufrad, exemples pris dans le vocabulaire du cours. À relire par un enseignant. */
GLOSSAIRE.push(
  { id: "sigha", groupe: "sarf", ar: "صيغَة", pl: "صِيَغ", genre: "f", fr: "forme du verbe", frPl: "formes du verbe", def: "La forme que prend un verbe selon ce qu'il exprime. Le verbe a trois {{sigha:pl}} de base : le {{madi}}, le {{mudari}} et l'{{amr}}." },
  { id: "amr", groupe: "sarf", ar: "أَمْر", genre: "m", fr: "impératif", def: "Le verbe qui donne un ordre : اُدْخُلْ, « entre ! ». On le fabrique à partir du {{mudari}}." },
  { id: "lazim", groupe: "sarf", ar: "لازِم", genre: "m", fr: "intransitif", def: "Le verbe qui n'a pas de complément d'objet : نامَ, « il a dormi »." },
  { id: "mutaaddi", groupe: "sarf", ar: "مُتَعَدٍّ", genre: "m", fr: "transitif", def: "Le verbe qui a un complément d'objet, parfois plus : أَكَلَ الطَّعامَ, « il a mangé la nourriture »." },
  { id: "malum", groupe: "sarf", ar: "مَعْلوم", genre: "m", fr: "voix active", def: "Le verbe dont celui qui agit est nommé : كَتَبَ, « il a écrit ». Son nom complet est المَبْنِيُّ لِلْمَعْلومِ." },
  { id: "majhul", groupe: "sarf", ar: "مَجْهول", genre: "m", fr: "voix passive", def: "Le verbe dont celui qui agit n'est pas nommé : كُتِبَ, « il a été écrit ». Son nom complet est المَبْنِيُّ لِلْمَجْهولِ." }
);
GRAMMAIRE.push({
  n: 103,
  domaine: "sarf",
  titre: "Le verbe et ses formes",
  ar: "صَرْفُ الفِعْلِ",
  conseil: "Conseillé après l'unité 8",
  relu: false,
  lecons: [
    {
      id: "s3a", titre: "{{madi}}, {{mudari}}, {{amr}}", resume: "Reconnaître le temps d'un verbe à sa forme",
      pages: [
        { titre: "Trois {{sigha:pl}} pour un verbe", blocs: [
          { p: "Un verbe a trois {{sigha:pl}} de base : le {{madi}}, le {{mudari}} et l'{{amr}}." },
          { ex: [
            ["دَرَسَ", "Le {{madi}} : l'action est faite.", "« il a étudié »"],
            ["يَدْرُسُ", "Le {{mudari}} : l'action se fait ou se fera.", "« il étudie »"],
            ["اُدْرُسْ", "L'{{amr}} : on demande de faire l'action.", "« étudie ! »"]
          ] },
          { p: "On cite toujours un verbe au {{madi}}, avec « il » : [[دَرَسَ]], [[كَتَبَ]], [[ذَهَبَ]]. C'est la forme la plus courte. Le plus souvent, elle se termine par une {{fatha}}." },
          { regle: "Le {{madi}} avec « il » est la forme de dictionnaire du verbe.\nOn part toujours de lui." }
        ] },
        { titre: "La lettre du {{mudari}}", blocs: [
          { p: "Le {{mudari}} commence toujours par une lettre ajoutée devant le verbe. Elle indique *qui fait l'action*. Il y en a quatre : [[أَ]], [[نَـ]], [[يَـ]] et [[تَـ]]." },
          { ex: [
            ["*أَ*دْرُسُ", "« j'étudie »", "[[أَ]] : je"],
            ["*نَ*دْرُسُ", "« nous étudions »", "[[نَـ]] : nous"],
            ["*يَ*دْرُسُ", "« il étudie »", "[[يَـ]] : il"],
            ["*تَ*دْرُسُ", "« tu étudies » ou « elle étudie »", "[[تَـ]] : tu, ou elle"]
          ] },
          { p: "Vous les avez déjà rencontrées dans les unités : [[أُريدُ]] « je veux », [[تُريدُ]] « tu veux », [[يَسْكُنُ]] « il habite »." },
          { p: "Un {{madi}} peut aussi commencer par l'une de ces lettres. Dans [[أَكَلَ]] « il a mangé » ou [[نَظَرَ]] « il a regardé », le [[أ]] et le [[ن]] font partie du {{jidhr}}. Regardez la fin. [[أَكَلَ]] finit par une {{fatha}}, [[يَأْكُلُ]] par une {{damma}}." }
        ] },
        { titre: "[[يَـ]] ou [[يُـ]] ?", blocs: [
          { p: "La lettre du {{mudari}} porte le plus souvent une {{fatha}}. Quand le {{madi}} a *une seule lettre ajoutée*, elle prend une {{damma}}." },
          { ex: [
            ["يَدْرُسُ", "de [[دَرَسَ]], sans lettre ajoutée", "{{fatha}}"],
            ["يُدَرِّسُ", "de [[دَرَّسَ]], « enseigner » : une lettre ajoutée", "{{damma}}"],
            ["يُشاهِدُ", "de [[شاهَدَ]], « regarder » : une lettre ajoutée", "{{damma}}"],
            ["يُريدُ", "de [[أَرادَ]], « vouloir » : une lettre ajoutée", "{{damma}}"],
            ["يَنْتَظِرُ", "de [[اِنْتَظَرَ]], « attendre » : deux lettres ajoutées", "{{fatha}}"]
          ] },
          { regle: "Un {{mudari}} en [[يُـ]] vient d'un {{madi}} qui a une seule lettre ajoutée." }
        ] },
        { titre: "Fabriquer l'{{amr}}", blocs: [
          { p: "L'{{amr}} se fabrique à partir du {{mudari}}, en trois étapes." },
          { ex: [
            ["يَدْخُلُ", "On part du {{mudari}}.", "« il entre »"],
            ["دْخُلُ", "1. On enlève la lettre du {{mudari}}.", ""],
            ["دْخُل*ْ*", "2. On remplace la voyelle de la dernière lettre par un {{sukun}}.", ""],
            ["*اُ*دْخُلْ", "3. Le mot commence par un {{sukun}} : on ajoute une hamza devant.", "« entre ! »"]
          ] },
          { p: "L'étape 3 est nécessaire, car *un mot arabe ne commence jamais par un {{sukun}}*. La hamza ajoutée prend une {{damma}} si la troisième lettre en porte une, sinon une {{kasra}}." },
          { ex: [
            ["يَكْتُبُ ← اُكْتُبْ", "« écris ! »", "[[ت]] porte une {{damma}} : [[اُ]]"],
            ["يَجْلِسُ ← اِجْلِسْ", "« assieds-toi ! »", "[[ل]] porte une {{kasra}} : [[اِ]]"],
            ["يَشْرَبُ ← اِشْرَبْ", "« bois ! »", "[[ر]] porte une {{fatha}} : [[اِ]]"]
          ] },
          { p: "Si le mot ne commence pas par un {{sukun}}, on n'ajoute rien. C'est le cas de [[تَفَضَّلْ]], que vous connaissez. Sans son [[يَـ]], [[يَتَفَضَّلُ]] commence déjà par une voyelle." },
          { regle: "{{amr}} = {{mudari}} sans sa première lettre, avec un {{sukun}} à la fin, et une hamza devant s'il commence par un {{sukun}}." },
          { p: "Pour quelques verbes, comme [[نامَ]] ou [[أَكَلَ]], la recette change un peu." }
        ] }
      ],
      questions: [
        { id: "s3a-1", q: "À quelle {{sigha}} est ce verbe ?", ar: "نَظَرَ", fr: "il a regardé", choix: ["Au {{madi}}", "Au {{mudari}}", "À l'{{amr}}"], bon: 0,
          pourquoi: "Le [[ن]] fait partie du {{jidhr}} formé par [[ن ظ ر]], et le mot finit par une {{fatha}}. Son {{mudari}} est [[يَنْظُرُ]]." },
        { id: "s3a-2", q: "À quelle {{sigha}} est ce verbe ?", ar: "تُريدُ", fr: "tu veux", choix: ["Au {{mudari}}", "Au {{madi}}", "À l'{{amr}}"], bon: 0,
          pourquoi: "Le [[تُـ]] du début est la lettre du {{mudari}}, ici pour « tu ». Le {{madi}} est [[أَرادَ]]." },
        { id: "s3a-3", q: "À quelle {{sigha}} est ce verbe ?", ar: "اُدْخُلْ", fr: "entre !", choix: ["À l'{{amr}}", "Au {{mudari}}", "Au {{madi}}"], bon: 0,
          pourquoi: "Une hamza au début et un {{sukun}} à la fin montrent l'{{amr}}, fabriqué à partir de [[يَدْخُلُ]]." },
        { id: "s3a-4", q: "Qui fait l'action ?", ar: "نَدْرُسُ", choix: ["Nous", "Je", "Il", "Tu"], bon: 0,
          pourquoi: "La lettre du {{mudari}} est [[نَـ]] : « nous étudions »." },
        { id: "s3a-5", q: "Lequel de ces verbes est au {{mudari}} ?", arChoix: true, choix: ["يَكْتُبُ", "كَتَبَ", "اُكْتُبْ", "أَكَلَ"], bon: 0,
          pourquoi: "[[يَكْتُبُ]] commence par [[يَـ]] et finit par une {{damma}}. Le [[أ]] de [[أَكَلَ]] fait partie du {{jidhr}}, et ce verbe est un {{madi}}." },
        { id: "s3a-6", q: "Quel est l'{{amr}} de [[يَجْلِسُ]] ?", arChoix: true, choix: ["اِجْلِسْ", "اُجْلُسْ", "جَلِسْ", "يَجْلِسْ"], bon: 0,
          pourquoi: "On enlève [[يَـ]], on met un {{sukun}} à la fin, ce qui donne [[جْلِسْ]]. Il commence par un {{sukun}}, donc on ajoute une hamza. Le [[ل]] porte une {{kasra}}, donc [[اِ]]." },
        { id: "s3a-7", q: "Pourquoi [[يُدَرِّسُ]] commence-t-il par [[يُـ]] et non par [[يَـ]] ?", choix: ["Son {{madi}} [[دَرَّسَ]] a une seule lettre ajoutée", "Son {{madi}} [[دَرَّسَ]] n'a aucune lettre ajoutée", "Son {{madi}} [[دَرَّسَ]] a deux lettres ajoutées", "Son {{jidhr}} commence par la lettre [[د]]"], bon: 0,
          pourquoi: "Quand le {{madi}} a une seule lettre ajoutée, le {{mudari}} commence par une {{damma}}. Ici, la lettre ajoutée est le second [[ر]]." },
        { id: "s3a-8", q: "Quel est l'{{amr}} de [[يَتَفَضَّلُ]] ?", arChoix: true, choix: ["تَفَضَّلْ", "اِتَفَضَّلْ", "تَفَضَّلَ", "يَتَفَضَّلْ"], bon: 0,
          pourquoi: "Sans [[يَـ]], le mot commence par [[تَ]], qui porte une voyelle, donc pas besoin de hamza. On met le {{sukun}} à la fin, ce qui donne [[تَفَضَّلْ]]." }
      ]
    },
    {
      id: "s3b", titre: "Verbe {{mujarrad}} et verbe {{mazid}}", resume: "Les dix formes du verbe et l'idée que chacune ajoute",
      pages: [
        { titre: "Des lettres ajoutées au {{jidhr}}", blocs: [
          { p: "Prenez le {{madi}} avec « il ». S'il n'a que les lettres de son {{jidhr}}, il est {{mujarrad}}. S'il a des lettres en plus, il est {{mazid}}." },
          { racine: ["u7-27", "u8-14"] },
          { p: "[[دَرَسَ]] « étudier » n'a que les trois lettres de son {{jidhr}}, il est {{mujarrad}}. [[دَرَّسَ]] « enseigner » redouble le [[ر]]. Il a donc une lettre ajoutée et il est {{mazid}}. Le signe [[ـّ]] compte pour une lettre." },
          { racine: ["u7-16", "u6-31"] },
          { p: "De même, [[نَظَرَ]] « regarder » est {{mujarrad}}. [[اِنْتَظَرَ]] « attendre » ajoute deux lettres, la hamza du début et le [[ت]]." },
          { famille: "د ر س" },
          { regle: "Le verbe {{thulathi}} {{mujarrad}} a trois lettres.\nLe {{mazid}} en ajoute une, deux ou trois." }
        ] },
        { titre: "Dix {{wazn:pl}}", blocs: [
          { p: "On range les verbes {{thulathi}} en quatre groupes, selon le nombre de lettres ajoutées. Chaque groupe a ses {{wazn:pl}}, écrits avec [[ف ع ل]]." },
          { ex: [
            ["فَعَلَ", "{{mujarrad}} : aucune lettre ajoutée", "1 {{wazn}}"],
            ["أَفْعَلَ · فَعَّلَ · فاعَلَ", "{{mazid}} d'une lettre", "3 {{wazn:pl}}"],
            ["تَفاعَلَ · تَفَعَّلَ · اِفْتَعَلَ · اِنْفَعَلَ · اِفْعَلَّ", "{{mazid}} de deux lettres", "5 {{wazn:pl}}"],
            ["اِسْتَفْعَلَ", "{{mazid}} de trois lettres", "1 {{wazn}}"]
          ] },
          { p: "En français, on numérote souvent ces formes de I à X, dans un ordre un peu différent. Pour chacune, on voit son {{madi}}, son {{mudari}} et, quand il existe, un verbe du cours." },
          { formes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }
        ] },
        { titre: "L'idée ajoutée", blocs: [
          { p: "Chaque {{wazn}} {{mazid}} ajoute une idée au sens du {{jidhr}}. La forme {{mujarrad}} n'en ajoute aucune." },
          { ex: [
            ["أَفْعَلَ", "Faire faire l'action.", "IV"],
            ["فَعَّلَ", "L'action faite avec intensité.", "II"],
            ["فاعَلَ", "L'action faite avec quelqu'un, l'un envers l'autre.", "III"],
            ["تَفاعَلَ", "Forme réfléchie de [[فاعَلَ]] : action mutuelle.", "VI"],
            ["تَفَعَّلَ", "Forme réfléchie de [[فَعَّلَ]].", "V"],
            ["اِفْتَعَلَ", "Forme réfléchie de [[فَعَلَ]], avec une idée d'effort.", "VIII"],
            ["اِنْفَعَلَ", "L'action subie.", "VII"],
            ["اِفْعَلَّ", "Les couleurs et les défauts.", "IX"],
            ["اِسْتَفْعَلَ", "Une action liée à une demande.", "X"]
          ] },
          { p: "Ce sens reste une *tendance*, et on apprend toujours le sens de chaque verbe. Elle se voit bien dans [[فَضَّلَ]] « préférer » et sa forme réfléchie [[تَفَضَّلَ]], qui sert à inviter : « je t'en prie »." }
        ] },
        { titre: "Du {{madi}} au {{mudari}}", blocs: [
          { p: "Le tableau donne le {{mudari}} des formes les plus courantes." },
          { ex: [
            ["فَعَلَ ← يَفْعُلُ، يَفْعِلُ، يَفْعَلُ", "Forme {{mujarrad}} : la voyelle du [[ع]] change d'un verbe à l'autre.", "[[يَدْرُسُ]] · [[يَجْلِسُ]] · [[يَشْرَبُ]]"],
            ["أَفْعَلَ ← يُفْعِلُ", "Le [[أَ]] du {{madi}} disparaît.", "[[أَرادَ]] ← [[يُريدُ]]"],
            ["فَعَّلَ ← يُفَعِّلُ", "", "[[دَرَّسَ]] ← [[يُدَرِّسُ]]"],
            ["فاعَلَ ← يُفاعِلُ", "", "[[شاهَدَ]] ← [[يُشاهِدُ]]"],
            ["اِفْتَعَلَ ← يَفْتَعِلُ", "La hamza du début disparaît.", "[[اِنْتَظَرَ]] ← [[يَنْتَظِرُ]]"],
            ["اِسْتَفْعَلَ ← يَسْتَفْعِلُ", "", "[[اِسْتَيْقَظَ]] ← [[يَسْتَيْقِظُ]]"]
          ] },
          { regle: "Forme {{mujarrad}} : la voyelle du [[ع]] au {{mudari}} s'apprend avec chaque verbe.\nFormes à une lettre ajoutée : le {{mudari}} commence par [[يُـ]]." }
        ] },
        { titre: "Les trois {{sigha:pl}} : 0 ou 1 lettre ajoutée", blocs: [
          { p: "Chaque {{wazn}} a son {{mudari}} et son {{amr}}, qu'on fabrique avec les règles de la leçon précédente. Les lettres ajoutées au {{madi}} sont en couleur." },
          { ex: [
            ["فَعَلَ", "{{mudari}} : [[يَفْعُلُ، يَفْعِلُ، يَفْعَلُ]]", "{{amr}} : [[اُفْعُلْ، اِفْعِلْ، اِفْعَلْ]] · forme I"],
            ["*أَ*فْعَلَ", "{{mudari}} : [[يُفْعِلُ]]", "{{amr}} : [[أَفْعِلْ]] · forme IV"],
            ["فَ*عَّ*لَ", "{{mudari}} : [[يُفَعِّلُ]]", "{{amr}} : [[فَعِّلْ]] · forme II"],
            ["فَ*ا*عَلَ", "{{mudari}} : [[يُفاعِلُ]]", "{{amr}} : [[فاعِلْ]] · forme III"]
          ] },
          { p: "L'{{amr}} de [[أَفْعَلَ]] reprend la hamza du {{madi}}, avec sa {{fatha}} : [[أَفْعِلْ]]. Pour [[فَعَّلَ]] et [[فاعَلَ]], le mot commence déjà par une voyelle, on n'ajoute rien." }
        ] },
        { titre: "Les trois {{sigha:pl}} : 2 ou 3 lettres ajoutées", blocs: [
          { ex: [
            ["*تَ*فَ*ا*عَلَ", "{{mudari}} : [[يَتَفاعَلُ]]", "{{amr}} : [[تَفاعَلْ]] · forme VI"],
            ["*تَ*فَ*عَّ*لَ", "{{mudari}} : [[يَتَفَعَّلُ]]", "{{amr}} : [[تَفَعَّلْ]] · forme V"],
            ["*اِ*فْ*تَ*عَلَ", "{{mudari}} : [[يَفْتَعِلُ]]", "{{amr}} : [[اِفْتَعِلْ]] · forme VIII"],
            ["*اِنْ*فَعَلَ", "{{mudari}} : [[يَنْفَعِلُ]]", "{{amr}} : [[اِنْفَعِلْ]] · forme VII"],
            ["*اِ*فْعَ*لَّ*", "{{mudari}} : [[يَفْعَلُّ]]", "{{amr}} : [[اِفْعَلَّ]] · forme IX"],
            ["*اِسْتَ*فْعَلَ", "{{mudari}} : [[يَسْتَفْعِلُ]]", "{{amr}} : [[اِسْتَفْعِلْ]] · forme X"]
          ] },
          { p: "L'{{amr}} de [[تَفاعَلَ]] et de [[تَفَعَّلَ]] commence par [[تَ]], qui porte une voyelle, donc sans hamza. Les autres commencent par un {{sukun}} et prennent une hamza avec une {{kasra}}." },
          { p: "[[اِفْعَلَّ]] finit par une lettre redoublée, qui ne prend pas de {{sukun}}. Son {{amr}} garde la {{fatha}} et ressemble au {{madi}}." },
          { regle: "Pour toutes les formes, l'{{amr}} se fabrique à partir du {{mudari}}." }
        ] },
        { titre: "Pour aller plus loin : le [[ت]] de [[اِفْتَعَلَ]]", blocs: [
          { p: "Dans [[اِفْتَعَلَ]], le [[ت]] ajouté suit la première lettre du {{jidhr}}. Après certaines lettres, il se prononce mal, et il change." },
          { ex: [
            ["اِصْ*طَ*بَرَ", "« patienter ». Le [[ت]] devient [[ط]].", "{{jidhr}} formé par [[ص ب ر]]"],
            ["اِ*دَّ*كَرَ", "« se souvenir ». Le [[ت]] devient [[د]].", "{{jidhr}} formé par [[ذ ك ر]]"],
            ["اِ*ثَّ*قَلَ", "« s'alourdir ». Le [[ت]] devient [[ث]].", "{{jidhr}} formé par [[ث ق ل]]"],
            ["اِ*تَّ*صَلَ", "« être relié ». Le [[و]] devient [[ت]].", "{{jidhr}} formé par [[و ص ل]]"]
          ] },
          { p: "Dans [[اِدَّكَرَ]], le [[ت]] devient [[د]], puis le [[ذ]] du {{jidhr}} se fond dans ce [[د]]. Il n'en reste qu'un, avec le signe [[ـّ]]. Dans [[اِثَّقَلَ]] et [[اِتَّصَلَ]] aussi, deux lettres pareilles se rejoignent sous un seul [[ـّ]]." },
          { p: "Le {{mudari}} garde le changement : [[يَصْطَبِرُ]], [[يَدَّكِرُ]], [[يَثَّقِلُ]], [[يَتَّصِلُ]]." },
          { regle: "Le [[ت]] de [[اِفْتَعَلَ]] change parfois pour s'accorder avec la première lettre du {{jidhr}}." }
        ] }
      ],
      questions: [
        { id: "s3b-1", q: "Ce verbe est-il {{mujarrad}} ou {{mazid}} ?", ar: "دَرَسَ", fr: "il a étudié", choix: ["{{mujarrad}} : il n'a que les trois lettres de son {{jidhr}}", "{{mazid}} : il a une lettre en plus de son {{jidhr}}", "{{mazid}} : il a deux lettres en plus de son {{jidhr}}", "{{mazid}} : il a trois lettres en plus de son {{jidhr}}"], bon: 0,
          pourquoi: "[[دَرَسَ]] n'a que les lettres de son {{jidhr}}, il est {{mujarrad}}. Son voisin [[دَرَّسَ]] est {{mazid}}." },
        { id: "s3b-2", q: "Quelle lettre est ajoutée dans [[دَرَّسَ]] ?", choix: ["Un second [[ر]], marqué par le signe [[ـّ]]", "Un [[ا]] après la première lettre", "Un [[أ]] au début", "Aucune : il est {{mujarrad}}"], bon: 0,
          pourquoi: "Le signe [[ـّ]] redouble le [[ر]]. Ce second [[ر]] est la lettre ajoutée, et [[دَرَّسَ]] suit [[فَعَّلَ]]." },
        { id: "s3b-3", q: "Combien de lettres ajoute ce {{wazn}} : [[اِسْتَفْعَلَ]] ?", choix: ["Trois", "Deux", "Une", "Quatre"], bon: 0,
          pourquoi: "La hamza, le [[س]] et le [[ت]] s'ajoutent à [[ف ع ل]]. C'est la seule forme de son groupe." },
        { id: "s3b-4", q: "Quelle idée ajoute ce {{wazn}} : [[اِسْتَفْعَلَ]] ?", choix: ["Une action liée à une demande", "Faire faire l'action", "L'action faite l'un envers l'autre", "Les couleurs et les défauts"], bon: 0,
          pourquoi: "[[اِسْتَفْعَلَ]] dit une « action liée à une demande ». Faire faire est l'idée de [[أَفْعَلَ]]." },
        { id: "s3b-5", q: "Quel {{wazn}} sert pour les couleurs et les défauts ?", arChoix: true, choix: ["اِفْعَلَّ", "اِنْفَعَلَ", "اِفْتَعَلَ", "تَفَعَّلَ"], bon: 0,
          pourquoi: "C'est [[اِفْعَلَّ]], avec le dernier [[ل]] redoublé. [[اِنْفَعَلَ]] exprime l'action subie." },
        { id: "s3b-6", q: "[[تَفَعَّلَ]] est la forme réfléchie de quel {{wazn}} ?", arChoix: true, choix: ["فَعَّلَ", "فاعَلَ", "فَعَلَ", "أَفْعَلَ"], bon: 0,
          pourquoi: "On ajoute [[تَ]] devant [[فَعَّلَ]], et [[فَضَّلَ]] donne ainsi [[تَفَضَّلَ]]. La forme réfléchie de [[فاعَلَ]] est [[تَفاعَلَ]]." },
        { id: "s3b-7", q: "Quel est le {{mudari}} de ce {{wazn}} : [[أَفْعَلَ]] ?", arChoix: true, choix: ["يُفْعِلُ", "يَفْعَلُ", "يُفَعِّلُ", "يَأَفْعَلُ"], bon: 0,
          pourquoi: "Une seule lettre ajoutée : le {{mudari}} commence par [[يُـ]], et le [[أَ]] disparaît. [[أَحَبَّ]] donne [[يُحِبُّ]]." },
        { id: "s3b-8", q: "Quel est l'{{amr}} de ce {{wazn}} : [[فاعَلَ]] ?", arChoix: true, choix: ["فاعِلْ", "فاعَلْ", "اِفاعِلْ", "يُفاعِلْ"], bon: 0,
          pourquoi: "On part du {{mudari}} [[يُفاعِلُ]]. Sans [[يُـ]], il commence par [[فا]], qui porte une voyelle, donc pas de hamza. Le {{sukun}} final donne [[فاعِلْ]]." },
        { id: "s3b-9", q: "Quel est l'{{amr}} de ce {{wazn}} : [[أَفْعَلَ]] ?", arChoix: true, choix: ["أَفْعِلْ", "اِفْعِلْ", "اُفْعُلْ", "يُفْعِلْ"], bon: 0,
          pourquoi: "L'{{amr}} de [[أَفْعَلَ]] reprend la hamza du {{madi}}, avec sa {{fatha}}. On obtient [[أَفْعِلْ]]." },
        { id: "s3b-10", q: "De quel {{wazn}} vient cet {{amr}} ?", ar: "تَفاعَلْ", arChoix: true, choix: ["تَفاعَلَ", "فاعَلَ", "تَفَعَّلَ", "اِفْتَعَلَ"], bon: 0,
          pourquoi: "Le [[تَ]] du début et le [[ا]] après le [[ف]] viennent de [[تَفاعَلَ]], dont le {{mudari}} est [[يَتَفاعَلُ]]. L'{{amr}} de [[فاعَلَ]] est [[فاعِلْ]]." },
        { id: "s3b-11", q: "Quel est le {{mudari}} de ce {{wazn}} : [[اِسْتَفْعَلَ]] ?", arChoix: true, choix: ["يَسْتَفْعِلُ", "يُسْتَفْعِلُ", "يَسْتَفْعَلُ", "يَاسْتَفْعِلُ"], bon: 0,
          pourquoi: "La hamza du début disparaît, la lettre du {{mudari}} prend une {{fatha}}, et l'avant-dernière lettre une {{kasra}} : [[يَسْتَفْعِلُ]]. L'{{amr}} est [[اِسْتَفْعِلْ]]." },
        { id: "s3b-12", q: "Dans [[اِصْطَبَرَ]], que devient le [[ت]] de [[اِفْتَعَلَ]] ?", choix: ["Il devient [[ط]]", "Il devient [[د]]", "Il devient [[ث]]", "Il devient [[ص]]"], bon: 0,
          pourquoi: "Les lettres [[ص ب ر]] forment le {{jidhr}}. Après le [[ص]], le [[ت]] devient [[ط]] : [[اِصْطَبَرَ]] au lieu de [[اِصْتَبَرَ]]." },
        { id: "s3b-13", q: "Quelles lettres forment le {{jidhr}} de [[اِتَّصَلَ]] ?", arChoix: true, choix: ["و ص ل", "ت ص ل", "ت ت ص", "ا ص ل"], bon: 0,
          pourquoi: "Le verbe vient de [[وَصَلَ]] « arriver ». Le [[و]] devient [[ت]] et se fond avec le [[ت]] ajouté : [[اِتَّصَلَ]]." },
        { id: "s3b-14", q: "Quel verbe donne le {{jidhr}} formé par [[ذ ك ر]] sur le {{wazn}} [[اِفْتَعَلَ]] ?", arChoix: true, choix: ["اِدَّكَرَ", "اِتَّكَرَ", "اِطَّكَرَ", "اِذْتَكَرَ"], bon: 0,
          pourquoi: "Le [[ت]] devient [[د]], puis le [[ذ]] se fond dans ce [[د]]. On écrit [[اِدَّكَرَ]], « se souvenir »." }
      ]
    },
    {
      id: "s3c", titre: "Reconnaître la forme d'un verbe", resume: "Retrouver le {{wazn}} d'un verbe du cours",
      pages: [
        { titre: "La méthode", blocs: [
          { p: "On cherche d'abord le {{jidhr}} du verbe, et tout le reste est ajouté. On compare ensuite au {{wazn}}, lettre par lettre." },
          { ex: [
            ["يُدَ*رِّ*سُ", "{{jidhr}} formé par [[د ر س]], avec le [[ر]] redoublé.", "[[يُفَعِّلُ]] : forme II"],
            ["يُش*ا*هِدُ", "{{jidhr}} formé par [[ش ه د]], avec un [[ا]] après la première lettre.", "[[يُفاعِلُ]] : forme III"],
            ["يَنْ*تَ*ظِرُ", "{{jidhr}} formé par [[ن ظ ر]], avec un [[ت]] après la première lettre.", "[[يَفْتَعِلُ]] : forme VIII"],
            ["يَ*سْتَ*يْقِظُ", "{{jidhr}} formé par [[ي ق ظ]], avec [[سْتَ]] devant.", "[[يَسْتَفْعِلُ]] : forme X"]
          ] },
          { p: "Au {{mudari}}, mettez d'abord de côté sa première lettre, [[يَـ]], [[تَـ]], [[أَ]] ou [[نَـ]]. Elle ne fait pas partie de la forme." }
        ] },
        { titre: "Les indices du {{mudari}}", blocs: [
          { p: "Le début du {{mudari}} donne souvent la réponse." },
          { ex: [
            ["يُـ", "Une {{damma}} : une seule lettre ajoutée.", "forme II, III ou IV"],
            ["يَتَـ", "Un [[تَـ]] après la lettre du {{mudari}}.", "forme V ou VI"],
            ["يَسْتَـ", "[[سْتَ]] après la lettre du {{mudari}}.", "forme X"]
          ] },
          { p: "Pour départager II, III et IV, regardez la première lettre du {{jidhr}}. En II, la lettre qui la suit est redoublée. En III, un [[ا]] la suit. En IV, elle porte un {{sukun}}." },
          { scheme: "يُفَعِّلُ" },
          { p: "Certaines lettres du {{jidhr}} ressemblent à des lettres ajoutées. [[يَسْكُنُ]] commence par [[يَسْ]], mais les lettres [[س ك ن]] forment son {{jidhr}}, et il est {{mujarrad}}. Dans [[يَنْتَظِرُ]], le [[ن]] fait partie du {{jidhr}} formé par [[ن ظ ر]], et le verbe suit [[يَفْتَعِلُ]]." },
          { scheme: "يَفْتَعِلُ" },
          { scheme: "يَسْتَفْعِلُ" },
          { regle: "Cherchez d'abord le {{jidhr}}.\nUne lettre du {{jidhr}} n'est jamais une lettre ajoutée, même si elle y ressemble." }
        ] }
      ],
      questions: [
        { id: "s3c-1", q: "De quelle forme est ce verbe ?", ar: "يُدَرِّسُ", fr: "il enseigne", choix: ["II, [[فَعَّلَ]]", "III, [[فاعَلَ]]", "IV, [[أَفْعَلَ]]", "I, [[فَعَلَ]]"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[د ر س]], et le [[ر]] est redoublé. Le verbe suit [[يُفَعِّلُ]], forme II. Son {{madi}} est [[دَرَّسَ]]." },
        { id: "s3c-2", q: "De quelle forme est ce verbe ?", ar: "يَنْتَظِرُ", fr: "il attend", choix: ["VIII, [[اِفْتَعَلَ]]", "VII, [[اِنْفَعَلَ]]", "X, [[اِسْتَفْعَلَ]]", "V, [[تَفَعَّلَ]]"], bon: 0,
          pourquoi: "Le [[ن]] fait partie du {{jidhr}} formé par [[ن ظ ر]]. La lettre ajoutée est le [[ت]] placé après lui. C'est [[يَفْتَعِلُ]], forme VIII." },
        { id: "s3c-3", q: "De quelle forme est ce verbe ?", ar: "يَسْتَيْقِظُ", fr: "il se réveille", choix: ["X, [[اِسْتَفْعَلَ]]", "VIII, [[اِفْتَعَلَ]]", "V, [[تَفَعَّلَ]]", "I, [[فَعَلَ]]"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ي ق ظ]], et [[سْتَ]] est placé devant. C'est [[يَسْتَفْعِلُ]], forme X." },
        { id: "s3c-4", q: "De quelle forme est ce verbe ?", ar: "يُشاهِدُ", fr: "il regarde", choix: ["III, [[فاعَلَ]]", "II, [[فَعَّلَ]]", "IV, [[أَفْعَلَ]]", "VI, [[تَفاعَلَ]]"], bon: 0,
          pourquoi: "[[يُـ]] annonce une seule lettre ajoutée. C'est le [[ا]] après le [[ش]], donc [[يُفاعِلُ]], forme III." },
        { id: "s3c-5", q: "De quelle forme est ce verbe ?", ar: "يَتَوَضَّأُ", fr: "il fait ses ablutions", choix: ["V, [[تَفَعَّلَ]]", "VI, [[تَفاعَلَ]]", "II, [[فَعَّلَ]]", "VIII, [[اِفْتَعَلَ]]"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[و ض ء]]. Un [[تَـ]] suit la lettre du {{mudari}}, et le [[ض]] est redoublé. C'est [[يَتَفَعَّلُ]], forme V." },
        { id: "s3c-6", q: "De quelle forme est ce verbe ?", ar: "أُريدُ", fr: "je veux", choix: ["IV, [[أَفْعَلَ]]", "I, [[فَعَلَ]]", "II, [[فَعَّلَ]]", "X, [[اِسْتَفْعَلَ]]"], bon: 0,
          pourquoi: "Ici [[أُ]] est la lettre du {{mudari}}, pour « je ». Sa {{damma}} annonce une seule lettre ajoutée. Le {{madi}} est [[أَرادَ]], forme IV." },
        { id: "s3c-7", q: "De quelle forme est ce verbe ?", ar: "يَسْكُنُ", fr: "il habite", choix: ["I, [[فَعَلَ]]", "X, [[اِسْتَفْعَلَ]]", "VII, [[اِنْفَعَلَ]]", "VIII, [[اِفْتَعَلَ]]"], bon: 0,
          pourquoi: "Le [[س]] fait partie du {{jidhr}} formé par [[س ك ن]]. Rien n'est ajouté, et [[سَكَنَ]] est {{mujarrad}}." },
        { id: "s3c-8", q: "Dans [[يَنْتَظِرُ]], quelle lettre est ajoutée par la forme ?", choix: ["Le [[ت]]", "Le [[ن]]", "Le [[ظ]]", "Le [[ر]]"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ن ظ ر]]. Le [[يَـ]] est la lettre du {{mudari}}, et le [[ت]] est ajouté par [[اِفْتَعَلَ]]." }
      ]
    },
    {
      id: "s3d", titre: "{{lazim}} et {{mutaaddi}}, {{malum}} et {{majhul}}", resume: "Le verbe avec ou sans objet ; la voix active et la voix passive",
      pages: [
        { titre: "Avec ou sans complément d'objet", blocs: [
          { p: "Le {{lazim}} n'a pas de complément d'objet. Le {{mutaaddi}} en a un, parfois plus." },
          { ex: [
            ["نامَ الطّالِبُ", "« L'étudiant a dormi. »", "{{lazim}} : pas d'objet"],
            ["جاءَ مُحَمَّدٌ", "« Mohammed est venu. »", ""],
            ["شَرِبَ الطّالِبُ *الماءَ*", "« L'étudiant a bu l'eau. »", "{{mutaaddi}} : un objet"],
            ["أَكَلَ مُحَمَّدٌ *الطَّعامَ*", "« Mohammed a mangé la nourriture. »", ""]
          ] },
          { p: "Parmi les verbes du cours, [[نامَ]], [[جَلَسَ]], [[ذَهَبَ]] et [[اِسْتَيْقَظَ]] sont {{lazim}}. [[أَكَلَ]], [[شَرِبَ]], [[كَتَبَ]], [[قَرَأَ]], [[غَسَلَ]] et [[اِنْتَظَرَ]] sont {{mutaaddi}}." }
        ] },
        { titre: "La voix passive", blocs: [
          { p: "Jusqu'ici, tous nos verbes étaient {{malum}}, on savait qui faisait l'action. Au {{majhul}}, celui qui agit n'est pas nommé, et l'objet prend sa place." },
          { ex: [
            ["شَرِبَ الطّالِبُ الماءَ", "« L'étudiant a bu l'eau. »", "{{malum}}"],
            ["شُرِبَ الماءُ", "« L'eau a été bue. »", "{{majhul}}"]
          ] },
          { p: "Le {{majhul}} se fait avec un verbe {{mutaaddi}}. Seules les voyelles changent, et chaque temps a sa règle." },
          { ex: [
            ["كَتَبَ ← *كُ*تِبَ", "Au {{madi}} : {{damma}} sur les lettres avant l'avant-dernière, {{kasra}} sur l'avant-dernière.", "« il a été écrit »"],
            ["يَكْتُبُ ← يُكْتَبُ", "Au {{mudari}} : {{damma}} sur la première lettre seulement, {{fatha}} sur l'avant-dernière.", "« il est écrit »"]
          ] },
          { regle: "On ne touche jamais à la dernière lettre.\nAu {{madi}}, les {{sukun}} restent en place." }
        ] },
        { titre: "Le {{majhul}} des formes {{mazid}}", blocs: [
          { p: "La même règle vaut pour toutes les formes, comme le montrent ces verbes du cours." },
          { ex: [
            ["دَرَّسَ ← دُرِّسَ", "يُدَرِّسُ ← يُدَرَّسُ", "forme II"],
            ["شاهَدَ ← شوهِدَ", "يُشاهِدُ ← يُشاهَدُ", "forme III : le [[ا]] devient [[و]]"],
            ["اِنْتَظَرَ ← اُنْتُظِرَ", "يَنْتَظِرُ ← يُنْتَظَرُ", "forme VIII"],
            ["أَكَلَ ← أُكِلَ", "يَأْكُلُ ← يُؤْكَلُ", "forme I : la hamza s'écrit autrement"]
          ] },
          { p: "Les tableaux suivants donnent le {{majhul}} de chaque {{wazn}}." }
        ] },
        { titre: "Le {{majhul}} des {{wazn:pl}} : 0 ou 1 lettre ajoutée", blocs: [
          { p: "Le {{madi}} est en grand, le {{mudari}} à côté. Les lettres ajoutées sont en couleur." },
          { ex: [
            ["فُعِلَ", "{{mudari}} : [[يُفْعَلُ]]", "de [[فَعَلَ]] · forme I"],
            ["*أُ*فْعِلَ", "{{mudari}} : [[يُفْعَلُ]]", "de [[أَفْعَلَ]] · forme IV"],
            ["فُ*عِّ*لَ", "{{mudari}} : [[يُفَعَّلُ]]", "de [[فَعَّلَ]] · forme II"],
            ["فُ*و*عِلَ", "{{mudari}} : [[يُفاعَلُ]]", "de [[فاعَلَ]] · forme III"]
          ] },
          { p: "Au {{mudari}}, [[فَعَلَ]] et [[أَفْعَلَ]] donnent le même {{majhul}}, [[يُفْعَلُ]]. Le {{madi}} permet de les distinguer." }
        ] },
        { titre: "Le {{majhul}} des {{wazn:pl}} : 2 ou 3 lettres ajoutées", blocs: [
          { ex: [
            ["*تُ*فُ*و*عِلَ", "{{mudari}} : [[يُتَفاعَلُ]]", "de [[تَفاعَلَ]] · forme VI"],
            ["*تُ*فُ*عِّ*لَ", "{{mudari}} : [[يُتَفَعَّلُ]]", "de [[تَفَعَّلَ]] · forme V"],
            ["*اُ*فْ*تُ*عِلَ", "{{mudari}} : [[يُفْتَعَلُ]]", "de [[اِفْتَعَلَ]] · forme VIII"],
            ["*اُسْتُ*فْعِلَ", "{{mudari}} : [[يُسْتَفْعَلُ]]", "de [[اِسْتَفْعَلَ]] · forme X"]
          ] },
          { p: "Au {{madi}}, chaque lettre avant l'avant-dernière prend une {{damma}}, sauf celles qui portent un {{sukun}}. Dans [[تُفُوعِلَ]], le [[ا]] devient [[و]], comme en forme III." },
          { p: "Les formes [[اِنْفَعَلَ]] et [[اِفْعَلَّ]] n'ont pas de {{majhul}}, ni au {{madi}} ni au {{mudari}}. Leurs verbes sont {{lazim}}." }
        ] },
        { titre: "Pour aller plus loin : deux ou trois objets", blocs: [
          { p: "La plupart des verbes {{mutaaddi}} ont un seul complément d'objet. Quelques-uns en ont deux, et d'autres trois." },
          { ex: [
            ["أَكَلَ مُحَمَّدٌ *الطَّعامَ*", "« Mohammed a mangé la nourriture. »", "un objet"],
            ["ظَنَّ مُحَمَّدٌ *الطَّعامَ لَذيذًا*", "« Mohammed a pensé que la nourriture était bonne. »", "deux objets"],
            ["أَعْلَمَ مُحَمَّدٌ *زَيْدًا العِلْمَ نورًا*", "« Mohammed a fait savoir à Zayd que la science est une lumière. »", "trois objets"]
          ] },
          { p: "Les deux objets de [[ظَنَّ]] « penser » forment à eux seuls une phrase, [[الطَّعامُ لَذيذٌ]] « la nourriture est bonne ». Après le verbe, ils prennent tous les deux la {{fatha}}." },
          { p: "[[أَعْلَمَ]] « faire savoir » est la forme IV de [[عَلِمَ]] « savoir ». Son premier objet est la personne qu'on informe, [[زَيْدًا]]. Les deux autres forment la phrase qu'on lui apprend, [[العِلْمُ نورٌ]] « la science est une lumière »." },
          { regle: "Un verbe {{mutaaddi}} a le plus souvent un complément d'objet.\nQuelques verbes, comme [[ظَنَّ]] et [[أَعْلَمَ]], en ont deux ou trois." }
        ] }
      ],
      questions: [
        { id: "s3d-1", q: "Dans cette phrase, le verbe est-il {{lazim}} ou {{mutaaddi}} ?", ar: "نامَ الطّالِبُ", fr: "L'étudiant a dormi.", choix: ["{{lazim}} : il n'a pas de complément d'objet", "{{mutaaddi}} : [[الطّالِبُ]] est son objet", "{{mutaaddi}} : il a deux objets", "{{lazim}} : il est au {{mudari}}"], bon: 0,
          pourquoi: "[[الطّالِبُ]] est celui qui dort. [[نامَ]] n'a pas de complément : il est {{lazim}}." },
        { id: "s3d-2", q: "Dans cette phrase, le verbe est-il {{lazim}} ou {{mutaaddi}} ?", ar: "شَرِبَ الطّالِبُ الماءَ", fr: "L'étudiant a bu l'eau.", choix: ["{{mutaaddi}} : [[الماءَ]] est son objet", "{{lazim}} : il n'a pas d'objet", "{{mutaaddi}} : [[الطّالِبُ]] est son objet", "{{lazim}} : [[الماءَ]] est celui qui agit"], bon: 0,
          pourquoi: "On boit quelque chose, ici [[الماءَ]] : c'est le complément d'objet. [[الطّالِبُ]] est celui qui agit." },
        { id: "s3d-3", q: "Quel mot est le complément d'objet ?", ar: "أَكَلَ مُحَمَّدٌ الطَّعامَ", fr: "Mohammed a mangé la nourriture.", arChoix: true, choix: ["الطَّعامَ", "مُحَمَّدٌ", "أَكَلَ"], bon: 0,
          pourquoi: "[[الطَّعامَ]] est ce qui est mangé. [[مُحَمَّدٌ]] est celui qui mange." },
        { id: "s3d-4", q: "Quel est le {{majhul}} de [[كَتَبَ]] ?", arChoix: true, choix: ["كُتِبَ", "كُتَبَ", "كَتِبَ", "كُتُبَ"], bon: 0,
          pourquoi: "{{damma}} sur la lettre avant l'avant-dernière, {{kasra}} sur l'avant-dernière, et la dernière ne bouge pas. On obtient [[كُتِبَ]]." },
        { id: "s3d-5", q: "Quel est le {{majhul}} de [[يَشْرَبُ]] ?", arChoix: true, choix: ["يُشْرَبُ", "يُشْرِبُ", "يَشْرُبُ", "شُرِبَ"], bon: 0,
          pourquoi: "Au {{mudari}}, {{damma}} sur la première lettre et {{fatha}} sur l'avant-dernière. [[شُرِبَ]] est le {{majhul}} du {{madi}}." },
        { id: "s3d-6", q: "Que veut dire cette phrase ?", ar: "شُرِبَ الماءُ", choix: ["L'eau a été bue.", "Il a bu l'eau.", "Bois l'eau !", "Il boit l'eau."], bon: 0,
          pourquoi: "[[شُرِبَ]] est au {{majhul}} : on ne dit pas qui a bu, et [[الماءُ]] prend la place de celui qui agit." },
        { id: "s3d-7", q: "Quel est le {{majhul}} de [[دَرَّسَ]] ?", arChoix: true, choix: ["دُرِّسَ", "دَرِّسْ", "دُرَّسَ", "يُدَرِّسُ"], bon: 0,
          pourquoi: "{{damma}} sur le [[د]] et {{kasra}} sur le [[ر]], qui reste redoublé. On obtient [[دُرِّسَ]]. [[دَرِّسْ]] est l'{{amr}}." },
        { id: "s3d-8", q: "Quel est le {{majhul}} de [[اِنْتَظَرَ]] ?", arChoix: true, choix: ["اُنْتُظِرَ", "اِنْتَظِرَ", "اُنْتَظَرَ", "يُنْتَظَرُ"], bon: 0,
          pourquoi: "{{damma}} sur la hamza et le [[ت]], le {{sukun}} du [[ن]] reste, {{kasra}} sur le [[ظ]]. On obtient [[اُنْتُظِرَ]]. [[يُنْتَظَرُ]] est le {{majhul}} du {{mudari}}." },
        { id: "s3d-9", q: "Quel est le {{majhul}} de ce {{wazn}} : [[أَفْعَلَ]] ?", arChoix: true, choix: ["أُفْعِلَ", "أَفْعِلَ", "أُفْعَلَ", "أُفُعِلَ"], bon: 0,
          pourquoi: "{{damma}} sur la hamza, le {{sukun}} du [[ف]] reste, {{kasra}} sur le [[ع]]. On obtient [[أُفْعِلَ]], et au {{mudari}} [[يُفْعَلُ]]." },
        { id: "s3d-10", q: "Quel est le {{majhul}} de [[يَتَفاعَلُ]] ?", arChoix: true, choix: ["يُتَفاعَلُ", "يُتَفاعِلُ", "يَتُفاعَلُ", "يُتُفوعَلُ"], bon: 0,
          pourquoi: "Au {{mudari}}, seule la première lettre prend une {{damma}}, et l'avant-dernière garde sa {{fatha}}. On obtient [[يُتَفاعَلُ]]." },
        { id: "s3d-11", q: "De quel {{wazn}} vient ce {{majhul}} ?", ar: "اُسْتُفْعِلَ", arChoix: true, choix: ["اِسْتَفْعَلَ", "اِفْتَعَلَ", "اِنْفَعَلَ", "تَفَعَّلَ"], bon: 0,
          pourquoi: "On retrouve la hamza, le [[س]] et le [[ت]] de [[اِسْتَفْعَلَ]]. Son {{mudari}} {{majhul}} est [[يُسْتَفْعَلُ]]." },
        { id: "s3d-12", q: "Quel est le {{majhul}} de ce {{wazn}} : [[تَفَعَّلَ]] ?", arChoix: true, choix: ["تُفُعِّلَ", "تَفُعِّلَ", "تُفَعِّلَ", "تُفُعَّلَ"], bon: 0,
          pourquoi: "{{damma}} sur le [[ت]] et sur le [[ف]], {{kasra}} sur le [[ع]] redoublé. On obtient [[تُفُعِّلَ]]." },
        { id: "s3d-13", q: "Quel {{wazn}} n'a pas de {{majhul}} ?", arChoix: true, choix: ["اِنْفَعَلَ", "اِفْتَعَلَ", "اِسْتَفْعَلَ", "تَفاعَلَ"], bon: 0,
          pourquoi: "Les verbes sur [[اِنْفَعَلَ]] sont {{lazim}}, ils n'ont donc pas de {{majhul}}. Les trois autres en ont un : [[اُفْتُعِلَ]], [[اُسْتُفْعِلَ]], [[تُفُوعِلَ]]." },
        { id: "s3d-14", q: "Combien de compléments d'objet a ce verbe ?", ar: "ظَنَّ مُحَمَّدٌ الطَّعامَ لَذيذًا", fr: "Mohammed a pensé que la nourriture était bonne.", choix: ["Deux", "Un", "Trois", "Aucun"], bon: 0,
          pourquoi: "[[الطَّعامَ]] et [[لَذيذًا]] sont ses deux objets. Ensemble, ils forment la phrase [[الطَّعامُ لَذيذٌ]]." },
        { id: "s3d-15", q: "Combien de compléments d'objet a ce verbe ?", ar: "أَعْلَمَ مُحَمَّدٌ زَيْدًا العِلْمَ نورًا", fr: "Mohammed a fait savoir à Zayd que la science est une lumière.", choix: ["Trois", "Deux", "Un", "Quatre"], bon: 0,
          pourquoi: "[[زَيْدًا]], [[العِلْمَ]] et [[نورًا]] sont ses objets. [[مُحَمَّدٌ]] est celui qui agit." },
        { id: "s3d-16", q: "Dans cette phrase, quel mot n'est pas un complément d'objet ?", ar: "أَعْلَمَ مُحَمَّدٌ زَيْدًا العِلْمَ نورًا", arChoix: true, choix: ["مُحَمَّدٌ", "زَيْدًا", "العِلْمَ", "نورًا"], bon: 0,
          pourquoi: "[[مُحَمَّدٌ]] est celui qui fait savoir, il garde sa {{damma}}. Les trois autres mots sont les objets." },
        { id: "s3d-17", q: "Que veut dire cette phrase ?", ar: "ظَنَّ مُحَمَّدٌ الطَّعامَ لَذيذًا", choix: ["Mohammed a pensé que la nourriture était bonne.", "Mohammed a mangé une bonne nourriture.", "Mohammed a appris que la nourriture était bonne.", "On a pensé que la nourriture était bonne."], bon: 0,
          pourquoi: "[[ظَنَّ]] veut dire « penser ». Ses deux objets forment la phrase [[الطَّعامُ لَذيذٌ]], ce que Mohammed pense." }
      ]
    }
  ]
});
