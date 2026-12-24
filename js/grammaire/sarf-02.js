"use strict";
/* Mufrad — ṣarf, chapitre 2 : les noms qui viennent d'une racine (ṣarf du nom).
   Source : Shifaa, « Les cours de Shifaa » (Sarf), partie « Sarf du Nom », pages 9 à 24 du livre (11 à 26 du PDF),
   avec le schéma général (p. 10) et le tableau des dérivés (p. 11). Le livre ne traite pas la nisba : la page qui
   lui est consacrée ici est ajoutée pour Mufrad.
   Explications rédigées pour Mufrad, exemples pris dans le vocabulaire du cours (js/unites, js/lexique.js) ;
   quand le cours n'a pas d'exemple, on prend celui du livre. À relire par un enseignant. */
GLOSSAIRE.push(
  { id: "jamid", groupe: "sarf", ar: "جامِد", fr: "mot figé", def: "Un nom qui ne sort d'aucune racine par un schème. Certains ne donnent aucun dérivé, comme les mots venus d'autres langues. Le مَصْدَر est aussi un جامِد, mais c'est de lui que sortent les dérivés." },
  { id: "mushtaqq", groupe: "sarf", ar: "مُشْتَقّ", pl: "مُشْتَقّات", fr: "mot dérivé", def: "Un mot fabriqué avec les lettres d'une racine posées dans un schème. Il porte le sens de la racine et celui du schème : د ر س dans مَفْعَلَة donne مَدْرَسَة, le lieu où l'on étudie." },
  { id: "masdar", groupe: "sarf", ar: "مَصْدَر", pl: "مَصادِر", fr: "nom d'action", def: "Le nom qui désigne l'action elle-même, sans personne et sans temps : دِراسَة, « les études, le fait d'étudier ». Pour un verbe de trois lettres, il s'apprend par cœur ; pour les autres, il suit un schème fixe." },
  { id: "ism-fail", groupe: "sarf", ar: "اِسْمُ الفاعِل", fr: "nom de celui qui agit", def: "Le nom de celui qui fait l'action. Schème فاعِل pour un verbe de trois lettres (طالِب) ; pour les autres, on part du مُضارِع, on met مُ au début et une kasra sur l'avant-dernière lettre (مُدَرِّس)." },
  { id: "ism-maful", groupe: "sarf", ar: "اِسْمُ المَفْعول", fr: "nom de celui qui subit l'action", def: "Le nom de celui ou de ce qui subit l'action. Schème مَفْعول pour un verbe de trois lettres (مَكْتوب) ; pour les autres, même recette que pour اِسْمُ الفاعِل, mais avec une fatha sur l'avant-dernière lettre (مُدَرَّس)." },
  { id: "sifa-mushabbaha", groupe: "sarf", ar: "الصِّفَةُ المُشَبَّهَة", fr: "qualité durable", def: "Un adjectif qui décrit une qualité qui dure, tirée d'un verbe sans complément d'objet. Schème le plus courant : فَعيل (كَبير, قَريب). Son nom veut dire « qui ressemble à اِسْمُ الفاعِل »." },
  { id: "mubalagha", groupe: "sarf", ar: "صيغَةُ المُبالَغَة", fr: "forme d'intensité", def: "Un nom de celui qui fait l'action beaucoup, ou très bien. Schèmes : فَعّال (وَهّاب), فَعول (غَفور), مِفْعال, فَعيل, فَعِل." },
  { id: "tafdil", groupe: "sarf", ar: "اِسْمُ التَّفْضيل", fr: "nom de comparaison", def: "Le nom qui dit « plus… que » ou « le plus… ». Schème أَفْعَل au masculin (أَكْبَر), فُعْلى au féminin (كُبْرى)." },
  { id: "ism-makan", groupe: "sarf", ar: "اِسْمُ المَكان", fr: "nom de lieu", def: "Le nom du lieu où se fait l'action : مَدْرَسَة, le lieu où l'on étudie. Schèmes مَفْعَل, مَفْعِل, مَفْعَلَة pour un verbe de trois lettres." },
  { id: "ism-zaman", groupe: "sarf", ar: "اِسْمُ الزَّمان", fr: "nom de temps", def: "Le nom du moment où se fait l'action, sur les mêmes schèmes que le nom de lieu : مَغْرِب, le moment où le soleil se couche." },
  { id: "ism-ala", groupe: "sarf", ar: "اِسْمُ الآلَة", fr: "nom d'outil", def: "Le nom de l'outil qui sert à faire l'action. Schèmes anciens : مِفْعَل, مِفْعال (مِفْتاح), مِفْعَلَة. Schèmes récents : فَعّالَة (ثَلّاجَة), فَعّال (سَخّان), فاعول, فاعِلَة, فِعال." },
  { id: "tasghir", groupe: "sarf", ar: "التَّصْغير", fr: "diminutif", def: "Le nom rendu « petit » par un schème : فُعَيْل pour un nom de trois lettres (أُخَيّ, « petit frère »). Il dit aussi l'affection, le mépris ou la proximité." },
  { id: "nisba", groupe: "sarf", ar: "النِّسْبَة", fr: "adjectif d'appartenance", def: "L'adjectif fait en ajoutant ـِيّ à un nom, pour dire « qui vient de, qui appartient à » : مِصْر donne مِصْرِيّ, « égyptien »." },
  { id: "mufrad", groupe: "sarf", ar: "مُفْرَد", fr: "singulier", def: "Le nom qui désigne une seule personne ou une seule chose : طالِب, « un étudiant »." },
  { id: "muthanna", groupe: "sarf", ar: "مُثَنّى", fr: "duel", def: "Le nom qui désigne deux personnes ou deux choses. On ajoute ـانِ ou ـَيْنِ au singulier : طالِبانِ, « deux étudiants »." },
  { id: "jam", groupe: "sarf", ar: "جَمْع", pl: "جُموع", fr: "pluriel", def: "Le nom qui désigne plus de deux personnes ou choses. Il est sain quand on ajoute une fin au singulier (ـونَ, ـينَ, ـات), et brisé quand le mot change à l'intérieur." },
  { id: "jam-taksir", groupe: "sarf", ar: "جَمْعُ التَّكْسير", fr: "pluriel brisé", def: "Le pluriel qui change les voyelles ou les lettres à l'intérieur du mot : غُرْفَة donne غُرَف. Il n'a pas de règle unique : on l'apprend avec chaque mot." }
);

GRAMMAIRE.push({
  n: 102,
  domaine: "sarf",
  titre: "Les noms qui viennent d'une racine",
  ar: "صَرْفُ الاسْمِ",
  conseil: "Conseillé après l'unité 8",
  relu: false,
  lecons: [
    // --- Leçon 1 : livre p. 9 à 12 (PDF 11 à 14)
    {
      id: "s2a", titre: "{{jamid}}, {{mushtaqq}} et {{masdar}}", resume: "Les mots figés, les mots dérivés, et le nom de l'action",
      vers: [],
      termes: ["jamid", "mushtaqq", "masdar"],
      pages: [
        { titre: "Deux sortes de noms", blocs: [
          { p: "Le livre range les noms en deux familles. Le {{jamid}} est un mot *figé* : il ne sort d'aucune racine par un schème. Le {{mushtaqq}} est un mot *dérivé* : on le fabrique avec les lettres d'une racine." },
          { p: "Certains {{jamid}} ne donnent aucun autre mot. C'est le cas des mots venus d'autres langues, qui n'ont pas de racine arabe." },
          { ex: [
            ["تِلْفاز", "télévision", "Un mot venu d'une autre langue : pas de racine."],
            ["شاي", "thé", "Pas de racine : aucun mot de la même famille."],
            ["أَرُزّ", "riz", "Même chose."]
          ] },
          { p: "Un autre {{jamid}} est très important : le {{masdar}}, le nom de l'action. Il ne vient pas d'un schème plus ancien, mais tous les dérivés sortent de lui. Le livre le place à la racine de son grand schéma." }
        ] },
        { titre: "Le {{mushtaqq}} : une racine dans un schème", blocs: [
          { p: "Pour fabriquer un {{mushtaqq}}, on prend les lettres du {{jidhr}} et on les pose dans un {{wazn}}. Le mot obtenu garde *le sens de la racine* et reçoit *le sens du schème*." },
          { ex: [
            ["د ر س", "la racine : l'idée d'étudier", ""],
            ["مَفْعَلَة", "le schème : le lieu où l'on fait l'action", ""],
            ["*مَ*دْرَ*سَة*", "« école » : le lieu où l'on étudie", "Les lettres en couleur sont celles du schème."]
          ] },
          { p: "Voici des mots du cours qui partagent cette racine. Les lettres de la racine sont en couleur, les lettres ajoutées en gris." },
          { racine: ["u7-27", "u4-07", "w35", "u7-17", "u8-14"] },
          { regle: "Racine + schème = sens de la racine + sens du schème. Les dérivés sont des {{ism:pl}} ou des {{fil:pl}}." }
        ] },
        { titre: "Le {{masdar}} d'un verbe de trois lettres", blocs: [
          { p: "Le {{masdar}} désigne l'action seule, sans dire qui la fait ni quand : « le fait d'étudier », « le travail »." },
          { p: "Pour un verbe {{thulathi}} {{mujarrad}}, le livre est clair : il n'y a *pas de schème fixe*. Il faut apprendre chaque {{masdar}} par cœur, avec son verbe." },
          { ex: [
            ["دَرَسَ ← دِراسَة", "étudier → les études", "Schème فِعالَة"],
            ["عَمِلَ ← عَمَل", "travailler → le travail", "Schème فَعَل"],
            ["كَتَبَ ← كِتابَة", "écrire → l'écriture", "Exemple du livre, schème فِعالَة"]
          ] },
          { regle: "Verbe de trois lettres : le {{masdar}} s'apprend par cœur. Verbe de quatre lettres ou plus : il suit un schème fixe." }
        ] },
        { titre: "Le {{masdar}} des verbes {{mazid}}", blocs: [
          { p: "Dès que le verbe a des lettres ajoutées, son {{masdar}} se fabrique toujours de la même façon. Le livre en donne le tableau ; voici les principales." },
          { ex: [
            ["فَعَّلَ ← تَفْعيل", "فَضَّلَ « préférer » → تَفْضيل", "Aussi [[تَمْريض]], « les soins infirmiers »."],
            ["فاعَلَ ← مُفاعَلَة", "شاهَدَ « regarder » → مُشاهَدَة", "On trouve aussi le schème فِعال."],
            ["أَفْعَلَ ← إِفْعال", "أَرادَ « vouloir » → إِرادَة", "Ici la 2e lettre de la racine est faible : le mot finit par ة."],
            ["اِفْتَعَلَ ← اِفْتِعال", "اِخْتَبَرَ « tester » → اِخْتِبار", "« examen »"],
            ["اِسْتَفْعَلَ ← اِسْتِفْعال", "اِسْتَراحَ « se reposer » → اِسْتِراحَة", "Racine faible ici aussi : ة à la fin."]
          ] },
          { p: "Les autres formes suivent le même principe : [[تَفاعَلَ]] donne [[تَفاعُل]], [[تَفَعَّلَ]] donne [[تَفَعُّل]], [[اِنْفَعَلَ]] donne [[اِنْفِعال]]." },
          { p: "Le livre signale aussi d'autres sortes de {{masdar}}. Par exemple, celui qui commence par un م, comme [[مَوْعِد]] « rendez-vous », ou celui qui dit l'action faite une fois, comme [[سَجْدَة]] « une prosternation »." }
        ] }
      ],
      questions: [
        { id: "s2a-1", q: "Lequel de ces mots est un {{jamid}} qui ne donne aucun dérivé ?", arChoix: true, choix: ["تِلْفاز", "مَدْرَسَة", "مُدَرِّس", "دِراسَة"], bon: 0,
          pourquoi: "[[تِلْفاز]] vient d'une autre langue et n'a pas de racine arabe. Les trois autres sortent de la racine د ر س." },
        { id: "s2a-2", q: "Quelle est la racine de ce mot ?", ar: "مَدْرَسَة", fr: "école", arChoix: true, choix: ["د ر س", "م د ر", "ر س ة", "م د س"], bon: 0,
          pourquoi: "Le م du début et le ة de la fin viennent du schème مَفْعَلَة. Il reste د ر س, l'idée d'étudier." },
        { id: "s2a-3", q: "Que contient le sens d'un {{mushtaqq}} ?", choix: ["Le sens de sa racine et celui de son schème", "Le sens de sa racine seulement", "Le sens de son schème seulement", "Un sens sans lien avec sa racine"], bon: 0,
          pourquoi: "C'est la règle du livre : racine + schème = sens de la racine + sens du schème. [[مَدْرَسَة]] dit « étudier » et « lieu »." },
        { id: "s2a-4", q: "Quel est le {{masdar}} de ce verbe ?", ar: "دَرَسَ", fr: "il a étudié", arChoix: true, choix: ["دِراسَة", "مَدْرَسَة", "مُدَرِّس", "مَدْروس"], bon: 0,
          pourquoi: "[[دِراسَة]] désigne l'action d'étudier. [[مَدْرَسَة]] est le lieu, [[مُدَرِّس]] la personne qui enseigne, [[مَدْروس]] ce qui est étudié." },
        { id: "s2a-5", q: "Pourquoi faut-il apprendre par cœur le {{masdar}} de [[دَرَسَ]] ?", choix: ["Les verbes {{thulathi}} {{mujarrad}} n'ont pas de schème fixe pour le {{masdar}}", "Parce que c'est un verbe {{mazid}}", "Parce que sa racine a une lettre faible", "Parce que ce verbe n'a pas de {{masdar}}"], bon: 0,
          pourquoi: "Pour un verbe de trois lettres sans ajout, le livre dit qu'il n'y a pas de schème défini : chaque {{masdar}} s'apprend avec son verbe." },
        { id: "s2a-6", q: "Quel est le {{masdar}} de ce verbe ?", ar: "اِنْتَظَرَ", fr: "il a attendu", arChoix: true, choix: ["اِنْتِظار", "مُنْتَظِر", "تَنْظير", "نَظْرَة"], bon: 0,
          pourquoi: "[[اِنْتَظَرَ]] suit le schème اِفْتَعَلَ, dont le {{masdar}} est اِفْتِعال : [[اِنْتِظار]]. [[مُنْتَظِر]] est celui qui attend." },
        { id: "s2a-7", q: "Quel est le {{masdar}} de ce verbe ?", ar: "فَضَّلَ", fr: "il a préféré", arChoix: true, choix: ["تَفْضيل", "تَفَضُّل", "مُفَضِّل", "فَضْل"], bon: 0,
          pourquoi: "فَعَّلَ donne تَفْعيل : [[تَفْضيل]]. [[تَفَضُّل]] est le {{masdar}} d'un autre verbe, [[تَفَضَّلَ]]." },
        { id: "s2a-8", q: "Quel est le {{masdar}} de ce verbe ?", ar: "شاهَدَ", fr: "il a regardé", arChoix: true, choix: ["مُشاهَدَة", "مُشاهِد", "شاهِد", "شُهود"], bon: 0,
          pourquoi: "فاعَلَ donne مُفاعَلَة : [[مُشاهَدَة]], un mot du cours. [[مُشاهِد]] est celui qui regarde." }
      ]
    },

    // --- Leçon 2 : livre p. 11, 13 à 16 (PDF 13, 15 à 18), et la synthèse p. 36 à 39
    {
      id: "s2b", titre: "Celui qui agit, celui qui subit", resume: "{{ism-fail}}, {{ism-maful}}, et les adjectifs qui leur ressemblent",
      vers: [],
      termes: ["ism-fail", "ism-maful", "sifa-mushabbaha", "mubalagha"],
      pages: [
        { titre: "Le {{ism-fail}} d'un verbe de trois lettres", blocs: [
          { p: "Le {{ism-fail}} est le nom de *celui qui fait l'action*. Pour un verbe {{thulathi}}, il suit toujours le schème فاعِل : un alif après la 1re lettre, une {{kasra}} sous la 2e." },
          { ex: [
            ["طَلَبَ ← طالِب", "demander → étudiant", "celui qui cherche le savoir"],
            ["ذَهَبَ ← ذاهِب", "partir → qui s'en va", ""],
            ["باعَ ← بائِع", "vendre → vendeur", "La lettre faible du milieu devient ئ."]
          ] },
          { racine: ["u5-31", "x07", "u4-03", "u6-37"] },
          { p: "Le schème فاعِل est très courant dans le cours. Les nombres ordinaux le suivent aussi : [[ثالِث]] « troisième », [[رابِع]] « quatrième »." },
          { scheme: "فاعِل" }
        ] },
        { titre: "Les verbes {{mazid}} : la recette en trois étapes", blocs: [
          { p: "Pour un verbe qui a des lettres ajoutées, le livre donne une recette. On part de son {{mudari}}." },
          { ex: [
            ["*يُ*دَرِّسُ", "1. Le {{mudari}} : « il enseigne »", ""],
            ["*مُ*دَرِّس", "2. On remplace la lettre du début par [[مُ]]", ""],
            ["مُدَ*رِّ*س", "3. On met une {{kasra}} sur l'avant-dernière lettre", "« enseignant »"]
          ] },
          { p: "Ici, l'avant-dernière lettre avait déjà une {{kasra}}. Ce n'est pas toujours le cas : dans [[يَتَأَخَّرُ]], elle a une {{fatha}}, et l'on obtient [[مُتَأَخِّر]], « en retard »." },
          { ex: [
            ["يُسافِرُ ← مُسافِر", "il voyage → voyageur", ""],
            ["يَسْتَأْجِرُ ← مُسْتَأْجِر", "il loue → locataire", ""],
            ["يُؤَجِّرُ ← مُؤَجِّر", "il donne en location → bailleur", ""],
            ["يُمَرِّضُ ← مُمَرِّض", "il soigne → infirmier", ""]
          ] },
          { scheme: "مُفَعِّل" },
          { regle: "{{ism-fail}} d'un verbe {{mazid}} : {{mudari}}, puis [[مُ]] au début, puis {{kasra}} sur l'avant-dernière lettre." }
        ] },
        { titre: "Le {{ism-maful}} : celui qui subit l'action", blocs: [
          { p: "Le {{ism-maful}} est le nom de celui ou de ce qui *subit l'action*. Il n'existe que pour un verbe {{mutaaddi}}, qui a un complément d'objet." },
          { p: "Pour un verbe {{thulathi}}, le schème est مَفْعول. Le cours n'en a pas encore ; en voici deux, faits avec des verbes connus." },
          { ex: [
            ["كَتَبَ ← مَكْتوب", "écrire → écrit", "Exemple du livre"],
            ["طَلَبَ ← مَطْلوب", "demander → demandé", ""]
          ] },
          { p: "Pour un verbe {{mazid}}, c'est la même recette, avec une seule différence : une {{fatha}} sur l'avant-dernière lettre." },
          { ex: [
            ["يُدَرِّسُ ← مُدَ*رَّ*س", "il enseigne → enseigné", ""],
            ["يُحَرِّمُ ← مُحَ*رَّ*م", "il rend sacré → rendu sacré", "Le nom du premier mois de l'année : [[مُحَرَّم]]."]
          ] },
          { regle: "Même recette pour les deux : {{kasra}} pour celui qui agit, {{fatha}} pour celui qui subit." }
        ] },
        { titre: "Une seule voyelle change le sens", blocs: [
          { p: "Avec les verbes {{mazid}}, le {{ism-fail}} et le {{ism-maful}} ont les mêmes lettres. Seule la voyelle de l'avant-dernière lettre les distingue." },
          { ex: [
            ["مُدَ*رِّ*س · مُدَ*رَّ*س", "celui qui enseigne · ce qui est enseigné", ""],
            ["مُؤَ*جِّ*ر · مُؤَ*جَّ*ر", "le bailleur · ce qui est loué", ""]
          ] },
          { p: "Le locataire et le bailleur viennent de la même racine. L'un suit la forme X, l'autre la forme II." },
          { racine: ["u3-50", "u3-51"] }
        ] },
        { titre: "La {{sifa-mushabbaha}} : une qualité qui dure", blocs: [
          { p: "Certains verbes n'ont pas d'objet : être grand, être proche. Pour dire la qualité de quelqu'un, on emploie la {{sifa-mushabbaha}}. Son nom veut dire « qui ressemble au {{ism-fail}} »." },
          { p: "Le livre donne une dizaine de schèmes. Le plus courant est فَعيل (exemple du livre : [[كَريم]], « généreux »). Le cours en est plein." },
          { scheme: "فَعيل" },
          { p: "Un autre schème sert pour la faim, la soif, la paresse : فَعْلان." },
          { scheme: "فَعْلان" },
          { p: "Les couleurs suivent أَفْعَل au masculin et فَعْلاء au féminin : [[أَبْيَض]] · [[بَيْضاء]], « blanc · blanche »." }
        ] },
        { titre: "La {{mubalagha}} : faire beaucoup", blocs: [
          { p: "La {{mubalagha}} désigne celui qui fait l'action *beaucoup*, ou *très bien*. Elle est fréquente dans les noms d'Allah." },
          { ex: [
            ["وَهّاب", "Celui qui donne sans cesse", "Schème فَعّال"],
            ["غَفور", "Celui qui pardonne beaucoup", "Schème فَعول"],
            ["خَبير", "Celui qui sait tout en détail", "Schème فَعيل, le même que [[كَبير]]"],
            ["عَلّامَة", "un très grand savant", "Schème فَعّالَة"]
          ] },
          { p: "Un même schème peut donc servir à plusieurs sortes de mots. Dans le cours, فَعّال donne un métier, [[طَيّار]] « pilote », et un outil, [[سَخّان]] « chauffe-eau »." },
          { scheme: "فَعّال" }
        ] }
      ],
      questions: [
        { id: "s2b-1", q: "Quel est le {{ism-fail}} de ce verbe ?", ar: "ذَهَبَ", fr: "il est parti", arChoix: true, choix: ["ذاهِب", "مَذْهوب", "ذَهاب", "مَذْهَب"], bon: 0,
          pourquoi: "Verbe de trois lettres : schème فاعِل, donc [[ذاهِب]], « qui s'en va »." },
        { id: "s2b-2", q: "Quel est le {{ism-fail}} de ce verbe ?", ar: "يُدَرِّسُ", fr: "il enseigne", arChoix: true, choix: ["مُدَرِّس", "مُدَرَّس", "مَدْرَسَة", "دارِس"], bon: 0,
          pourquoi: "On remplace يُ par مُ et on met une {{kasra}} sur l'avant-dernière lettre : [[مُدَرِّس]]. Avec une {{fatha}}, [[مُدَرَّس]] serait ce qui est enseigné." },
        { id: "s2b-3", q: "Dans la recette du livre, par quoi remplace-t-on la lettre du début du {{mudari}} ?", choix: ["Par [[مُ]]", "Par [[مَ]]", "Par [[مِ]]", "Par [[مُسْ]]"], bon: 0,
          pourquoi: "C'est toujours [[مُ]], avec une {{damma}} : [[مُدَرِّس]], [[مُسافِر]], [[مُسْتَأْجِر]]." },
        { id: "s2b-4", q: "Quel est le {{ism-fail}} de ce verbe ?", ar: "يُسافِرُ", fr: "il voyage", arChoix: true, choix: ["مُسافِر", "مُسافَر", "سافِر", "مُسَفِّر"], bon: 0,
          pourquoi: "يُ devient مُ, et l'avant-dernière lettre garde sa {{kasra}} : [[مُسافِر]], « voyageur »." },
        { id: "s2b-5", q: "Que désigne ce mot, avec une {{fatha}} sur le ر ?", ar: "مُدَرَّس", fr: "", choix: ["Ce qui est enseigné", "Celui qui enseigne", "Le lieu où l'on enseigne", "Le fait d'enseigner"], bon: 0,
          pourquoi: "La {{fatha}} sur l'avant-dernière lettre marque le {{ism-maful}} : ce qui subit l'action d'enseigner." },
        { id: "s2b-6", q: "De quelle sorte est ce mot ?", ar: "مُسْتَأْجِر", fr: "locataire", choix: ["{{ism-fail}}", "{{ism-maful}}", "{{masdar}}", "{{sifa-mushabbaha}}"], bon: 0,
          pourquoi: "يَسْتَأْجِرُ devient [[مُسْتَأْجِر]] avec une {{kasra}} sur le ج : c'est celui qui fait l'action de louer." },
        { id: "s2b-7", q: "Pourquoi le verbe [[ذَهَبَ]] n'a-t-il pas de {{ism-maful}} ?", choix: ["Il n'a pas de complément d'objet : il est {{lazim}}", "Parce qu'il a trois lettres", "Parce que sa racine a une lettre faible", "Parce qu'il est au {{madi}}"], bon: 0,
          pourquoi: "On ne « part » personne. Sans objet, personne ne subit l'action, donc pas de {{ism-maful}}." },
        { id: "s2b-8", q: "Sur quel schème est ce mot ?", ar: "قَريب", fr: "proche", arChoix: true, choix: ["فَعيل", "فاعِل", "فَعّال", "مَفْعول"], bon: 0,
          pourquoi: "[[قَريب]] suit فَعيل, le schème le plus courant de la {{sifa-mushabbaha}}, comme [[كَبير]] et [[بَعيد]]." }
      ]
    },

    // --- Leçon 3 : livre p. 17 à 19 (PDF 19 à 21)
    {
      id: "s2c", titre: "Comparer, situer, désigner l'outil", resume: "{{tafdil}}, {{ism-makan}}, {{ism-zaman}} et {{ism-ala}}",
      vers: [],
      termes: ["tafdil", "ism-makan", "ism-zaman", "ism-ala"],
      pages: [
        { titre: "Le {{tafdil}} : plus grand, le plus grand", blocs: [
          { p: "Le {{tafdil}} sert à comparer. Au masculin, il suit le schème أَفْعَل ; au féminin, فُعْلى." },
          { ex: [
            ["كَبير ← *أَ*كْبَر", "grand → plus grand", "féminin : [[كُبْرى]]"],
            ["فَضْل ← *أَ*فْضَل", "mérite → meilleur", "un mot du cours"],
            ["الأُولى", "la première", "Féminin de [[أَوَّل]], sur le schème فُعْلى."]
          ] },
          { p: "Trois mots très courants ont perdu leur alif : [[خَيْر]] « meilleur », [[شَرّ]] « pire », et [[حَبّ]], pour [[أَحَبّ]] « plus aimé »." },
          { p: "Dans la phrase, le {{tafdil}} se place entre ce qu'on compare et la préposition [[مِنْ]]." },
          { ex: [
            ["البَيْتُ *أَكْبَرُ* مِنَ الشَّقَّةِ", "La maison est plus grande que l'appartement.", "Sur le modèle du livre : [[مُحَمَّدٌ أَكْبَرُ مِنْ زَيْدٍ]]."]
          ] },
          { p: "Le livre donne huit conditions pour former un {{tafdil}}. Retenez les plus simples : le verbe a trois lettres, il ne désigne ni une couleur ni un défaut, et l'action peut être plus ou moins forte. On ne dit pas « plus mort »." }
        ] },
        { titre: "Le lieu et le moment de l'action", blocs: [
          { p: "Le {{ism-makan}} désigne le lieu où se fait l'action. Pour un verbe {{thulathi}}, le livre donne trois schèmes. Le choix dépend du verbe : apprenez chaque mot." },
          { scheme: "مَفْعَل" },
          { scheme: "مَفْعِل" },
          { scheme: "مَفْعَلَة" },
          { p: "Le {{ism-zaman}} désigne le *moment* de l'action, avec les mêmes schèmes. L'exemple du livre est un mot du cours : [[مَغْرِب]], le moment où le soleil se couche." },
          { racine: ["u6-03", "x19", "u3-23", "u5-06"] }
        ] },
        { titre: "Lieu et temps d'un verbe {{mazid}}", blocs: [
          { p: "Quand le verbe a des lettres ajoutées, le nom de lieu ou de temps prend *le schème du {{ism-maful}}*. L'exemple du livre est dans le cours." },
          { ex: [
            ["اِسْتَشْفى ← مُسْتَشْفى", "se faire soigner → hôpital", "Exemple du livre"],
            ["اِخْتَبَرَ ← مُخْتَبَر", "tester → laboratoire", ""],
            ["صَلّى ← مُصَلّى", "prier → salle de prière", ""]
          ] },
          { p: "Le livre en tire une remarque : un même mot peut avoir quatre lectures. [[مُسْتَخْرَج]] peut être un {{ism-makan}}, un {{ism-zaman}}, un {{ism-maful}}, ou un {{masdar}} qui commence par م. C'est la phrase qui décide." }
        ] },
        { titre: "Le {{ism-ala}} : l'outil", blocs: [
          { p: "Le {{ism-ala}} désigne l'outil qui sert à faire l'action. Le livre donne d'abord les schèmes anciens, qui commencent par مِ." },
          { ex: [
            ["مِصْعَد", "ascenseur", "Schème مِفْعَل"],
            ["مِفْتاح", "clé", "Schème مِفْعال"],
            ["مِلْعَقَة", "cuillère", "Schème مِفْعَلَة"]
          ] },
          { p: "Il donne ensuite des schèmes récents. Deux de ses exemples sont des mots du cours : [[ثَلّاجَة]] et [[سَخّان]]." },
          { ex: [
            ["ثَلّاجَة", "réfrigérateur", "Schème فَعّالَة, de ث ل ج, la glace"],
            ["سَخّان", "chauffe-eau", "Schème فَعّال, de س خ ن, chauffer"],
            ["حاسوب", "ordinateur", "Schème فاعول, de ح س ب, compter"]
          ] },
          { racine: ["u3-31", "u3-32", "u7-05"] },
          { p: "Le schème فَعّالَة compte d'autres mots du cours. Un schème aide à comprendre, mais c'est le sens qui dit si le mot est un outil." },
          { scheme: "فَعّالَة" }
        ] }
      ],
      questions: [
        { id: "s2c-1", q: "Quel est le {{tafdil}} de ce mot ?", ar: "كَبير", fr: "grand", arChoix: true, choix: ["أَكْبَر", "كُبْرى", "كِبار", "مُكَبَّر"], bon: 0,
          pourquoi: "Le schème أَفْعَل donne [[أَكْبَر]], « plus grand ». [[كُبْرى]] est son féminin, et [[كِبار]] le pluriel de [[كَبير]]." },
        { id: "s2c-2", q: "Dans cette phrase, quel mot est le {{tafdil}} ?", ar: "البَيْتُ أَكْبَرُ مِنَ الشَّقَّةِ", fr: "La maison est plus grande que l'appartement.", arChoix: true, choix: ["أَكْبَرُ", "البَيْتُ", "الشَّقَّةِ", "مِنَ"], bon: 0,
          pourquoi: "[[أَكْبَرُ]] suit le schème أَفْعَل. [[البَيْتُ]] est ce qu'on compare, [[الشَّقَّةِ]] ce à quoi on le compare." },
        { id: "s2c-3", q: "Quel est le féminin de ce mot ?", ar: "أَكْبَر", fr: "plus grand", arChoix: true, choix: ["كُبْرى", "أَكْبَرَة", "كَبيرَة", "كِبْرَة"], bon: 0,
          pourquoi: "Le féminin du {{tafdil}} suit فُعْلى : [[كُبْرى]], comme [[الأُولى]] pour [[أَوَّل]]." },
        { id: "s2c-4", q: "Que désigne ce mot ?", ar: "مَطْعَم", fr: "", choix: ["Le lieu où l'on mange", "Celui qui donne à manger", "La nourriture", "L'outil pour manger"], bon: 0,
          pourquoi: "مَفْعَل est un schème du {{ism-makan}} : [[مَطْعَم]] est le restaurant, le lieu où l'on mange." },
        { id: "s2c-5", q: "Ce mot est l'exemple du livre pour le {{ism-zaman}}. Que veut-il dire ?", ar: "مَغْرِب", fr: "", choix: ["Le moment où le soleil se couche", "Le lieu où l'on se prosterne", "Celui qui va vers l'ouest", "L'outil pour mesurer le temps"], bon: 0,
          pourquoi: "[[مَغْرِب]], sur le schème مَفْعِل, désigne le moment du coucher du soleil, et la prière de ce moment." },
        { id: "s2c-6", q: "Le livre range ce mot parmi les noms de lieu d'un verbe {{mazid}}. Sur quel schème est-il fait ?", ar: "مُسْتَشْفى", fr: "hôpital", choix: ["Celui du {{ism-maful}}", "Celui du {{ism-fail}}", "Celui du {{masdar}}", "Celui du {{tafdil}}"], bon: 0,
          pourquoi: "Pour un verbe {{mazid}}, le nom de lieu prend le schème du {{ism-maful}} : مُسْتَفْعَل." },
        { id: "s2c-7", q: "Lequel de ces mots est un {{ism-ala}} ?", arChoix: true, choix: ["ثَلّاجَة", "مَطْبَخ", "طالِب", "مُسافِر"], bon: 0,
          pourquoi: "[[ثَلّاجَة]], sur le schème فَعّالَة, est l'outil qui refroidit. [[مَطْبَخ]] est un lieu, [[طالِب]] et [[مُسافِر]] des personnes." },
        { id: "s2c-8", q: "Quelle est la racine de ce mot ?", ar: "مَطْبَخ", fr: "cuisine", arChoix: true, choix: ["ط ب خ", "م ط ب", "ط ب ق", "م ب خ"], bon: 0,
          pourquoi: "Le م du début vient du schème مَفْعَل. Il reste ط ب خ, l'idée de cuisiner." }
      ]
    },

    // --- Leçon 4 : livre p. 20 à 23 (PDF 22 à 25)
    {
      id: "s2d", titre: "Un, deux, plusieurs : le nombre et le genre", resume: "{{mufrad}}, {{muthanna}}, {{jam}} sain et {{jam-taksir}}, masculin et féminin",
      vers: [],
      termes: ["mufrad", "muthanna", "jam", "jam-taksir"],
      pages: [
        { titre: "Le {{mufrad}} et le {{muthanna}}", blocs: [
          { p: "L'arabe compte en trois temps : un, deux, plusieurs. Le {{mufrad}} désigne un seul, le {{muthanna}} deux, le {{jam}} plus de deux." },
          { p: "Pour le {{muthanna}}, on ajoute une fin au {{mufrad}}. Elle prend deux formes selon la place du mot dans la phrase." },
          { ex: [
            ["طالِب", "un étudiant", "{{mufrad}}"],
            ["طالِب*انِ*", "deux étudiants", "{{muthanna}}, fin en ـانِ"],
            ["طالِب*َيْنِ*", "deux étudiants", "{{muthanna}}, fin en ـَيْنِ"]
          ] },
          { p: "Le nombre deux lui-même est un {{muthanna}} : [[اِثْنانِ]]. Le jour de [[الإِثْنَيْن]], « lundi », est son autre forme." }
        ] },
        { titre: "Le {{jam}} sain : on ajoute une fin", blocs: [
          { p: "Le livre appelle *sain* le {{jam}} où le singulier reste entier : on ajoute seulement une fin." },
          { ex: [
            ["مُدَرِّس*ونَ* · مُدَرِّس*ينَ*", "des enseignants", "Masculin : ـونَ ou ـينَ"],
            ["مُسافِر*ونَ*", "des voyageurs", ""]
          ] },
          { p: "Au féminin, le ة tombe et l'on ajoute ـات." },
          { ex: [
            ["ساعَة ← سا*عات*", "une heure → des heures", "Deux mots du cours"],
            ["مُدَرِّسَة ← مُدَرِّس*ات*", "une enseignante → des enseignantes", ""],
            ["وَجْبَة ← وَجَ*بات*", "un repas → des repas", "Ici, le ج prend en plus une {{fatha}}."]
          ] }
        ] },
        { titre: "Le {{jam-taksir}} : le mot change de l'intérieur", blocs: [
          { p: "Dans le {{jam-taksir}}, le singulier est « cassé » : ses voyelles changent, et parfois des lettres s'ajoutent. Pour le livre, il n'y a *pas de règle* : on apprend le pluriel avec le mot. Les lettres de la racine, elles, restent." },
          { ex: [
            ["رَجُل ← رِجال", "un homme → des hommes", "Exemple du livre"],
            ["غُرْفَة ← غُرَف", "une pièce → des pièces", ""],
            ["حِصَّة ← حِصَص", "un cours → des cours", ""],
            ["مَلْبَس ← مَلابِس", "un vêtement → des vêtements", ""]
          ] },
          { p: "Le livre distingue les pluriels de *petit nombre*, de trois à dix, et ceux de *grand nombre*. Le petit nombre a quatre schèmes, dont أَفْعال et أَفْعُل." },
          { scheme: "أَفْعال" },
          { ex: [
            ["شَهْر ← أَشْهُر", "un mois → quelques mois", "Petit nombre, exemple du livre"],
            ["شَهْر ← شُهور", "un mois → de nombreux mois", "Grand nombre, exemple du livre"]
          ] },
          { p: "Le grand nombre a vingt-trois schèmes. Le livre n'en montre qu'un, فُعول, que l'on trouve dans le cours." },
          { scheme: "فُعول" }
        ] },
        { titre: "Masculin et féminin", blocs: [
          { p: "Le plus souvent, le féminin se reconnaît au ة final, ajouté au masculin. C'est la même racine et le même schème, avec ة en plus." },
          { ex: [
            ["طالِب ← طالِب*َة*", "étudiant → étudiante", ""],
            ["طَبيب ← طَبيب*َة*", "médecin → médecin (femme)", ""],
            ["مُدَرِّس ← مُدَرِّس*َة*", "enseignant → enseignante", ""]
          ] },
          { p: "Le livre montre aussi que la forme et le sens ne vont pas toujours ensemble." },
          { ex: [
            ["شَمْس", "soleil", "Féminin par le sens, sans ة."],
            ["أُمّ", "mère", "Féminin par le sens, sans ة : un mot du cours."],
            ["حَمْزَة", "Hamza (prénom d'homme)", "Un ة dans la forme, mais un homme : il est masculin."]
          ] },
          { regle: "Le ة final marque le plus souvent le féminin. Mais un nom peut être féminin sans lui ([[شَمْس]], [[أُمّ]]), et un homme peut porter un nom en ة ([[حَمْزَة]])." }
        ] }
      ],
      questions: [
        { id: "s2d-1", q: "Comment dit-on « deux étudiants » ?", arChoix: true, choix: ["طالِبانِ", "طالِبونَ", "طالِبات", "طُلّاب"], bon: 0,
          pourquoi: "Le {{muthanna}} ajoute ـانِ (ou ـَيْنِ) au {{mufrad}} : [[طالِبانِ]]." },
        { id: "s2d-2", q: "Quel est le pluriel sain de ce mot ?", ar: "مُسافِر", fr: "voyageur", arChoix: true, choix: ["مُسافِرونَ", "مُسافِرانِ", "مَسافِر", "سُفَراء"], bon: 0,
          pourquoi: "Au masculin, le {{jam}} sain ajoute ـونَ ou ـينَ au mot entier : [[مُسافِرونَ]]. [[مُسافِرانِ]] est un {{muthanna}}." },
        { id: "s2d-3", q: "Quel est le pluriel de ce mot ?", ar: "ساعَة", fr: "heure", arChoix: true, choix: ["ساعات", "ساعونَ", "ساعَتانِ", "سَوائِع"], bon: 0,
          pourquoi: "Au féminin, le ة tombe et l'on ajoute ـات : [[ساعات]]. [[ساعَتانِ]] veut dire « deux heures »." },
        { id: "s2d-4", q: "Ce pluriel est-il sain ou brisé ?", ar: "غُرَف", fr: "pièces, chambres", choix: ["Brisé : le mot change à l'intérieur", "Sain : on a ajouté une fin", "Aucun des deux : c'est un {{muthanna}}", "Sain, car il vient d'un féminin"], bon: 0,
          pourquoi: "[[غُرْفَة]] devient [[غُرَف]] : les voyelles changent et rien n'est ajouté à la fin. C'est un {{jam-taksir}}." },
        { id: "s2d-5", q: "Quel est le singulier de ce pluriel ?", ar: "أَيّام", fr: "jours", arChoix: true, choix: ["يَوْم", "أَيّ", "إِمام", "يَمّ"], bon: 0,
          pourquoi: "[[أَيّام]] est le {{jam-taksir}} de [[يَوْم]], sur le schème أَفْعال, comme [[أَوْلاد]] et [[أَطْفال]]." },
        { id: "s2d-6", q: "Le livre oppose ces deux pluriels de [[شَهْر]]. Lequel est celui du petit nombre ?", arChoix: true, choix: ["أَشْهُر", "شُهور", "شَهْرانِ", "شَهْرات"], bon: 0,
          pourquoi: "أَفْعُل est un schème de petit nombre : [[أَشْهُر]], « quelques mois ». [[شُهور]] est le grand nombre." },
        { id: "s2d-7", q: "Lequel de ces noms est féminin sans porter de ة ?", arChoix: true, choix: ["أُمّ", "حَمْزَة", "أَب", "صَديق"], bon: 0,
          pourquoi: "[[أُمّ]] est féminin par le sens. [[حَمْزَة]] a un ة mais désigne un homme ; [[أَب]] et [[صَديق]] sont masculins." }
      ]
    },

    // --- Leçon 5 : livre p. 24 (PDF 26) pour le tasghīr ; la nisba est ajoutée pour Mufrad
    {
      id: "s2e", titre: "Le petit et l'origine : {{tasghir}} et {{nisba}}", resume: "Rendre un nom « petit », et dire d'où vient quelqu'un",
      vers: [],
      termes: ["tasghir", "nisba"],
      pages: [
        { titre: "Le {{tasghir}} : rendre petit", blocs: [
          { p: "Le {{tasghir}} rend un nom « petit » en le posant dans un schème. Pour un nom de trois lettres, c'est فُعَيْل : une {{damma}} sur la 1re lettre, une {{fatha}} sur la 2e, puis un ي." },
          { ex: [
            ["أَخ ← أُخَ*يّ*", "frère → petit frère", "Exemple du livre, avec un mot du cours"],
            ["اِبْن ← بُنَ*يّ*", "fils → mon petit garçon", "Exemple du livre"],
            ["دِرْهَم ← دُرَ*يْ*هِم", "dirham → quelques sous", "Pour quatre lettres : فُعَيْعِل"]
          ] },
          { p: "Le livre donne cinq raisons de l'employer. Il dit l'*affection* ([[بُنَيّ]]), le *mépris*, la *petite quantité* ([[دُرَيْهِم]]), la *proximité* ([[قُبَيْل]], « juste avant ») et la *petite taille* ([[جُبَيْل]], « une colline »)." },
          { p: "Le cours n'a pas encore de mot au {{tasghir}}. Vous le rencontrerez surtout dans le Coran et les textes anciens." }
        ] },
        { titre: "La {{nisba}} : dire d'où l'on vient", blocs: [
          { p: "Le livre ne traite pas la {{nisba}}, mais le cours l'emploie dès le début. On ajoute ـِيّ à un nom pour dire « qui vient de » ou « qui appartient à »." },
          { ex: [
            ["مِصْر ← مِصْرِ*يّ*", "Égypte → égyptien", ""],
            ["سورِيا ← سورِ*يّ*", "Syrie → syrien", "La fin ـا du nom tombe."],
            ["صَيْدَلَة ← صَيْدَلِ*يّ*", "pharmacie → pharmacien", "Le ة du nom tombe."]
          ] },
          { racine: ["w24", "w25"] },
          { p: "Au féminin, on ajoute ة comme pour tout adjectif : [[سورِيَّة]], [[سُعودِيَّة]]." },
          { regle: "{{nisba}} : le nom + ـِيّ. Un ة ou un ـا final tombe d'abord." }
        ] }
      ],
      questions: [
        { id: "s2e-1", q: "Quel est le {{tasghir}} de ce mot ?", ar: "أَخ", fr: "frère", arChoix: true, choix: ["أُخَيّ", "أَخَوات", "أُخْت", "إِخْوَة"], bon: 0,
          pourquoi: "Le schème فُعَيْل donne [[أُخَيّ]], « petit frère ». [[أُخْت]] est la sœur, les deux autres sont des pluriels." },
        { id: "s2e-2", q: "Quel est le schème du {{tasghir}} pour un nom de trois lettres ?", arChoix: true, choix: ["فُعَيْل", "فَعيل", "فاعِل", "فُعول"], bon: 0,
          pourquoi: "فُعَيْل : {{damma}}, puis {{fatha}}, puis ي avec {{sukun}}. فَعيل, avec un ي long, est le schème de [[كَبير]]." },
        { id: "s2e-3", q: "Quand un père dit [[يا بُنَيَّ]] à son fils, que dit ce {{tasghir}} ?", choix: ["L'affection", "Le mépris", "La petite quantité", "La proximité dans le temps"], bon: 0,
          pourquoi: "C'est l'exemple du livre pour l'affection : « mon petit garçon », dit avec tendresse." },
        { id: "s2e-4", q: "Quelle est la {{nisba}} de ce nom ?", ar: "مِصْر", fr: "Égypte", arChoix: true, choix: ["مِصْرِيّ", "مَصْري", "مِصْرِيَّة", "أَمْصار"], bon: 0,
          pourquoi: "On ajoute ـِيّ : [[مِصْرِيّ]], « égyptien ». [[مِصْرِيَّة]] est son féminin." },
        { id: "s2e-5", q: "Comment dit-on « une Syrienne » ?", arChoix: true, choix: ["سورِيَّة", "سورِيّ", "سورِيا", "سورِيّات"], bon: 0,
          pourquoi: "La {{nisba}} [[سورِيّ]] prend ة au féminin : [[سورِيَّة]]. [[سورِيا]] est le pays." },
        { id: "s2e-6", q: "Quelle fin ajoute-t-on pour former une {{nisba}} ?", choix: ["[[ـِيّ]]", "[[ـات]]", "[[ـونَ]]", "[[ـانِ]]"], bon: 0,
          pourquoi: "[[ـِيّ]] marque l'origine. [[ـات]] et [[ـونَ]] font des pluriels, [[ـانِ]] un {{muthanna}}." }
      ]
    }
  ]
});
