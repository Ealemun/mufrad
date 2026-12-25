"use strict";
/* Mufrad — ṣarf, chapitre 2 : les noms qui viennent d'une racine (ṣarf du nom).
   Source : Shifaa, « Les cours de Shifaa » (Sarf), partie « Sarf du Nom », pages 9 à 24 du livre (11 à 26 du PDF),
   avec le schéma général (p. 10) et le tableau des dérivés (p. 11). Le livre ne traite pas la nisba : la page qui
   lui est consacrée ici est ajoutée pour Mufrad.
   Explications rédigées pour Mufrad, exemples pris dans le vocabulaire du cours (js/unites, js/lexique.js) ;
   quand le cours n'a pas d'exemple, on prend celui du livre. À relire par un enseignant. */
GLOSSAIRE.push(
  { id: "jamid", groupe: "sarf", ar: "جامِد", genre: "m", fr: "mot figé", def: "Un nom qui ne sort d'aucun {{jidhr}} par un {{wazn}}. Certains ne donnent aucun dérivé, comme les mots venus d'autres langues. Le {{masdar}} est aussi un {{jamid}}, et c'est de lui que sortent les dérivés.", contraire: ["mushtaqq"] },
  { id: "jamid-dhati", groupe: "sarf", ar: "جامِد ذاتِيّ", genre: "m", fr: "figé en soi", def: "Un {{jamid}} qui ne sort d'aucun mot et n'en donne aucun : les noms propres, comme [[مَكَّة]], et les mots venus d'autres langues, comme [[شاي]].", contraire: ["jamid-manawi"] },
  { id: "jamid-manawi", groupe: "sarf", ar: "جامِد مَعْنَوِيّ", genre: "m", fr: "figé dans le sens", def: "Un {{jamid}} qui ne sort d'aucun mot, mais d'où sortent tous les dérivés : c'est le {{masdar}}, comme [[كِتابَة]]." },
  { id: "mushtaqq", groupe: "sarf", ar: "مُشْتَقّ", pl: "مُشْتَقّات", genre: "m", fr: "mot dérivé", frPl: "mots dérivés", def: "Un mot fait avec les lettres d'un {{jidhr}} posées dans un {{wazn}}. Il porte le sens des deux. Le {{jidhr}} formé par [[د ر س]] donne [[مَدْرَسَة]], le lieu où l'on étudie. Le {{wazn}} de ce mot est [[مَفْعَلَة]].", contraire: ["jamid"] },
  { id: "masdar", groupe: "sarf", ar: "مَصْدَر", pl: "مَصادِر", genre: "m", fr: "nom d'action", frPl: "noms d'action", def: "Le nom qui désigne l'action elle-même, sans personne et sans temps : [[دِراسَة]], « les études, le fait d'étudier ». Pour un verbe {{thulathi}} et {{mujarrad}}, il s'apprend par cœur. Pour un verbe {{mazid}}, il suit un {{wazn}} fixe. Un verbe {{thulathi}} et {{mujarrad}} peut en avoir plusieurs, comme [[غَفَرَ]] : [[مَغْفِرَة]] et [[غُفْران]]. Un verbe {{mazid}} en a en général un seul, sauf [[فاعَلَ]], qui en a deux." },
  { id: "samai", groupe: "sarf", ar: "سَماعِيّ", genre: "m", fr: "connu par l'usage", def: "Se dit d'une forme qu'aucune règle ne donne : on la connaît parce qu'on l'a entendue, et on l'apprend mot par mot. Le {{masdar}} d'un verbe {{thulathi}} et {{mujarrad}} est {{samai}} : [[دَرَسَ]] donne [[دِراسَة]].", contraire: ["qiyasi"] },
  { id: "qiyasi", groupe: "sarf", ar: "قِياسِيّ", genre: "m", fr: "régulier", def: "Se dit d'une forme qui suit un {{wazn}} fixe : on peut la former soi-même, par analogie. Le {{masdar}} d'un verbe {{mazid}} est {{qiyasi}} : [[أَرْسَلَ]] donne [[إِرْسال]].", contraire: ["samai"] },
  { id: "ism-fail", groupe: "sarf", ar: "اِسْمُ الفاعِل", genre: "m", fr: "nom de celui qui agit", def: "Le nom de celui qui fait l'action. Pour un verbe {{thulathi}} et {{mujarrad}}, son {{wazn}} est [[فاعِل]] ([[طالِب]]). Pour les autres, on part du {{mudari}}, on met [[مُ]] au début et une {{kasra}} sous l'avant-dernière lettre ([[مُدَرِّس]])." },
  { id: "ism-maful", groupe: "sarf", ar: "اِسْمُ المَفْعول", genre: "m", fr: "nom de celui qui subit l'action", def: "Le nom de celui ou de ce qui subit l'action. Pour un verbe {{thulathi}} et {{mujarrad}}, son {{wazn}} est [[مَفْعول]] ([[مَكْتوب]]). Pour les autres, on suit la recette du {{ism-fail}}, avec une {{fatha}} sur l'avant-dernière lettre ([[مُدَرَّس]])." },
  { id: "sifa-mushabbaha", groupe: "sarf", ar: "الصِّفَةُ المُشَبَّهَة", genre: "f", fr: "qualité durable", def: "Un adjectif qui décrit une qualité qui dure, comme être grand ou être proche. Son {{wazn}} le plus courant est [[فَعيل]] ([[كَبير]], [[قَريب]]). Son nom veut dire « qui ressemble au {{ism-fail}} »." },
  { id: "mubalagha", groupe: "sarf", ar: "صيغَةُ المُبالَغَة", genre: "f", fr: "forme d'intensité", def: "Le nom de celui qui fait l'action beaucoup, ou très bien. Ses {{wazn:pl}} les plus courants sont [[فَعّال]] ([[وَهّاب]]) et [[فَعول]] ([[غَفور]])." },
  { id: "tafdil", groupe: "sarf", ar: "اِسْمُ التَّفْضيل", genre: "m", fr: "nom de comparaison", def: "Le nom qui dit « plus… que » ou « le plus… ». Au masculin, son {{wazn}} est [[أَفْعَل]] ([[أَكْبَر]]). Au féminin, c'est [[فُعْلى]] ([[كُبْرى]])." },
  { id: "ism-makan", groupe: "sarf", ar: "اِسْمُ المَكان", genre: "m", fr: "nom de lieu", def: "Le nom du lieu où se fait l'action : [[مَدْرَسَة]], le lieu où l'on étudie. Pour un verbe {{thulathi}} et {{mujarrad}}, ses {{wazn:pl}} sont [[مَفْعَل]], [[مَفْعِل]] et [[مَفْعَلَة]]." },
  { id: "ism-zaman", groupe: "sarf", ar: "اِسْمُ الزَّمان", genre: "m", fr: "nom de temps", def: "Le nom du moment où se fait l'action. Il a les mêmes {{wazn:pl}} que le {{ism-makan}} : [[مَغْرِب]], le moment où le soleil se couche." },
  { id: "ism-ala", groupe: "sarf", ar: "اِسْمُ الآلَة", genre: "m", fr: "nom d'outil", def: "Le nom de l'outil qui sert à faire l'action. Ses {{wazn:pl}} anciens sont [[مِفْعَل]], [[مِفْعال]] ([[مِفْتاح]]) et [[مِفْعَلَة]]. D'autres, plus récents, comme [[فَعّالَة]] ([[ثَلّاجَة]]) ou [[فَعّال]] ([[سَخّان]]), servent aussi." },
  { id: "tasghir", groupe: "sarf", ar: "التَّصْغير", genre: "m", fr: "diminutif", def: "Le nom rendu « petit » par un {{wazn}}, [[فُعَيْل]] pour un nom de trois lettres ([[أُخَيّ]], « petit frère »). Il peut aussi dire l'affection." },
  { id: "nisba", groupe: "sarf", ar: "النِّسْبَة", genre: "f", fr: "adjectif d'appartenance", def: "L'adjectif fait en ajoutant [[ـِيّ]] à un nom, pour dire « qui vient de, qui appartient à » : [[مِصْر]] donne [[مِصْرِيّ]], « égyptien »." },
  { id: "mufrad", groupe: "sarf", ar: "مُفْرَد", genre: "m", fr: "singulier", def: "Le nom qui désigne une seule personne ou une seule chose : [[طالِب]], « un étudiant »." },
  { id: "muthanna", groupe: "sarf", ar: "مُثَنّى", genre: "m", fr: "duel", def: "Le nom qui désigne deux personnes ou deux choses. On ajoute [[ـانِ]] ou [[ـَيْنِ]] au singulier : [[طالِبانِ]], « deux étudiants »." },
  { id: "jam", groupe: "sarf", ar: "جَمْع", pl: "جُموع", genre: "m", fr: "pluriel", frPl: "pluriels", def: "Le nom qui désigne plus de deux personnes ou choses. Le {{jam}} sain ajoute une fin au singulier ([[ـونَ]], [[ـينَ]], [[ـات]]). Le {{jam-taksir}} change le mot à l'intérieur." },
  { id: "jam-taksir", groupe: "sarf", ar: "جَمْعُ التَّكْسير", genre: "m", fr: "pluriel brisé", def: "Le pluriel qui change les voyelles ou les lettres à l'intérieur du mot : [[غُرْفَة]] donne [[غُرَف]]. Aucune règle unique ne le donne, on l'apprend avec chaque mot." },
  { id: "jam-qilla", groupe: "sarf", ar: "جَمْعُ القِلَّة", genre: "m", fr: "pluriel de petit nombre", def: "Le {{jam-taksir}} qui sert pour trois à dix. Il a quatre {{wazn:pl}} : [[أَفْعُل]], [[أَفْعال]], [[أَفْعِلَة]] et [[فِعْلَة]], comme dans [[أَشْهُر]], « quelques mois ».", contraire: ["jam-kathra"] },
  { id: "jam-kathra", groupe: "sarf", ar: "جَمْعُ الكَثْرَة", genre: "m", fr: "pluriel de grand nombre", def: "Le {{jam-taksir}} qui sert pour un grand nombre. Il a vingt-trois {{wazn:pl}}, dont [[فُعول]] : [[شُهور]], « des mois ».", contraire: ["jam-qilla"] },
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
      termes: ["jamid", "mushtaqq", "masdar", "samai", "qiyasi"],
      pages: [
        { titre: "Deux sortes de noms", blocs: [
          { p: "Les noms se rangent en deux familles. Le {{jamid}} est un mot *figé*, qui ne sort d'aucun {{jidhr}} par un {{wazn}}. Le {{mushtaqq}} est un mot *dérivé*, fabriqué avec les lettres d'un {{jidhr}}." },
          { p: "Le {{jamid}} est de deux sortes. Le {{jamid-dhati}} ne sort d'aucun mot et n'en donne aucun. C'est le cas des noms propres, et des mots venus d'autres langues qui n'ont pas de {{jidhr}} arabe." },
          { ex: [
            ["مَكَّة", "La Mecque", "Un nom propre."],
            ["إِبْراهيم", "Abraham", "Un nom propre lui aussi."],
            ["تِلْفاز", "télévision", "Venu d'une autre langue, il n'a pas de {{jidhr}}."],
            ["شاي", "thé", "Aucun autre mot ne sort de lui."],
            ["أَرُزّ", "riz", "Lui non plus n'a pas de {{jidhr}} arabe."]
          ] },
          { p: "Le {{jamid-manawi}} ne sort d'aucun mot non plus. Pourtant, tous les dérivés sortent de lui. C'est le {{masdar}}, le nom de l'action." },
          { ex: [
            ["كِتابَة", "l'écriture", "Le {{masdar}}, d'où sortent les trois mots suivants."],
            ["كَتَبَ", "il a écrit", "Un {{fil}} dérivé."],
            ["كاتِب", "celui qui écrit, l'écrivain", "Un {{ism}} dérivé."],
            ["مَكْتوب", "ce qui est écrit, la lettre", "Un {{ism}} dérivé."]
          ] },
          { regle: "{{jamid-dhati}} : il ne donne aucun dérivé.\n{{jamid-manawi}} : c'est le {{masdar}}, d'où sortent les dérivés." }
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
        { titre: "Le {{masdar}} d'un verbe {{thulathi}} et {{mujarrad}}", blocs: [
          { p: "Le {{masdar}} désigne l'action seule, sans dire qui la fait ni quand : « le fait d'étudier », « le travail »." },
          { p: "Pour un verbe {{thulathi}} et {{mujarrad}}, il n'y a *pas de {{wazn}} fixe*. Il faut apprendre chaque {{masdar}} par cœur, avec son verbe." },
          { ex: [
            ["دَرَسَ ← دِراسَة", "étudier → les études", "{{wazn}} du mot : [[فِعالَة]]"],
            ["عَمِلَ ← عَمَل", "travailler → le travail", "{{wazn}} du mot : [[فَعَل]]"],
            ["كَتَبَ ← كِتابَة", "écrire → l'écriture", "{{wazn}} du mot : [[فِعالَة]]"]
          ] },
          { p: "Un même verbe peut avoir plusieurs {{masdar:pl}}. Le plus souvent, ils veulent dire la même chose, et on les apprend ensemble." },
          { ex: [
            ["غَفَرَ ← مَغْفِرَة · غُفْران", "pardonner → le pardon", "Deux {{masdar:pl}} pour un seul verbe."],
            ["شَكَرَ ← شُكْر · شُكور", "remercier → la gratitude", "[[شُكور]] se lit dans le Coran, à la sourate 76."],
            ["قَرَأَ ← قِراءَة · قُرْآن", "lire, réciter → la lecture", "[[قُرْآن]] est d'abord un {{masdar}}, « la lecture, la récitation »."]
          ] },
          { regle: "Verbe {{thulathi}} et {{mujarrad}} : le {{masdar}} s'apprend par cœur. On le dit {{samai}}.\nVerbe {{mazid}} : le {{masdar}} suit un {{wazn}} fixe. On le dit {{qiyasi}}." }
        ] },
        { titre: "Le {{masdar}} des verbes de quatre lettres", blocs: [
          { p: "Dès que le verbe a des lettres ajoutées, son {{masdar}} suit un {{wazn}} fixe. On range ces verbes d'après le nombre de lettres de leur {{madi}} : quatre, cinq ou six, lettres ajoutées comprises. En arabe, on les appelle [[الرُّباعِيّ]], [[الخُماسِيّ]] et [[السُّداسِيّ]]." },
          { p: "Les verbes de quatre lettres ont une seule lettre ajoutée. Chaque {{wazn}} de verbe a en général un seul {{wazn}} de {{masdar}}, sauf [[فاعَلَ]], qui en a deux." },
          { ex: [
            ["أَفْعَلَ ← إِفْعال", "[[أَرْسَلَ]] « envoyer » → [[إِرْسال]]", "[[أَرادَ]], « vouloir », donne [[إِرادَة]] : la lettre faible du milieu amène un [[ة]] final."],
            ["فَعَّلَ ← تَفْعيل", "[[فَضَّلَ]] « préférer » → [[تَفْضيل]]", "Aussi [[تَمْريض]], « les soins infirmiers »."],
            ["فاعَلَ ← مُفاعَلَة", "[[شاهَدَ]] « regarder » → [[مُشاهَدَة]]", ""],
            ["فاعَلَ ← فِعال", "[[دافَعَ]] « défendre » → [[دِفاع]]", "[[فاعَلَ]] a deux {{wazn:pl}} de {{masdar}}."]
          ] },
          { regle: "[[أَفْعَلَ]] donne [[إِفْعال]], [[فَعَّلَ]] donne [[تَفْعيل]].\n[[فاعَلَ]] donne [[مُفاعَلَة]] ou [[فِعال]]." }
        ] },
        { titre: "Le {{masdar}} des verbes de cinq et six lettres", blocs: [
          { p: "Les verbes de cinq lettres ont deux lettres ajoutées. Le seul {{wazn}} de six lettres, [[اِسْتَفْعَلَ]], en a trois." },
          { ex: [
            ["تَفاعَلَ ← تَفاعُل", "[[تَعاوَنَ]] « coopérer » → [[تَعاوُن]]", "« la coopération, l'entraide »"],
            ["تَفَعَّلَ ← تَفَعُّل", "[[تَعَلَّمَ]] « apprendre » → [[تَعَلُّم]]", "« l'apprentissage »"],
            ["اِفْتَعَلَ ← اِفْتِعال", "[[اِخْتَبَرَ]] « tester » → [[اِخْتِبار]]", "« l'examen »"],
            ["اِنْفَعَلَ ← اِنْفِعال", "[[اِنْطَلَقَ]] « partir » → [[اِنْطِلاق]]", "« le départ »"],
            ["اِفْعَلَّ ← اِفْعِلال", "[[اِحْمَرَّ]] « rougir » → [[اِحْمِرار]]", "« la rougeur »"],
            ["اِسْتَفْعَلَ ← اِسْتِفْعال", "[[اِسْتَقْبَلَ]] « accueillir » → [[اِسْتِقْبال]]", "[[اِسْتَراحَ]], « se reposer », donne [[اِسْتِراحَة]], avec le même [[ة]] final que [[إِرادَة]]."]
          ] },
          { regle: "Verbe qui commence par [[تَ]] : il garde ses lettres, et l'avant-dernière prend une {{damma}}.\nVerbe qui commence par [[اِ]] : une {{kasra}} sous la troisième lettre, et un alif avant la dernière." }
        ] },
        { titre: "Pour aller plus loin : six autres sortes de {{masdar}}", blocs: [
          { p: "Le {{masdar}} vu jusqu'ici s'appelle le {{masdar}} dit [[صَريح]], « explicite ». L'arabe connaît six autres sortes de {{masdar}}." },
          { ex: [
            ["المَصْدَرُ المُؤَوَّل", "le {{masdar}} interprété", "[[أَنْ]] suivi d'un verbe. [[أَنْ يَبْتَسِمَ]], « qu'il sourie », peut se remplacer par [[اِبْتِسام]], « le fait de sourire »."],
            ["المَصْدَرُ الصِّناعِيّ", "le {{masdar}} construit", "Un mot suivi de [[ـِيَّة]]. [[أَنانِيَّة]], « l'égoïsme », vient de [[أَنا]], « moi ». [[كَيْفِيَّة]], « la manière », vient de [[كَيْفَ]], « comment »."],
            ["المَصْدَرُ المِيمِيّ", "le {{masdar}} qui commence par [[م]]", "[[مَوْعِد]], « la promesse, le rendez-vous ». [[مَذْهَب]], « le fait d'aller, la voie suivie »."],
            ["مَصْدَرُ المَرَّة", "l'action faite une fois", "{{wazn}} du mot : [[فَعْلَة]]. [[سَجْدَة]], « une prosternation ». [[رَكْعَة]], « une inclinaison »."],
            ["مَصْدَرُ الهَيْئَة", "la manière de faire l'action", "{{wazn}} du mot : [[فِعْلَة]]. [[ذِبْحَة]], « une façon d'égorger ». [[قِتْلَة]], « une façon de tuer »."],
            ["اِسْمُ المَصْدَر", "le nom du {{masdar}}", "Le sens du {{masdar}}, avec moins de lettres. [[غُسْل]], « le lavage », pour [[اِغْتِسال]]. [[سَلام]], « la salutation », pour [[تَسْليم]]."]
          ] },
          { p: "Une seule voyelle sépare [[مَصْدَرُ المَرَّة]] et [[مَصْدَرُ الهَيْئَة]]. [[جَلْسَة]], avec une {{fatha}}, veut dire « le fait de s'asseoir une fois, une séance ». [[جِلْسَة]], avec une {{kasra}}, veut dire « une façon de s'asseoir »." }
        ] }
      ],
      questions: [
        { id: "s2a-1", q: "Lequel de ces mots est un {{jamid}} qui ne donne aucun dérivé ?", arChoix: true, choix: ["تِلْفاز", "مَدْرَسَة", "مُدَرِّس", "دِراسَة"], bon: 0,
          pourquoi: "[[تِلْفاز]] vient d'une autre langue et n'a pas de {{jidhr}} arabe. Les trois autres sortent du {{jidhr}} formé par [[د ر س]]." },
        { id: "s2a-2", q: "Quel est le {{jidhr}} de ce mot ?", ar: "مَدْرَسَة", fr: "école", arChoix: true, choix: ["د ر س", "م د ر", "ر س ة", "م د س"], bon: 0,
          pourquoi: "Le {{wazn}} du mot est [[مَفْعَلَة]] : le [[م]] du début et le [[ة]] de la fin viennent de lui. Il reste [[د ر س]], l'idée d'étudier." },
        { id: "s2a-3", q: "Que contient le sens d'un {{mushtaqq}} ?", choix: ["Le sens de son {{jidhr}} et celui de son {{wazn}}", "Le sens de son {{jidhr}} seulement", "Le sens de son {{wazn}} seulement", "Un sens sans lien avec son {{jidhr}}"], bon: 0,
          pourquoi: "{{jidhr}} + {{wazn}} = sens du {{jidhr}} + sens du {{wazn}}. [[مَدْرَسَة]] dit « étudier » et « lieu »." },
        { id: "s2a-4", q: "Quel est le {{masdar}} de ce verbe ?", ar: "دَرَسَ", fr: "il a étudié", arChoix: true, choix: ["دِراسَة", "مَدْرَسَة", "مُدَرِّس", "مَدْروس"], bon: 0,
          pourquoi: "[[دِراسَة]] désigne l'action d'étudier. [[مَدْرَسَة]] est le lieu, [[مُدَرِّس]] la personne qui enseigne, [[مَدْروس]] ce qui est étudié." },
        { id: "s2a-5", q: "Pourquoi faut-il apprendre par cœur le {{masdar}} de [[دَرَسَ]] ?", choix: ["Son {{masdar}} ne suit aucun {{wazn}} fixe", "C'est un verbe {{mazid}}", "Son {{jidhr}} a une lettre faible", "Ce verbe n'a pas de {{masdar}}"], bon: 0,
          pourquoi: "[[دَرَسَ]] est {{thulathi}} et {{mujarrad}}. Pour ces verbes, aucun {{wazn}} fixe ne donne le {{masdar}}, on l'apprend donc avec son verbe." },
        { id: "s2a-6", q: "Quel est le {{masdar}} de ce verbe ?", ar: "اِنْتَظَرَ", fr: "il a attendu", arChoix: true, choix: ["اِنْتِظار", "مُنْتَظِر", "تَنْظير", "نَظْرَة"], bon: 0,
          pourquoi: "[[اِنْتَظَرَ]] suit [[اِفْتَعَلَ]], dont le {{masdar}} est [[اِفْتِعال]], d'où [[اِنْتِظار]]. [[مُنْتَظِر]] est celui qui attend." },
        { id: "s2a-7", q: "Quel est le {{masdar}} de ce verbe ?", ar: "فَضَّلَ", fr: "il a préféré", arChoix: true, choix: ["تَفْضيل", "تَفَضُّل", "مُفَضِّل", "فَضْل"], bon: 0,
          pourquoi: "[[فَعَّلَ]] donne [[تَفْعيل]], donc [[فَضَّلَ]] donne [[تَفْضيل]]. [[تَفَضُّل]] est le {{masdar}} d'un autre verbe, [[تَفَضَّلَ]]." },
        { id: "s2a-8", q: "Quel est le {{masdar}} de ce verbe ?", ar: "شاهَدَ", fr: "il a regardé", arChoix: true, choix: ["مُشاهَدَة", "مُشاهِد", "شاهِد", "شُهود"], bon: 0,
          pourquoi: "[[فاعَلَ]] donne [[مُفاعَلَة]], donc [[شاهَدَ]] donne [[مُشاهَدَة]], un mot du cours. [[مُشاهِد]] est celui qui regarde." },
        { id: "s2a-9", q: "De quelle sorte est ce mot ?", ar: "إِبْراهيم", fr: "Abraham", choix: ["{{jamid-dhati}} : il ne donne aucun dérivé", "{{jamid-manawi}} : des dérivés sortent de lui", "{{mushtaqq}} : il sort d'un {{jidhr}} arabe", "{{masdar}} : il désigne une action"], bon: 0,
          pourquoi: "Un nom propre ne sort d'aucun mot et n'en donne aucun. C'est un {{jamid-dhati}}, comme [[مَكَّة]]." },
        { id: "s2a-10", q: "Lequel de ces mots est un {{jamid-manawi}} ?", arChoix: true, choix: ["كِتابَة", "مَكَّة", "كاتِب", "مَكْتوب"], bon: 0,
          pourquoi: "[[كِتابَة]] est un {{masdar}} : [[كاتِب]] et [[مَكْتوب]] sortent de lui. [[مَكَّة]] est un {{jamid-dhati}}." },
        { id: "s2a-11", q: "Pourquoi [[شاي]], « thé », est-il un {{jamid-dhati}} ?", choix: ["Aucun mot ne sort de lui", "Tous les dérivés sortent de lui", "Il désigne une action", "Il sort d'un {{jidhr}} arabe"], bon: 0,
          pourquoi: "Le {{jamid-dhati}} ne donne aucun dérivé. Celui d'où sortent les dérivés est le {{jamid-manawi}}, le {{masdar}}." },
        { id: "s2a-12", q: "Quels sont les deux {{wazn:pl}} de {{masdar}} de [[فاعَلَ]] ?", arChoix: true, choix: ["مُفاعَلَة، فِعال", "تَفْعيل، فِعال", "مُفاعَلَة، تَفاعُل", "إِفْعال، فِعال"], bon: 0,
          pourquoi: "[[فاعَلَ]] donne [[مُفاعَلَة]] ([[مُشاهَدَة]]) ou [[فِعال]] ([[دِفاع]]). [[تَفاعُل]] est le {{masdar}} de [[تَفاعَلَ]]." },
        { id: "s2a-13", q: "Quel est le {{masdar}} de ce verbe ?", ar: "تَعَلَّمَ", fr: "il a appris", arChoix: true, choix: ["تَعَلُّم", "تَعْليم", "إِعْلام", "مُتَعَلِّم"], bon: 0,
          pourquoi: "[[تَفَعَّلَ]] donne [[تَفَعُّل]], avec une {{damma}} sur l'avant-dernière lettre. [[تَعْليم]] est le {{masdar}} de [[عَلَّمَ]], « enseigner »." },
        { id: "s2a-14", q: "Quel est le {{masdar}} de ce verbe ?", ar: "اِنْطَلَقَ", fr: "il est parti", arChoix: true, choix: ["اِنْطِلاق", "إِطْلاق", "تَطْليق", "مُنْطَلِق"], bon: 0,
          pourquoi: "[[اِنْفَعَلَ]] donne [[اِنْفِعال]], d'où [[اِنْطِلاق]], « le départ ». [[مُنْطَلِق]] est celui qui part." },
        { id: "s2a-15", q: "Quel {{wazn}} de {{masdar}} va avec [[اِفْعَلَّ]] ?", arChoix: true, choix: ["اِفْعِلال", "اِفْتِعال", "اِنْفِعال", "اِسْتِفْعال"], bon: 0,
          pourquoi: "[[اِفْعَلَّ]] donne [[اِفْعِلال]] : [[اِحْمَرَّ]], « rougir », donne [[اِحْمِرار]]. Les trois autres vont avec [[اِفْتَعَلَ]], [[اِنْفَعَلَ]] et [[اِسْتَفْعَلَ]]." },
        { id: "s2a-16", q: "Quel est le {{masdar}} de ce verbe ?", ar: "تَعاوَنَ", fr: "il a coopéré", arChoix: true, choix: ["تَعاوُن", "مُعاوَنَة", "تَعْوين", "مُتَعاوِن"], bon: 0,
          pourquoi: "[[تَفاعَلَ]] donne [[تَفاعُل]] : on garde les lettres et l'avant-dernière prend une {{damma}}. [[مُعاوَنَة]] est le {{masdar}} de [[عاوَنَ]], « aider »." },
        { id: "s2a-17", q: "Lequel de ces {{masdar:pl}} est {{samai}} ?", arChoix: true, choix: ["دِراسَة", "تَفْضيل", "اِنْتِظار", "مُشاهَدَة"], bon: 0,
          pourquoi: "[[دِراسَة]] vient de [[دَرَسَ]], un verbe {{thulathi}} et {{mujarrad}} : son {{masdar}} s'apprend par cœur. Les trois autres viennent de verbes {{mazid}} et suivent un {{wazn}} fixe." },
        { id: "s2a-18", q: "Quelle sorte de {{masdar}} est ce mot ?", ar: "رَكْعَة", fr: "une inclinaison", choix: ["[[مَصْدَرُ المَرَّة]] : l'action faite une fois", "[[مَصْدَرُ الهَيْئَة]] : la manière de faire", "[[المَصْدَرُ المِيمِيّ]] : il commence par [[م]]", "[[المَصْدَرُ الصِّناعِيّ]] : il finit par [[ـِيَّة]]"], bon: 0,
          pourquoi: "[[رَكْعَة]] suit [[فَعْلَة]], avec une {{fatha}} : on s'incline une fois. C'est un [[مَصْدَرُ المَرَّة]], comme [[سَجْدَة]]." },
        { id: "s2a-19", q: "Lequel de ces mots est un {{masdar}} qui commence par un [[م]] ajouté ?", arChoix: true, choix: ["مَوْعِد", "كَيْفِيَّة", "سَجْدَة", "غُسْل"], bon: 0,
          pourquoi: "[[مَوْعِد]] vient de [[وَعَدَ]], « promettre », avec un [[م]] ajouté : c'est un {{masdar}} dit [[مِيمِيّ]]. [[كَيْفِيَّة]] est construit avec [[ـِيَّة]], [[سَجْدَة]] dit une fois, [[غُسْل]] est un [[اِسْمُ المَصْدَر]]." },
        { id: "s2a-20", q: "Par quel {{masdar}} peut-on remplacer [[أَنْ يَبْتَسِمَ]], « qu'il sourie » ?", arChoix: true, choix: ["اِبْتِسام", "تَبْسيم", "مُبْتَسِم", "مُبْتَسَم"], bon: 0,
          pourquoi: "[[يَبْتَسِمُ]] vient de [[اِبْتَسَمَ]], sur [[اِفْتَعَلَ]], dont le {{masdar}} est [[اِفْتِعال]]. On peut donc remplacer [[أَنْ يَبْتَسِمَ]] par [[اِبْتِسام]]." },
        { id: "s2a-21", q: "Que veut dire [[جِلْسَة]], avec une {{kasra}} sous le [[ج]] ?", choix: ["Une façon de s'asseoir", "Le fait de s'asseoir une fois", "Le lieu où l'on s'assoit", "Celui qui s'assoit"], bon: 0,
          pourquoi: "Le {{wazn}} du mot est [[فِعْلَة]] : avec une {{kasra}}, il dit la manière : c'est un [[مَصْدَرُ الهَيْئَة]]. Avec une {{fatha}}, [[جَلْسَة]] dirait une fois." },
        { id: "s2a-22", q: "Un verbe {{thulathi}} et {{mujarrad}} a-t-il un seul {{masdar}} ?", choix: ["Pas toujours : [[غَفَرَ]] donne [[مَغْفِرَة]] et [[غُفْران]]", "Oui, toujours un seul", "Non, toujours deux", "Il n'en a aucun"], bon: 0,
          pourquoi: "Le {{masdar}} d'un verbe {{mujarrad}} s'apprend par cœur, et certains verbes en ont plusieurs. On les apprend ensemble, avec le verbe." },
        { id: "s2a-23", q: "Quel verbe {{mazid}} a deux {{wazn:pl}} de {{masdar}} ?", arChoix: true, choix: ["فاعَلَ", "أَفْعَلَ", "فَعَّلَ", "اِسْتَفْعَلَ"], bon: 0,
          pourquoi: "[[فاعَلَ]] donne [[مُفاعَلَة]] ou [[فِعال]]. Les autres n'ont en général qu'un seul {{wazn}} de {{masdar}}." },
        { id: "s2a-24", q: "Comment dit-on d'une forme qu'on peut former soi-même, en suivant un {{wazn}} fixe ?", arChoix: true, choix: ["قِياسِيّ", "سَماعِيّ", "جامِد", "مَصْدَر"], bon: 0,
          pourquoi: "Elle est {{qiyasi}}. Une forme {{samai}} s'apprend mot par mot, parce qu'aucune règle ne la donne." },
        { id: "s2a-25", q: "Quel terme s'oppose au {{qiyasi}} ?", arChoix: true, choix: ["سَماعِيّ", "مُشْتَقّ", "مَصْدَر", "جامِد"], bon: 0,
          pourquoi: "Une forme {{qiyasi}} suit une règle ; une forme {{samai}} se connaît par l'usage. Le {{masdar}} d'un verbe {{mazid}} est {{qiyasi}}, celui d'un verbe {{mujarrad}} est {{samai}}." },
        { id: "s2a-26", q: "Quel terme s'oppose au {{jamid}} ?", arChoix: true, choix: ["مُشْتَقّ", "مَصْدَر", "قِياسِيّ", "سَماعِيّ"], bon: 0,
          pourquoi: "Le {{mushtaqq}} sort d'un {{jidhr}} par un {{wazn}} ; le {{jamid}} n'en sort pas." }
      ]
    },

    // --- Leçon 2 : livre p. 11, 13 à 18 (PDF 13, 15 à 20), et la synthèse p. 36 à 39
    {
      id: "s2b", titre: "Celui qui agit, celui qui subit", resume: "{{ism-fail}}, {{ism-maful}} et les adjectifs qui leur ressemblent",
      vers: [],
      termes: ["ism-fail", "ism-maful", "sifa-mushabbaha", "mubalagha"],
      pages: [
        { titre: "Le {{ism-fail}} d'un verbe {{mujarrad}}", blocs: [
          { p: "Le {{ism-fail}} est le nom de *celui qui fait l'action*. Pour un verbe {{thulathi}} et {{mujarrad}}, son {{wazn}} est toujours [[فاعِل]], avec un alif après la 1re lettre et une {{kasra}} sous la 2e." },
          { ex: [
            ["طَلَبَ ← طالِب", "demander → celui qui demande le savoir, l'étudiant", ""],
            ["ذَهَبَ ← ذاهِب", "partir → celui qui s'en va", ""],
            ["باعَ ← بائِع", "vendre → celui qui vend, le vendeur", "La lettre faible du milieu devient [[ئ]]."]
          ] },
          { racine: ["u5-31", "x07", "u4-03", "u6-37"] },
          { p: "Les mots dont le {{wazn}} est [[فاعِل]] reviennent souvent dans le cours. Les nombres ordinaux en font partie : [[ثالِث]], « troisième », et [[رابِع]], « quatrième »." },
          { scheme: "فاعِل" }
        ] },
        { titre: "Le {{ism-fail}} des verbes {{mazid}}", blocs: [
          { p: "Pour un verbe qui a des lettres ajoutées, on part de son {{mudari}}." },
          { ex: [
            ["*يُ*جادِلُ", "1. Le {{mudari}} : « il débat »", ""],
            ["*مُ*جادِل", "2. On remplace la lettre du début par [[مُ]]", ""],
            ["مُجا*دِ*ل", "3. On met une {{kasra}} sous l'avant-dernière lettre", "« celui qui débat »"]
          ] },
          { p: "Ici, l'avant-dernière lettre avait déjà une {{kasra}}. Dans [[يَتَأَخَّرُ]], elle a une {{fatha}}, et l'on obtient pourtant [[مُتَأَخِّر]], « en retard »." },
          { ex: [
            ["يُدَرِّسُ ← مُدَرِّس", "il enseigne → celui qui enseigne, l'enseignant", ""],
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
          { p: "Pour un verbe {{thulathi}} et {{mujarrad}}, son {{wazn}} est [[مَفْعول]]. Ces deux exemples sont faits avec des verbes déjà connus." },
          { ex: [
            ["كَتَبَ ← مَكْتوب", "écrire → ce qui est écrit", ""],
            ["طَلَبَ ← مَطْلوب", "demander → ce qui est demandé", ""]
          ] },
          { p: "Pour un verbe de quatre, cinq ou six lettres, donc tout verbe qui n'est pas {{thulathi}} et {{mujarrad}}, on suit la recette du {{ism-fail}}. Seule la dernière étape change." },
          { ex: [
            ["*يُ*جادِلُ", "1. Le {{mudari}} : « il débat »", ""],
            ["*مُ*جادِل", "2. On remplace la lettre du début par [[مُ]]", ""],
            ["مُجا*دَ*ل", "3. On met une {{fatha}} sur l'avant-dernière lettre", "« celui avec qui l'on débat »"]
          ] },
          { ex: [
            ["يُدَرِّسُ ← مُدَ*رَّ*س", "il enseigne → ce qui est enseigné", ""],
            ["يُحَرِّمُ ← مُحَ*رَّ*م", "il rend sacré → ce qui est rendu sacré", "Le nom du premier mois de l'année : [[مُحَرَّم]]."]
          ] },
          { regle: "Même recette pour les deux : {{kasra}} pour celui qui agit, {{fatha}} pour celui qui subit." }
        ] },
        { titre: "Une seule voyelle change le sens", blocs: [
          { p: "Avec les verbes {{mazid}}, le {{ism-fail}} et le {{ism-maful}} ont les mêmes lettres. Seule la voyelle de l'avant-dernière lettre les distingue." },
          { ex: [
            ["مُجا*دِ*ل · مُجا*دَ*ل", "celui qui débat · celui avec qui l'on débat", ""],
            ["مُدَ*رِّ*س · مُدَ*رَّ*س", "celui qui enseigne · ce qui est enseigné", ""],
            ["مُؤَ*جِّ*ر · مُؤَ*جَّ*ر", "le bailleur · ce qui est loué", ""]
          ] },
          { p: "Le locataire et le bailleur viennent du même {{jidhr}}, avec deux verbes différents. Le locataire vient de [[اِسْتَأْجَرَ]], « louer », le bailleur de [[أَجَّرَ]], « donner en location »." },
          { racine: ["u3-50", "u3-51"] }
        ] },
        { titre: "Le {{ism-fail}} de chaque {{wazn}} de verbe", blocs: [
          { p: "Le tableau range les verbes par nombre de lettres au {{madi}}, de trois à six. À part [[فاعِل]], chaque {{ism-fail}} commence par [[مُ]] et a une {{kasra}} sous l'avant-dernière lettre." },
          { ex: [
            ["فَعَلَ ← فاعِل", "[[طالِب]], celui qui demande le savoir, l'étudiant", "Le seul sans [[مُ]] au début."],
            ["أَفْعَلَ ← مُفْ*عِ*ل", "[[مُسْلِم]], celui qui se soumet à Allah", ""],
            ["فَعَّلَ ← مُفَ*عِّ*ل", "[[مُدَرِّس]], celui qui enseigne", ""],
            ["فاعَلَ ← مُفا*عِ*ل", "[[مُسافِر]], celui qui voyage", ""],
            ["تَفاعَلَ ← مُتَفا*عِ*ل", "[[مُتَعاوِن]], celui qui coopère", ""],
            ["تَفَعَّلَ ← مُتَفَ*عِّ*ل", "[[مُتَأَخِّر]], celui qui est en retard", ""],
            ["اِفْتَعَلَ ← مُفْتَ*عِ*ل", "[[مُنْتَظِر]], celui qui attend", ""],
            ["اِنْفَعَلَ ← مُنْفَ*عِ*ل", "[[مُنْكَسِر]], ce qui se brise", ""],
            ["اِفْعَلَّ ← مُفْعَلّ", "[[مُحْمَرّ]], ce qui devient rouge", "Les deux [[ل]] de [[مُفْعَلِل]] se collent, et la {{kasra}} disparaît."],
            ["اِسْتَفْعَلَ ← مُسْتَفْ*عِ*ل", "[[مُسْتَأْجِر]], celui qui loue, le locataire", ""]
          ] }
        ] },
        { titre: "Le {{ism-maful}} de chaque {{wazn}} de verbe", blocs: [
          { p: "Le même tableau pour le {{ism-maful}}. La {{fatha}} prend la place de la {{kasra}}." },
          { ex: [
            ["فَعَلَ ← مَفْعول", "[[مَكْتوب]], ce qui est écrit", "Le seul sans [[مُ]] au début."],
            ["أَفْعَلَ ← مُفْ*عَ*ل", "[[مُرْسَل]], celui qui est envoyé", ""],
            ["فَعَّلَ ← مُفَ*عَّ*ل", "[[مُدَرَّس]], ce qui est enseigné", ""],
            ["فاعَلَ ← مُفا*عَ*ل", "[[مُشاهَد]], ce qui est regardé", ""],
            ["تَفاعَلَ ← مُتَفا*عَ*ل", "[[مُتَبادَل]], ce qui est échangé", ""],
            ["تَفَعَّلَ ← مُتَفَ*عَّ*ل", "[[مُتَقَبَّل]], ce qui est accepté", ""],
            ["اِفْتَعَلَ ← مُفْتَ*عَ*ل", "[[مُنْتَظَر]], ce qui est attendu", ""],
            ["اِنْفَعَلَ ← مُنْفَ*عَ*ل", "très rare", "Ces verbes n'ont presque jamais de complément d'objet."],
            ["اِفْعَلَّ", "pas de {{ism-maful}}", "On devient rouge, rien ne subit l'action. [[مُفْعَلّ]] est le {{ism-fail}}."],
            ["اِسْتَفْعَلَ ← مُسْتَفْ*عَ*ل", "[[مُسْتَعْمَل]], ce qui est utilisé", ""]
          ] },
          { regle: "Un verbe sans complément d'objet n'a pas de {{ism-maful}}." }
        ] },
        { titre: "La {{sifa-mushabbaha}}, une qualité qui dure", blocs: [
          { p: "Pour dire une qualité qui dure, comme être grand ou être proche, on emploie la {{sifa-mushabbaha}}. Son nom veut dire « qui ressemble au {{ism-fail}} »." },
          { p: "Elle a onze {{wazn:pl}}. Le plus courant, [[فَعيل]], revient sans cesse dans le cours : [[كَريم]], « généreux »." },
          { scheme: "فَعيل" },
          { p: "Six autres {{wazn:pl}} sont moins fréquents." },
          { ex: [
            ["*حَدَث*", "jeune", "{{wazn}} du mot : [[فَعَل]], comme [[حَسَن]], « beau »"],
            ["*فَرِح*", "joyeux", "{{wazn}} du mot : [[فَعِل]]"],
            ["*جَب*ا*ن*", "peureux", "{{wazn}} du mot : [[فَعال]]"],
            ["*شُج*ا*ع*", "courageux", "{{wazn}} du mot : [[فُعال]]"],
            ["*سَهْل*", "facile", "{{wazn}} du mot : [[فَعْل]]"],
            ["*حُرّ*", "libre", "{{wazn}} du mot : [[فُعْل]]"]
          ] }
        ] },
        { titre: "La {{sifa-mushabbaha}} au masculin et au féminin", blocs: [
          { p: "Les couleurs et des états comme la soif ont un {{wazn}} pour le masculin et un autre pour le féminin." },
          { ex: [
            ["أَ*بْيَض*", "blanc", "{{wazn}} du mot : [[أَفْعَل]]"],
            ["*بَيْض*اء", "blanche", "{{wazn}} du mot : [[فَعْلاء]]"],
            ["*ظَمْآ*ن", "assoiffé", "{{wazn}} du mot : [[فَعْلان]]. Aussi [[رَحْمان]], « le Tout Miséricordieux »."],
            ["*ظَمْأ*ى", "assoiffée", "{{wazn}} du mot : [[فَعْلى]]"]
          ] },
          { p: "Ces mots du cours suivent aussi [[فَعْلان]]." },
          { scheme: "فَعْلان" },
          { regle: "[[أَفْعَل]] au masculin, [[فَعْلاء]] au féminin.\n[[فَعْلان]] au masculin, [[فَعْلى]] au féminin." }
        ] },
        { titre: "La {{mubalagha}}, faire beaucoup", blocs: [
          { p: "La {{mubalagha}} désigne celui qui fait l'action *beaucoup*, ou *très bien*. On la trouve souvent dans les noms d'Allah." },
          { p: "Cinq de ses {{wazn:pl}} sont réguliers, on les dit {{qiyasi}}. On peut les former à partir d'un verbe {{thulathi}} et {{mujarrad}}." },
          { ex: [
            ["*وَهّ*ا*ب*", "Celui qui donne sans cesse", "{{wazn}} du mot : [[فَعّال]]"],
            ["مِ*قْد*ا*م*", "celui qui ose beaucoup, très audacieux", "{{wazn}} du mot : [[مِفْعال]]"],
            ["*غَف*و*ر*", "Celui qui pardonne beaucoup", "{{wazn}} du mot : [[فَعول]]"],
            ["*خَب*ي*ر*", "Celui qui sait tout en détail", "{{wazn}} du mot : [[فَعيل]], comme [[كَبير]]"],
            ["*يَقِظ*", "celui qui reste toujours en éveil", "{{wazn}} du mot : [[فَعِل]]"]
          ] },
          { p: "Un même {{wazn}} peut servir à plusieurs sortes de mots. Dans le cours, [[فَعّال]] donne un métier, [[طَيّار]], « pilote », et un outil, [[سَخّان]], « chauffe-eau »." },
          { scheme: "فَعّال" }
        ] },
        { titre: "Pour aller plus loin : la {{mubalagha}} à apprendre", blocs: [
          { p: "Huit autres {{wazn:pl}} de la {{mubalagha}} ne se fabriquent pas, on les dit {{samai}}. On les connaît par l'usage, mot par mot." },
          { ex: [
            ["*ف*ا*ر*و*ق*", "celui qui sépare bien le vrai du faux", "{{wazn}} du mot : [[فاعول]]"],
            ["*صِدّ*ي*ق*", "celui qui dit toujours vrai", "{{wazn}} du mot : [[فِعّيل]]"],
            ["مِ*سْك*ي*ن*", "celui qui est très pauvre", "{{wazn}} du mot : [[مِفْعيل]]"],
            ["*هُمَزَ*ة", "celui qui dénigre sans cesse", "{{wazn}} du mot : [[فُعَلَة]]"],
            ["*كُبّ*ا*ر*", "immense", "{{wazn}} du mot : [[فُعّال]]"],
            ["*عَلّ*ا*مَ*ة", "un très grand savant", "{{wazn}} du mot : [[فَعّالَة]]. Aussi [[حَمّالَة]], « celle qui porte beaucoup »."],
            ["*قُدّ*و*س*", "le Très-Saint, Celui qui est pur de tout défaut", "{{wazn}} du mot : [[فُعّول]]"],
            ["*قَ*يّو*م*", "Celui qui subsiste par Lui-même", "{{wazn}} du mot : [[فَيْعول]]"]
          ] }
        ] }
      ],
      questions: [
        { id: "s2b-1", q: "Quel est le {{ism-fail}} de ce verbe ?", ar: "ذَهَبَ", fr: "il est parti", arChoix: true, choix: ["ذاهِب", "مَذْهوب", "ذَهاب", "مَذْهَب"], bon: 0,
          pourquoi: "Le verbe est {{thulathi}} et {{mujarrad}}, il suit [[فاعِل]] : [[ذاهِب]], « qui s'en va »." },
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
          pourquoi: "[[قَريب]] suit [[فَعيل]], le {{wazn}} le plus courant de la {{sifa-mushabbaha}}, comme [[كَبير]] et [[بَعيد]]." },
        { id: "s2b-9", q: "Quel est le {{ism-fail}} de ce verbe ?", ar: "يُجادِلُ", fr: "il débat", arChoix: true, choix: ["مُجادِل", "مُجادَل", "مَجْدول", "جادِل"], bon: 0,
          pourquoi: "[[يُ]] devient [[مُ]], et l'avant-dernière lettre garde sa {{kasra}}. On obtient [[مُجادِل]], celui qui débat." },
        { id: "s2b-10", q: "Quel est le {{ism-maful}} de ce verbe ?", ar: "يُجادِلُ", fr: "il débat", arChoix: true, choix: ["مُجادَل", "مُجادِل", "مُجادَلَة", "جِدال"], bon: 0,
          pourquoi: "Même recette que pour le {{ism-fail}}, avec une {{fatha}} sur le [[د]] : [[مُجادَل]], celui avec qui l'on débat." },
        { id: "s2b-11", q: "Dans la recette du {{ism-maful}}, que reçoit l'avant-dernière lettre ?", choix: ["Une {{fatha}}", "Une {{kasra}}", "Une {{damma}}", "Un {{sukun}}"], bon: 0,
          pourquoi: "La {{fatha}} marque celui qui subit, [[مُجادَل]]. La {{kasra}} marque celui qui agit, [[مُجادِل]]." },
        { id: "s2b-12", q: "Quel est le {{wazn}} du {{ism-fail}} de [[تَفاعَلَ]] ?", arChoix: true, choix: ["مُتَفاعِل", "مُتَفاعَل", "مُفاعِل", "تَفاعُل"], bon: 0,
          pourquoi: "Le {{mudari}} est [[يَتَفاعَلُ]]. [[يَـ]] devient [[مُ]] et l'avant-dernière lettre prend une {{kasra}}. [[تَفاعُل]] est le {{masdar}}." },
        { id: "s2b-13", q: "Ce mot est un {{ism-maful}}. Sur quel {{wazn}} est son verbe ?", ar: "مُسْتَعْمَل", fr: "utilisé", arChoix: true, choix: ["اِسْتَفْعَلَ", "اِفْتَعَلَ", "تَفَعَّلَ", "أَفْعَلَ"], bon: 0,
          pourquoi: "Le [[مُسْتَـ]] du début vient de [[يَسْتَعْمِلُ]], sur [[اِسْتَفْعَلَ]]. La {{fatha}} sur le [[م]] en fait un {{ism-maful}}." },
        { id: "s2b-14", q: "Quel est le {{ism-fail}} de ce verbe ?", ar: "اِنْتَظَرَ", fr: "il a attendu", arChoix: true, choix: ["مُنْتَظِر", "مُنْتَظَر", "مُنَظِّر", "ناظِر"], bon: 0,
          pourquoi: "[[اِفْتَعَلَ]] donne [[مُفْتَعِل]]. Au {{mudari}}, [[يَنْتَظِرُ]] donne [[مُنْتَظِر]], celui qui attend. [[مُنْتَظَر]] est ce qui est attendu." },
        { id: "s2b-15", q: "Lequel de ces verbes n'a pas de {{ism-maful}} ?", arChoix: true, choix: ["اِحْمَرَّ", "دَرَّسَ", "شاهَدَ", "اِسْتَعْمَلَ"], bon: 0,
          pourquoi: "[[اِحْمَرَّ]] veut dire « devenir rouge ». Rien ne subit cette action, donc pas de {{ism-maful}}. Son {{ism-fail}} est [[مُحْمَرّ]]." },
        { id: "s2b-16", q: "Sur quel {{wazn}} est ce mot ?", ar: "شُجاع", fr: "courageux", arChoix: true, choix: ["فُعال", "فَعال", "فِعال", "فاعِل"], bon: 0,
          pourquoi: "[[شُجاع]] a une {{damma}} sur la 1re lettre et un alif après la 2e, d'où [[فُعال]]. Avec une {{fatha}}, [[فَعال]] donne [[جَبان]], « peureux »." },
        { id: "s2b-17", q: "Quel est le féminin de ce mot ?", ar: "ظَمْآن", fr: "assoiffé", arChoix: true, choix: ["ظَمْأى", "ظَمْآنَة", "ظَمْآء", "أَظْمَأ"], bon: 0,
          pourquoi: "Le féminin de [[فَعْلان]] est [[فَعْلى]]. [[ظَمْآن]] donne donc [[ظَمْأى]]." },
        { id: "s2b-18", q: "Quel mot veut dire « blanche » ?", arChoix: true, choix: ["بَيْضاء", "أَبْيَض", "بَيْضَة", "بَياض"], bon: 0,
          pourquoi: "Les couleurs suivent [[أَفْعَل]] au masculin et [[فَعْلاء]] au féminin. [[بَيْضَة]] est un œuf, [[بَياض]] la blancheur." },
        { id: "s2b-19", q: "Sur quel {{wazn}} est ce mot ?", ar: "سَهْل", fr: "facile", arChoix: true, choix: ["فَعْل", "فُعْل", "فَعَل", "فَعِل"], bon: 0,
          pourquoi: "[[سَهْل]] a une {{fatha}} sur la 1re lettre et un {{sukun}} sur la 2e, d'où [[فَعْل]]. [[حُرّ]], « libre », suit [[فُعْل]]." },
        { id: "s2b-20", q: "Sur quel {{wazn}} est ce mot ?", ar: "غَفور", fr: "Celui qui pardonne beaucoup", arChoix: true, choix: ["فَعول", "فاعول", "فُعّول", "مَفْعول"], bon: 0,
          pourquoi: "Une {{fatha}} sur la 1re lettre, puis un [[و]] après la 2e : [[فَعول]], l'un des cinq {{wazn:pl}} réguliers de la {{mubalagha}}." },
        { id: "s2b-21", q: "Pour lequel de ces mots le {{wazn}} est-il [[مِفْعال]] ?", arChoix: true, choix: ["مِقْدام", "مِسْكين", "مُقَدَّم", "قادِم"], bon: 0,
          pourquoi: "[[مِقْدام]], « très audacieux », a un [[مِ]] au début et un alif avant la dernière lettre. [[مِسْكين]] suit [[مِفْعيل]]." },
        { id: "s2b-22", q: "Lequel de ces {{wazn:pl}} de la {{mubalagha}} est {{samai}}, à apprendre mot par mot ?", arChoix: true, choix: ["فُعّول", "فَعّال", "فَعول", "فَعيل"], bon: 0,
          pourquoi: "[[فُعّول]], celui de [[قُدّوس]], fait partie des huit {{wazn:pl}} à apprendre. Les trois autres sont réguliers." },
        { id: "s2b-23", q: "Que veut dire ce mot ?", ar: "صِدّيق", fr: "", choix: ["Celui qui dit toujours vrai", "Un ami proche", "Celui qui doute souvent", "Celui qui donne beaucoup"], bon: 0,
          pourquoi: "[[صِدّيق]], sur [[فِعّيل]], dit l'action de dire vrai faite sans cesse. L'ami se dit [[صَديق]], avec un seul [[د]]." }
      ]
    },

    // --- Leçon 3 : livre p. 17 à 19 (PDF 19 à 21)
    {
      id: "s2c", titre: "Comparer, situer, désigner l'outil", resume: "{{tafdil}}, {{ism-makan}}, {{ism-zaman}} et {{ism-ala}}",
      vers: [],
      termes: ["tafdil", "ism-makan", "ism-zaman", "ism-ala"],
      pages: [
        { titre: "Le {{tafdil}}, plus grand, le plus grand", blocs: [
          { p: "Le {{tafdil}} sert à comparer. Au masculin, son {{wazn}} est [[أَفْعَل]]. Au féminin, c'est [[فُعْلى]]." },
          { ex: [
            ["كَبير ← *أَ*كْبَر", "grand → plus grand", "féminin : [[كُبْرى]]"],
            ["فَضْل ← *أَ*فْضَل", "mérite → meilleur", "un mot du cours"],
            ["الأُولى", "la première", "Féminin de [[أَوَّل]]. Son {{wazn}} est [[فُعْلى]]."]
          ] },
          { p: "Trois mots ont perdu le [[أَ]] du début. Ils gardent le sens d'un {{tafdil}}." },
          { ex: [
            ["خَيْر", "meilleur", "À la place de [[أَخْيَر]]"],
            ["شَرّ", "pire", "À la place de [[أَشَرّ]]"],
            ["حَبّ", "plus aimé", "À la place de [[أَحَبّ]], qu'on emploie bien plus souvent"]
          ] }
        ] },
        { titre: "La phrase de comparaison", blocs: [
          { p: "« Mohammed est plus grand que Zayd. » La phrase a trois parts. Le {{tafdil}} est au milieu, et [[مِنْ]] annonce ce à quoi on compare." },
          { ex: [
            ["*مُحَمَّدٌ* أَكْبَرُ مِنْ زَيْدٍ", "[[المُفَضَّل]] : celui qu'on met au-dessus", "Ici Mohammed"],
            ["مُحَمَّدٌ *أَكْبَرُ* مِنْ زَيْدٍ", "Le {{tafdil}} : la qualité comparée", "Ici « plus grand »"],
            ["مُحَمَّدٌ أَكْبَرُ مِنْ *زَيْدٍ*", "[[المُفَضَّلُ عَلَيْهِ]] : celui à qui on le compare", "Ici Zayd, juste après [[مِنْ]]"]
          ] },
          { p: "D'autres phrases suivent le même modèle." },
          { ex: [
            ["البَيْتُ *أَكْبَرُ* مِنَ الشَّقَّةِ", "La maison est plus grande que l'appartement.", ""],
            ["الطّائِرَةُ *أَسْرَعُ* مِنَ السَّيّارَةِ", "L'avion est plus rapide que la voiture.", "[[أَسْرَع]] vient de [[سَريع]], « rapide »."]
          ] },
          { p: "Le {{tafdil}} se forme sur un verbe {{thulathi}} qui ne désigne ni une couleur ni un défaut, et dont l'action peut être plus ou moins forte. On ne dit pas « plus mort ». La dernière page de la leçon donne toutes les conditions." }
        ] },
        { titre: "Le lieu et le moment de l'action", blocs: [
          { p: "Le {{ism-makan}} désigne le lieu où se fait l'action. Pour un verbe {{thulathi}} et {{mujarrad}}, il a trois {{wazn:pl}}, et le verbe décide lequel. On apprend chaque mot." },
          { scheme: "مَفْعَل" },
          { scheme: "مَفْعِل" },
          { scheme: "مَفْعَلَة" },
          { p: "Le {{ism-zaman}} désigne le *moment* de l'action, avec les mêmes {{wazn:pl}}. Un mot du cours en est l'exemple : [[مَغْرِب]], le moment où le soleil se couche." },
          { racine: ["u6-03", "x19", "u3-23", "u5-06"] }
        ] },
        { titre: "Lieu et temps d'un verbe {{mazid}}", blocs: [
          { p: "Quand le verbe a des lettres ajoutées, le {{ism-makan}} et le {{ism-zaman}} prennent *le {{wazn}} du {{ism-maful}}*." },
          { ex: [
            ["أَخْرَجَ ← مُخْرَج", "faire sortir → lieu d'où l'on fait sortir", "À ne pas confondre avec [[مَخْرَج]], « la sortie », qui vient de [[خَرَجَ]]."],
            ["اِجْتَمَعَ ← مُجْتَمَع", "se réunir → lieu de réunion", "Le mot veut aussi dire « la société »."],
            ["اِسْتَشْفى ← مُسْتَشْفى", "se faire soigner → hôpital", ""],
            ["اِخْتَبَرَ ← مُخْتَبَر", "tester → laboratoire", ""],
            ["صَلّى ← مُصَلّى", "prier → salle de prière", ""]
          ] },
          { p: "Ces mots ont donc la même forme qu'un {{ism-maful}}. C'est la phrase qui dit si [[مُخْتَبَر]] est le laboratoire ou ce qui est testé." }
        ] },
        { titre: "Un seul mot, quatre sens", blocs: [
          { p: "Pour un verbe {{mazid}}, quatre noms se partagent le même {{wazn}}. Le verbe [[اِسْتَخْرَجَ]], « extraire », donne une seule forme, [[مُسْتَخْرَج]], qui peut avoir quatre sens." },
          { ex: [
            ["*مُسْتَ*خْرَج", "le lieu où l'on extrait", "{{ism-makan}}"],
            ["*مُسْتَ*خْرَج", "le moment où l'on extrait", "{{ism-zaman}}"],
            ["*مُسْتَ*خْرَج", "ce qui est extrait", "{{ism-maful}}"],
            ["*مُسْتَ*خْرَج", "le fait d'extraire", "[[المَصْدَرُ المِيمِيّ]], un {{masdar}} qui commence par [[م]]"]
          ] },
          { regle: "Verbe {{mazid}} : {{ism-makan}}, {{ism-zaman}}, {{ism-maful}} et {{masdar}} en [[م]] ont la même forme.\nLe {{ism-fail}} reste à part, avec sa {{kasra}} : [[مُسْتَخْرِج]], « celui qui extrait »." }
        ] },
        { titre: "Le {{ism-ala}}, l'outil", blocs: [
          { p: "Le {{ism-ala}} désigne l'outil qui sert à faire l'action. Ses trois {{wazn:pl}} anciens commencent par [[مِ]]." },
          { ex: [
            ["*مِ*صْعَد", "ascenseur", "1. {{wazn}} du mot : [[مِفْعَل]]. Aussi [[مِقَصّ]], « ciseaux », où les deux [[ص]] n'en font plus qu'un."],
            ["*مِ*فْت*ا*ح", "clé", "2. {{wazn}} du mot : [[مِفْعال]]"],
            ["*مِ*لْعَقَ*ة*", "cuillère", "3. {{wazn}} du mot : [[مِفْعَلَة]]"]
          ] },
          { p: "Cinq autres {{wazn:pl}}, plus récents, servent aussi pour les outils et les machines." },
          { ex: [
            ["ح*ا*سِبَ*ة*", "calculatrice", "4. {{wazn}} du mot : [[فاعِلَة]]. Aussi [[طائِرَة]], « avion », un mot du cours."],
            ["حِز*ا*م", "ceinture", "5. {{wazn}} du mot : [[فِعال]]"],
            ["ن*ا*ق*و*ر", "cor, trompe", "6. {{wazn}} du mot : [[فاعول]]. Aussi [[حاسوب]], « ordinateur », dont le {{jidhr}} est formé par [[ح س ب]], compter."],
            ["ثَلّ*ا*جَ*ة*", "réfrigérateur", "7. {{wazn}} du mot : [[فَعّالَة]]. Son {{jidhr}} est formé par [[ث ل ج]], la glace. Aussi [[سَيّارَة]], « voiture »."],
            ["سَخّ*ا*ن", "chauffe-eau", "8. {{wazn}} du mot : [[فَعّال]]. Son {{jidhr}} est formé par [[س خ ن]], chauffer."]
          ] },
          { racine: ["u3-31", "u3-32", "u7-05"] },
          { p: "D'autres mots du cours ont pour {{wazn}} : [[فَعّالَة]]. Il met sur la piste, et c'est le sens qui dit si le mot est vraiment un outil." },
          { scheme: "فَعّالَة" }
        ] },
        { titre: "Pour aller plus loin : les huit conditions du {{tafdil}}", blocs: [
          { p: "On forme un {{tafdil}} directement sur un verbe seulement s'il remplit huit conditions. En face de chacune, des verbes qui ne la remplissent pas." },
          { ex: [
            ["اِرْتَفَعَ، اِسْتَعْمَلَ", "1. Verbe {{thulathi}}", "« monter », « utiliser » : ils ont des lettres ajoutées."],
            ["يَعْرِفُ، اِقْرَأْ", "2. Verbe pris au {{madi}}", "« il sait », « lis ! » : on part de [[عَرَفَ]] et de [[قَرَأَ]]."],
            ["عَرِجَ، خَضِرَ", "3. Ni défaut ni couleur", "« boiter », « être vert »"],
            ["ما عَلِمَ", "4. Verbe à la forme affirmative", "« il n'a pas su » : le verbe est nié."],
            ["كانَ وَأَخَواتُها", "5. Verbe complet", "[[كانَ]] et les verbes qui lui ressemblent ont besoin d'un attribut."],
            ["ماتَ، هَلَكَ", "6. Action plus ou moins forte", "« mourir », « périr » : on ne meurt pas plus qu'un autre."],
            ["عُلِمَ", "7. Verbe dont on connaît l'auteur", "« il a été su » : on ne dit pas qui sait."],
            ["عَسى، لَيْسَ، بِئْسَ، نِعْمَ", "8. Verbe qui se conjugue", "Ces verbes gardent une seule forme."]
          ] },
          { p: "Pour un verbe {{mazid}}, une couleur ou un défaut, on passe par [[أَكْثَر]] ou [[أَشَدّ]] suivi du {{masdar}} : [[أَكْثَرُ اسْتِعْمالاً]], « plus utilisé », [[أَشَدُّ خُضْرَةً]], « plus vert »." }
        ] }
      ],
      questions: [
        { id: "s2c-1", q: "Quel est le {{tafdil}} de ce mot ?", ar: "كَبير", fr: "grand", arChoix: true, choix: ["أَكْبَر", "كُبْرى", "كِبار", "مُكَبَّر"], bon: 0,
          pourquoi: "Le {{wazn}} de [[أَكْبَر]], « plus grand », est [[أَفْعَل]]. [[كُبْرى]] est son féminin, et [[كِبار]] le pluriel de [[كَبير]]." },
        { id: "s2c-2", q: "Dans cette phrase, quel mot est le {{tafdil}} ?", ar: "البَيْتُ أَكْبَرُ مِنَ الشَّقَّةِ", fr: "La maison est plus grande que l'appartement.", arChoix: true, choix: ["أَكْبَرُ", "البَيْتُ", "الشَّقَّةِ", "مِنَ"], bon: 0,
          pourquoi: "[[أَكْبَرُ]] suit [[أَفْعَل]]. [[البَيْتُ]] est ce qu'on compare, [[الشَّقَّةِ]] ce à quoi on le compare." },
        { id: "s2c-3", q: "Quel est le féminin de ce mot ?", ar: "أَكْبَر", fr: "plus grand", arChoix: true, choix: ["كُبْرى", "أَكْبَرَة", "كَبيرَة", "كِبْرَة"], bon: 0,
          pourquoi: "Le {{wazn}} du {{tafdil}} au féminin est [[فُعْلى]] : [[كُبْرى]], comme [[الأُولى]] pour [[أَوَّل]]." },
        { id: "s2c-4", q: "Que désigne ce mot ?", ar: "مَطْعَم", fr: "", choix: ["Le lieu où l'on mange", "Celui qui donne à manger", "La nourriture", "L'outil pour manger"], bon: 0,
          pourquoi: "Un mot dont le {{wazn}} est [[مَفْعَل]] peut être un {{ism-makan}}. [[مَطْعَم]] est le restaurant, le lieu où l'on mange." },
        { id: "s2c-5", q: "Ce mot est un {{ism-zaman}}. Que veut-il dire ?", ar: "مَغْرِب", fr: "", choix: ["Le moment où le soleil se couche", "Le lieu où l'on se prosterne", "Celui qui va vers l'ouest", "L'outil pour mesurer le temps"], bon: 0,
          pourquoi: "Le {{wazn}} de [[مَغْرِب]] est [[مَفْعِل]]. Ce mot désigne le moment du coucher du soleil, et la prière de ce moment." },
        { id: "s2c-6", q: "Ce mot est le {{ism-makan}} d'un verbe {{mazid}}. Sur quel {{wazn}} est-il fait ?", ar: "مُسْتَشْفى", fr: "hôpital", choix: ["Celui du {{ism-maful}}", "Celui du {{ism-fail}}", "Celui du {{masdar}}", "Celui du {{tafdil}}"], bon: 0,
          pourquoi: "Pour un verbe {{mazid}}, le {{ism-makan}} prend le {{wazn}} du {{ism-maful}}, ici [[مُسْتَفْعَل]]." },
        { id: "s2c-7", q: "Lequel de ces mots est un {{ism-ala}} ?", arChoix: true, choix: ["ثَلّاجَة", "مَطْبَخ", "طالِب", "مُسافِر"], bon: 0,
          pourquoi: "Le {{wazn}} de [[ثَلّاجَة]] est [[فَعّالَة]] : c'est l'outil qui refroidit. [[مَطْبَخ]] est un lieu, [[طالِب]] et [[مُسافِر]] des personnes." },
        { id: "s2c-8", q: "Quel est le {{jidhr}} de ce mot ?", ar: "مَطْبَخ", fr: "cuisine", arChoix: true, choix: ["ط ب خ", "م ط ب", "ط ب ق", "م ب خ"], bon: 0,
          pourquoi: "Le {{wazn}} du mot est [[مَفْعَل]] : le [[م]] du début vient de lui. Il reste [[ط ب خ]], l'idée de cuisiner." },
        { id: "s2c-9", q: "Quel mot veut dire « meilleur » ?", arChoix: true, choix: ["خَيْر", "شَرّ", "حَبّ", "كُبْرى"], bon: 0,
          pourquoi: "[[خَيْر]] tient la place de [[أَخْيَر]]. [[شَرّ]] veut dire « pire », [[حَبّ]] « plus aimé », et [[كُبْرى]] est le féminin de [[أَكْبَر]]." },
        { id: "s2c-10", q: "Que veut dire ce {{tafdil}} ?", ar: "شَرّ", fr: "", choix: ["Pire", "Meilleur", "Plus aimé", "Plus grand"], bon: 0,
          pourquoi: "[[شَرّ]] tient la place de [[أَشَرّ]], « pire ». Son contraire est [[خَيْر]], « meilleur »." },
        { id: "s2c-11", q: "Ce mot a perdu son [[أَ]]. Quelle est sa forme complète ?", ar: "حَبّ", fr: "plus aimé", arChoix: true, choix: ["أَحَبّ", "حَبيب", "مَحْبوب", "مُحِبّ"], bon: 0,
          pourquoi: "Le {{tafdil}} suit [[أَفْعَل]] : [[حَبّ]] est [[أَحَبّ]] sans son [[أَ]], et [[أَحَبّ]] reste la forme courante." },
        { id: "s2c-12", q: "Dans cette phrase, quel mot désigne celui qu'on met au-dessus, [[المُفَضَّل]] ?", ar: "مُحَمَّدٌ أَكْبَرُ مِنْ زَيْدٍ", fr: "Mohammed est plus grand que Zayd.", arChoix: true, choix: ["مُحَمَّدٌ", "أَكْبَرُ", "زَيْدٍ", "مِنْ"], bon: 0,
          pourquoi: "[[مُحَمَّدٌ]] vient en tête : c'est lui qu'on met au-dessus. [[أَكْبَرُ]] est le {{tafdil}}, [[زَيْدٍ]] celui à qui on le compare." },
        { id: "s2c-13", q: "Dans cette phrase, quel mot désigne ce à quoi on compare, [[المُفَضَّلُ عَلَيْهِ]] ?", ar: "الطّائِرَةُ أَسْرَعُ مِنَ السَّيّارَةِ", fr: "L'avion est plus rapide que la voiture.", arChoix: true, choix: ["السَّيّارَةِ", "الطّائِرَةُ", "أَسْرَعُ", "مِنَ"], bon: 0,
          pourquoi: "[[السَّيّارَةِ]] vient juste après [[مِنَ]] : c'est ce à quoi on compare. [[الطّائِرَةُ]] est [[المُفَضَّل]]." },
        { id: "s2c-14", q: "Quel mot vient juste avant ce à quoi on compare ?", arChoix: true, choix: ["مِنْ", "في", "إِلى", "عَلى"], bon: 0,
          pourquoi: "On dit [[أَكْبَرُ مِنْ زَيْدٍ]], « plus grand que Zayd » : [[مِنْ]] se traduit ici par « que »." },
        { id: "s2c-15", q: "Pourquoi ne forme-t-on pas de {{tafdil}} sur ce verbe ?", ar: "اِسْتَعْمَلَ", fr: "il a utilisé", choix: ["Il a des lettres ajoutées", "Il désigne une couleur", "Il est à la forme niée", "Il ne se conjugue pas"], bon: 0,
          pourquoi: "Le {{tafdil}} se forme sur un verbe {{thulathi}}. [[اِسْتَعْمَلَ]] est {{mazid}}, alors on dit [[أَكْثَرُ اسْتِعْمالاً]], « plus utilisé »." },
        { id: "s2c-16", q: "Pourquoi ne forme-t-on pas de {{tafdil}} sur ce verbe ?", ar: "ماتَ", fr: "il est mort", choix: ["Son action ne peut pas être plus forte", "Il a des lettres ajoutées", "Il désigne un défaut", "Il ne se conjugue pas"], bon: 0,
          pourquoi: "On meurt ou on ne meurt pas : l'action ne se mesure pas. C'est pareil pour [[هَلَكَ]], « périr »." },
        { id: "s2c-17", q: "Lequel de ces verbes donne un {{tafdil}} ?", arChoix: true, choix: ["كَبُرَ", "عَرِجَ", "لَيْسَ", "اِرْتَفَعَ"], bon: 0,
          pourquoi: "[[كَبُرَ]], « grandir », remplit les huit conditions et donne [[أَكْبَر]]. [[عَرِجَ]] est un défaut, [[لَيْسَ]] ne se conjugue pas, [[اِرْتَفَعَ]] a des lettres ajoutées." },
        { id: "s2c-18", q: "Quel sens ce mot ne peut-il pas avoir ?", ar: "مُسْتَخْرَج", fr: "", choix: ["Celui qui extrait", "Le lieu où l'on extrait", "Ce qui est extrait", "Le fait d'extraire"], bon: 0,
          pourquoi: "Celui qui extrait se dit [[مُسْتَخْرِج]], avec une {{kasra}}. [[مُسْتَخْرَج]] peut être le lieu, le moment, ce qui est extrait ou le fait d'extraire." },
        { id: "s2c-19", q: "Pour un verbe {{mazid}}, quel nom n'a pas la même forme que le {{ism-makan}} ?", choix: ["Le {{ism-fail}}", "Le {{ism-zaman}}", "Le {{ism-maful}}", "Le {{masdar}} en [[م]]"], bon: 0,
          pourquoi: "Le {{ism-fail}} a une {{kasra}} sous l'avant-dernière lettre : [[مُسْتَخْرِج]]. Les trois autres se disent tous [[مُسْتَخْرَج]]." },
        { id: "s2c-20", q: "Ce mot désigne un lieu. De quel verbe vient-il ?", ar: "مُجْتَمَع", fr: "lieu de réunion", arChoix: true, choix: ["اِجْتَمَعَ", "جَمَعَ", "جَمَّعَ", "تَجَمَّعَ"], bon: 0,
          pourquoi: "[[مُجْتَمَع]] a la forme du {{ism-maful}} de [[اِجْتَمَعَ]], « se réunir ». [[جَمَعَ]] donnerait [[مَجْمَع]], [[تَجَمَّعَ]] donnerait [[مُتَجَمَّع]]." },
        { id: "s2c-21", q: "Sur quel {{wazn}} est ce mot ?", ar: "حِزام", fr: "ceinture", arChoix: true, choix: ["فِعال", "فاعِل", "فَعّال", "مِفْعال"], bon: 0,
          pourquoi: "[[حِزام]] a une {{kasra}} sur la 1re lettre et un [[ا]] avant la dernière, sans [[مِ]] au début : [[فِعال]]." },
        { id: "s2c-22", q: "Sur quel {{wazn}} est ce mot ?", ar: "ناقور", fr: "cor, trompe", arChoix: true, choix: ["فاعول", "فَعول", "فاعِل", "مِفْعال"], bon: 0,
          pourquoi: "[[ناقور]] a un [[ا]] après la 1re lettre et un [[و]] avant la dernière, comme [[حاسوب]] : [[فاعول]]." },
        { id: "s2c-23", q: "Pour quel outil le {{wazn}} est-il [[مِفْعال]] ?", arChoix: true, choix: ["مِفْتاح", "مِصْعَد", "مِلْعَقَة", "ناقور"], bon: 0,
          pourquoi: "[[مِفْتاح]], « clé », a le [[مِ]] du début et un [[ا]] avant la dernière lettre. [[مِصْعَد]] est sur [[مِفْعَل]], [[مِلْعَقَة]] sur [[مِفْعَلَة]]." },
        { id: "s2c-24", q: "Comment dit-on « calculatrice » ?", arChoix: true, choix: ["حاسِبَة", "حاسوب", "مُحاسِب", "حِساب"], bon: 0,
          pourquoi: "Le {{wazn}} de [[حاسِبَة]] est [[فاعِلَة]] : c'est la calculatrice. [[حاسوب]] est l'ordinateur, [[مُحاسِب]] le comptable et [[حِساب]] le calcul." }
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
            ["شَهْر ← أَشْهُر", "un mois → quelques mois", "{{wazn}} du mot : [[أَفْعُل]]"],
            ["وَقْت ← أَوْقات", "un moment → des moments", "{{wazn}} du mot : [[أَفْعال]]"],
            ["طَعام ← أَطْعِمَة", "un plat → des plats", "{{wazn}} du mot : [[أَفْعِلَة]]"],
            ["فَتًى ← فِتْيَة", "un jeune homme → des jeunes gens", "{{wazn}} du mot : [[فِعْلَة]]"]
          ] },
          { regle: "{{jam-qilla}} : [[أَفْعُل]], [[أَفْعال]], [[أَفْعِلَة]] et [[فِعْلَة]].\nTous les autres {{wazn:pl}} du {{jam-taksir}} sont du {{jam-kathra}}." }
        ] },
        { titre: "Le {{jam-kathra}}, {{wazn:pl}} 1 à 8", blocs: [
          { p: "Le {{jam-kathra}} sert pour un grand nombre. Il a vingt-trois {{wazn:pl}}. Le tableau aide à reconnaître un pluriel quand on le rencontre, et le pluriel de chaque mot s'apprend avec lui." },
          { ex: [
            ["أَحْمَر ← حُمْر", "rouge → rouges", "{{wazn}} du mot : [[فُعْل]]"],
            ["كِتاب ← كُتُب", "un livre → des livres", "{{wazn}} du mot : [[فُعُل]]"],
            ["غُرْفَة ← غُرَف", "une pièce → des pièces", "{{wazn}} du mot : [[فُعَل]]"],
            ["حِصَّة ← حِصَص", "un cours → des cours", "{{wazn}} du mot : [[فِعَل]]"],
            ["قاضٍ ← قُضاة", "un juge → des juges", "{{wazn}} du mot : [[فُعَلَة]]"],
            ["طالِب ← طَلَبَة", "un élève → des élèves", "{{wazn}} du mot : [[فَعَلَة]]"],
            ["مَريض ← مَرْضى", "un malade → des malades", "{{wazn}} du mot : [[فَعْلى]]"],
            ["قِرْد ← قِرَدَة", "un singe → des singes", "{{wazn}} du mot : [[فِعَلَة]]"]
          ] }
        ] },
        { titre: "Le {{jam-kathra}}, {{wazn:pl}} 9 à 16", blocs: [
          { ex: [
            ["راكِع ← رُكَّع", "celui qui s'incline → ceux qui s'inclinent", "{{wazn}} du mot : [[فُعَّل]]"],
            ["طالِب ← طُلّاب", "un étudiant → des étudiants", "{{wazn}} du mot : [[فُعّال]], le second pluriel de [[طالِب]]"],
            ["رَجُل ← رِجال", "un homme → des hommes", "{{wazn}} du mot : [[فِعال]]"],
            ["شَهْر ← شُهور", "un mois → des mois", "{{wazn}} du mot : [[فُعول]]"],
            ["جار ← جيران", "un voisin → des voisins", "{{wazn}} du mot : [[فِعْلان]]"],
            ["بَلَد ← بُلْدان", "un pays → des pays", "{{wazn}} du mot : [[فُعْلان]]"],
            ["عالِم ← عُلَماء", "un savant → des savants", "{{wazn}} du mot : [[فُعَلاء]]"],
            ["صَديق ← أَصْدِقاء", "un ami → des amis", "{{wazn}} du mot : [[أَفْعِلاء]]"]
          ] }
        ] },
        { titre: "Le {{jam-kathra}}, {{wazn:pl}} 17 à 23", blocs: [
          { ex: [
            ["شارِع ← شَوارِع", "une rue → des rues", "{{wazn}} du mot : [[فَواعِل]]"],
            ["رِسالَة ← رَسائِل", "une lettre → des lettres", "{{wazn}} du mot : [[فَعائِل]]"],
            ["صَحْراء ← صَحارِي", "un désert → des déserts", "{{wazn}} du mot : [[فَعالِي]]"],
            ["فَتْوى ← فَتاوى", "un avis religieux → des avis religieux", "{{wazn}} du mot : [[فَعالى]]"],
            ["كُرْسِيّ ← كَراسِيّ", "une chaise → des chaises", "{{wazn}} du mot : [[فَعالِيّ]]"],
            ["دِرْهَم ← دَراهِم", "un dirham → des dirhams", "{{wazn}} du mot : [[فَعالِل]]"],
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
          pourquoi: "[[أَيّام]] est le {{jam-taksir}} de [[يَوْم]]. Son {{wazn}} est [[أَفْعال]], comme pour [[أَوْلاد]] et [[أَطْفال]]." },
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
        { id: "s2d-16", q: "Pour lequel de ces pluriels le {{wazn}} est-il [[فَعالِل]] ?", arChoix: true, choix: ["دَراهِم", "رَسائِل", "شَوارِع", "كَراسِيّ"], bon: 0,
          pourquoi: "[[دِرْهَم]] a quatre lettres de {{jidhr}}, et son pluriel [[دَراهِم]] les garde toutes : c'est [[فَعالِل]]." },
        { id: "s2d-17", q: "Quels sont les deux pluriels de [[طالِب]] ?", arChoix: true, choix: ["طَلَبَة · طُلّاب", "طالِبانِ · طُلّاب", "طَلَبَة · طالِبَة", "طالِبانِ · طالِبَة"], bon: 0,
          pourquoi: "[[طَلَبَة]] est sur [[فَعَلَة]], [[طُلّاب]] sur [[فُعّال]]. [[طالِبانِ]] est un {{muthanna}}, [[طالِبَة]] un féminin." },
        { id: "s2d-18", q: "Ce mot a le sens d'un pluriel, sans singulier fait de ses lettres. Qu'est-ce que c'est ?", ar: "قَوْم", fr: "un peuple, des gens", choix: ["Un {{ism-jam}}", "Un {{ism-jins}}", "Un {{jam-taksir}}", "Un {{muthanna}}"], bon: 0,
          pourquoi: "[[قَوْم]] veut dire plusieurs personnes, et il n'a pas de singulier. C'est un {{ism-jam}}, comme [[نِساء]] et [[إِبِل]]." },
        { id: "s2d-19", q: "Comment dit-on « un Arabe » à partir de [[عَرَب]] ?", arChoix: true, choix: ["عَرَبِيّ", "عَرَبَة", "أَعْراب", "عَرَبانِ"], bon: 0,
          pourquoi: "[[عَرَب]] est un {{ism-jins}} dit [[جَمْعِيّ]]. On en tire un seul en ajoutant [[ـِيّ]] : [[عَرَبِيّ]]." },
        { id: "s2d-20", q: "Lequel de ces mots désigne une matière ?", arChoix: true, choix: ["فِضَّة", "نِساء", "قَوْم", "إِبِل"], bon: 0,
          pourquoi: "[[فِضَّة]], l'argent, est un {{ism-jins}} dit [[إِفْرادِيّ]]. Les trois autres sont des {{ism-jam}}." },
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
          pourquoi: "[[عَرَفات]] a la fin [[ـات]], mais il désigne un seul lieu, près de La Mecque." },
        { id: "s2d-27", q: "Comment s'appelle le {{jam-taksir}} qui sert pour un grand nombre ?", arChoix: true, choix: ["جَمْعُ الكَثْرَة", "جَمْعُ القِلَّة", "اِسْمُ الجَمْع", "اِسْمُ الجِنْس"], bon: 0,
          pourquoi: "C'est le {{jam-kathra}}, comme [[شُهور]]. Pour trois à dix, on emploie le {{jam-qilla}}, comme [[أَشْهُر]]." },
        { id: "s2d-28", q: "Quel terme s'oppose au {{jam-qilla}} ?", arChoix: true, choix: ["جَمْعُ الكَثْرَة", "مُثَنّى", "اِسْمُ الجَمْع", "مُفْرَد"], bon: 0,
          pourquoi: "Le {{jam-qilla}} sert pour trois à dix, le {{jam-kathra}} pour un grand nombre." }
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
          { p: "Le {{jamid}} ne sort d'aucun {{wazn}}. On l'apprend tel qu'on l'entend : il est {{samai}}. Il désigne une chose ([[ذاتِيّ]]) ou une idée ([[مَعْنَوِيّ]])." },
          { ex: [
            ["مَكَّة", "La Mecque", "{{jamid}}, une chose"],
            ["إِبْراهيم", "Abraham", "{{jamid}}, un être"],
            ["كِتابَة", "l'écriture", "{{jamid}}, une idée : c'est un {{masdar}}"]
          ] },
          { p: "Le {{mushtaqq}} est un {{jidhr}} posé dans un {{wazn}}, et le {{wazn}} donne le sens. On le forme par analogie : il est {{qiyasi}}." },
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
          pourquoi: "[[سورِيّ]], une {{nisba}}, prend [[ة]] au féminin : [[سورِيَّة]]. [[سورِيا]] est le pays." },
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
        { id: "s2e-14", q: "Que dit ce {{tasghir}} : [[شُوَيْعِر]], employé pour un mauvais poète ?", choix: ["Le mépris", "L'affection", "La petite quantité", "La proximité"], bon: 0,
          pourquoi: "[[شُوَيْعِر]] rabaisse le poète : c'est le mépris, [[تَحْقير]]." },
        { id: "s2e-15", q: "Que dit ce {{tasghir}} : [[دُرَيْهِم]], « quelques sous » ?", choix: ["La petite quantité", "La petite taille", "Le mépris", "La proximité"], bon: 0,
          pourquoi: "[[دُرَيْهِم]] dit qu'il y a peu d'argent : c'est la petite quantité, [[تَقْليل]]." },
        { id: "s2e-16", q: "Dans quelle branche se range le {{masdar}} ?", choix: ["Le {{jamid}} qui désigne une idée", "Le {{jamid}} qui désigne une chose", "Le {{mushtaqq}} qui désigne une idée", "Le {{mushtaqq}} qui désigne une chose"], bon: 0,
          pourquoi: "Le {{masdar}}, comme [[كِتابَة]], est un {{jamid-manawi}} : il désigne une idée, l'action elle-même." },
        { id: "s2e-17", q: "Quelle sorte de nom a pour {{wazn}} : [[مِفْعال]] ?", choix: ["Le {{ism-ala}}", "Le {{ism-makan}}", "Le {{tafdil}}", "La {{mubalagha}}"], bon: 0,
          pourquoi: "[[مِفْعال]] donne [[مِفْتاح]], la clé : un {{ism-ala}}. Le {{ism-makan}} commence par [[مَ]], avec une {{fatha}}." },
        { id: "s2e-18", q: "Lequel de ces mots est un {{jamid}} ?", arChoix: true, choix: ["مَكَّة", "كاتِب", "مَكْتوب", "مَكْتَب"], bon: 0,
          pourquoi: "[[مَكَّة]] ne sort d'aucun {{wazn}}. [[كاتِب]], [[مَكْتوب]] et [[مَكْتَب]] viennent du {{jidhr}} formé par [[ك ت ب]]." },
        { id: "s2e-19", q: "Comment s'appelle l'adjectif fait avec [[ـِيّ]], comme [[مِصْرِيّ]], « égyptien » ?", arChoix: true, choix: ["النِّسْبَة", "التَّصْغير", "اِسْمُ التَّفْضيل", "اِسْمُ المَكان"], bon: 0,
          pourquoi: "C'est la {{nisba}} : [[مِصْر]] donne [[مِصْرِيّ]]. Le {{tasghir}} rend un nom plus petit." }
      ]
    }
  ]
});
