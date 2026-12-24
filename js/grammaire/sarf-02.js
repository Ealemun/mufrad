"use strict";
/* Mufrad — ṣarf, chapitre 2 : les noms qui viennent d'une racine (ṣarf du nom).
   Source : Shifaa, « Les cours de Shifaa » (Sarf), partie « Sarf du Nom », pages 9 à 24 du livre (11 à 26 du PDF),
   avec le schéma général (p. 10) et le tableau des dérivés (p. 11). Le livre ne traite pas la nisba : la page qui
   lui est consacrée ici est ajoutée pour Mufrad.
   Explications rédigées pour Mufrad, exemples pris dans le vocabulaire du cours (js/unites, js/lexique.js) ;
   quand le cours n'a pas d'exemple, on prend celui du livre. À relire par un enseignant. */
GLOSSAIRE.push(
  { id: "jamid", groupe: "sarf", ar: "جامِد", genre: "m", fr: "mot figé", def: "Un nom qui ne sort d'aucun {{jidhr}} par un {{wazn}}. Certains ne donnent aucun dérivé, comme les mots venus d'autres langues. Le {{masdar}} est aussi un {{jamid}}, et c'est de lui que sortent les dérivés." },
  { id: "mushtaqq", groupe: "sarf", ar: "مُشْتَقّ", pl: "مُشْتَقّات", genre: "m", fr: "mot dérivé", frPl: "mots dérivés", def: "Un mot fait avec les lettres d'un {{jidhr}} posées dans un {{wazn}}. Il porte le sens des deux. Le {{jidhr}} formé par [[د ر س]], sur le {{wazn}} [[مَفْعَلَة]], donne [[مَدْرَسَة]], le lieu où l'on étudie." },
  { id: "masdar", groupe: "sarf", ar: "مَصْدَر", pl: "مَصادِر", genre: "m", fr: "nom d'action", frPl: "noms d'action", def: "Le nom qui désigne l'action elle-même, sans personne et sans temps : [[دِراسَة]], « les études, le fait d'étudier ». Pour un verbe {{thulathi}} {{mujarrad}}, il s'apprend par cœur. Pour un verbe {{mazid}}, il suit un {{wazn}} fixe." },
  { id: "ism-fail", groupe: "sarf", ar: "اِسْمُ الفاعِل", genre: "m", fr: "nom de celui qui agit", def: "Le nom de celui qui fait l'action. Pour un verbe {{thulathi}} {{mujarrad}}, son {{wazn}} est [[فاعِل]] ([[طالِب]]). Pour les autres, on part du {{mudari}}, on met [[مُ]] au début et une {{kasra}} sous l'avant-dernière lettre ([[مُدَرِّس]])." },
  { id: "ism-maful", groupe: "sarf", ar: "اِسْمُ المَفْعول", genre: "m", fr: "nom de celui qui subit l'action", def: "Le nom de celui ou de ce qui subit l'action. Pour un verbe {{thulathi}} {{mujarrad}}, son {{wazn}} est [[مَفْعول]] ([[مَكْتوب]]). Pour les autres, on suit la recette du {{ism-fail}}, avec une {{fatha}} sur l'avant-dernière lettre ([[مُدَرَّس]])." },
  { id: "sifa-mushabbaha", groupe: "sarf", ar: "الصِّفَةُ المُشَبَّهَة", genre: "f", fr: "qualité durable", def: "Un adjectif qui décrit une qualité qui dure, comme être grand ou être proche. Son {{wazn}} le plus courant est [[فَعيل]] ([[كَبير]], [[قَريب]]). Son nom veut dire « qui ressemble au {{ism-fail}} »." },
  { id: "mubalagha", groupe: "sarf", ar: "صيغَةُ المُبالَغَة", genre: "f", fr: "forme d'intensité", def: "Le nom de celui qui fait l'action beaucoup, ou très bien. Ses {{wazn:pl}} les plus courants sont [[فَعّال]] ([[وَهّاب]]) et [[فَعول]] ([[غَفور]])." },
  { id: "tafdil", groupe: "sarf", ar: "اِسْمُ التَّفْضيل", genre: "m", fr: "nom de comparaison", def: "Le nom qui dit « plus… que » ou « le plus… ». Il suit le {{wazn}} [[أَفْعَل]] au masculin ([[أَكْبَر]]) et [[فُعْلى]] au féminin ([[كُبْرى]])." },
  { id: "ism-makan", groupe: "sarf", ar: "اِسْمُ المَكان", genre: "m", fr: "nom de lieu", def: "Le nom du lieu où se fait l'action : [[مَدْرَسَة]], le lieu où l'on étudie. Pour un verbe {{thulathi}} {{mujarrad}}, ses {{wazn:pl}} sont [[مَفْعَل]], [[مَفْعِل]] et [[مَفْعَلَة]]." },
  { id: "ism-zaman", groupe: "sarf", ar: "اِسْمُ الزَّمان", genre: "m", fr: "nom de temps", def: "Le nom du moment où se fait l'action. Il a les mêmes {{wazn:pl}} que le {{ism-makan}} : [[مَغْرِب]], le moment où le soleil se couche." },
  { id: "ism-ala", groupe: "sarf", ar: "اِسْمُ الآلَة", genre: "m", fr: "nom d'outil", def: "Le nom de l'outil qui sert à faire l'action. Ses {{wazn:pl}} anciens sont [[مِفْعَل]], [[مِفْعال]] ([[مِفْتاح]]) et [[مِفْعَلَة]]. D'autres, plus récents, comme [[فَعّالَة]] ([[ثَلّاجَة]]) ou [[فَعّال]] ([[سَخّان]]), servent aussi." },
  { id: "tasghir", groupe: "sarf", ar: "التَّصْغير", genre: "m", fr: "diminutif", def: "Le nom rendu « petit » par un {{wazn}}, [[فُعَيْل]] pour un nom de trois lettres ([[أُخَيّ]], « petit frère »). Il peut aussi dire l'affection." },
  { id: "nisba", groupe: "sarf", ar: "النِّسْبَة", genre: "f", fr: "adjectif d'appartenance", def: "L'adjectif fait en ajoutant [[ـِيّ]] à un nom, pour dire « qui vient de, qui appartient à » : [[مِصْر]] donne [[مِصْرِيّ]], « égyptien »." },
  { id: "mufrad", groupe: "sarf", ar: "مُفْرَد", genre: "m", fr: "singulier", def: "Le nom qui désigne une seule personne ou une seule chose : [[طالِب]], « un étudiant »." },
  { id: "muthanna", groupe: "sarf", ar: "مُثَنّى", genre: "m", fr: "duel", def: "Le nom qui désigne deux personnes ou deux choses. On ajoute [[ـانِ]] ou [[ـَيْنِ]] au singulier : [[طالِبانِ]], « deux étudiants »." },
  { id: "jam", groupe: "sarf", ar: "جَمْع", pl: "جُموع", genre: "m", fr: "pluriel", frPl: "pluriels", def: "Le nom qui désigne plus de deux personnes ou choses. Le {{jam}} sain ajoute une fin au singulier ([[ـونَ]], [[ـينَ]], [[ـات]]). Le {{jam-taksir}} change le mot à l'intérieur." },
  { id: "jam-taksir", groupe: "sarf", ar: "جَمْعُ التَّكْسير", genre: "m", fr: "pluriel brisé", def: "Le pluriel qui change les voyelles ou les lettres à l'intérieur du mot : [[غُرْفَة]] donne [[غُرَف]]. Aucune règle unique ne le donne, on l'apprend avec chaque mot." },
  { id: "jam-qilla", groupe: "sarf", ar: "جَمْعُ القِلَّة", genre: "m", fr: "pluriel de petit nombre", def: "Le {{jam-taksir}} qui sert pour trois à dix. Il a quatre {{wazn:pl}} : [[أَفْعُل]], [[أَفْعال]], [[أَفْعِلَة]] et [[فِعْلَة]], comme dans [[أَشْهُر]], « quelques mois »." },
  { id: "jam-kathra", groupe: "sarf", ar: "جَمْعُ الكَثْرَة", genre: "m", fr: "pluriel de grand nombre", def: "Le {{jam-taksir}} qui sert pour un grand nombre. Il a vingt-trois {{wazn:pl}}, dont [[فُعول]] : [[شُهور]], « des mois »." },
  { id: "ism-jins", groupe: "sarf", ar: "اِسْمُ الجِنْس", genre: "m", fr: "nom de catégorie", def: "Un nom qui désigne une matière ou toute une espèce. Pour une matière, comme [[ماء]], « eau », on le dit [[إِفْرادِيّ]]. Pour un groupe dont un seul se dit avec [[ة]] ou [[ـِيّ]], comme [[شَجَر]], « des arbres », et [[شَجَرَة]], « un arbre », on le dit [[جَمْعِيّ]]." },
  { id: "ism-jam", groupe: "sarf", ar: "اِسْمُ الجَمْع", genre: "m", fr: "nom de pluriel", def: "Un nom qui a le sens d'un pluriel sans avoir de singulier fait de ses lettres : [[قَوْم]], « des gens », [[نِساء]], « des femmes »." }
);

GRAMMAIRE.push({
  n: 102,
  domaine: "sarf",
  titre: "Les noms qui viennent d'un {{jidhr}}",
  ar: "صَرْفُ الاسْمِ",
  conseil: "Conseillé après l'unité 8",
  relu: false,
  lecons: [
    // --- Leçon 1 : livre p. 9 à 12 (PDF 11 à 14)
    {
      id: "s2a", titre: "{{jamid}}, {{mushtaqq}} et {{masdar}}", resume: "Mots figés ou dérivés, et le nom de l'action",
      vers: [],
      termes: ["jamid", "mushtaqq", "masdar"],
      pages: [
        { titre: "Deux sortes de noms", blocs: [
          { p: "Les noms se rangent en deux familles. Le {{jamid}} est un mot *figé*, qui ne sort d'aucun {{jidhr}} par un {{wazn}}. Le {{mushtaqq}} est un mot *dérivé*, fabriqué avec les lettres d'un {{jidhr}}." },
          { p: "Certains {{jamid}} ne donnent aucun autre mot. C'est le cas des mots venus d'autres langues, qui n'ont pas de {{jidhr}} arabe." },
          { ex: [
            ["تِلْفاز", "télévision", "Venu d'une autre langue, il n'a pas de {{jidhr}}."],
            ["شاي", "thé", "Aucun autre mot ne sort de lui."],
            ["أَرُزّ", "riz", "Lui non plus n'a pas de {{jidhr}} arabe."]
          ] },
          { p: "Le {{masdar}}, le nom de l'action, est lui aussi un {{jamid}}. C'est de lui que sortent tous les dérivés." }
        ] },
        { titre: "Le {{mushtaqq}}, un {{jidhr}} posé dans un {{wazn}}", blocs: [
          { p: "Pour fabriquer un {{mushtaqq}}, on prend les lettres du {{jidhr}} et on les pose dans un {{wazn}}. Le mot obtenu garde *le sens du {{jidhr}}* et reçoit *le sens du {{wazn}}*." },
          { ex: [
            ["د ر س", "le {{jidhr}}, l'idée d'étudier", ""],
            ["مَفْعَلَة", "le {{wazn}}, le lieu où l'on fait l'action", ""],
            ["مَ*دْرَسَ*ة", "« école », le lieu où l'on étudie", "Les lettres en couleur sont celles du {{jidhr}}."]
          ] },
          { p: "Ces mots du cours partagent ce {{jidhr}}. Ses lettres sont en couleur, les lettres ajoutées en gris." },
          { racine: ["u7-27", "u4-07", "w35", "u7-17", "u8-14"] },
          { regle: "{{jidhr}} + {{wazn}} = sens du {{jidhr}} + sens du {{wazn}}.\nLes dérivés sont des {{ism:pl}} ou des {{fil:pl}}." }
        ] },
        { titre: "Le {{masdar}} d'un verbe {{thulathi}} {{mujarrad}}", blocs: [
          { p: "Le {{masdar}} désigne l'action seule, sans dire qui la fait ni quand : « le fait d'étudier », « le travail »." },
          { p: "Pour un verbe {{thulathi}} {{mujarrad}}, il n'y a *pas de {{wazn}} fixe*. Il faut apprendre chaque {{masdar}} par cœur, avec son verbe." },
          { ex: [
            ["دَرَسَ ← دِراسَة", "étudier → les études", "Sur le {{wazn}} [[فِعالَة]]"],
            ["عَمِلَ ← عَمَل", "travailler → le travail", "Sur le {{wazn}} [[فَعَل]]"],
            ["كَتَبَ ← كِتابَة", "écrire → l'écriture", "Sur le {{wazn}} [[فِعالَة]]"]
          ] },
          { regle: "Verbe {{thulathi}} {{mujarrad}} : le {{masdar}} s'apprend par cœur.\nVerbe {{mazid}} : le {{masdar}} suit un {{wazn}} fixe." }
        ] },
        { titre: "Le {{masdar}} des verbes {{mazid}}", blocs: [
          { p: "Dès que le verbe a des lettres ajoutées, son {{masdar}} se fabrique toujours de la même façon. Le tableau donne les formes principales." },
          { ex: [
            ["فَعَّلَ ← تَفْعيل", "[[فَضَّلَ]] « préférer » → [[تَفْضيل]]", "Aussi [[تَمْريض]], « les soins infirmiers »."],
            ["فاعَلَ ← مُفاعَلَة", "[[شاهَدَ]] « regarder » → [[مُشاهَدَة]]", "On trouve aussi [[فِعال]]."],
            ["أَفْعَلَ ← إِفْعال", "[[أَرادَ]] « vouloir » → [[إِرادَة]]", "Le {{jidhr}} a une lettre faible au milieu, d'où le [[ة]] final."],
            ["اِفْتَعَلَ ← اِفْتِعال", "[[اِخْتَبَرَ]] « tester » → [[اِخْتِبار]]", "« examen »"],
            ["اِسْتَفْعَلَ ← اِسْتِفْعال", "[[اِسْتَراحَ]] « se reposer » → [[اِسْتِراحَة]]", "Ici aussi, la lettre faible du milieu donne un [[ة]] final."]
          ] },
          { p: "Les autres formes suivent le même principe : [[تَفاعَلَ]] donne [[تَفاعُل]], [[تَفَعَّلَ]] donne [[تَفَعُّل]], [[اِنْفَعَلَ]] donne [[اِنْفِعال]]." },
          { p: "Certains {{masdar}} commencent par un [[م]], comme [[مَوْعِد]], « rendez-vous »." }
        ] }
      ],
      questions: [
        { id: "s2a-1", q: "Lequel de ces mots est un {{jamid}} qui ne donne aucun dérivé ?", arChoix: true, choix: ["تِلْفاز", "مَدْرَسَة", "مُدَرِّس", "دِراسَة"], bon: 0,
          pourquoi: "[[تِلْفاز]] vient d'une autre langue et n'a pas de {{jidhr}} arabe. Les trois autres sortent du {{jidhr}} formé par [[د ر س]]." },
        { id: "s2a-2", q: "Quel est le {{jidhr}} de ce mot ?", ar: "مَدْرَسَة", fr: "école", arChoix: true, choix: ["د ر س", "م د ر", "ر س ة", "م د س"], bon: 0,
          pourquoi: "Le [[م]] du début et le [[ة]] de la fin viennent du {{wazn}} [[مَفْعَلَة]]. Il reste [[د ر س]], l'idée d'étudier." },
        { id: "s2a-3", q: "Que contient le sens d'un {{mushtaqq}} ?", choix: ["Le sens de son {{jidhr}} et celui de son {{wazn}}", "Le sens de son {{jidhr}} seulement", "Le sens de son {{wazn}} seulement", "Un sens sans lien avec son {{jidhr}}"], bon: 0,
          pourquoi: "{{jidhr}} + {{wazn}} = sens du {{jidhr}} + sens du {{wazn}}. [[مَدْرَسَة]] dit « étudier » et « lieu »." },
        { id: "s2a-4", q: "Quel est le {{masdar}} de ce verbe ?", ar: "دَرَسَ", fr: "il a étudié", arChoix: true, choix: ["دِراسَة", "مَدْرَسَة", "مُدَرِّس", "مَدْروس"], bon: 0,
          pourquoi: "[[دِراسَة]] désigne l'action d'étudier. [[مَدْرَسَة]] est le lieu, [[مُدَرِّس]] la personne qui enseigne, [[مَدْروس]] ce qui est étudié." },
        { id: "s2a-5", q: "Pourquoi faut-il apprendre par cœur le {{masdar}} de [[دَرَسَ]] ?", choix: ["Son {{masdar}} ne suit aucun {{wazn}} fixe", "C'est un verbe {{mazid}}", "Son {{jidhr}} a une lettre faible", "Ce verbe n'a pas de {{masdar}}"], bon: 0,
          pourquoi: "[[دَرَسَ]] est {{thulathi}} {{mujarrad}}. Pour ces verbes, aucun {{wazn}} fixe ne donne le {{masdar}}, on l'apprend donc avec son verbe." },
        { id: "s2a-6", q: "Quel est le {{masdar}} de ce verbe ?", ar: "اِنْتَظَرَ", fr: "il a attendu", arChoix: true, choix: ["اِنْتِظار", "مُنْتَظِر", "تَنْظير", "نَظْرَة"], bon: 0,
          pourquoi: "[[اِنْتَظَرَ]] suit [[اِفْتَعَلَ]], dont le {{masdar}} est [[اِفْتِعال]], d'où [[اِنْتِظار]]. [[مُنْتَظِر]] est celui qui attend." },
        { id: "s2a-7", q: "Quel est le {{masdar}} de ce verbe ?", ar: "فَضَّلَ", fr: "il a préféré", arChoix: true, choix: ["تَفْضيل", "تَفَضُّل", "مُفَضِّل", "فَضْل"], bon: 0,
          pourquoi: "[[فَعَّلَ]] donne [[تَفْعيل]], donc [[فَضَّلَ]] donne [[تَفْضيل]]. [[تَفَضُّل]] est le {{masdar}} d'un autre verbe, [[تَفَضَّلَ]]." },
        { id: "s2a-8", q: "Quel est le {{masdar}} de ce verbe ?", ar: "شاهَدَ", fr: "il a regardé", arChoix: true, choix: ["مُشاهَدَة", "مُشاهِد", "شاهِد", "شُهود"], bon: 0,
          pourquoi: "[[فاعَلَ]] donne [[مُفاعَلَة]], donc [[شاهَدَ]] donne [[مُشاهَدَة]], un mot du cours. [[مُشاهِد]] est celui qui regarde." }
      ]
    },

    // --- Leçon 2 : livre p. 11, 13 à 16 (PDF 13, 15 à 18), et la synthèse p. 36 à 39
    {
      id: "s2b", titre: "Celui qui agit, celui qui subit", resume: "{{ism-fail}}, {{ism-maful}} et les adjectifs qui leur ressemblent",
      vers: [],
      termes: ["ism-fail", "ism-maful", "sifa-mushabbaha", "mubalagha"],
      pages: [
        { titre: "Le {{ism-fail}} d'un verbe {{mujarrad}}", blocs: [
          { p: "Le {{ism-fail}} est le nom de *celui qui fait l'action*. Pour un verbe {{thulathi}} {{mujarrad}}, il suit toujours le {{wazn}} [[فاعِل]], avec un alif après la 1re lettre et une {{kasra}} sous la 2e." },
          { ex: [
            ["طَلَبَ ← طالِب", "demander → celui qui demande le savoir, l'étudiant", ""],
            ["ذَهَبَ ← ذاهِب", "partir → celui qui s'en va", ""],
            ["باعَ ← بائِع", "vendre → celui qui vend, le vendeur", "La lettre faible du milieu devient [[ئ]]."]
          ] },
          { racine: ["u5-31", "x07", "u4-03", "u6-37"] },
          { p: "Le {{wazn}} [[فاعِل]] revient souvent dans le cours. Les nombres ordinaux le suivent aussi : [[ثالِث]], « troisième », et [[رابِع]], « quatrième »." },
          { scheme: "فاعِل" }
        ] },
        { titre: "Le {{ism-fail}} des verbes {{mazid}}", blocs: [
          { p: "Pour un verbe qui a des lettres ajoutées, on part de son {{mudari}}." },
          { ex: [
            ["*يُ*دَرِّسُ", "1. Le {{mudari}} : « il enseigne »", ""],
            ["*مُ*دَرِّس", "2. On remplace la lettre du début par [[مُ]]", ""],
            ["مُدَ*رِّ*س", "3. On met une {{kasra}} sous l'avant-dernière lettre", "« enseignant »"]
          ] },
          { p: "Ici, l'avant-dernière lettre avait déjà une {{kasra}}. Dans [[يَتَأَخَّرُ]], elle a une {{fatha}}, et l'on obtient pourtant [[مُتَأَخِّر]], « en retard »." },
          { ex: [
            ["يُسافِرُ ← مُسافِر", "il voyage → celui qui voyage, le voyageur", ""],
            ["يَسْتَأْجِرُ ← مُسْتَأْجِر", "il loue → celui qui loue, le locataire", ""],
            ["يُؤَجِّرُ ← مُؤَجِّر", "il donne en location → celui qui donne en location, le bailleur", ""],
            ["يُمَرِّضُ ← مُمَرِّض", "il soigne → celui qui soigne, l'infirmier", ""]
          ] },
          { scheme: "مُفَعِّل" },
          { regle: "{{ism-fail}} d'un verbe {{mazid}} : on part du {{mudari}}, on met [[مُ]] au début et une {{kasra}} sous l'avant-dernière lettre." }
        ] },
        { titre: "Le {{ism-maful}}, celui qui subit l'action", blocs: [
          { p: "Le {{ism-maful}} est le nom de celui ou de ce qui *subit l'action*. Il existe seulement pour un verbe qui a un complément d'objet." },
          { p: "Pour un verbe {{thulathi}} {{mujarrad}}, son {{wazn}} est [[مَفْعول]]. Ces deux exemples sont faits avec des verbes déjà connus." },
          { ex: [
            ["كَتَبَ ← مَكْتوب", "écrire → ce qui est écrit", ""],
            ["طَلَبَ ← مَطْلوب", "demander → ce qui est demandé", ""]
          ] },
          { p: "Pour un verbe {{mazid}}, c'est la même recette, sauf que l'avant-dernière lettre prend une {{fatha}}." },
          { ex: [
            ["يُدَرِّسُ ← مُدَ*رَّ*س", "il enseigne → ce qui est enseigné", ""],
            ["يُحَرِّمُ ← مُحَ*رَّ*م", "il rend sacré → ce qui est rendu sacré", "Le nom du premier mois de l'année : [[مُحَرَّم]]."]
          ] },
          { regle: "Même recette pour les deux : {{kasra}} pour celui qui agit, {{fatha}} pour celui qui subit." }
        ] },
        { titre: "Une seule voyelle change le sens", blocs: [
          { p: "Avec les verbes {{mazid}}, le {{ism-fail}} et le {{ism-maful}} ont les mêmes lettres. Seule la voyelle de l'avant-dernière lettre les distingue." },
          { ex: [
            ["مُدَ*رِّ*س · مُدَ*رَّ*س", "celui qui enseigne · ce qui est enseigné", ""],
            ["مُؤَ*جِّ*ر · مُؤَ*جَّ*ر", "le bailleur · ce qui est loué", ""]
          ] },
          { p: "Le locataire et le bailleur viennent du même {{jidhr}}, avec deux verbes différents. Le locataire vient de [[اِسْتَأْجَرَ]], « louer », le bailleur de [[أَجَّرَ]], « donner en location »." },
          { racine: ["u3-50", "u3-51"] }
        ] },
        { titre: "La {{sifa-mushabbaha}}, une qualité qui dure", blocs: [
          { p: "Pour dire une qualité qui dure, comme être grand ou être proche, on emploie la {{sifa-mushabbaha}}. Son nom veut dire « qui ressemble au {{ism-fail}} »." },
          { p: "Elle a une dizaine de {{wazn:pl}}. Le plus courant, [[فَعيل]], revient sans cesse dans le cours : [[كَريم]], « généreux »." },
          { scheme: "فَعيل" },
          { p: "Le {{wazn}} [[فَعْلان]] sert pour la faim ou la soif." },
          { scheme: "فَعْلان" },
          { p: "Les couleurs suivent [[أَفْعَل]] au masculin et [[فَعْلاء]] au féminin : [[أَبْيَض]] · [[بَيْضاء]], « blanc · blanche »." }
        ] },
        { titre: "La {{mubalagha}}, faire beaucoup", blocs: [
          { p: "La {{mubalagha}} désigne celui qui fait l'action *beaucoup*, ou *très bien*. On la trouve souvent dans les noms d'Allah." },
          { ex: [
            ["وَهّاب", "Celui qui donne sans cesse", "Sur le {{wazn}} [[فَعّال]]"],
            ["غَفور", "Celui qui pardonne beaucoup", "Sur le {{wazn}} [[فَعول]]"],
            ["خَبير", "Celui qui sait tout en détail", "Sur le {{wazn}} [[فَعيل]], comme [[كَبير]]"],
            ["عَلّامَة", "un très grand savant", "Sur le {{wazn}} [[فَعّالَة]]"]
          ] },
          { p: "Un même {{wazn}} peut servir à plusieurs sortes de mots. Dans le cours, [[فَعّال]] donne un métier, [[طَيّار]], « pilote », et un outil, [[سَخّان]], « chauffe-eau »." },
          { scheme: "فَعّال" }
        ] }
      ],
      questions: [
        { id: "s2b-1", q: "Quel est le {{ism-fail}} de ce verbe ?", ar: "ذَهَبَ", fr: "il est parti", arChoix: true, choix: ["ذاهِب", "مَذْهوب", "ذَهاب", "مَذْهَب"], bon: 0,
          pourquoi: "Le verbe est {{thulathi}} {{mujarrad}}, il suit [[فاعِل]] : [[ذاهِب]], « qui s'en va »." },
        { id: "s2b-2", q: "Quel est le {{ism-fail}} de ce verbe ?", ar: "يُدَرِّسُ", fr: "il enseigne", arChoix: true, choix: ["مُدَرِّس", "مُدَرَّس", "مَدْرَسَة", "دارِس"], bon: 0,
          pourquoi: "On remplace [[يُ]] par [[مُ]] et on met une {{kasra}} sous l'avant-dernière lettre, ce qui donne [[مُدَرِّس]]. Avec une {{fatha}}, [[مُدَرَّس]] serait ce qui est enseigné." },
        { id: "s2b-3", q: "Dans la recette, par quoi remplace-t-on la lettre du début du {{mudari}} ?", choix: ["Par [[مُ]]", "Par [[مَ]]", "Par [[مِ]]", "Par [[مُسْ]]"], bon: 0,
          pourquoi: "C'est toujours [[مُ]], avec une {{damma}} : [[مُدَرِّس]], [[مُسافِر]], [[مُسْتَأْجِر]]." },
        { id: "s2b-4", q: "Quel est le {{ism-fail}} de ce verbe ?", ar: "يُسافِرُ", fr: "il voyage", arChoix: true, choix: ["مُسافِر", "مُسافَر", "سافِر", "مُسَفِّر"], bon: 0,
          pourquoi: "[[يُ]] devient [[مُ]], et l'avant-dernière lettre garde sa {{kasra}}. On obtient [[مُسافِر]], « voyageur »." },
        { id: "s2b-5", q: "Que désigne ce mot, avec une {{fatha}} sur le [[ر]] ?", ar: "مُدَرَّس", fr: "", choix: ["Ce qui est enseigné", "Celui qui enseigne", "Le lieu où l'on enseigne", "Le fait d'enseigner"], bon: 0,
          pourquoi: "La {{fatha}} sur l'avant-dernière lettre marque le {{ism-maful}}, ce qui subit l'action d'enseigner." },
        { id: "s2b-6", q: "De quelle sorte est ce mot ?", ar: "مُسْتَأْجِر", fr: "locataire", choix: ["{{ism-fail}}", "{{ism-maful}}", "{{masdar}}", "{{sifa-mushabbaha}}"], bon: 0,
          pourquoi: "[[يَسْتَأْجِرُ]] devient [[مُسْتَأْجِر]], avec une {{kasra}} sous le [[ج]]. C'est celui qui fait l'action de louer." },
        { id: "s2b-7", q: "Pourquoi le verbe [[ذَهَبَ]] n'a-t-il pas de {{ism-maful}} ?", choix: ["Il n'a pas de complément d'objet", "Il n'a que trois lettres", "Son {{jidhr}} a une lettre faible", "Il est au {{madi}}"], bon: 0,
          pourquoi: "On ne « part » personne. Sans objet, personne ne subit l'action, donc pas de {{ism-maful}}." },
        { id: "s2b-8", q: "Sur quel {{wazn}} est ce mot ?", ar: "قَريب", fr: "proche", arChoix: true, choix: ["فَعيل", "فاعِل", "فَعّال", "مَفْعول"], bon: 0,
          pourquoi: "[[قَريب]] suit [[فَعيل]], le {{wazn}} le plus courant de la {{sifa-mushabbaha}}, comme [[كَبير]] et [[بَعيد]]." }
      ]
    },

    // --- Leçon 3 : livre p. 17 à 19 (PDF 19 à 21)
    {
      id: "s2c", titre: "Comparer, situer, désigner l'outil", resume: "{{tafdil}}, {{ism-makan}}, {{ism-zaman}} et {{ism-ala}}",
      vers: [],
      termes: ["tafdil", "ism-makan", "ism-zaman", "ism-ala"],
      pages: [
        { titre: "Le {{tafdil}}, plus grand, le plus grand", blocs: [
          { p: "Le {{tafdil}} sert à comparer. Au masculin, il suit le {{wazn}} [[أَفْعَل]], au féminin [[فُعْلى]]." },
          { ex: [
            ["كَبير ← *أَ*كْبَر", "grand → plus grand", "féminin : [[كُبْرى]]"],
            ["فَضْل ← *أَ*فْضَل", "mérite → meilleur", "un mot du cours"],
            ["الأُولى", "la première", "Féminin de [[أَوَّل]], sur le {{wazn}} [[فُعْلى]]."]
          ] },
          { p: "Deux mots très courants ont perdu leur alif : [[خَيْر]], « meilleur », et [[شَرّ]], « pire »." },
          { p: "Dans la phrase, le {{tafdil}} se place entre ce qu'on compare et la préposition [[مِنْ]]." },
          { ex: [
            ["البَيْتُ *أَكْبَرُ* مِنَ الشَّقَّةِ", "La maison est plus grande que l'appartement.", "Même modèle : [[مُحَمَّدٌ أَكْبَرُ مِنْ زَيْدٍ]]."]
          ] },
          { p: "Le {{tafdil}} se forme sur un verbe {{thulathi}} qui ne désigne ni une couleur ni un défaut, et dont l'action peut être plus ou moins forte. On ne dit pas « plus mort »." }
        ] },
        { titre: "Le lieu et le moment de l'action", blocs: [
          { p: "Le {{ism-makan}} désigne le lieu où se fait l'action. Pour un verbe {{thulathi}} {{mujarrad}}, il a trois {{wazn:pl}}, et le verbe décide lequel. On apprend chaque mot." },
          { scheme: "مَفْعَل" },
          { scheme: "مَفْعِل" },
          { scheme: "مَفْعَلَة" },
          { p: "Le {{ism-zaman}} désigne le *moment* de l'action, avec les mêmes {{wazn:pl}}. Un mot du cours en est l'exemple : [[مَغْرِب]], le moment où le soleil se couche." },
          { racine: ["u6-03", "x19", "u3-23", "u5-06"] }
        ] },
        { titre: "Lieu et temps d'un verbe {{mazid}}", blocs: [
          { p: "Quand le verbe a des lettres ajoutées, le {{ism-makan}} et le {{ism-zaman}} prennent *le {{wazn}} du {{ism-maful}}*." },
          { ex: [
            ["اِسْتَشْفى ← مُسْتَشْفى", "se faire soigner → hôpital", ""],
            ["اِخْتَبَرَ ← مُخْتَبَر", "tester → laboratoire", ""],
            ["صَلّى ← مُصَلّى", "prier → salle de prière", ""]
          ] },
          { p: "Ces mots ont donc la même forme qu'un {{ism-maful}}. C'est la phrase qui dit si [[مُخْتَبَر]] est le laboratoire ou ce qui est testé." }
        ] },
        { titre: "Le {{ism-ala}}, l'outil", blocs: [
          { p: "Le {{ism-ala}} désigne l'outil qui sert à faire l'action. Ses {{wazn:pl}} anciens commencent par [[مِ]]." },
          { ex: [
            ["مِصْعَد", "ascenseur", "Sur le {{wazn}} [[مِفْعَل]]"],
            ["مِفْتاح", "clé", "Sur le {{wazn}} [[مِفْعال]]"],
            ["مِلْعَقَة", "cuillère", "Sur le {{wazn}} [[مِفْعَلَة]]"]
          ] },
          { p: "D'autres {{wazn:pl}}, plus récents, servent aussi pour les outils. Deux mots du cours en viennent : [[ثَلّاجَة]] et [[سَخّان]]." },
          { ex: [
            ["ثَلّاجَة", "réfrigérateur", "Sur le {{wazn}} [[فَعّالَة]]. Son {{jidhr}} est formé par [[ث ل ج]], la glace."],
            ["سَخّان", "chauffe-eau", "Sur le {{wazn}} [[فَعّال]]. Son {{jidhr}} est formé par [[س خ ن]], chauffer."],
            ["حاسوب", "ordinateur", "Sur le {{wazn}} [[فاعول]]. Son {{jidhr}} est formé par [[ح س ب]], compter."]
          ] },
          { racine: ["u3-31", "u3-32", "u7-05"] },
          { p: "Le {{wazn}} [[فَعّالَة]] donne d'autres mots du cours. Il met sur la piste, et c'est le sens qui dit si le mot est vraiment un outil." },
          { scheme: "فَعّالَة" }
        ] }
      ],
      questions: [
        { id: "s2c-1", q: "Quel est le {{tafdil}} de ce mot ?", ar: "كَبير", fr: "grand", arChoix: true, choix: ["أَكْبَر", "كُبْرى", "كِبار", "مُكَبَّر"], bon: 0,
          pourquoi: "Le {{wazn}} [[أَفْعَل]] donne [[أَكْبَر]], « plus grand ». [[كُبْرى]] est son féminin, et [[كِبار]] le pluriel de [[كَبير]]." },
        { id: "s2c-2", q: "Dans cette phrase, quel mot est le {{tafdil}} ?", ar: "البَيْتُ أَكْبَرُ مِنَ الشَّقَّةِ", fr: "La maison est plus grande que l'appartement.", arChoix: true, choix: ["أَكْبَرُ", "البَيْتُ", "الشَّقَّةِ", "مِنَ"], bon: 0,
          pourquoi: "[[أَكْبَرُ]] suit [[أَفْعَل]]. [[البَيْتُ]] est ce qu'on compare, [[الشَّقَّةِ]] ce à quoi on le compare." },
        { id: "s2c-3", q: "Quel est le féminin de ce mot ?", ar: "أَكْبَر", fr: "plus grand", arChoix: true, choix: ["كُبْرى", "أَكْبَرَة", "كَبيرَة", "كِبْرَة"], bon: 0,
          pourquoi: "Le féminin du {{tafdil}} est sur le {{wazn}} [[فُعْلى]] : [[كُبْرى]], comme [[الأُولى]] pour [[أَوَّل]]." },
        { id: "s2c-4", q: "Que désigne ce mot ?", ar: "مَطْعَم", fr: "", choix: ["Le lieu où l'on mange", "Celui qui donne à manger", "La nourriture", "L'outil pour manger"], bon: 0,
          pourquoi: "Le {{wazn}} [[مَفْعَل]] sert au {{ism-makan}}. [[مَطْعَم]] est le restaurant, le lieu où l'on mange." },
        { id: "s2c-5", q: "Ce mot est un {{ism-zaman}}. Que veut-il dire ?", ar: "مَغْرِب", fr: "", choix: ["Le moment où le soleil se couche", "Le lieu où l'on se prosterne", "Celui qui va vers l'ouest", "L'outil pour mesurer le temps"], bon: 0,
          pourquoi: "[[مَغْرِب]], sur le {{wazn}} [[مَفْعِل]], désigne le moment du coucher du soleil, et la prière de ce moment." },
        { id: "s2c-6", q: "Ce mot est le {{ism-makan}} d'un verbe {{mazid}}. Sur quel {{wazn}} est-il fait ?", ar: "مُسْتَشْفى", fr: "hôpital", choix: ["Celui du {{ism-maful}}", "Celui du {{ism-fail}}", "Celui du {{masdar}}", "Celui du {{tafdil}}"], bon: 0,
          pourquoi: "Pour un verbe {{mazid}}, le {{ism-makan}} prend le {{wazn}} du {{ism-maful}}, ici [[مُسْتَفْعَل]]." },
        { id: "s2c-7", q: "Lequel de ces mots est un {{ism-ala}} ?", arChoix: true, choix: ["ثَلّاجَة", "مَطْبَخ", "طالِب", "مُسافِر"], bon: 0,
          pourquoi: "[[ثَلّاجَة]], sur le {{wazn}} [[فَعّالَة]], est l'outil qui refroidit. [[مَطْبَخ]] est un lieu, [[طالِب]] et [[مُسافِر]] des personnes." },
        { id: "s2c-8", q: "Quel est le {{jidhr}} de ce mot ?", ar: "مَطْبَخ", fr: "cuisine", arChoix: true, choix: ["ط ب خ", "م ط ب", "ط ب ق", "م ب خ"], bon: 0,
          pourquoi: "Le [[م]] du début vient du {{wazn}} [[مَفْعَل]]. Il reste [[ط ب خ]], l'idée de cuisiner." }
      ]
    },

    // --- Leçon 4 : livre p. 20 à 23 (PDF 22 à 25)
    {
      id: "s2d", titre: "Un, deux, plusieurs : le nombre et le genre", resume: "{{mufrad}}, {{muthanna}}, {{jam}} sain et {{jam-taksir}}, masculin et féminin",
      vers: [],
      termes: ["mufrad", "muthanna", "jam", "jam-taksir", "jam-qilla", "jam-kathra", "ism-jins", "ism-jam"],
      pages: [
        { titre: "Le {{mufrad}} et le {{muthanna}}", blocs: [
          { p: "L'arabe distingue un, deux et plusieurs. Le {{mufrad}} désigne un seul, le {{muthanna}} deux, le {{jam}} plus de deux." },
          { ex: [
            ["مُسْلِم", "un musulman", "{{mufrad}}"],
            ["مُسْلِم*انِ*", "deux musulmans", "{{muthanna}}"],
            ["مُسْلِم*ونَ*", "trois musulmans ou plus", "{{jam}}"]
          ] },
          { p: "Pour le {{muthanna}}, on ajoute une fin au {{mufrad}}. Elle prend deux formes selon la place du mot dans la phrase." },
          { ex: [
            ["مُسْلِم*انِ*", "deux musulmans", "[[مُسْلِم]] + [[ـانِ]]"],
            ["مُسْلِم*َيْنِ*", "deux musulmans", "[[مُسْلِم]] + [[ـَيْنِ]]"]
          ] },
          { p: "Même chose avec [[طالِب]], « étudiant »." },
          { ex: [
            ["طالِب", "un étudiant", "{{mufrad}}"],
            ["طالِب*انِ*", "deux étudiants", "{{muthanna}}, fin en [[ـانِ]]"],
            ["طالِب*َيْنِ*", "deux étudiants", "{{muthanna}}, fin en [[ـَيْنِ]]"]
          ] },
          { p: "Le nombre deux lui-même est un {{muthanna}}, [[اِثْنانِ]]. On le retrouve dans [[الإِثْنَيْن]], « lundi »." }
        ] },
        { titre: "Le {{jam}} sain, on ajoute une fin", blocs: [
          { p: "Dans le {{jam}} *sain*, le singulier reste entier et l'on ajoute seulement une fin." },
          { ex: [
            ["مُدَرِّس*ونَ* · مُدَرِّس*ينَ*", "des enseignants", "Au masculin, [[ـونَ]] ou [[ـينَ]]"],
            ["مُسافِر*ونَ*", "des voyageurs", ""]
          ] },
          { p: "Au féminin, le [[ة]] tombe et l'on ajoute [[ـات]]." },
          { ex: [
            ["ساعَة ← سا*عات*", "une heure → des heures", "Deux mots du cours"],
            ["مُدَرِّسَة ← مُدَرِّس*ات*", "une enseignante → des enseignantes", ""]
          ] }
        ] },
        { titre: "Le {{jam-taksir}}, le mot change de l'intérieur", blocs: [
          { p: "Dans le {{jam-taksir}}, le singulier est « cassé » : ses voyelles changent, et parfois des lettres s'ajoutent. Aucune règle ne donne ce pluriel, on l'apprend avec le mot. Les lettres du {{jidhr}} restent." },
          { ex: [
            ["رَجُل ← رِجال", "un homme → des hommes", ""],
            ["غُرْفَة ← غُرَف", "une pièce → des pièces", ""],
            ["حِصَّة ← حِصَص", "un cours → des cours", ""],
            ["مَلْبَس ← مَلابِس", "un vêtement → des vêtements", ""]
          ] },
          { p: "On distingue le {{jam-qilla}}, pour trois à dix, et le {{jam-kathra}}, pour un grand nombre. [[أَفْعال]] et [[أَفْعُل]] sont deux {{wazn:pl}} du {{jam-qilla}}." },
          { scheme: "أَفْعال" },
          { ex: [
            ["شَهْر ← أَشْهُر", "un mois → quelques mois", "Petit nombre"],
            ["شَهْر ← شُهور", "un mois → de nombreux mois", "Grand nombre"]
          ] },
          { p: "[[فُعول]] est l'un des {{wazn:pl}} du {{jam-kathra}}. Les pages suivantes les donnent tous." },
          { scheme: "فُعول" }
        ] },
        { titre: "Le {{jam-qilla}}, quatre {{wazn:pl}}", blocs: [
          { p: "Le {{jam-qilla}} sert pour un petit nombre, de trois à dix. Il n'a que quatre {{wazn:pl}}." },
          { ex: [
            ["شَهْر ← أَشْهُر", "un mois → quelques mois", "Sur le {{wazn}} [[أَفْعُل]]"],
            ["وَقْت ← أَوْقات", "un moment → des moments", "Sur le {{wazn}} [[أَفْعال]]"],
            ["طَعام ← أَطْعِمَة", "un plat → des plats", "Sur le {{wazn}} [[أَفْعِلَة]]"],
            ["فَتًى ← فِتْيَة", "un jeune homme → des jeunes gens", "Sur le {{wazn}} [[فِعْلَة]]"]
          ] },
          { regle: "{{jam-qilla}} : [[أَفْعُل]], [[أَفْعال]], [[أَفْعِلَة]] et [[فِعْلَة]].\nTous les autres {{wazn:pl}} du {{jam-taksir}} sont du {{jam-kathra}}." }
        ] },
        { titre: "Le {{jam-kathra}}, {{wazn:pl}} 1 à 8", blocs: [
          { p: "Le {{jam-kathra}} sert pour un grand nombre. Il a vingt-trois {{wazn:pl}}. Le tableau aide à reconnaître un pluriel quand on le rencontre, et le pluriel de chaque mot s'apprend avec lui." },
          { ex: [
            ["أَحْمَر ← حُمْر", "rouge → rouges", "Sur le {{wazn}} [[فُعْل]]"],
            ["كِتاب ← كُتُب", "un livre → des livres", "Sur le {{wazn}} [[فُعُل]]"],
            ["غُرْفَة ← غُرَف", "une pièce → des pièces", "Sur le {{wazn}} [[فُعَل]]"],
            ["حِصَّة ← حِصَص", "un cours → des cours", "Sur le {{wazn}} [[فِعَل]]"],
            ["قاضٍ ← قُضاة", "un juge → des juges", "Sur le {{wazn}} [[فُعَلَة]]"],
            ["طالِب ← طَلَبَة", "un élève → des élèves", "Sur le {{wazn}} [[فَعَلَة]]"],
            ["مَريض ← مَرْضى", "un malade → des malades", "Sur le {{wazn}} [[فَعْلى]]"],
            ["قِرْد ← قِرَدَة", "un singe → des singes", "Sur le {{wazn}} [[فِعَلَة]]"]
          ] }
        ] },
        { titre: "Le {{jam-kathra}}, {{wazn:pl}} 9 à 16", blocs: [
          { ex: [
            ["راكِع ← رُكَّع", "celui qui s'incline → ceux qui s'inclinent", "Sur le {{wazn}} [[فُعَّل]]"],
            ["طالِب ← طُلّاب", "un étudiant → des étudiants", "Sur le {{wazn}} [[فُعّال]], le second pluriel de [[طالِب]]"],
            ["رَجُل ← رِجال", "un homme → des hommes", "Sur le {{wazn}} [[فِعال]]"],
            ["شَهْر ← شُهور", "un mois → des mois", "Sur le {{wazn}} [[فُعول]]"],
            ["جار ← جيران", "un voisin → des voisins", "Sur le {{wazn}} [[فِعْلان]]"],
            ["بَلَد ← بُلْدان", "un pays → des pays", "Sur le {{wazn}} [[فُعْلان]]"],
            ["عالِم ← عُلَماء", "un savant → des savants", "Sur le {{wazn}} [[فُعَلاء]]"],
            ["صَديق ← أَصْدِقاء", "un ami → des amis", "Sur le {{wazn}} [[أَفْعِلاء]]"]
          ] }
        ] },
        { titre: "Le {{jam-kathra}}, {{wazn:pl}} 17 à 23", blocs: [
          { ex: [
            ["شارِع ← شَوارِع", "une rue → des rues", "Sur le {{wazn}} [[فَواعِل]]"],
            ["رِسالَة ← رَسائِل", "une lettre → des lettres", "Sur le {{wazn}} [[فَعائِل]]"],
            ["صَحْراء ← صَحارِي", "un désert → des déserts", "Sur le {{wazn}} [[فَعالِي]]"],
            ["فَتْوى ← فَتاوى", "un avis religieux → des avis religieux", "Sur le {{wazn}} [[فَعالى]]"],
            ["كُرْسِيّ ← كَراسِيّ", "une chaise → des chaises", "Sur le {{wazn}} [[فَعالِيّ]]"],
            ["دِرْهَم ← دَراهِم", "un dirham → des dirhams", "Sur le {{wazn}} [[فَعالِل]]"],
            ["مَسْجِد ← مَساجِد", "une mosquée → des mosquées", "Même forme que [[فَعالِل]], avec une lettre ajoutée : [[مَفاعِل]]. Aussi [[مَلابِس]]."]
          ] },
          { p: "Un même mot peut avoir deux pluriels, comme [[طالِب]] : [[طَلَبَة]] et [[طُلّاب]]. [[شَهْر]] en a un de chaque sorte, [[أَشْهُر]] et [[شُهور]]." }
        ] },
        { titre: "Le {{ism-jins}} et le {{ism-jam}}", blocs: [
          { p: "Le {{ism-jins}} désigne une matière ou toute une espèce. Pour une matière, on le dit [[إِفْرادِيّ]]. Pour un groupe dont on peut tirer un seul, on le dit [[جَمْعِيّ]]." },
          { ex: [
            ["ماء", "de l'eau", "[[إِفْرادِيّ]] : une matière, en petite ou en grande quantité"],
            ["فِضَّة", "de l'argent (le métal)", "[[إِفْرادِيّ]]"],
            ["عَرَب", "les Arabes", "[[جَمْعِيّ]] : un seul se dit [[عَرَبِيّ]]."],
            ["شَجَر", "des arbres", "[[جَمْعِيّ]] : un seul se dit [[شَجَرَة]]."]
          ] },
          { p: "Le {{ism-jam}} a le sens d'un pluriel, mais aucun singulier n'est fait de ses lettres." },
          { ex: [
            ["نِساء", "des femmes", "Une seule se dit [[اِمْرَأَة]], un autre mot."],
            ["قَوْم", "un peuple, des gens", "Il n'a pas de singulier."],
            ["إِبِل", "des chameaux", "Un seul se dit [[جَمَل]], un autre mot."]
          ] }
        ] },
        { titre: "Masculin et féminin", blocs: [
          { p: "Le plus souvent, le féminin se reconnaît au [[ة]] final, ajouté au masculin. Le {{jidhr}} et le {{wazn}} ne changent pas, on ajoute seulement [[ة]]." },
          { ex: [
            ["طالِب ← طالِب*َة*", "étudiant → étudiante", ""],
            ["طَبيب ← طَبيب*َة*", "médecin → médecin (femme)", ""],
            ["مُدَرِّس ← مُدَرِّس*َة*", "enseignant → enseignante", ""]
          ] },
          { p: "La forme et le sens ne vont pas toujours ensemble." },
          { ex: [
            ["شَمْس", "soleil", "Féminin par le sens, sans [[ة]]."],
            ["أُمّ", "mère", "Féminin par le sens, sans [[ة]]. Un mot du cours."],
            ["حَمْزَة", "Hamza (prénom d'homme)", "Il finit par [[ة]] mais désigne un homme, il est donc masculin."]
          ] },
          { regle: "Le [[ة]] final marque le plus souvent le féminin.\nUn nom peut être féminin sans [[ة]] ([[شَمْس]], [[أُمّ]]).\nUn nom en [[ة]] peut désigner un homme ([[حَمْزَة]])." }
        ] },
        { titre: "Les cinq cas du genre", blocs: [
          { p: "Chaque cas a son nom. Le masculin, [[المُذَكَّر]], en a deux." },
          { ex: [
            ["كِتاب", "un livre", "[[حَقيقِيّ]], véritable : sans [[ة]], et masculin."],
            ["حَمْزَة", "Hamza (prénom d'homme)", "[[مَعْنَوِيّ]], par le sens : il désigne un homme."]
          ] },
          { p: "Le féminin, [[المُؤَنَّث]], en a trois." },
          { ex: [
            ["مُسْلِمَة", "une musulmane", "[[حَقيقِيّ]], véritable : avec [[ة]], et elle désigne une femme."],
            ["حَمْزَة", "Hamza (prénom d'homme)", "[[لَفْظِيّ]], par la prononciation : il finit par [[ة]]."],
            ["شَمْس", "soleil", "[[مَعْنَوِيّ]], par le sens : sans [[ة]], et pourtant féminin."]
          ] },
          { p: "[[حَمْزَة]] est dans les deux tableaux. Il est féminin par sa fin et masculin par le sens, et dans la phrase on le traite en masculin." }
        ] },
        { titre: "Pour aller plus loin : les pluriels rattachés", blocs: [
          { p: "Le {{jam}} sain masculin se fait d'habitude sur un nom ou un adjectif d'homme qui reste entier, comme [[مُسْلِم]]. Quelques mots prennent sa fin sans être faits ainsi. On les dit [[مُلْحَق]], « rattachés »." },
          { ex: [
            ["عِشْر*ونَ*", "vingt", "Aussi [[ثَلاثونَ]] et les dizaines jusqu'à [[تِسْعونَ]]. Pas de singulier."],
            ["أُول*و*", "ceux qui ont", "[[أُولو الأَلْبابِ]], « les gens doués d'intelligence ». Pas de singulier."],
            ["بَن*ونَ*", "des fils", "Le singulier [[اِبْن]] ne reste pas entier."],
            ["سِن*ونَ*", "des années", "Le singulier [[سَنَة]] est un nom féminin."],
            ["عالَم*ونَ*", "les mondes", "Le monde n'est pas une personne. [[رَبِّ العالَمِينَ]]"]
          ] },
          { p: "Le {{jam}} sain féminin a lui aussi ses mots rattachés." },
          { ex: [
            ["أُول*ات*", "celles qui ont", "Pas de singulier."],
            ["عَرَف*ات*", "Arafat", "Le nom d'un seul lieu, avec la fin [[ـات]]."]
          ] }
        ] }
      ],
      questions: [
        { id: "s2d-1", q: "Comment dit-on « deux étudiants » ?", arChoix: true, choix: ["طالِبانِ", "طالِبونَ", "طالِبات", "طُلّاب"], bon: 0,
          pourquoi: "Le {{muthanna}} ajoute [[ـانِ]] (ou [[ـَيْنِ]]) au {{mufrad}} : [[طالِبانِ]]." },
        { id: "s2d-2", q: "Quel est le pluriel sain de ce mot ?", ar: "مُسافِر", fr: "voyageur", arChoix: true, choix: ["مُسافِرونَ", "مُسافِرانِ", "مَسافِر", "سُفَراء"], bon: 0,
          pourquoi: "Au masculin, le {{jam}} sain ajoute [[ـونَ]] ou [[ـينَ]] au mot entier : [[مُسافِرونَ]]. [[مُسافِرانِ]] est un {{muthanna}}." },
        { id: "s2d-3", q: "Quel est le pluriel de ce mot ?", ar: "ساعَة", fr: "heure", arChoix: true, choix: ["ساعات", "ساعونَ", "ساعَتانِ", "سَوائِع"], bon: 0,
          pourquoi: "Au féminin, le [[ة]] tombe et l'on ajoute [[ـات]] : [[ساعات]]. [[ساعَتانِ]] veut dire « deux heures »." },
        { id: "s2d-4", q: "Ce pluriel est-il sain ou brisé ?", ar: "غُرَف", fr: "pièces, chambres", choix: ["Brisé : le mot change à l'intérieur", "Sain : on a ajouté une fin", "Aucun des deux : c'est un {{muthanna}}", "Sain, car il vient d'un féminin"], bon: 0,
          pourquoi: "[[غُرْفَة]] devient [[غُرَف]] : les voyelles changent et rien n'est ajouté à la fin. C'est un {{jam-taksir}}." },
        { id: "s2d-5", q: "Quel est le singulier de ce pluriel ?", ar: "أَيّام", fr: "jours", arChoix: true, choix: ["يَوْم", "أَيّ", "إِمام", "يَمّ"], bon: 0,
          pourquoi: "[[أَيّام]] est le {{jam-taksir}} de [[يَوْم]], sur le {{wazn}} [[أَفْعال]], comme [[أَوْلاد]] et [[أَطْفال]]." },
        { id: "s2d-6", q: "[[شَهْر]] a deux pluriels. Lequel est celui du petit nombre ?", arChoix: true, choix: ["أَشْهُر", "شُهور", "شَهْرانِ", "شَهْرات"], bon: 0,
          pourquoi: "[[أَفْعُل]] est un {{wazn}} de petit nombre : [[أَشْهُر]], « quelques mois ». [[شُهور]] est le grand nombre." },
        { id: "s2d-7", q: "Lequel de ces noms est féminin sans porter de [[ة]] ?", arChoix: true, choix: ["أُمّ", "حَمْزَة", "أَب", "صَديق"], bon: 0,
          pourquoi: "[[أُمّ]] est féminin par le sens. [[حَمْزَة]] a un [[ة]] mais désigne un homme. [[أَب]] et [[صَديق]] sont masculins." },
        { id: "s2d-8", q: "Comment dit-on « trois musulmans » ?", arChoix: true, choix: ["مُسْلِمونَ", "مُسْلِمانِ", "مُسْلِمَيْنِ", "مُسْلِمَة"], bon: 0,
          pourquoi: "À partir de trois, c'est le {{jam}} : [[مُسْلِم]] + [[ـونَ]]. [[مُسْلِمانِ]] et [[مُسْلِمَيْنِ]] sont des {{muthanna}}." },
        { id: "s2d-9", q: "Que veut dire ce mot ?", ar: "مُسْلِمَيْنِ", fr: "", choix: ["Deux musulmans", "Des musulmans", "Un musulman", "Une musulmane"], bon: 0,
          pourquoi: "La fin [[ـَيْنِ]], avec une {{fatha}} avant le [[ي]], est l'autre forme du {{muthanna}}, comme [[مُسْلِمانِ]]." },
        { id: "s2d-10", q: "Quelle fin ajoute-t-on à [[مُسْلِم]] pour dire « deux musulmans » ?", choix: ["[[ـانِ]]", "[[ـونَ]]", "[[ـات]]", "[[ـَة]]"], bon: 0,
          pourquoi: "[[مُسْلِم]] + [[ـانِ]] donne [[مُسْلِمانِ]]. [[ـونَ]] fait le {{jam}}, [[ـَة]] le féminin." },
        { id: "s2d-11", q: "Sur quel {{wazn}} est ce pluriel ?", ar: "أَطْعِمَة", fr: "des plats", arChoix: true, choix: ["أَفْعِلَة", "أَفْعال", "أَفْعُل", "فِعْلَة"], bon: 0,
          pourquoi: "[[أَطْعِمَة]], pluriel de [[طَعام]], suit [[أَفْعِلَة]] : un [[أَ]] au début, une {{kasra}} sous la 2e lettre du {{jidhr}}, un [[ة]] à la fin." },
        { id: "s2d-12", q: "Lequel de ces {{wazn:pl}} est un {{wazn}} de {{jam-qilla}} ?", arChoix: true, choix: ["فِعْلَة", "فُعول", "فِعال", "فُعَلاء"], bon: 0,
          pourquoi: "Le {{jam-qilla}} a quatre {{wazn:pl}} : [[أَفْعُل]], [[أَفْعال]], [[أَفْعِلَة]] et [[فِعْلَة]] ([[فِتْيَة]]). Les trois autres sont du {{jam-kathra}}." },
        { id: "s2d-13", q: "Combien de {{wazn:pl}} a le {{jam-qilla}} ?", choix: ["Quatre", "Trois", "Dix", "Vingt-trois"], bon: 0,
          pourquoi: "Quatre : [[أَفْعُل]], [[أَفْعال]], [[أَفْعِلَة]] et [[فِعْلَة]]. Vingt-trois, c'est le {{jam-kathra}}." },
        { id: "s2d-14", q: "Sur quel {{wazn}} est ce pluriel ?", ar: "كُتُب", fr: "des livres", arChoix: true, choix: ["فُعُل", "فُعْل", "فُعَل", "فِعَل"], bon: 0,
          pourquoi: "Deux {{damma}} : [[كُتُب]] est sur [[فُعُل]]. [[حُمْر]] est sur [[فُعْل]], [[غُرَف]] sur [[فُعَل]]." },
        { id: "s2d-15", q: "Sur quel {{wazn}} est ce pluriel ?", ar: "رَسائِل", fr: "des lettres", arChoix: true, choix: ["فَعائِل", "فَواعِل", "فَعالِل", "مَفاعِل"], bon: 0,
          pourquoi: "Après le [[ا]] vient une hamza ([[ئ]]) : [[رَسائِل]] est sur [[فَعائِل]]. [[شَوارِع]] est sur [[فَواعِل]]." },
        { id: "s2d-16", q: "Lequel de ces pluriels est sur le {{wazn}} [[فَعالِل]] ?", arChoix: true, choix: ["دَراهِم", "رَسائِل", "شَوارِع", "كَراسِيّ"], bon: 0,
          pourquoi: "[[دِرْهَم]] a quatre lettres de {{jidhr}}, et son pluriel [[دَراهِم]] les garde toutes : c'est [[فَعالِل]]." },
        { id: "s2d-17", q: "Quels sont les deux pluriels de [[طالِب]] ?", arChoix: true, choix: ["طَلَبَة · طُلّاب", "طالِبانِ · طُلّاب", "طَلَبَة · طالِبَة", "طالِبانِ · طالِبَة"], bon: 0,
          pourquoi: "[[طَلَبَة]] est sur [[فَعَلَة]], [[طُلّاب]] sur [[فُعّال]]. [[طالِبانِ]] est un {{muthanna}}, [[طالِبَة]] un féminin." },
        { id: "s2d-18", q: "Ce mot a le sens d'un pluriel, sans singulier fait de ses lettres. Qu'est-ce que c'est ?", ar: "قَوْم", fr: "un peuple, des gens", choix: ["Un {{ism-jam}}", "Un {{ism-jins}}", "Un {{jam-taksir}}", "Un {{muthanna}}"], bon: 0,
          pourquoi: "[[قَوْم]] veut dire plusieurs personnes, et il n'a pas de singulier. C'est un {{ism-jam}}, comme [[نِساء]] et [[إِبِل]]." },
        { id: "s2d-19", q: "Comment dit-on « un Arabe » à partir de [[عَرَب]] ?", arChoix: true, choix: ["عَرَبِيّ", "عَرَبَة", "أَعْراب", "عَرَبانِ"], bon: 0,
          pourquoi: "[[عَرَب]] est un {{ism-jins}} [[جَمْعِيّ]]. On en tire un seul en ajoutant [[ـِيّ]] : [[عَرَبِيّ]]." },
        { id: "s2d-20", q: "Lequel de ces mots désigne une matière ?", arChoix: true, choix: ["فِضَّة", "نِساء", "قَوْم", "إِبِل"], bon: 0,
          pourquoi: "[[فِضَّة]], l'argent, est un {{ism-jins}} [[إِفْرادِيّ]]. Les trois autres sont des {{ism-jam}}." },
        { id: "s2d-21", q: "Comment appelle-t-on le genre de [[شَمْس]] ?", choix: ["Féminin [[مَعْنَوِيّ]]", "Féminin [[لَفْظِيّ]]", "Féminin [[حَقيقِيّ]]", "Masculin [[مَعْنَوِيّ]]"], bon: 0,
          pourquoi: "[[شَمْس]] n'a pas de [[ة]] et il est pourtant féminin : c'est un féminin par le sens, [[مَعْنَوِيّ]]." },
        { id: "s2d-22", q: "Pourquoi [[حَمْزَة]] est-il un féminin [[لَفْظِيّ]] ?", choix: ["Il finit par [[ة]]", "Il désigne une femme", "Il n'a pas de [[ة]]", "Il désigne une chose"], bon: 0,
          pourquoi: "[[لَفْظِيّ]] veut dire « par la prononciation ». [[حَمْزَة]] finit par [[ة]], mais il désigne un homme." },
        { id: "s2d-23", q: "Lequel de ces noms est un féminin [[حَقيقِيّ]] ?", arChoix: true, choix: ["مُسْلِمَة", "شَمْس", "حَمْزَة", "كِتاب"], bon: 0,
          pourquoi: "[[مُسْلِمَة]] a un [[ة]] et désigne une femme. [[شَمْس]] est féminin par le sens, [[حَمْزَة]] par sa fin, [[كِتاب]] est masculin." },
        { id: "s2d-24", q: "Lequel de ces pluriels est seulement rattaché ([[مُلْحَق]]) au {{jam}} sain masculin ?", arChoix: true, choix: ["عِشْرونَ", "مُسْلِمونَ", "مُدَرِّسونَ", "مُسافِرونَ"], bon: 0,
          pourquoi: "[[عِشْرونَ]], « vingt », a la fin [[ـونَ]] mais pas de singulier. Les trois autres viennent d'un singulier resté entier." },
        { id: "s2d-25", q: "Pourquoi [[بَنونَ]] est-il seulement rattaché au {{jam}} sain ?", choix: ["Son singulier [[اِبْن]] ne reste pas entier", "Il désigne des femmes", "Il n'a pas la fin [[ـونَ]]", "C'est un {{muthanna}}"], bon: 0,
          pourquoi: "Dans [[بَنونَ]], le [[اِ]] de [[اِبْن]] a disparu. Le singulier change, le pluriel n'est donc pas un vrai {{jam}} sain." },
        { id: "s2d-26", q: "Pourquoi [[عَرَفات]] est-il rattaché au {{jam}} sain féminin ?", choix: ["C'est le nom d'un seul lieu", "Il n'a pas la fin [[ـات]]", "Il désigne des hommes", "Son singulier finit par [[ة]]"], bon: 0,
          pourquoi: "[[عَرَفات]] a la fin [[ـات]], mais il désigne un seul lieu, près de La Mecque." }
      ]
    },

    // --- Leçon 5 : livre p. 24 (PDF 26) pour le tasghīr ; la nisba est ajoutée pour Mufrad
    {
      id: "s2e", titre: "Le petit et l'origine : {{tasghir}} et {{nisba}}", resume: "Rendre un nom « petit », et dire d'où vient quelqu'un",
      vers: [],
      termes: ["tasghir", "nisba"],
      pages: [
        { titre: "Le {{tasghir}}, rendre petit", blocs: [
          { p: "Le {{tasghir}} rend un nom « petit » en le posant dans un {{wazn}}. Pour un nom de trois lettres, c'est [[فُعَيْل]], avec une {{damma}} sur la 1re lettre, une {{fatha}} sur la 2e, puis un [[ي]]." },
          { ex: [
            ["أَخ ← أُخَ*يّ*", "frère → petit frère", "Avec un mot du cours"],
            ["اِبْن ← بُنَ*يّ*", "fils → mon petit garçon", ""],
            ["دِرْهَم ← دُرَ*يْ*هِم", "dirham → quelques sous", "Un nom de quatre lettres prend [[فُعَيْعِل]]."]
          ] },
          { p: "Il dit le plus souvent la *petite taille* ([[جُبَيْل]], « une colline ») ou l'*affection* ([[بُنَيّ]], « mon petit garçon »)." },
          { p: "On le rencontre surtout dans le Coran et les textes anciens." }
        ] },
        { titre: "Trois {{wazn:pl}} selon la longueur du nom", blocs: [
          { p: "Le {{wazn}} du {{tasghir}} dépend du nombre de lettres du nom." },
          { ex: [
            ["أَخ ← أُخَيّ", "frère → petit frère", "[[الثُّلاثِيّ]], trois lettres : [[فُعَيْل]]"],
            ["شاعِر ← شُوَيْعِر", "poète → petit poète", "[[الرُّباعِيّ]], quatre lettres : [[فُعَيْعِل]]. Le [[ا]] devient [[و]]."],
            ["مِفْتاح ← مُفَيْتيح", "clé → petite clé", "[[الخُماسِيّ]], cinq lettres : [[فُعَيْعيل]]. Le [[ا]] devient [[ي]]."]
          ] },
          { regle: "Trois lettres : [[فُعَيْل]].\nQuatre lettres : [[فُعَيْعِل]].\nCinq lettres : [[فُعَيْعيل]]." }
        ] },
        { titre: "Trois conditions pour le {{tasghir}}", blocs: [
          { p: "Un nom prend un {{tasghir}} seulement s'il remplit ces trois conditions." },
          { ex: [
            ["اِسْمٌ مُعْرَبٌ", "un nom dont la fin change selon sa place dans la phrase", "Pas de {{tasghir}} pour un verbe, ni pour [[هُوَ]] ou [[هٰذا]], dont la fin ne change pas."],
            ["لَيْسَ في صيغَةِ التَّصْغيرِ", "il n'a pas déjà la forme d'un {{tasghir}}", "[[أُخَيّ]] ne se rapetisse pas une seconde fois."],
            ["مَعْنى الاسْمِ يَقْبَلُ التَّصْغيرَ", "son sens peut être rendu petit", "Pas de {{tasghir}} pour [[اللَّه]], ni pour [[عَظيم]], « immense »."]
          ] }
        ] },
        { titre: "Cinq sens du {{tasghir}}", blocs: [
          { p: "Le même {{wazn}} peut dire cinq choses. La phrase dit laquelle." },
          { ex: [
            ["بُنَيّ", "mon petit garçon", "L'affection, [[تَحَبُّب]]"],
            ["شُوَيْعِر", "un petit poète, sans talent", "Le mépris, [[تَحْقير]]"],
            ["دُرَيْهِم", "quelques sous", "La petite quantité, [[تَقْليل]]"],
            ["قُبَيْل", "juste avant", "La proximité, [[تَقْريب]]"],
            ["جُبَيْل", "une colline", "La petite taille, [[تَصْغير]]"]
          ] }
        ] },
        { titre: "La {{nisba}}, dire d'où l'on vient", blocs: [
          { p: "On ajoute [[ـِيّ]] à un nom pour dire « qui vient de » ou « qui appartient à ». Plusieurs mots du cours sont faits ainsi, dès les premières unités." },
          { ex: [
            ["مِصْر ← مِصْرِ*يّ*", "Égypte → égyptien", ""],
            ["سورِيا ← سورِ*يّ*", "Syrie → syrien", "La fin [[ـا]] du nom tombe."],
            ["صَيْدَلَة ← صَيْدَلِ*يّ*", "pharmacie → pharmacien", "Le [[ة]] du nom tombe."]
          ] },
          { racine: ["w24", "w25"] },
          { p: "Au féminin, on ajoute [[ة]] comme pour tout adjectif : [[سورِيَّة]], [[سُعودِيَّة]]." },
          { regle: "{{nisba}} : le nom + [[ـِيّ]].\nUn [[ة]] ou un [[ـا]] final tombe d'abord." }
        ] },
        { titre: "Vue d'ensemble des noms", blocs: [
          { p: "Tous les noms vus jusqu'ici se rangent en deux familles, le {{jamid}} et le {{mushtaqq}}." },
          { p: "Le {{jamid}} ne sort d'aucun {{wazn}}. On l'apprend tel qu'on l'entend : il est [[سَماعِيّ]]. Il désigne une chose ([[ذاتِيّ]]) ou une idée ([[مَعْنَوِيّ]])." },
          { ex: [
            ["مَكَّة", "La Mecque", "{{jamid}}, une chose"],
            ["إِبْراهيم", "Abraham", "{{jamid}}, un être"],
            ["كِتابَة", "l'écriture", "{{jamid}}, une idée : c'est un {{masdar}}"]
          ] },
          { p: "Le {{mushtaqq}} est un {{jidhr}} posé dans un {{wazn}}, et le {{wazn}} donne le sens. On le forme par analogie : il est [[قِياسِيّ]]." },
          { p: "Chaque sorte de {{mushtaqq}} a son {{wazn}}." },
          { ex: [
            ["فاعِل", "{{ism-fail}}", "[[كاتِب]], celui qui écrit"],
            ["مَفْعول", "{{ism-maful}}", "[[مَكْتوب]], ce qui est écrit"],
            ["فَعيل", "{{sifa-mushabbaha}}", "[[كَبير]], grand"],
            ["فَعّال", "{{mubalagha}}", "[[وَهّاب]], celui qui donne beaucoup"],
            ["أَفْعَل · فُعْلى", "{{tafdil}}", "[[أَكْبَر]], plus grand"],
            ["مَفْعَل · مَفْعِل", "{{ism-makan}} et {{ism-zaman}}", "[[مَطْبَخ]], la cuisine"],
            ["مِفْعَل · مِفْعال", "{{ism-ala}}", "[[مِفْتاح]], la clé"]
          ] },
          { p: "Chacun de ces noms se met ensuite au {{muthanna}} ou au {{jam}}, au masculin ou au féminin. Beaucoup prennent aussi un {{tasghir}} ou une {{nisba}}." }
        ] }
      ],
      questions: [
        { id: "s2e-1", q: "Quel est le {{tasghir}} de ce mot ?", ar: "أَخ", fr: "frère", arChoix: true, choix: ["أُخَيّ", "أَخَوات", "أُخْت", "إِخْوَة"], bon: 0,
          pourquoi: "[[فُعَيْل]] donne [[أُخَيّ]], « petit frère ». [[أُخْت]] est la sœur, les deux autres sont des pluriels." },
        { id: "s2e-2", q: "Quel est le {{wazn}} du {{tasghir}} pour un nom de trois lettres ?", arChoix: true, choix: ["فُعَيْل", "فَعيل", "فاعِل", "فُعول"], bon: 0,
          pourquoi: "[[فُعَيْل]] a une {{damma}}, puis une {{fatha}}, puis un [[ي]] avec {{sukun}}. [[فَعيل]], avec un [[ي]] long, est le {{wazn}} de [[كَبير]]." },
        { id: "s2e-3", q: "Quand un père dit [[يا بُنَيَّ]] à son fils, que dit ce {{tasghir}} ?", choix: ["L'affection", "Le mépris", "La petite quantité", "La proximité dans le temps"], bon: 0,
          pourquoi: "Il dit ici l'affection, « mon petit garçon », dit avec tendresse." },
        { id: "s2e-4", q: "Quelle est la {{nisba}} de ce nom ?", ar: "مِصْر", fr: "Égypte", arChoix: true, choix: ["مِصْرِيّ", "مَصْري", "مِصْرِيَّة", "أَمْصار"], bon: 0,
          pourquoi: "On ajoute [[ـِيّ]] : [[مِصْرِيّ]], « égyptien ». [[مِصْرِيَّة]] est son féminin." },
        { id: "s2e-5", q: "Comment dit-on « une Syrienne » ?", arChoix: true, choix: ["سورِيَّة", "سورِيّ", "سورِيا", "سورِيّات"], bon: 0,
          pourquoi: "La {{nisba}} [[سورِيّ]] prend [[ة]] au féminin : [[سورِيَّة]]. [[سورِيا]] est le pays." },
        { id: "s2e-6", q: "Quelle fin ajoute-t-on pour former une {{nisba}} ?", choix: ["[[ـِيّ]]", "[[ـات]]", "[[ـونَ]]", "[[ـانِ]]"], bon: 0,
          pourquoi: "[[ـِيّ]] marque l'origine. [[ـات]] et [[ـونَ]] font des pluriels, [[ـانِ]] un {{muthanna}}." },
        { id: "s2e-7", q: "Quel est le {{tasghir}} de ce mot ?", ar: "شاعِر", fr: "poète", arChoix: true, choix: ["شُوَيْعِر", "شُوَيْعير", "شُعَيْر", "شَعير"], bon: 0,
          pourquoi: "[[شاعِر]] a quatre lettres : il prend [[فُعَيْعِل]], et son [[ا]] devient [[و]]. [[شُوَيْعير]] aurait une lettre longue de trop." },
        { id: "s2e-8", q: "Sur quel {{wazn}} est le {{tasghir}} de [[مِفْتاح]] ?", arChoix: true, choix: ["فُعَيْعيل", "فُعَيْعِل", "فُعَيْل", "مَفاعيل"], bon: 0,
          pourquoi: "[[مِفْتاح]] a cinq lettres, avec un [[ا]] avant la dernière. Il prend [[فُعَيْعيل]] : [[مُفَيْتيح]]." },
        { id: "s2e-9", q: "Un nom de quatre lettres, comme [[دِرْهَم]], prend quel {{wazn}} ?", arChoix: true, choix: ["فُعَيْعِل", "فُعَيْل", "فُعَيْعيل", "فَعالِل"], bon: 0,
          pourquoi: "Quatre lettres donnent [[فُعَيْعِل]] : [[دُرَيْهِم]]. [[فَعالِل]] est le {{wazn}} de son pluriel, [[دَراهِم]]." },
        { id: "s2e-10", q: "Pourquoi un verbe comme [[كَتَبَ]] n'a-t-il pas de {{tasghir}} ?", choix: ["Le {{tasghir}} se fait seulement sur un nom", "Le verbe n'a que trois lettres", "Le verbe est au {{madi}}", "Son sens est trop grand"], bon: 0,
          pourquoi: "Première condition : un nom dont la fin change selon sa place dans la phrase ([[اِسْمٌ مُعْرَبٌ]]). Un verbe n'en est pas un." },
        { id: "s2e-11", q: "Pourquoi ne fait-on pas le {{tasghir}} de [[عَظيم]], « immense » ?", choix: ["Son sens ne peut pas être rendu petit", "Il a quatre lettres", "Il est déjà un {{tasghir}}", "Ce n'est pas un nom"], bon: 0,
          pourquoi: "Troisième condition : le sens doit accepter d'être rendu petit. Un « petit immense » ne veut rien dire." },
        { id: "s2e-12", q: "Lequel de ces mots ne peut pas prendre de {{tasghir}} ?", arChoix: true, choix: ["هُوَ", "كَلْب", "كِتاب", "جَبَل"], bon: 0,
          pourquoi: "La fin de [[هُوَ]] ne change jamais : il ne remplit pas la première condition. [[جَبَل]] donne [[جُبَيْل]]." },
        { id: "s2e-13", q: "Que dit le {{tasghir}} dans [[قُبَيْلَ الفَجْرِ]], « juste avant l'aube » ?", choix: ["La proximité", "La petite taille", "Le mépris", "L'affection"], bon: 0,
          pourquoi: "[[قُبَيْل]] vient de [[قَبْل]], « avant ». Le {{tasghir}} rapproche : « juste avant »." },
        { id: "s2e-14", q: "Que dit le {{tasghir}} [[شُوَيْعِر]], dit d'un mauvais poète ?", choix: ["Le mépris", "L'affection", "La petite quantité", "La proximité"], bon: 0,
          pourquoi: "[[شُوَيْعِر]] rabaisse le poète : c'est le mépris, [[تَحْقير]]." },
        { id: "s2e-15", q: "Que dit le {{tasghir}} [[دُرَيْهِم]], « quelques sous » ?", choix: ["La petite quantité", "La petite taille", "Le mépris", "La proximité"], bon: 0,
          pourquoi: "[[دُرَيْهِم]] dit qu'il y a peu d'argent : c'est la petite quantité, [[تَقْليل]]." },
        { id: "s2e-16", q: "Dans quelle branche se range le {{masdar}} ?", choix: ["Le {{jamid}} qui désigne une idée", "Le {{jamid}} qui désigne une chose", "Le {{mushtaqq}} qui désigne une idée", "Le {{mushtaqq}} qui désigne une chose"], bon: 0,
          pourquoi: "Le {{masdar}}, comme [[كِتابَة]], est un {{jamid}} [[مَعْنَوِيّ]] : il désigne une idée, l'action elle-même." },
        { id: "s2e-17", q: "Quelle sorte de nom suit le {{wazn}} [[مِفْعال]] ?", choix: ["Le {{ism-ala}}", "Le {{ism-makan}}", "Le {{tafdil}}", "La {{mubalagha}}"], bon: 0,
          pourquoi: "[[مِفْعال]] donne [[مِفْتاح]], la clé : un {{ism-ala}}. Le {{ism-makan}} commence par [[مَ]], avec une {{fatha}}." },
        { id: "s2e-18", q: "Lequel de ces mots est un {{jamid}} ?", arChoix: true, choix: ["مَكَّة", "كاتِب", "مَكْتوب", "مَكْتَب"], bon: 0,
          pourquoi: "[[مَكَّة]] ne sort d'aucun {{wazn}}. [[كاتِب]], [[مَكْتوب]] et [[مَكْتَب]] viennent du {{jidhr}} formé par [[ك ت ب]]." }
      ]
    }
  ]
});
