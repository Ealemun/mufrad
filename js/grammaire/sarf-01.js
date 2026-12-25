"use strict";
/* Mufrad — ṣarf, chapitre 1 : la racine et le mīzān.
   Source : Shifaa, « Les cours de Shifaa » (Sarf), pages du PDF 7 (les dix prémisses), 10 (le mīzān et سألتمونيها),
   11 (racine + schème), 12 (schéma général : ثلاثي / رباعي, صحيح / معتل, مجرد / مزيد), 27–28 (verbes sains et faibles)
   et 47 (trouver la racine d'un mot et ses pièges).
   Explications rédigées pour Mufrad, exemples pris dans le vocabulaire du cours. À relire par un enseignant.
   Dans les exemples, les lettres en couleur sont celles de la racine. */
GLOSSAIRE.push(
  { id: "sarf", groupe: "sarf", ar: "صَرْف", genre: "m", fr: "morphologie", def: "Il étudie la forme des mots, de quelles lettres ils sont faits et comment cette forme change. Il s'occupe des noms et des verbes qui changent de forme." },
  { id: "mizan", groupe: "sarf", ar: "مِيزان", genre: "m", fr: "balance des mots", def: "La méthode qui décrit la forme d'un mot. On met [[ف ع ل]] à la place des trois lettres du {{jidhr}} et l'on garde tout le reste. Le {{wazn}} de [[كَتَبَ]] est [[فَعَلَ]], celui de [[مَكْتَبَة]] est [[مَفْعَلَة]]." },
  { id: "jidhr", groupe: "sarf", ar: "جِذْر", pl: "جُذور", genre: "m", fr: "racine", frPl: "racines", frGenre: "f", def: "L'ensemble des {{asli:pl}} d'un mot, c'est-à-dire ses lettres de base, le plus souvent trois. Il porte l'idée générale du mot. On l'écrit avec des espaces. Celui formé par [[د ر س]] porte l'idée d'étudier." },
  { id: "asli", groupe: "sarf", ar: "حَرْف أَصْلِيّ", pl: "حُروف أَصْلِيَّة", genre: "m", fr: "lettre de la racine", frPl: "lettres de la racine", def: "Une des lettres de base d'un mot. Ensemble, les {{asli:pl}} forment son {{jidhr}}. On les retrouve dans tous les mots de la même famille, comme [[د ر س]] dans [[دَرَسَ]], [[مَدْرَسَة]] et [[مُدَرِّس]]." },
  { id: "zaid", groupe: "sarf", ar: "حَرْف زائِد", pl: "حُروف زائِدَة", genre: "m", fr: "lettre ajoutée", frPl: "lettres ajoutées", def: "Une lettre ajoutée aux {{asli:pl}} pour former un mot, comme le [[م]] et le [[ة]] de [[مَدْرَسَة]]. C'est toujours l'une des dix lettres de [[سَأَلْتُمونيها]], le mot qui sert à les retenir, ou une lettre du {{jidhr}} écrite deux fois." },
  { id: "wazn", groupe: "sarf", ar: "وَزْن", pl: "أَوْزان", genre: "m", fr: "schème", frPl: "schèmes", def: "Le modèle sur lequel un mot est construit. On l'écrit avec [[ف ع ل]]. [[مَدْرَسَة]] et [[مَكْتَبَة]] sont construits sur le même, [[مَفْعَلَة]]. Il apporte son propre sens, qui s'ajoute à celui du {{jidhr}}. Le mot veut d'abord dire « poids »." },
  { id: "mujarrad", groupe: "sarf", ar: "مُجَرَّد", fr: "sans lettre ajoutée", def: "Un verbe dont le passé n'a que les lettres de son {{jidhr}}, comme [[دَرَسَ]], dont le {{wazn}} est [[فَعَلَ]].", contraire: ["mazid"] },
  { id: "mazid", groupe: "sarf", ar: "مَزيد", fr: "augmenté", def: "Un verbe dont le passé a une, deux ou trois lettres ajoutées à son {{jidhr}} : [[دَرَّسَ]] ([[فَعَّلَ]]), [[اِنْتَظَرَ]] ([[اِفْتَعَلَ]]), [[اِسْتَيْقَظَ]] ([[اِسْتَفْعَلَ]]).", contraire: ["mujarrad"] },
  { id: "thulathi", groupe: "sarf", ar: "ثُلاثِيّ", fr: "à racine de trois lettres", def: "Un mot dont le {{jidhr}} a trois lettres. Son {{wazn}} s'écrit avec [[ف ع ل]]. C'est le cas le plus courant.", contraire: ["rubai"] },
  { id: "rubai", groupe: "sarf", ar: "رُباعِيّ", fr: "à racine de quatre lettres", def: "Un mot dont le {{jidhr}} a quatre lettres. Son {{wazn}} s'écrit avec un second [[ل]]. Le {{wazn}} de [[زَلْزَلَ]] est [[فَعْلَلَ]], celui de [[مُهَنْدِس]] est [[مُفَعْلِل]].", contraire: ["thulathi"] },
  { id: "sahih", groupe: "sarf", ar: "صَحيح", pl: "صَحيحَة", genre: "m", fr: "sain", frPl: "sains", frF: "saine", frFPl: "saines", def: "Un {{jidhr}} sans lettre faible (ni [[و]] ni [[ي]]). Il peut être [[سالِم]] ([[كَتَبَ]]), {{mahmuz}} ([[أَكَلَ]]) ou {{mudaaf}} ([[مَدَّ]]).", contraire: ["mutall"] },
  { id: "mutall", groupe: "sarf", ar: "مُعْتَلّ", pl: "مُعْتَلَّة", genre: "m", fr: "faible", frPl: "faibles", def: "Un {{jidhr}} qui contient une lettre faible, [[و]] ou [[ي]]. Le mot veut dire « malade ». Ses mots changent souvent de forme. La lettre faible devient un alif ou disparaît, comme dans [[قالَ]], du {{jidhr}} formé par [[ق و ل]].", contraire: ["sahih"] },
  { id: "mahmuz", groupe: "sarf", ar: "مَهْموز", fr: "racine avec hamza", def: "Un {{jidhr}} qui contient une hamza, à la 1re, 2e ou 3e place : [[أَكَلَ]] ([[ء ك ل]]), [[سَأَلَ]] ([[س ء ل]]), [[بَدَأَ]] ([[ب د ء]]). Il est {{sahih}}." },
  { id: "mudaaf", groupe: "sarf", ar: "مُضَعَّف", fr: "racine redoublée", def: "Un {{jidhr}} dont la 2e et la 3e lettre sont la même : [[مَدَّ]] ([[م د د]]), [[أَحَبَّ]] ([[ح ب ب]]). Les deux lettres s'écrivent souvent une seule fois, avec le signe [[ـّ]]." },
  { id: "mithal", groupe: "sarf", ar: "مِثال", fr: "racine à 1re lettre faible", def: "Un {{jidhr}} dont la 1re lettre est faible : [[وَجَدَ]] ([[و ج د]]), [[وَضَعَ]] ([[و ض ع]])." },
  { id: "ajwaf", groupe: "sarf", ar: "أَجْوَف", fr: "racine creuse", def: "Un {{jidhr}} dont la 2e lettre, celle du milieu, est faible : [[قالَ]] ([[ق و ل]]), [[باعَ]] ([[ب ي ع]]), [[نامَ]] ([[ن و م]]). Le mot veut dire « creux »." },
  { id: "naqis", groupe: "sarf", ar: "ناقِص", fr: "racine à 3e lettre faible", def: "Un {{jidhr}} dont la 3e lettre est faible : [[دَعا]] ([[د ع و]]), [[رَمى]] ([[ر م ي]]). Le mot veut dire « incomplet », parce que cette dernière lettre tombe souvent." },
  { id: "lafif", groupe: "sarf", ar: "لَفيف", fr: "racine à deux lettres faibles", def: "Un {{jidhr}} qui contient deux lettres faibles. Quand elles se suivent, il est [[مَقْرون]], comme [[رَوى]] ([[ر و ي]]). Quand une autre lettre les sépare, il est [[مَفْروق]], comme [[وَقى]] ([[و ق ي]])." },
  { id: "lafif-maqrun", groupe: "sarf", ar: "لَفيف مَقْرون", genre: "m", fr: "aux lettres faibles jointes", def: "Un {{lafif}} dont les deux lettres faibles se suivent : ce sont la 2e et la 3e lettre, comme dans [[رَوى]] ([[ر و ي]]). La première lettre faible reste à sa place dans tout le verbe : [[يَرْوي]].", contraire: ["lafif-mafruq"] },
  { id: "lafif-mafruq", groupe: "sarf", ar: "لَفيف مَفْروق", genre: "m", fr: "aux lettres faibles séparées", def: "Un {{lafif}} dont les deux lettres faibles sont séparées par une autre lettre : ce sont la 1re et la 3e lettre, comme dans [[وَقى]] ([[و ق ي]]). La première lettre faible tombe au {{mudari}} : [[يَقي]].", contraire: ["lafif-maqrun"] }
);

GRAMMAIRE.push({
  n: 101,
  domaine: "sarf",
  titre: "Le {{jidhr}} et le {{mizan}}",
  ar: "الجِذْرُ وَالمِيزانُ",
  conseil: "Conseillé après l'unité 4",
  relu: false,
  lecons: [
    {
      id: "s1a", titre: "Lettres du {{jidhr}}, lettres ajoutées", resume: "Ce que les mots d'une même famille ont en commun, et le {{wazn}} sur lequel ils sont construits",
      vers: [],
      pages: [
        { titre: "Le {{sarf}} : la forme des mots", blocs: [
          { p: "La grammaire arabe a deux branches. Le {{nahw}} regarde la phrase et la fin des mots. Le {{sarf}} regarde le mot lui-même : de quelles lettres il est fait, et comment sa forme change." },
          { p: "Le mot [[صَرْف]] veut dire « changement ». En arabe, on fabrique beaucoup de mots à partir d'un petit groupe de lettres. On change les voyelles, on ajoute des lettres, et le sens change avec elles. Le {{sarf}} explique ces changements." },
          { p: "Il s'occupe des {{ism:pl}} et des {{fil:pl}} qui changent de forme. Les {{harf:pl}} n'en font pas partie : [[في]] ou [[مِنْ]] ne changent jamais." },
          { p: "Il évite des fautes quand on parle et aide à mieux comprendre le Coran. Il rend aussi le vocabulaire plus facile à retenir, car un mot nouveau ressemble souvent à des mots que l'on connaît déjà." }
        ] },
        { titre: "Le {{jidhr}}", blocs: [
          { p: "Regardez ces quatre mots du cours. Leur sens tourne autour de l'étude. Trois lettres reviennent dans chacun, toujours dans le même ordre : [[د ر س]]." },
          { racine: ["u7-27", "u4-07", "u7-17", "w35"] },
          { p: "Ces trois lettres sont les {{asli:pl}}. Ensemble, elles forment le {{jidhr}} du mot. On l'écrit avec des espaces, ici [[د ر س]]. Il porte une idée générale, ici celle d'étudier." },
          { regle: "La plupart des {{jidhr:pl}} ont trois lettres.\nLes mots qui ont le même {{jidhr}} partagent une même idée." },
          { p: "Les mots du cours qui ont ce {{jidhr}} :" },
          { famille: "د ر س" }
        ] },
        { titre: "Les {{zaid:pl}}", blocs: [
          { p: "Autour du {{jidhr}} viennent d'autres lettres : le [[م]] et le [[ة]] de [[مَدْرَسَة]], le [[ا]] de [[دِراسَة]]. Ce sont les {{zaid:pl}}. Elles précisent le sens du mot sans toucher à l'idée du {{jidhr}}." },
          { p: "Prenons le {{jidhr}} formé par [[ك ت ب]], l'idée d'écrire. Les lettres du {{jidhr}} sont en couleur, les autres sont ajoutées." },
          { ex: [
            ["يَ*كْتُب*ونَ", "ils écrivent", "ajouts : [[يَـ]] au début, [[ـونَ]] à la fin"],
            ["*ك*ا*تِب*ينَ", "écrivant (pluriel)", "ajouts : le [[ا]] au milieu, [[ـينَ]] à la fin"],
            ["مَ*كْت*و*بَ*ةٌ", "écrite", "ajouts : [[مَـ]] au début, le [[و]] au milieu, le [[ة]] à la fin"]
          ] },
          { p: "Et dans le cours :" },
          { racine: ["u4-28", "u7-13", "u7-38"] },
          { p: "Pour retenir les lettres qui peuvent être ajoutées, on apprend un mot qui les contient toutes : [[سَأَلْتُمونيها]], « vous me l'avez demandée ». Son sens importe peu, il sert à se souvenir des dix lettres." },
          { ex: [["سَأَلْتُمونيها", "Les dix lettres qui peuvent être ajoutées.", "[[س ء ل ت م و ن ي ه ا]]"]] },
          { regle: "Une lettre ajoutée est l'une des dix lettres de [[سَأَلْتُمونيها]], ou une lettre du {{jidhr}} écrite deux fois, comme le [[ر]] de [[دَرَّسَ]], « il a enseigné »." },
          { p: "Ces dix lettres peuvent aussi appartenir au {{jidhr}}. Le [[س]] de [[دَرَسَ]] et le [[ل]] de [[طَلَبَ]] sont des {{asli:pl}}." }
        ] },
        { titre: "Le {{mizan}}", blocs: [
          { p: "Pour décrire la forme d'un mot, on donne son {{wazn}}, le moule sur lequel il est construit. Pour l'écrire, on prend le verbe [[فَعَلَ]], « il a fait ». Ses trois lettres [[ف ع ل]] prennent la place des trois lettres du {{jidhr}}. Cette méthode s'appelle le {{mizan}}, la balance." },
          { p: "Les lettres ajoutées, les voyelles et les {{sukun}} sont recopiés tels quels, chacun à sa place." },
          { ex: [
            ["*كَتَبَ*", "il a écrit", "{{wazn}} du mot : [[فَعَلَ]]"],
            ["*ك*ا*تِب*", "celui qui écrit", "{{wazn}} du mot : [[فاعِل]]"],
            ["مَ*كْتَبَ*ة", "bibliothèque", "{{wazn}} du mot : [[مَفْعَلَة]]"],
            ["يَ*كْتُبُ*", "il écrit", "{{wazn}} du mot : [[يَفْعُلُ]]"]
          ] },
          { regle: "La 1re lettre du {{jidhr}} devient [[ف]], la 2e devient [[ع]], la 3e devient [[ل]].\nLes lettres ajoutées, les voyelles et les {{sukun}} ne bougent pas." },
          { p: "On désigne les lettres du {{jidhr}} par la lettre qui les remplace : le [[ف]] d'un mot est sa 1re lettre de {{jidhr}}, son [[ع]] la 2e, son [[ل]] la 3e." }
        ] },
        { titre: "Trois ou quatre lettres", blocs: [
          { p: "Un {{jidhr}} de trois lettres est {{thulathi}}. C'est de loin le cas le plus fréquent." },
          { p: "Quelques {{jidhr:pl}} ont quatre lettres : ils sont {{rubai}}. Leur {{wazn}} prend alors un second [[ل]] : [[فَعْلَلَ]]." },
          { ex: [
            ["*زَلْزَلَ*", "il a secoué", "{{wazn}} du mot : [[فَعْلَلَ]] · {{jidhr}} formé par [[ز ل ز ل]]"],
            ["مُ*هَنْدِس*", "ingénieur", "{{wazn}} du mot : [[مُفَعْلِل]] · {{jidhr}} formé par [[ه ن د س]]"],
            ["*هَنْدَسَ*ة", "ingénierie", "{{wazn}} du mot : [[فَعْلَلَة]]"]
          ] }
        ] }
      ],
      questions: [
        { id: "s1a-1", q: "Quel est le {{jidhr}} de ce mot ?", ar: "مَدْرَسَة", fr: "école", arChoix: true, choix: ["د ر س", "م د ر", "د ر س ة", "ر س ة"], bon: 0,
          pourquoi: "On retrouve [[د ر س]] dans [[دَرَسَ]], [[دِراسَة]] et [[مُدَرِّس]]. Le [[م]] du début et le [[ة]] de la fin sont des {{zaid:pl}}." },
        { id: "s1a-2", q: "Dans ce mot, quelles lettres sont ajoutées ?", ar: "مَكْتَبَة", fr: "bibliothèque", choix: ["[[م]] et [[ة]]", "[[ك]] et [[ة]]", "[[م]] et [[ب]]", "[[م]] seulement"], bon: 0,
          pourquoi: "Le {{jidhr}}, formé par [[ك ت ب]], porte l'idée d'écrire. Restent le [[م]] du début et le [[ة]] de la fin : ce sont les {{zaid:pl}}." },
        { id: "s1a-3", q: "Quel mot sert à retenir les lettres qui peuvent être ajoutées ?", arChoix: true, choix: ["سَأَلْتُمونيها", "يَكْتُبونَ", "فَعَلَ", "مِيزان"], bon: 0,
          pourquoi: "[[سَأَلْتُمونيها]] contient les dix lettres qui peuvent être ajoutées. [[فَعَلَ]] sert à écrire le {{wazn}} des mots, et [[يَكْتُبونَ]] n'en contient qu'une partie." },
        { id: "s1a-4", q: "Quel est le {{wazn}} de ce mot ?", ar: "مَطْعَم", fr: "restaurant", arChoix: true, choix: ["مَفْعَل", "فَعَل", "مَفْعَلَة", "مُفْعِل"], bon: 0,
          pourquoi: "Le {{jidhr}}, formé par [[ط ع م]], porte l'idée de manger. Le [[م]] du début est ajouté, le [[م]] de la fin appartient au {{jidhr}}. Le {{wazn}} de [[مَطْعَم]] est donc [[مَفْعَل]], avec la même {{fatha}} sur le [[م]]." },
        { id: "s1a-5", q: "Le [[س]] de [[دَرَسَ]] fait partie des lettres de [[سَأَلْتُمونيها]]. Est-il ajouté ?", choix: ["Non : il appartient au {{jidhr}} formé par [[د ر س]]", "Oui : toute lettre de [[سَأَلْتُمونيها]] est ajoutée", "Oui, parce qu'il est à la fin du mot", "Cela dépend de sa voyelle"], bon: 0,
          pourquoi: "Une lettre ajoutée vient toujours de [[سَأَلْتُمونيها]], mais l'inverse est faux. Le [[س]] se retrouve dans toute la famille ([[مَدْرَسَة]], [[دِراسَة]]) : c'est l'un des {{asli:pl}}." },
        { id: "s1a-6", q: "Sur le {{mizan}}, quelle lettre prend la place de la 2e lettre du {{jidhr}} ?", choix: ["[[ع]]", "[[ف]]", "[[ل]]", "[[م]]"], bon: 0,
          pourquoi: "On suit l'ordre de [[فَعَلَ]] : [[ف]] pour la 1re lettre, [[ع]] pour la 2e, [[ل]] pour la 3e." },
        { id: "s1a-7", q: "Combien de lettres a le {{jidhr}} de ce mot ?", ar: "مُهَنْدِس", fr: "ingénieur", choix: ["Quatre : [[ه ن د س]]", "Trois : [[ه ن د]]", "Trois : [[ن د س]]", "Cinq : [[م ه ن د س]]"], bon: 0,
          pourquoi: "Le [[مُـ]] du début est ajouté. Restent quatre lettres, [[ه ن د س]] : le {{jidhr}} est {{rubai}}, et le {{wazn}} du mot est [[مُفَعْلِل]]." },
        { id: "s1a-8", q: "Lequel de ces mots n'a pas le {{jidhr}} formé par [[د ر س]] ?", arChoix: true, choix: ["مَدينَة", "مُدَرِّس", "دِراسَة", "يَدْرُسُ"], bon: 0,
          pourquoi: "[[مَدينَة]] contient bien un [[د]], mais son {{jidhr}}, formé par [[م د ن]], porte l'idée de ville. Les trois autres portent l'idée d'étudier." },
        { id: "s1a-9", q: "Comment s'appelle la science qui étudie la forme des mots ?", arChoix: true, choix: ["صَرْف", "نَحْو", "مِيزان", "جِذْر"], bon: 0,
          pourquoi: "C'est le {{sarf}}. Le {{nahw}} étudie la fin des mots dans la phrase." },
        { id: "s1a-10", q: "Comment dit-on d'un mot dont le {{jidhr}} a trois lettres ?", arChoix: true, choix: ["ثُلاثِيّ", "رُباعِيّ", "حَرْف زائِد", "حَرْف أَصْلِيّ"], bon: 0,
          pourquoi: "Trois lettres font un mot {{thulathi}}, quatre un mot {{rubai}}." },
        { id: "s1a-11", q: "Quel terme s'oppose à {{thulathi}} ?", arChoix: true, choix: ["رُباعِيّ", "حَرْف أَصْلِيّ", "مِيزان", "وَزْن"], bon: 0,
          pourquoi: "Un {{jidhr}} a trois lettres ({{thulathi}}) ou quatre ({{rubai}})." }
      ]
    },
    {
      id: "s1b", titre: "Un {{wazn}} pour plusieurs {{jidhr:pl}}", resume: "Des mots de {{jidhr:pl}} différents sur le même modèle",
      vers: [],
      pages: [
        { titre: "{{jidhr}} + {{wazn}}", blocs: [
          { p: "Beaucoup de mots partagent le même {{wazn}}. [[مَفْعَلَة]] est celui de [[مَدْرَسَة]] et de [[مَكْتَبَة]]." },
          { p: "Le mot [[وَزْن]], vu dans l'unité 5, veut dire « poids ». On parle de poids parce que le {{mizan}} est une balance." },
          { p: "Pour fabriquer un mot, on combine un {{jidhr}} et un {{wazn}}. Le mot obtenu porte le sens du {{jidhr}} et celui du {{wazn}}." },
          { regle: "{{jidhr}} + {{wazn}} = mot.\nLe sens du mot réunit le sens du {{jidhr}} et le sens du {{wazn}}." }
        ] },
        { titre: "Un {{jidhr}}, plusieurs {{wazn:pl}}", blocs: [
          { p: "Gardons le {{jidhr}} formé par [[د ر س]] et changeons de {{wazn}}." },
          { ex: [
            ["*دَرَسَ*", "il a étudié", "[[فَعَلَ]] : l'action"],
            ["مَ*دْرَسَ*ة", "école", "[[مَفْعَلَة]] : le lieu"],
            ["*دِر*ا*سَ*ة", "les études", "[[فِعالَة]] : le nom de l'action"],
            ["مُ*دَرِّس*", "enseignant", "[[مُفَعِّل]] : la personne qui enseigne"]
          ] },
          { p: "Le {{jidhr}} ne change pas. Le {{wazn}} change, et le sens précis change avec lui." }
        ] },
        { titre: "Un {{wazn}}, plusieurs {{jidhr:pl}} : [[مَفْعَل]]", blocs: [
          { p: "Faisons l'inverse : gardons le {{wazn}} et changeons de {{jidhr}}. Ces mots du cours suivent tous [[مَفْعَل]]." },
          { scheme: "مَفْعَل" },
          { p: "Chacun désigne un *lieu* : on y vole ([[ط ي ر]]), on y cuisine ([[ط ب خ]]), on y mange ([[ط ع م]]). L'idée de lieu vient du {{wazn}}, l'action vient du {{jidhr}}." },
          { p: "Dans [[مَطار]], le [[ي]] du {{jidhr}} s'est changé en alif. La dernière leçon de ce {{bab}} explique pourquoi." }
        ] },
        { titre: "Le même {{wazn}} avec [[ة]] : [[مَفْعَلَة]]", blocs: [
          { scheme: "مَفْعَلَة" },
          { p: "[[مَدْرَسَة]] est le lieu où l'on étudie, [[مَكْتَبَة]] le lieu des livres. [[مَرْحَلَة]], « étape », vient de [[ر ح ل]], l'idée de voyager, le trajet d'une halte à la suivante." }
        ] },
        { titre: "[[فاعِل]] : celui qui fait", blocs: [
          { p: "Un mot dont le {{wazn}} est [[فاعِل]] désigne *celui qui fait l'action*. On met les lettres d'un {{jidhr}} dans ce {{wazn}}, et on obtient celui qui fait ce que dit le {{jidhr}}." },
          { scheme: "فاعِل", mots: [
            ["طالِب", "ط ل ب", "étudiant", "celui qui cherche le savoir"],
            ["كاتِب", "ك ت ب", "écrivain", "celui qui écrit"],
            ["ذاهِب", "ذ ه ب", "en route", "celui qui s'en va"],
            ["لاعِب", "ل ع ب", "joueur", "celui qui joue"],
            ["ساكِن", "س ك ن", "habitant", "celui qui habite un lieu"],
            ["عالِم", "ع ل م", "savant", "celui qui sait"]
          ] }
        ] },
        { titre: "Les verbes : {{mujarrad}} et {{mazid}}", blocs: [
          { p: "Les verbes aussi ont un {{wazn}}. On le lit au {{madi}}, à « il ». Si toutes ses lettres sont celles du {{jidhr}}, le verbe est {{mujarrad}} : le {{wazn}} de [[دَرَسَ]] est [[فَعَلَ]]." },
          { p: "S'il a des lettres ajoutées, il est {{mazid}}. On les classe d'après le nombre de lettres ajoutées. Une lettre ajoutée donne trois {{wazn:pl}}, deux lettres en donnent cinq, et trois lettres un seul." },
          { ex: [
            ["*دَرَسَ*", "il a étudié", "{{mujarrad}} : [[فَعَلَ]]"],
            ["*دَرَّسَ*", "il a enseigné", "une lettre ajoutée, le [[ر]] redoublé : [[فَعَّلَ]]"],
            ["اِ*نْ*تَ*ظَرَ*", "il a attendu", "deux lettres ajoutées : [[اِفْتَعَلَ]]"],
            ["اِسْتَ*يْقَظَ*", "il s'est réveillé", "trois lettres ajoutées : [[اِسْتَفْعَلَ]]"]
          ] },
          { p: "Chaque {{wazn}} de verbe ajoute sa nuance au sens du {{jidhr}}. Les cartes ci-dessous en montrent quatre, chacune avec un verbe du cours." },
          { formes: [1, 2, 8, 10] }
        ] }
      ],
      questions: [
        { id: "s1b-1", q: "Quel est le {{wazn}} de ce mot ?", ar: "مَكْتَبَة", fr: "bibliothèque", arChoix: true, choix: ["مَفْعَلَة", "مَفْعَل", "فَعْلَلَة", "مُفْعَلَة"], bon: 0,
          pourquoi: "[[ك ت ب]] deviennent [[ف ع ل]]. Le [[مَـ]] du début et le [[ة]] de la fin restent : [[مَفْعَلَة]]." },
        { id: "s1b-2", q: "Quel est le {{wazn}} de ce mot ?", ar: "طالِب", fr: "étudiant", arChoix: true, choix: ["فاعِل", "فَعيل", "فَعّال", "مُفاعِل"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ط ل ب]]. Le seul ajout est le [[ا]] après la 1re lettre : [[فاعِل]], celui qui fait l'action." },
        { id: "s1b-3", q: "Lequel de ces mots a le même {{wazn}} que [[مَطْبَخ]] ?", arChoix: true, choix: ["مَطْعَم", "مَدْرَسَة", "مُدَرِّس", "طَبيب"], bon: 0,
          pourquoi: "[[مَطْبَخ]] et [[مَطْعَم]] ont le même {{wazn}}, [[مَفْعَل]]. [[مَدْرَسَة]] a un [[ة]] en plus ([[مَفْعَلَة]]), [[مُدَرِّس]] commence par [[مُـ]], et le {{wazn}} de [[طَبيب]] est [[فَعيل]]." },
        { id: "s1b-4", q: "Qu'ont en commun [[مَطار]], [[مَطْبَخ]] et [[مَطْعَم]] ?", choix: ["Le même {{wazn}}, qui désigne un lieu", "Le même {{jidhr}}", "Les mêmes {{asli:pl}}", "Ce sont des {{fil:pl}}"], bon: 0,
          pourquoi: "Leurs {{jidhr:pl}} sont différents ([[ط ي ر]], [[ط ب خ]], [[ط ع م]]), mais leur {{wazn}} est le même : [[مَفْعَل]], le lieu de l'action." },
        { id: "s1b-5", q: "Qu'ont en commun [[مَدْرَسَة]], [[دِراسَة]] et [[مُدَرِّس]] ?", choix: ["Le même {{jidhr}}, avec des {{wazn:pl}} différents", "Le même {{wazn}}, avec des {{jidhr:pl}} différents", "Le même {{wazn}} et le même {{jidhr}}", "Trois noms de lieu sur le même {{wazn}}"], bon: 0,
          pourquoi: "Tous viennent de [[د ر س]], l'idée d'étudier. Leurs {{wazn:pl}} diffèrent : [[مَفْعَلَة]] (le lieu), [[فِعالَة]] (l'action), [[مُفَعِّل]] (la personne)." },
        { id: "s1b-6", q: "Ce verbe est-il {{mujarrad}} ou {{mazid}} ?", ar: "دَرَّسَ", fr: "il a enseigné", choix: ["{{mazid}} : la 2e lettre du {{jidhr}} est redoublée", "{{mujarrad}} : on n'écrit que trois lettres", "{{mazid}} : le [[س]] est ajouté", "{{mujarrad}} : son {{jidhr}} est formé par [[د ر س]]"], bon: 0,
          pourquoi: "On n'écrit que trois lettres, mais le [[ر]] porte le signe [[ـّ]] : il compte deux fois. Cette lettre redoublée est ajoutée, et le {{wazn}} du verbe est [[فَعَّلَ]]." },
        { id: "s1b-7", q: "Que donne un {{jidhr}} combiné à un {{wazn}} ?", choix: ["Un mot qui porte le sens des deux", "Un mot qui garde seulement le sens du {{jidhr}}", "Un mot qui garde seulement le sens du {{wazn}}", "Toujours un {{fil}}"], bon: 0,
          pourquoi: "{{jidhr}} + {{wazn}} = mot. Dans [[مَدْرَسَة]], le {{jidhr}} apporte l'étude et son {{wazn}}, [[مَفْعَلَة]], apporte l'idée de lieu." },
        { id: "s1b-8", q: "Quel mot obtient-on en mettant le {{jidhr}} formé par [[ك ت ب]] sur ce {{wazn}} : [[فاعِل]] ?", arChoix: true, choix: ["كاتِب", "كِتاب", "مَكْتَب", "كُتُب"], bon: 0,
          pourquoi: "On remplace [[ف ع ل]] par [[ك ت ب]] : [[كاتِب]], celui qui écrit. Le {{wazn}} de [[كِتاب]] est [[فِعال]], et le {{wazn}} de [[مَكْتَب]] est [[مَفْعَل]]." },
        { id: "s1b-9", q: "Quel terme s'oppose à {{mujarrad}} ?", arChoix: true, choix: ["مَزيد", "ثُلاثِيّ", "رُباعِيّ", "حَرْف أَصْلِيّ"], bon: 0,
          pourquoi: "Le verbe {{mujarrad}} n'a que les lettres de son {{jidhr}}. Le verbe {{mazid}} a des lettres ajoutées." }
      ]
    },
    {
      id: "s1c", titre: "Trouver le {{jidhr}} d'un mot", resume: "La méthode et ses quatre pièges",
      vers: [],
      pages: [
        { titre: "La méthode", blocs: [
          { p: "Pour trouver le {{jidhr}} d'un mot, on cherche son {{wazn}}. C'est lui qui montre quelles lettres sont ajoutées. La méthode tient en quatre temps." },
          { p: "*1. Enlever l'article.* [[ال]] ne fait pas partie du {{wazn}} : [[المَطار]] a le même {{wazn}} que [[مَطار]]." },
          { p: "*2. Repérer les lettres de [[سَأَلْتُمونيها]].* Une lettre qui n'en fait pas partie appartient forcément au {{jidhr}}." },
          { p: "*3. Reconnaître un {{wazn}} connu.* Si le mot ressemble à [[مَفْعَلَة]], [[فاعِل]] ou [[مُفَعِّل]], ses lettres ajoutées sont celles du {{wazn}}." },
          { p: "*4. Vérifier par le sens.* Cherchez un autre mot de la même famille : le {{jidhr}} doit porter leur idée commune." },
          { p: "Essayons avec [[المَكْتَبَة]] :" },
          { ex: [
            ["مَكْتَبَة", "1. On enlève [[ال]].", ""],
            ["مَ*ك*ت*بَ*ة", "2. [[ك]] et [[ب]] ne sont pas dans [[سَأَلْتُمونيها]] : ils sont du {{jidhr}}.", ""],
            ["مَ*كْتَبَ*ة", "3. Le {{wazn}} est [[مَفْعَلَة]] : le [[م]] et le [[ة]] sont ajoutés, le [[ت]] est du {{jidhr}}.", "{{jidhr}} formé par [[ك ت ب]]"],
            ["*كَتَبَ*", "4. [[كَتَبَ]], « il a écrit », confirme l'idée commune.", ""]
          ] },
          { regle: "Reconnaître le {{wazn}} d'un mot aide souvent à trouver son {{jidhr}}." }
        ] },
        { titre: "Piège 1 : [[اِنْفَعَلَ]] ou [[اِفْتَعَلَ]] ?", blocs: [
          { p: "Deux {{wazn:pl}} de verbes se ressemblent : [[اِنْفَعَلَ]] et [[اِفْتَعَلَ]]. Devant [[اِنْتَبَهَ]], « il a fait attention », on hésite : est-ce le [[ن]] qui est ajouté, ou le [[ت]] ?" },
          { p: "Le {{jidhr}} est formé par [[ن ب ه]]. Le verbe suit [[اِفْتَعَلَ]], et c'est le [[ت]] qui est ajouté. Vous connaissez un cas tout pareil : [[اِنْتَظَرَ]], « il a attendu », de la même famille que [[نَظَرَ]], « il a regardé »." },
          { ex: [
            ["اِ*نْ*تَ*بَهَ*", "il a fait attention", "[[اِفْتَعَلَ]] · {{jidhr}} formé par [[ن ب ه]]"],
            ["اِ*نْ*تَ*ظَرَ*", "il a attendu", "[[اِفْتَعَلَ]] · {{jidhr}} formé par [[ن ظ ر]]"],
            ["اِ*نْ*تَ*هى*", "il s'est terminé", "[[اِفْتَعَلَ]] · {{jidhr}} formé par [[ن ه ي]]"]
          ] },
          { famille: "ن ظ ر" },
          { regle: "Pour savoir si le [[ن]] est ajouté, cherchez un mot de la famille sans le [[ت]].\n[[نَظَرَ]] garde le [[ن]], il appartient donc au {{jidhr}}." }
        ] },
        { titre: "Piège 2 : la lettre faible cachée", blocs: [
          { p: "Beaucoup de {{jidhr:pl}} contiennent un [[و]] ou un [[ي]]. Ces lettres sont dites faibles : elles se changent souvent en alif, ou disparaissent." },
          { p: "Prenons [[دَعا]], « il a appelé ». On n'y voit que deux lettres solides. Au {{mudari}}, [[يَدْعو]] montre la troisième, un [[و]]. De même, [[صامَ]], « il a jeûné », donne [[يَصومُ]]. Son {{jidhr}} est formé par [[ص و م]]." },
          { ex: [
            ["*دَعا*", "il a appelé", "[[يَدْعو]] au {{mudari}} · {{jidhr}} formé par [[د ع و]]"],
            ["*صامَ*", "il a jeûné", "[[يَصومُ]] au {{mudari}} · {{jidhr}} formé par [[ص و م]]"],
            ["مَ*طار*", "aéroport", "[[طَيّار]], pilote · {{jidhr}} formé par [[ط ي ر]]"]
          ] },
          { p: "Dans le cours, la famille de [[مَطار]] montre bien le [[ي]] caché : il est visible dans [[طَيّار]] et [[طَيَران]], et devient [[ئ]] dans [[طائِرَة]]." },
          { famille: "ط ي ر" },
          { regle: "Si vous ne trouvez que deux lettres de {{jidhr}}, cherchez un [[و]] ou un [[ي]] caché : dans le {{mudari}}, ou dans un autre mot de la famille." }
        ] },
        { titre: "Pièges 3 et 4 : la hamza, les lettres assimilées", blocs: [
          { p: "La hamza du {{jidhr}} s'écrit de plusieurs façons. Dans le {{jidhr}}, on la note toujours [[ء]]. [[أَكَلَ]] vient du {{jidhr}} formé par [[ء ك ل]], et [[المُسْتَأْجِر]], « le locataire », du {{jidhr}} formé par [[ء ج ر]]." },
          { p: "Elle peut même être remplacée par une autre lettre. On écrit [[نَبِيّ]], « prophète », pour [[نَبِيء]] : le second [[ي]] tient la place de la hamza. De même, [[كُفُؤًا]], « un égal », se lit aussi [[كُفُوًا]], avec un [[و]] à la place de la hamza." },
          { ex: [
            ["*نَبِ*ي*ء* ← *نَبِ*يّ", "prophète", "la hamza devient [[ي]] · {{jidhr}} formé par [[ن ب ء]]"],
            ["*كُفُؤً*ا ← *كُفُوً*ا", "un égal", "la hamza devient [[و]] · {{jidhr}} formé par [[ك ف ء]]"]
          ] },
          { p: "Le dernier piège est plus rare. Une lettre peut se fondre dans sa voisine et changer de forme. Dans [[اِصْطَبَرَ]], « il a patienté », le {{wazn}} est [[اِفْتَعَلَ]]. Le [[ت]] ajouté est devenu [[ط]] au contact du [[ص]], et le {{jidhr}} reste formé par [[ص ب ر]]." },
          { ex: [
            ["اِ*صْ*طَ*بَرَ*", "il a patienté", "le [[ت]] ajouté devient [[ط]] · {{jidhr}} formé par [[ص ب ر]]"],
            ["مُ*صَ*يْ*طِر*", "qui domine", "le [[س]] du {{jidhr}} devient [[ص]] · {{jidhr}} formé par [[س ط ر]]"],
            ["يَ*ذَّ*كَّ*رُ*", "il se souvient", "le [[ت]] ajouté devient [[ذ]] · {{jidhr}} formé par [[ذ ك ر]]"]
          ] },
          { p: "Le piège le plus fréquent reste la lettre faible." }
        ] }
      ],
      questions: [
        { id: "s1c-1", q: "Quel est le {{jidhr}} de ce mot ?", ar: "اِنْتَظَرَ", fr: "il a attendu", arChoix: true, choix: ["ن ظ ر", "ت ظ ر", "ن ت ظ", "ن ت ظ ر"], bon: 0,
          pourquoi: "Le verbe suit [[اِفْتَعَلَ]] : le [[اِ]] du début et le [[ت]] sont ajoutés. Le [[ن]] est du {{jidhr}}, comme le montre [[نَظَرَ]], « il a regardé »." },
        { id: "s1c-2", q: "Quel est le {{jidhr}} de ce mot ?", ar: "المَطار", fr: "l'aéroport", arChoix: true, choix: ["ط ي ر", "م ط ر", "ط و ر", "ط ر"], bon: 0,
          pourquoi: "On enlève [[ال]], puis le [[م]] ajouté, qui vient du {{wazn}} : [[مَفْعَل]]. L'alif cache un [[ي]], visible dans [[طَيّار]] et [[طَيَران]]. Le {{jidhr}} est donc formé par [[ط ي ر]], l'idée de voler. [[م ط ر]] forme un autre {{jidhr}}, celui de la pluie." },
        { id: "s1c-3", q: "Quel est le {{jidhr}} de ce mot ?", ar: "المُسْتَشْفى", fr: "l'hôpital", arChoix: true, choix: ["ش ف ي", "س ت ش", "م ش ف", "ت ش ف"], bon: 0,
          pourquoi: "Le {{wazn}} du mot est [[مُسْتَفْعَل]] : les lettres [[م س ت]] sont ajoutées. Le reste, [[ش ف ي]], forme le {{jidhr}}, l'idée de guérir. Le [[ى]] final y est un [[ي]] faible." },
        { id: "s1c-4", q: "Quel est le {{jidhr}} de ce mot ?", ar: "البائِع", fr: "le vendeur", arChoix: true, choix: ["ب ي ع", "ب ء ع", "ب ع", "ب ا ع"], bon: 0,
          pourquoi: "Le mot suit [[فاعِل]] : l'alif est ajouté. Le [[ئ]] cache le [[ي]] du {{jidhr}} formé par [[ب ي ع]], l'idée de vendre." },
        { id: "s1c-5", q: "Quel est le {{jidhr}} de ce mot ?", ar: "أَطْفال", fr: "enfants", arChoix: true, choix: ["ط ف ل", "ء ط ف", "ط ف ا", "ء ف ل"], bon: 0,
          pourquoi: "C'est le pluriel [[أَفْعال]] : le [[أَ]] du début et l'alif avant la dernière lettre sont ajoutés. Le singulier [[طِفْل]] confirme le {{jidhr}} formé par [[ط ف ل]]." },
        { id: "s1c-6", q: "Quel est le {{jidhr}} de ce mot ?", ar: "المُسْتَأْجِر", fr: "le locataire", arChoix: true, choix: ["ء ج ر", "س ء ج", "ت ء ج", "م ج ر"], bon: 0,
          pourquoi: "Le {{wazn}} du mot est [[مُسْتَفْعِل]] : les lettres [[م س ت]] sont ajoutées. La hamza, écrite [[أ]], est du {{jidhr}} et se note [[ء]]. Le {{jidhr}} est donc formé par [[ء ج ر]], l'idée de louer, comme dans [[المُؤَجِّر]]." },
        { id: "s1c-7", q: "Pourquoi le [[ن]] de [[اِنْتَظَرَ]] appartient-il au {{jidhr}} ?", choix: ["On le retrouve dans [[نَظَرَ]], qui n'a pas de lettre ajoutée", "Parce que le verbe suit [[اِنْفَعَلَ]]", "Parce que [[ن]] ne fait pas partie de [[سَأَلْتُمونيها]]", "Parce qu'il porte un {{sukun}}"], bon: 0,
          pourquoi: "[[ن]] fait bien partie de [[سَأَلْتُمونيها]] : il pourrait être ajouté. C'est le mot de la famille [[نَظَرَ]] qui montre qu'il est du {{jidhr}}. Le verbe suit donc [[اِفْتَعَلَ]]." },
        { id: "s1c-8", q: "Dans [[اِصْطَبَرَ]], « il a patienté », d'où vient le [[ط]] ?", choix: ["Du [[ت]] ajouté par le {{wazn}}, changé en [[ط]]", "Du {{jidhr}} du verbe, formé par [[ص ط ب ر]]", "Du [[ص]] du {{jidhr}}, écrit deux fois", "Du [[ء]] du {{wazn}}, changé en [[ط]]"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ص ب ر]]. Son {{wazn}} est [[اِفْتَعَلَ]] : il ajoute un [[ت]], qui devient [[ط]] au contact du [[ص]]." },
        { id: "s1c-9", q: "Quel est le {{jidhr}} de ce mot ?", ar: "كُفُوًا", fr: "un égal", arChoix: true, choix: ["ك ف ء", "ك ف و", "ك ف ي", "ك و ف"], bon: 0,
          pourquoi: "Le [[و]] tient la place d'une hamza : on lit aussi [[كُفُؤًا]]. Le {{jidhr}} est donc formé par [[ك ف ء]], comme dans [[كَفاءَة]], « la compétence »." },
        { id: "s1c-10", q: "Dans [[نَبِيّ]], « prophète », que remplace le second [[ي]] ?", choix: ["La hamza de son {{jidhr}}", "Le [[و]] de son {{jidhr}}", "Le [[ت]] ajouté par le {{wazn}}", "Le [[ن]] ajouté par le {{wazn}}"], bon: 0,
          pourquoi: "[[نَبِيّ]] s'écrit aussi [[نَبِيء]]. Le second [[ي]] a pris la place de la hamza, et le {{jidhr}} est formé par [[ن ب ء]]." },
        { id: "s1c-11", q: "Dans ce mot, quelle lettre tient la place d'une hamza ?", ar: "كُفُوًا", fr: "un égal", arChoix: true, choix: ["و", "ك", "ف", "ا"], bon: 0,
          pourquoi: "On lit aussi [[كُفُؤًا]] : le [[و]] remplace la hamza du {{jidhr}} formé par [[ك ف ء]]." }
      ]
    },
    {
      id: "s1d", titre: "{{jidhr:pl}} : {{sahih:pl}} et {{mutall:pl}}", resume: "Les lettres faibles, et les sortes de {{jidhr:pl}} qu'elles donnent",
      vers: [],
      pages: [
        { titre: "Les lettres faibles", blocs: [
          { p: "On appelle faibles, ou « malades », les lettres [[ا و ي]]. Dans un {{jidhr}}, on trouve un [[و]] ou un [[ي]], et l'alif d'un mot vient de l'un des deux." },
          { p: "Un {{jidhr}} sans lettre faible est {{sahih}}, « bien portant ». Un {{jidhr}} qui contient une lettre faible est {{mutall}}. Quand le {{jidhr}} est {{mutall}}, les mots changent souvent de forme, comme [[مَطار]] ou [[بائِع]]." },
          { regle: "{{sahih}} : aucune lettre faible dans le {{jidhr}}.\n{{mutall}} : un [[و]] ou un [[ي]] dans le {{jidhr}}." }
        ] },
        { titre: "Les {{jidhr:pl}} dits {{sahih:pl}}", blocs: [
          { p: "Il y en a de trois sortes." },
          { ex: [
            ["*كَتَبَ*", "[[سالِم]], « intact » : ni hamza ni lettre redoublée", "[[ك ت ب]] · aussi [[دَرَسَ]], [[جَلَسَ]], [[ذَهَبَ]]"],
            ["*أَكَلَ*", "{{mahmuz}} : une hamza dans le {{jidhr}}", "[[ء ك ل]] · aussi [[سَأَلَ]], [[بَدَأَ]], [[قَرَأَ]]"],
            ["*مَدَّ*", "{{mudaaf}} : la 2e et la 3e lettre sont la même", "[[م د د]], l'idée d'étendre · aussi [[أَحَبَّ]], {{jidhr}} formé par [[ح ب ب]]"]
          ] },
          { p: "Quand le {{jidhr}} est {{mahmuz}}, la hamza peut être à n'importe quelle place : la 1re ([[أَكَلَ]]), la 2e ([[سَأَلَ]]) ou la 3e ([[بَدَأَ]])." },
          { p: "Dans un mot {{mudaaf}}, les deux lettres identiques s'écrivent souvent une seule fois, avec le signe [[ـّ]]. [[مَدَّ]], c'est [[مَدَدَ]] en plus court." }
        ] },
        { titre: "Les {{jidhr:pl}} dits {{mutall:pl}}", blocs: [
          { p: "On les nomme d'après la place de la lettre faible." },
          { ex: [
            ["*وَجَدَ*", "{{mithal}} : la 1re lettre est faible", "[[و ج د]] · aussi [[وَضَعَ]], « il a posé »"],
            ["*قالَ*", "{{ajwaf}} : la 2e lettre est faible", "[[ق و ل]] · aussi [[باعَ]] ([[ب ي ع]]) et [[نامَ]] ([[ن و م]])"],
            ["*دَعا*", "{{naqis}} : la 3e lettre est faible", "[[د ع و]] · aussi [[رَمى]] ([[ر م ي]]) et [[اِنْتَهى]] ([[ن ه ي]])"],
            ["*رَوى*", "{{lafif-maqrun}} : deux lettres faibles côte à côte", "[[ر و ي]] · aussi [[كَوى]], « il a repassé »"],
            ["*وَقى*", "{{lafif-mafruq}} : deux lettres faibles séparées", "[[و ق ي]], l'idée de protéger"]
          ] },
          { p: "[[أَجْوَف]] veut dire « creux » : c'est le milieu qui est faible. [[ناقِص]] veut dire « incomplet » : la dernière lettre tombe souvent, comme dans l'ordre [[اُدْعُ]], « appelle ! »." },
          { p: "Pour le {{lafif}}, on dit où sont les deux lettres faibles. Quand elles se suivent, comme dans [[رَوى]], c'est un {{lafif-maqrun}}. Quand une autre lettre les sépare, comme dans [[وَقى]], c'est un {{lafif-mafruq}}." },
          { regle: "1re lettre faible : {{mithal}}.\n2e lettre faible : {{ajwaf}}.\n3e lettre faible : {{naqis}}.\nDeux lettres faibles côte à côte : {{lafif-maqrun}}.\nDeux lettres faibles séparées : {{lafif-mafruq}}." }
        ] },
        { titre: "Dans le cours", blocs: [
          { p: "Le {{jidhr}} de ces mots connus est {{mutall}}. La lettre faible se cache sous un alif ou change d'écriture." },
          { racine: ["u4-01", "u3-35", "u6-05", "u4-11", "u4-26"] },
          { p: "[[جاءَ]], « il est venu », a deux particularités. Son {{jidhr}}, formé par [[ج ي ء]], a un [[ي]] au milieu : il est {{ajwaf}}. Il contient aussi une hamza : il est {{mahmuz}}." }
        ] }
      ],
      questions: [
        { id: "s1d-1", q: "De quelle sorte est le {{jidhr}} de [[نامَ]], « il a dormi » ?", choix: ["{{ajwaf}} : la 2e lettre est faible", "{{mithal}} : la 1re lettre est faible", "{{naqis}} : la 3e lettre est faible", "{{sahih}} : aucune lettre faible"], bon: 0,
          pourquoi: "L'alif de [[نامَ]] cache un [[و]], et le {{jidhr}} est formé par [[ن و م]]. La lettre faible est au milieu : le {{jidhr}} est {{ajwaf}}." },
        { id: "s1d-2", q: "De quelle sorte est le {{jidhr}} de [[وَضَعَ]], « il a posé » ?", choix: ["{{mithal}}", "{{ajwaf}}", "{{naqis}}", "{{lafif}}"], bon: 0,
          pourquoi: "Le {{jidhr}} formé par [[و ض ع]] commence par un [[و]] : la 1re lettre est faible, il est {{mithal}}." },
        { id: "s1d-3", q: "De quelle sorte est le {{jidhr}} de [[أَكَلَ]], « il a mangé » ?", choix: ["{{mahmuz}}", "{{mutall}}", "{{mudaaf}}", "{{mithal}}"], bon: 0,
          pourquoi: "Le {{jidhr}} formé par [[ء ك ل]] contient une hamza à la 1re place. La hamza n'est pas une lettre faible : le {{jidhr}} est {{mahmuz}}, et on le range parmi les {{jidhr:pl}} dits {{sahih:pl}}." },
        { id: "s1d-4", q: "De quelle sorte est le {{jidhr}} de [[أَحَبَّ]], « il a aimé » ?", choix: ["{{mudaaf}}", "{{mahmuz}}", "{{ajwaf}}", "{{naqis}}"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ح ب ب]] : la 2e et la 3e lettre sont la même. Le [[أَ]] du début est une lettre ajoutée (le {{wazn}} du verbe est [[أَفْعَلَ]]), et le {{jidhr}} n'est donc pas {{mahmuz}}." },
        { id: "s1d-5", q: "[[يَكْوي]], « il repasse », vient du {{jidhr}} formé par [[ك و ي]]. De quelle sorte est-il ?", choix: ["{{lafif-maqrun}}", "{{lafif-mafruq}}", "{{ajwaf}} seulement", "{{naqis}} seulement"], bon: 0,
          pourquoi: "La 2e et la 3e lettre, [[و]] et [[ي]], sont faibles et se suivent. C'est un {{lafif-maqrun}}, comme [[رَوى]]." },
        { id: "s1d-6", q: "Lequel de ces {{jidhr:pl}} est {{sahih}} ?", arChoix: true, choix: ["ك ت ب", "ق و ل", "د ع و", "و ج د"], bon: 0,
          pourquoi: "[[ك ت ب]] n'a ni [[و]] ni [[ي]]. Les trois autres en ont un : au milieu ([[ق و ل]]), à la fin ([[د ع و]]) ou au début ([[و ج د]])." },
        { id: "s1d-7", q: "Pourquoi le {{jidhr}} de [[اِنْتَهى]], « il s'est terminé », est-il {{naqis}} ?", choix: ["Sa 3e lettre est faible : [[ن ه ي]]", "Il commence par [[ن]]", "Le verbe a des lettres ajoutées", "Sa 2e lettre est faible"], bon: 0,
          pourquoi: "Le [[ى]] final est le [[ي]] du {{jidhr}} formé par [[ن ه ي]]. La lettre faible est la dernière : le {{jidhr}} est {{naqis}}." },
        { id: "s1d-8", q: "Un {{jidhr}} qui est {{mahmuz}}, où le range-t-on ?", choix: ["Parmi les {{jidhr:pl}} dits {{sahih:pl}}", "Parmi les {{jidhr:pl}} dits {{mutall:pl}}", "Avec le {{lafif}}", "Avec le {{rubai}}"], bon: 0,
          pourquoi: "On range sous {{sahih}} trois sortes : [[سالِم]], {{mahmuz}} et {{mudaaf}}. La hamza n'est pas une lettre faible." },
        { id: "s1d-9", q: "[[وَقى]], « il a protégé », vient du {{jidhr}} formé par [[و ق ي]]. De quelle sorte est-il ?", choix: ["{{lafif-mafruq}}", "{{lafif-maqrun}}", "{{mithal}} seulement", "{{naqis}} seulement"], bon: 0,
          pourquoi: "La 1re et la 3e lettre, [[و]] et [[ي]], sont faibles, et le [[ق]] les sépare. C'est un {{lafif-mafruq}}." },
        { id: "s1d-10", q: "Lequel de ces verbes est {{lafif-maqrun}} ?", arChoix: true, choix: ["رَوى", "وَقى", "وَجَدَ", "دَعا"], bon: 0,
          pourquoi: "[[رَوى]] vient du {{jidhr}} formé par [[ر و ي]], où les deux lettres faibles se suivent. Dans [[و ق ي]], le [[ق]] les sépare : [[وَقى]] est {{lafif-mafruq}}. Les {{jidhr:pl}} de [[وَجَدَ]] et de [[دَعا]] n'ont qu'une lettre faible." },
        { id: "s1d-11", q: "Quel terme s'oppose au {{sahih}} ?", arChoix: true, choix: ["مُعْتَلّ", "مَهْموز", "مُضَعَّف", "مُجَرَّد"], bon: 0,
          pourquoi: "Un {{jidhr}} sans lettre faible est {{sahih}}, un {{jidhr}} qui contient [[و]] ou [[ي]] est {{mutall}}. Le {{mahmuz}} et le {{mudaaf}} sont des cas de {{sahih}}." }
      ]
    }
  ]
});
