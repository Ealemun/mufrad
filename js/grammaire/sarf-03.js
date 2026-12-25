"use strict";
/* Mufrad — ṣarf, chapitre 3 : le verbe et ses formes (ṣarf al-fiʿl).
   Source : Shifaa, « Les cours de Shifaa » (Sarf), pages du PDF 27 à 35 (livre 25 à 33) et la synthèse p. 36 à 41
   (fiches par forme, règle du أمر p. 38), puis les pronoms collés p. 46 (PDF 48) et la conjugaison complète
   du verbe sain p. 47 (PDF 49), leçons s3e à s3g, puis les formes à une lettre ajoutée
   p. 62 à 64 (PDF 64 à 66), leçons s3h à s3j,
   puis les formes à deux et trois lettres ajoutées p. 65 à 70 (PDF 67 à 72), leçons s3k à s3p,
   puis les racines doublées et hamzées p. 48 à 51 (PDF 50 à 53), leçons s3q à s3t.
   Explications rédigées pour Mufrad, exemples pris dans le vocabulaire du cours. À relire par un enseignant. */
GLOSSAIRE.push(
  { id: "sigha", groupe: "sarf", ar: "صيغَة", pl: "صِيَغ", genre: "f", fr: "forme du verbe", frPl: "formes du verbe", def: "La forme que prend un verbe selon ce qu'il exprime. Le verbe a trois {{sigha:pl}} de base : le {{madi}}, le {{mudari}} et l'{{amr}}." },
  { id: "amr", groupe: "sarf", ar: "أَمْر", genre: "m", fr: "impératif", def: "Le verbe qui donne un ordre : اُدْخُلْ, « entre ! ». On le fabrique à partir du {{mudari}}." },
  { id: "lazim", groupe: "sarf", ar: "لازِم", genre: "m", fr: "intransitif", def: "Le verbe qui n'a pas de complément d'objet : نامَ, « il a dormi ».", contraire: ["mutaaddi"] },
  { id: "mutaaddi", groupe: "sarf", ar: "مُتَعَدٍّ", genre: "m", fr: "transitif", def: "Le verbe qui a un complément d'objet, parfois plus : أَكَلَ الطَّعامَ, « il a mangé la nourriture ».", contraire: ["lazim"] },
  { id: "malum", groupe: "sarf", ar: "مَعْلوم", genre: "m", fr: "voix active", def: "Le verbe dont celui qui agit est nommé : كَتَبَ, « il a écrit ». Son nom complet est المَبْنِيُّ لِلْمَعْلومِ.", contraire: ["majhul"] },
  { id: "majhul", groupe: "sarf", ar: "مَجْهول", genre: "m", fr: "voix passive", def: "Le verbe dont celui qui agit n'est pas nommé : كُتِبَ, « il a été écrit ». Son nom complet est المَبْنِيُّ لِلْمَجْهولِ.", contraire: ["malum"] },
  { id: "damir", groupe: "sarf", ar: "ضَمير", pl: "ضَمائِر", genre: "m", fr: "pronom", frPl: "pronoms", def: "Un mot qui remplace un nom : هُوَ « il ». Beaucoup de pronoms sont des lettres collées au mot, comme le ي de كِتابي « mon livre »." },
  { id: "salim", groupe: "sarf", ar: "سالِم", pl: "سالِمَة", genre: "m", fr: "intact", frPl: "intacts", frF: "intacte", frFPl: "intactes", def: "Un {{jidhr}} qui est {{sahih}}, sans hamza ni lettre redoublée, comme كَتَبَ ou دَرَسَ. Ses trois lettres restent en place à toutes les personnes." },
  { id: "shadda", groupe: "sarf", ar: "شَدَّة", genre: "f", fr: "redoublement", def: "Le signe ـّ posé sur une lettre qu'on dit deux fois : دَرَّسَ « enseigner ». Il compte pour une lettre." },
  { id: "ta-fail", groupe: "sarf", ar: "تاءُ الفاعِلِ", genre: "f", fr: "le ت de celui qui agit", def: "Le [[ت]] collé au {{madi}} pour « je » et « tu » : [[دَرَسْتُ]] « j'ai étudié », [[دَرَسْتَ]] « tu as étudié ». C'est un {{damir}}." },
  { id: "alif-ithnayn", groupe: "sarf", ar: "أَلِفُ الاثْنَيْنِ", genre: "f", fr: "l'alif des deux", def: "Le [[ا]] collé au verbe quand deux personnes agissent : [[دَرَسا]] « ils ont étudié, eux deux », [[يَدْرُسانِ]] « ils étudient, eux deux ». C'est un {{damir}}." },
  { id: "waw-jamaa", groupe: "sarf", ar: "واوُ الجَماعَةِ", genre: "f", fr: "le و du groupe", def: "Le [[و]] collé au verbe pour un groupe d'hommes : [[دَرَسوا]] « ils ont étudié ». Au {{madi}}, on écrit après lui un [[ا]] qui ne se prononce pas. C'est un {{damir}}." },
  { id: "nun-niswa", groupe: "sarf", ar: "نونُ النِّسْوَةِ", genre: "f", fr: "le ن des femmes", def: "Le [[نَ]] collé au verbe pour un groupe de femmes : [[دَرَسْنَ]] « elles ont étudié », [[يَدْرُسْنَ]] « elles étudient ». La lettre d'avant porte un {{sukun}}. C'est un {{damir}}." },
  { id: "ya-mukhataba", groupe: "sarf", ar: "ياءُ المُخاطَبَةِ", genre: "f", fr: "le ي de celle à qui l'on parle", def: "Le [[ي]] collé au {{mudari}} et à l'{{amr}} quand on parle à une femme : [[تَدْرُسينَ]] « tu étudies », [[اُدْرُسي]] « étudie ». C'est un {{damir}}." },
  { id: "na-failin", groupe: "sarf", ar: "نا الفاعِلينَ", genre: "f", fr: "le نا de ceux qui agissent", def: "Le [[نا]] collé au {{madi}} quand « nous » agissons. La lettre d'avant porte un {{sukun}} : [[دَرَّسْنا]] « nous avons enseigné ». C'est un {{damir}}." },
  { id: "na-mafulin", groupe: "sarf", ar: "نا المَفْعولينَ", genre: "f", fr: "le نا de ceux qui subissent l'action", def: "Le [[نا]] collé au verbe quand l'action tombe sur « nous ». La lettre d'avant garde sa {{fatha}} : [[دَرَّسَنا]] « il nous a enseigné ». C'est un {{damir}}." },
  { id: "nun-rafa", groupe: "sarf", ar: "نونُ الرَّفْعِ", genre: "f", fr: "le ن de l'état ordinaire", def: "Le [[نَ]] ou le [[نِ]] qui termine le {{mudari}} après [[ـا]], [[ـو]] ou [[ـي]] : [[يَدْرُسونَ]], [[يَدْرُسانِ]], [[تَدْرُسينَ]]. Il ne désigne personne, il marque l'état ordinaire du verbe, le [[رَفْع]]. Il tombe à l'{{amr}}." },
  { id: "ya-mutakallim", groupe: "sarf", ar: "ياءُ المُتَكَلِّمِ", genre: "f", fr: "le ي de celui qui parle", def: "Le [[ي]] collé à un nom pour dire « mon » : [[كِتابي]] « mon livre ». C'est un {{damir}}." },
  { id: "kaf-mukhatab", groupe: "sarf", ar: "كافُ المُخاطَبِ", genre: "f", fr: "le ك de celui à qui l'on parle", def: "Le [[كَ]] collé à un nom pour dire « ton » à un homme : [[كِتابُكَ]] « ton livre ». C'est un {{damir}}." },
  { id: "kaf-mukhataba", groupe: "sarf", ar: "كافُ المُخاطَبَةِ", genre: "f", fr: "le ك de celle à qui l'on parle", def: "Le [[كِ]] collé à un nom pour dire « ton » à une femme : [[كِتابُكِ]] « ton livre ». Seule la {{kasra}} le sépare du [[كَ]] des hommes. C'est un {{damir}}." },
  { id: "ha-ghaib", groupe: "sarf", ar: "هاءُ الغائِبِ", genre: "f", fr: "le ه de celui dont on parle", def: "Le [[هُ]] collé à un nom pour dire « son », à lui : [[كِتابُهُ]] « son livre ». C'est un {{damir}}." },
  { id: "ha-ghaiba", groupe: "sarf", ar: "هاءُ الغائِبَةِ", genre: "f", fr: "le ه de celle dont on parle", def: "Le [[ها]] collé à un nom pour dire « son », à elle : [[كِتابُها]] « son livre ». C'est un {{damir}}." },
  { id: "mim-jam", groupe: "sarf", ar: "ميمُ الجَمْعِ", genre: "f", fr: "le م du pluriel", def: "Le [[م]] ajouté après [[كُـ]] ou [[هُـ]] pour passer au pluriel : [[كِتابُكُمْ]] « votre livre », [[كِتابُهُمْ]] « leur livre »." }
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
        { id: "s3a-7", q: "Pourquoi [[يُدَرِّسُ]] commence-t-il par [[يُـ]] et non par [[يَـ]] ?", choix: ["Au {{madi}}, [[دَرَّسَ]] a une seule lettre ajoutée", "Au {{madi}}, [[دَرَّسَ]] n'a aucune lettre ajoutée", "Au {{madi}}, [[دَرَّسَ]] a deux lettres ajoutées", "Son {{jidhr}} commence par la lettre [[د]]"], bon: 0,
          pourquoi: "Quand le {{madi}} a une seule lettre ajoutée, le {{mudari}} commence par une {{damma}}. Ici, la lettre ajoutée est le second [[ر]]." },
        { id: "s3a-8", q: "Quel est l'{{amr}} de [[يَتَفَضَّلُ]] ?", arChoix: true, choix: ["تَفَضَّلْ", "اِتَفَضَّلْ", "تَفَضَّلَ", "يَتَفَضَّلْ"], bon: 0,
          pourquoi: "Sans [[يَـ]], le mot commence par [[تَ]], qui porte une voyelle, donc pas besoin de hamza. On met le {{sukun}} à la fin, ce qui donne [[تَفَضَّلْ]]." },
        { id: "s3a-9", q: "Le {{madi}}, le {{mudari}} et l'{{amr}} sont les trois formes de base du verbe. Comment appelle-t-on chacune d'elles ?", arChoix: true, choix: ["صيغَة", "وَزْن", "جِذْر", "مَصْدَر"], bon: 0,
          pourquoi: "Chacune est une {{sigha}}, au pluriel [[صِيَغ]]." }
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
          { regle: "Le verbe {{thulathi}} et {{mujarrad}} a trois lettres.\nLe {{mazid}} en ajoute une, deux ou trois." }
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
          { p: "Chaque {{wazn}} de verbe {{mazid}} ajoute une idée au sens du {{jidhr}}. La forme {{mujarrad}} n'en ajoute aucune." },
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
          pourquoi: "On part du {{mudari}} : [[يُفاعِلُ]]. Sans [[يُـ]], il commence par [[فا]], qui porte une voyelle, donc pas de hamza. Le {{sukun}} final donne [[فاعِلْ]]." },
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
        { id: "s3b-14", q: "Le {{jidhr}} est formé par [[ذ ك ر]] et le {{wazn}} est [[اِفْتَعَلَ]]. Quel est le verbe ?", arChoix: true, choix: ["اِدَّكَرَ", "اِتَّكَرَ", "اِطَّكَرَ", "اِذْتَكَرَ"], bon: 0,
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
          pourquoi: "{{damma}} sur la hamza, le {{sukun}} du [[ف]] reste, {{kasra}} sur le [[ع]]. On obtient [[أُفْعِلَ]], et au {{mudari}} : [[يُفْعَلُ]]." },
        { id: "s3d-10", q: "Quel est le {{majhul}} de [[يَتَفاعَلُ]] ?", arChoix: true, choix: ["يُتَفاعَلُ", "يُتَفاعِلُ", "يَتُفاعَلُ", "يُتُفوعَلُ"], bon: 0,
          pourquoi: "Au {{mudari}}, seule la première lettre prend une {{damma}}, et l'avant-dernière garde sa {{fatha}}. On obtient [[يُتَفاعَلُ]]." },
        { id: "s3d-11", q: "De quel {{wazn}} vient ce {{majhul}} ?", ar: "اُسْتُفْعِلَ", arChoix: true, choix: ["اِسْتَفْعَلَ", "اِفْتَعَلَ", "اِنْفَعَلَ", "تَفَعَّلَ"], bon: 0,
          pourquoi: "On retrouve la hamza, le [[س]] et le [[ت]] de [[اِسْتَفْعَلَ]]. Au {{majhul}}, son {{mudari}} est [[يُسْتَفْعَلُ]]." },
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
          pourquoi: "[[ظَنَّ]] veut dire « penser ». Ses deux objets forment la phrase [[الطَّعامُ لَذيذٌ]], ce que Mohammed pense." },
        { id: "s3d-18", q: "Comment s'appelle un verbe dont celui qui agit n'est pas nommé, comme [[كُتِبَ]] ?", arChoix: true, choix: ["مَجْهول", "مَعْلوم", "لازِم", "مُتَعَدٍّ"], bon: 0,
          pourquoi: "[[كُتِبَ]], « il a été écrit », est {{majhul}}. [[كَتَبَ]], « il a écrit », est {{malum}}." },
        { id: "s3d-19", q: "Quel terme s'oppose au {{majhul}} ?", arChoix: true, choix: ["مَعْلوم", "لازِم", "مُتَعَدٍّ", "مُضارِع"], bon: 0,
          pourquoi: "Le verbe {{malum}} nomme celui qui agit, le verbe {{majhul}} le tait." },
        { id: "s3d-20", q: "Quel terme s'oppose au {{lazim}} ?", arChoix: true, choix: ["مُتَعَدٍّ", "مَعْلوم", "مَجْهول", "ماضٍ"], bon: 0,
          pourquoi: "Le verbe {{lazim}} n'a pas de complément d'objet, le verbe {{mutaaddi}} en a un." }
      ]
    },
    // --- Leçon 5 : livre p. 46 (PDF 48), les pronoms collés (أَسْماءُ الضَّمائِرِ)
    {
      id: "s3e", titre: "Les {{damir:pl}} collés au mot", resume: "Les petites fins qui disent qui agit, ou à qui est la chose",
      pages: [
        { titre: "Collés au verbe", blocs: [
          { p: "Un {{damir}} remplace un nom. Vous connaissez déjà [[هُوَ]] « il » et [[أَنا]] « je ». Beaucoup de {{damir:pl}} n'ont pas de mot à eux et se collent à la fin d'un verbe ou d'un nom." },
          { p: "Chacun porte un nom arabe qui dit sa lettre et son rôle. On les voit ici sur [[دَرَسَ]] « étudier », au {{madi}}." },
          { ex: [
            ["دَرَسَ*تْ*", "{{ta-tanith}} : le [[تْ]] de « elle »", "« elle a étudié »"],
            ["دَرَسْ*تُ*", "{{ta-fail}} : le [[ت]] de « je » et de « tu »", "« j'ai étudié », et [[دَرَسْتَ]] « tu as étudié »"],
            ["دَرَسَ*ا*", "{{alif-ithnayn}} : le [[ا]] de deux personnes", "« ils ont étudié, eux deux »"],
            ["دَرَسُ*وا*", "{{waw-jamaa}} : le [[و]] d'un groupe d'hommes", "« ils ont étudié »"],
            ["دَرَسْ*نا*", "{{na-failin}} : [[نا]] quand « nous » agissons", "« nous avons étudié »"]
          ] },
          { regle: "La lettre collée à la fin du verbe dit qui fait l'action." }
        ] },
        { titre: "[[نا]] qui agit, [[نا]] qui subit", blocs: [
          { p: "[[نا]] peut aussi désigner ceux qui subissent l'action. Pour savoir lequel, regardez la lettre juste avant lui." },
          { ex: [
            ["دَرَّسْ*نا*", "{{na-failin}} : un {{sukun}} avant [[نا]], « nous » agissons", "« nous avons enseigné »"],
            ["دَرَّسَ*نا*", "{{na-mafulin}} : une {{fatha}} avant [[نا]], « nous » subissons", "« il nous a enseigné »"]
          ] },
          { regle: "{{sukun}} avant [[نا]] : « nous » agissons.\nVoyelle avant [[نا]] : « nous » subissons." }
        ] },
        { titre: "Trois autres lettres du verbe", blocs: [
          { ex: [
            ["دَرَسْ*نَ*", "{{nun-niswa}} : le [[نَ]] d'un groupe de femmes", "« elles ont étudié »"],
            ["تَدْرُس*ي*نَ", "{{ya-mukhataba}} : le [[ي]] de « tu » pour une femme", "« tu étudies »"],
            ["يَدْرُسو*نَ*", "{{nun-rafa}} : un [[نَ]] qui ne désigne personne", "« ils étudient »"]
          ] },
          { p: "La {{nun-rafa}} n'est pas un {{damir}}. Elle marque l'état ordinaire du verbe au {{mudari}}, le [[رَفْع]]. Dans certaines phrases elle tombe, et le {{nahw}} vous dira lesquelles." }
        ] },
        { titre: "Collés au nom", blocs: [
          { p: "Un nom peut aussi porter un {{damir}} collé. Il dit alors à qui est la chose." },
          { ex: [
            ["كِتاب*ي*", "{{ya-mutakallim}} : le [[ي]] de celui qui parle", "« mon livre »"],
            ["كِتابُ*كَ*", "{{kaf-mukhatab}} : le [[كَ]] de l'homme à qui l'on parle", "« ton livre »"],
            ["كِتابُ*كِ*", "{{kaf-mukhataba}} : le [[كِ]] de la femme à qui l'on parle", "« ton livre »"],
            ["كِتابُ*هُ*", "{{ha-ghaib}} : le [[هُ]] de l'homme dont on parle", "« son livre », à lui"],
            ["كِتابُ*ها*", "{{ha-ghaiba}} : le [[ها]] de la femme dont on parle", "« son livre », à elle"]
          ] },
          { p: "Seule la voyelle sépare [[كِتابُكَ]] de [[كِتابُكِ]]. Lisez bien la fin du mot." }
        ] },
        { titre: "Le [[م]] du pluriel", blocs: [
          { p: "Ajoutez [[مْ]] après le [[كُـ]] ou le [[هُـ]], et le {{damir}} passe au pluriel. Ce [[م]] s'appelle la {{mim-jam}}." },
          { ex: [
            ["كِتابُكُ*مْ*", "plusieurs personnes à qui l'on parle", "« votre livre »"],
            ["كِتابُهُ*مْ*", "plusieurs personnes dont on parle", "« leur livre »"],
            ["دَرَسْتُ*مْ*", "On la trouve aussi sur le verbe.", "« vous avez étudié »"]
          ] },
          { regle: "Sur un verbe, la lettre collée dit qui fait l'action.\nSur un nom, elle dit à qui est la chose." }
        ] }
      ],
      questions: [
        { id: "s3e-1", q: "Quelle lettre collée porte ce verbe ?", ar: "دَرَسوا", fr: "ils ont étudié", arChoix: true, choix: ["واوُ الجَماعَةِ", "أَلِفُ الاثْنَيْنِ", "نونُ النِّسْوَةِ", "تاءُ الفاعِلِ"], bon: 0,
          pourquoi: "Le [[و]] final désigne un groupe d'hommes : « ils ont étudié »." },
        { id: "s3e-2", q: "Quelle lettre collée porte ce verbe ?", ar: "دَرَسْنَ", fr: "elles ont étudié", arChoix: true, choix: ["نونُ النِّسْوَةِ", "نا الفاعِلينَ", "واوُ الجَماعَةِ", "نونُ الرَّفْعِ"], bon: 0,
          pourquoi: "Le [[نَ]] désigne un groupe de femmes. Aucun [[ا]] ne le suit, donc ce n'est pas [[نا]]." },
        { id: "s3e-3", q: "Quelle lettre collée porte ce verbe ?", ar: "دَرَسا", fr: "ils ont étudié, eux deux", arChoix: true, choix: ["أَلِفُ الاثْنَيْنِ", "تاءُ التَّأْنيثِ", "واوُ الجَماعَةِ", "ياءُ المُخاطَبَةِ"], bon: 0,
          pourquoi: "Le [[ا]] final désigne deux personnes." },
        { id: "s3e-4", q: "Quelle lettre collée porte ce verbe ?", ar: "دَرَسَتْ", fr: "elle a étudié", arChoix: true, choix: ["تاءُ التَّأْنيثِ", "تاءُ الفاعِلِ", "نا الفاعِلينَ", "ياءُ المُخاطَبَةِ"], bon: 0,
          pourquoi: "Ce [[تْ]] porte un {{sukun}} et vient après une {{fatha}} : c'est celui de « elle ». Le [[ت]] de [[دَرَسْتُ]] porte une voyelle." },
        { id: "s3e-5", q: "Qui fait l'action ?", ar: "دَرَّسَنا", choix: ["Lui : « il nous a enseigné »", "Nous : « nous avons enseigné »", "Elles : « elles ont enseigné »", "Toi : « tu as enseigné »"], bon: 0,
          pourquoi: "Le [[س]] porte une {{fatha}} avant [[نا]]. C'est la {{na-mafulin}} : « nous » subissons, et c'est « il » qui agit." },
        { id: "s3e-6", q: "Quel est le rôle de [[نا]] dans ce verbe ?", ar: "دَرَّسْنا", choix: ["« Nous » faisons l'action", "« Nous » subissons l'action", "Il marque le pluriel d'un nom", "Il marque le féminin"], bon: 0,
          pourquoi: "Un {{sukun}} avant [[نا]] : c'est la {{na-failin}}, « nous avons enseigné »." },
        { id: "s3e-7", q: "Dans ce verbe, quelle lettre collée montre qu'on parle à une femme ?", ar: "تَدْرُسينَ", fr: "tu étudies", arChoix: true, choix: ["ياءُ المُخاطَبَةِ", "نونُ الرَّفْعِ", "تاءُ التَّأْنيثِ", "نونُ النِّسْوَةِ"], bon: 0,
          pourquoi: "Le [[ي]] est la {{ya-mukhataba}}. Le [[نَ]] qui le suit est la {{nun-rafa}}." },
        { id: "s3e-8", q: "Que montre le [[ن]] final de [[يَدْرُسونَ]] ?", choix: ["L'état ordinaire du verbe, le [[رَفْع]]", "Un groupe de femmes", "« Nous » qui agissons", "Une femme à qui l'on parle"], bon: 0,
          pourquoi: "C'est la {{nun-rafa}}. Le groupe d'hommes, lui, est dit par le [[و]]." },
        { id: "s3e-9", q: "Comment dit-on « son livre », en parlant d'une femme ?", arChoix: true, choix: ["كِتابُها", "كِتابُهُ", "كِتابُكِ", "كِتابي"], bon: 0,
          pourquoi: "[[ها]] est la {{ha-ghaiba}}, pour la femme dont on parle." },
        { id: "s3e-10", q: "Comment dit-on « ton livre » à une femme ?", arChoix: true, choix: ["كِتابُكِ", "كِتابُكَ", "كِتابُها", "كِتابُكُمْ"], bon: 0,
          pourquoi: "La {{kaf-mukhataba}} porte une {{kasra}}. Avec une {{fatha}}, [[كِتابُكَ]] s'adresse à un homme." },
        { id: "s3e-11", q: "À qui est ce livre ?", ar: "كِتابي", choix: ["À moi", "À toi", "À lui", "À nous"], bon: 0,
          pourquoi: "Le [[ي]] final est la {{ya-mutakallim}}, celui qui parle : « mon livre »." },
        { id: "s3e-12", q: "Que marque le [[مْ]] de [[كِتابُكُمْ]] ?", choix: ["Le pluriel", "Le féminin", "Celui qui parle", "Une seule personne"], bon: 0,
          pourquoi: "C'est la {{mim-jam}}. [[كِتابُكَ]] « ton livre » devient [[كِتابُكُمْ]] « votre livre »." },
        { id: "s3e-13", q: "Comment appelle-t-on un pronom en arabe ?", arChoix: true, choix: ["ضَمير", "حَرْف", "جِذْر", "فِعْل"], bon: 0,
          pourquoi: "Un {{damir}} remplace un nom, comme [[هُوَ]] ou le [[ي]] de [[كِتابي]]." },
        { id: "s3e-14", q: "Que désigne la [[ياءُ المُخاطَبَةِ]] ?", choix: ["La femme à qui l'on parle", "Celui qui parle", "Un groupe de femmes", "L'homme dont on parle"], bon: 0,
          pourquoi: "[[المُخاطَبَة]], c'est la femme à qui l'on s'adresse : [[تَدْرُسينَ]] « tu étudies »." },
        { id: "s3e-15", q: "Comment s'appelle le [[هُ]] de [[كِتابُهُ]] ?", arChoix: true, choix: ["هاءُ الغائِبِ", "هاءُ الغائِبَةِ", "كافُ المُخاطَبِ", "ياءُ المُتَكَلِّمِ"], bon: 0,
          pourquoi: "[[هُ]] désigne l'homme dont on parle, [[الغائِب]] : « son livre », à lui." },
        { id: "s3e-16", q: "Comment s'appelle le [[كِ]] de [[كِتابُكِ]], « ton livre », dit à une femme ?", arChoix: true, choix: ["كافُ المُخاطَبَةِ", "كافُ المُخاطَبِ", "هاءُ الغائِبَةِ", "ياءُ المُخاطَبَةِ"], bon: 0,
          pourquoi: "C'est la {{kaf-mukhataba}}. Seule la {{kasra}} la sépare de la {{kaf-mukhatab}}, [[كَ]]." },
        { id: "s3e-17", q: "Comment s'appelle le [[م]] de [[كِتابُكُمْ]], « votre livre » ?", arChoix: true, choix: ["ميمُ الجَمْعِ", "نونُ النِّسْوَةِ", "واوُ الجَماعَةِ", "نا الفاعِلينَ"], bon: 0,
          pourquoi: "C'est la {{mim-jam}} : ajoutée après [[كُـ]] ou [[هُـ]], elle fait passer au pluriel." }
      ]
    },
    // --- Leçon 6 : livre p. 47 (PDF 49), الفِعْلُ الصَّحيحُ السّالِمُ, colonne du ماضي
    {
      id: "s3f", titre: "Le {{madi}} à toutes les personnes", resume: "Conjuguer un verbe {{salim}} au passé",
      pages: [
        { titre: "Quinze personnes", blocs: [
          { p: "Au {{madi}}, la fin du verbe change selon qui fait l'action. On compte cinq personnes au {{mufrad}}, cinq au {{muthanna}} et cinq au {{jam}}." },
          { p: "Le tableau violet donne le modèle avec les lettres [[ف ع ل]]. Tous les verbes {{salim:pl}} le suivent : leurs trois lettres restent en place, et seule la fin bouge. Sous chaque ligne, en petit, un exemple avec [[دَرَسَ]], « étudier »." },
          { regle: "On cite le verbe avec [[هُوَ]].\nLes autres personnes ajoutent une fin." }
        ] },
        { titre: "Au {{mufrad}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|فَعَلَ", "« il » : aucune fin", "[[دَرَسَ]], « il a étudié »"],
            ["هِيَ|فَعَلَ*تْ*", "« elle » : fin [[ـتْ]]", "[[دَرَسَتْ]], « elle a étudié »"],
            ["أَنْتَ|فَعَلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "[[دَرَسْتَ]], « tu as étudié »"],
            ["أَنْتِ|فَعَلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "[[دَرَسْتِ]], « tu as étudié »"],
            ["أَنا|فَعَلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "[[دَرَسْتُ]], « j'ai étudié »"]
          ] },
          { p: "Pour « tu » et « je », le [[ل]] de [[فَعَلَ]] prend un {{sukun}}. Ensuite, seule la voyelle du [[ت]] change : {{fatha}} pour un homme, {{kasra}} pour une femme, {{damma}} pour « je »." }
        ] },
        { titre: "Au {{muthanna}}", blocs: [
          { coeur: true, ex: [
            ["هُما|فَعَلَ*ا*", "« ils », eux deux : fin [[ـا]]", "[[دَرَسَا]], « ils ont étudié »"],
            ["هُما|فَعَلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[دَرَسَتا]], « elles ont étudié »"],
            ["أَنْتُما|فَعَلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "[[دَرَسْتُما]], « vous avez étudié »"],
            ["أَنْتُما|فَعَلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "[[دَرَسْتُما]], « vous avez étudié »"],
            ["نَحْنُ|فَعَلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "[[دَرَسْنا]], « nous avons étudié »"]
          ] },
          { p: "[[دَرَسْتُما]] sert pour deux hommes comme pour deux femmes. [[نَحْنُ]] aussi sert pour deux comme pour plusieurs." }
        ] },
        { titre: "Au {{jam}}", blocs: [
          { coeur: true, ex: [
            ["هُمْ|فَعَلُ*وا*", "« ils » : fin [[ـوا]]", "[[دَرَسُوا]], « ils ont étudié »"],
            ["هُنَّ|فَعَلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "[[دَرَسْنَ]], « elles ont étudié »"],
            ["أَنْتُمْ|فَعَلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "[[دَرَسْتُمْ]], « vous avez étudié »"],
            ["أَنْتُنَّ|فَعَلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "[[دَرَسْتُنَّ]], « vous avez étudié »"],
            ["نَحْنُ|فَعَلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "[[دَرَسْنا]], « nous avons étudié »"]
          ] },
          { p: "Le [[ا]] écrit après le [[و]] de [[دَرَسوا]] ne se prononce pas. Il montre que ce [[و]] est la {{waw-jamaa}}." }
        ] },
        { titre: "Un autre verbe : [[شَرِبَ]]", blocs: [
          { p: "Avec [[شَرِبَ]] « boire », le [[ر]] garde sa {{kasra}} partout où il n'a pas de {{sukun}}. La fin suit le même modèle." },
          { ex: [
            ["شَرِبْ*تُ*", "« j'ai bu »", "[[أَنا]]"],
            ["شَرِبَ*تْ*", "« elle a bu »", "[[هِيَ]]"],
            ["شَرِبُ*وا*", "« ils ont bu »", "[[هُمْ]]"],
            ["شَرِبْ*نا*", "« nous avons bu »", "[[نَحْنُ]]"]
          ] },
          { regle: "La voyelle du milieu appartient au verbe.\nLa fin dit la personne." }
        ] }
      ],
      questions: [
        { id: "s3f-1", q: "À quelle personne est ce verbe ?", ar: "دَرَسْتُمْ", arChoix: true, choix: ["أَنْتُمْ", "أَنْتُما", "أَنْتُنَّ", "هُمْ"], bon: 0,
          pourquoi: "La fin [[ـتُمْ]] va avec [[أَنْتُمْ]] : « vous avez étudié », à des hommes." },
        { id: "s3f-2", q: "À quelle personne est ce verbe ?", ar: "دَرَسَتا", arChoix: true, choix: ["هُما", "هِيَ", "أَنْتُما", "هُنَّ"], bon: 0,
          pourquoi: "[[ـتا]], c'est la {{ta-tanith}} suivie de l'[[ا]] des deux : « elles ont étudié, elles deux »." },
        { id: "s3f-3", q: "À quelle personne est ce verbe ?", ar: "دَرَسْتِ", arChoix: true, choix: ["أَنْتِ", "أَنْتَ", "أَنا", "هِيَ"], bon: 0,
          pourquoi: "Le [[ت]] porte une {{kasra}} : « tu as étudié », à une femme." },
        { id: "s3f-4", q: "À quelle personne est ce verbe ?", ar: "كَتَبْنا", arChoix: true, choix: ["نَحْنُ", "هُنَّ", "هُما", "أَنا"], bon: 0,
          pourquoi: "[[ـنا]] après un {{sukun}} : « nous avons écrit »." },
        { id: "s3f-5", q: "À quelle personne est ce verbe ?", ar: "كَتَبْنَ", arChoix: true, choix: ["هُنَّ", "نَحْنُ", "أَنْتُنَّ", "هُمْ"], bon: 0,
          pourquoi: "[[ـنَ]] seul : « elles ont écrit ». Pour [[أَنْتُنَّ]], on dirait [[كَتَبْتُنَّ]]." },
        { id: "s3f-6", q: "Comment dit-on « elles ont étudié », pour plus de deux femmes ?", arChoix: true, choix: ["دَرَسْنَ", "دَرَسْنا", "دَرَسَتْ", "دَرَسوا"], bon: 0,
          pourquoi: "La {{nun-niswa}} après un {{sukun}} : [[دَرَسْنَ]]." },
        { id: "s3f-7", q: "Comment dit-on « tu as étudié », à un homme ?", arChoix: true, choix: ["دَرَسْتَ", "دَرَسْتُ", "دَرَسْتِ", "دَرَسَتْ"], bon: 0,
          pourquoi: "Le [[ت]] porte une {{fatha}} pour un homme. Avec une {{damma}}, [[دَرَسْتُ]] veut dire « j'ai étudié »." },
        { id: "s3f-8", q: "Comment dit-on « vous avez écrit », à des femmes ?", arChoix: true, choix: ["كَتَبْتُنَّ", "كَتَبْتُمْ", "كَتَبْنَ", "كَتَبْتُما"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]]." },
        { id: "s3f-9", q: "Comment dit-on « ils ont bu », eux deux ?", arChoix: true, choix: ["شَرِبا", "شَرِبوا", "شَرِبَتا", "شَرِبْنا"], bon: 0,
          pourquoi: "L'[[ا]] des deux s'ajoute au verbe : [[شَرِبا]]. [[شَرِبَتا]] se dit de deux femmes." },
        { id: "s3f-10", q: "Comment dit-on « j'ai bu » ?", arChoix: true, choix: ["شَرِبْتُ", "شَرَبْتُ", "شَرِبَتْ", "شَرِبْتَ"], bon: 0,
          pourquoi: "Le [[ر]] garde sa {{kasra}}, et le [[ت]] de « je » porte une {{damma}}." },
        { id: "s3f-11", q: "Pourquoi écrit-on un [[ا]] à la fin de [[دَرَسوا]] ?", choix: ["Il signale la [[واوُ الجَماعَةِ]] et ne se prononce pas", "Il marque le {{muthanna}}", "Il marque le féminin", "Il allonge le son [[و]]"], bon: 0,
          pourquoi: "Cet [[ا]] s'écrit sans se dire. Il accompagne la {{waw-jamaa}}." },
        { id: "s3f-12", q: "Quelle forme sert aussi bien pour deux hommes que pour deux femmes ?", arChoix: true, choix: ["دَرَسْتُما", "دَرَسا", "دَرَسَتا", "دَرَسْتُمْ"], bon: 0,
          pourquoi: "[[دَرَسْتُما]] ne change pas. Pour « eux deux » et « elles deux », le [[ت]] fait la différence : [[دَرَسا]], [[دَرَسَتا]]." },
        { id: "s3f-13", q: "Qu'est-ce qu'un verbe {{salim}} ?", choix: ["Son {{jidhr}} n'a ni hamza, ni lettre redoublée, ni lettre faible", "Il n'a pas de {{madi}}", "Il a quatre lettres", "Il ne prend aucun {{damir}}"], bon: 0,
          pourquoi: "[[دَرَسَ]] et [[كَتَبَ]] sont {{salim}} : leurs trois lettres restent en place quand on les conjugue." },
        { id: "s3f-14", q: "À quel nombre est ce verbe ?", ar: "دَرَسا", choix: ["Au {{muthanna}}", "Au {{mufrad}}", "Au {{jam}}", "Au féminin seulement"], bon: 0,
          pourquoi: "L'[[ا]] des deux personnes : « ils ont étudié, eux deux »." },
        { id: "s3f-15", q: "Comment appelle-t-on le [[و]] de [[دَرَسوا]] ?", arChoix: true, choix: ["واوُ الجَماعَةِ", "أَلِفُ الاثْنَيْنِ", "نونُ النِّسْوَةِ", "تاءُ الفاعِلِ"], bon: 0,
          pourquoi: "[[الجَماعَة]], c'est le groupe : « ils ont étudié »." }
      ]
    },
    // --- Leçon 7 : livre p. 47 (PDF 49), colonnes du مضارع et du أمر
    {
      id: "s3g", titre: "Le {{mudari}} et l'{{amr}} à toutes les personnes", resume: "Conjuguer un verbe {{salim}} au présent, puis donner un ordre",
      pages: [
        { titre: "Devant et derrière", blocs: [
          { p: "Au {{mudari}}, le verbe change à ses deux bouts. Devant, il y a toujours la lettre du {{mudari}} : [[أَ]], [[نَـ]], [[يَـ]] ou [[تَـ]]. Derrière, certaines personnes ajoutent une fin." },
          { p: "La voyelle du milieu dépend du verbe : [[دَرَسَ]] donne [[يَدْرُسُ]] avec une {{damma}}, [[جَلَسَ]] donne [[يَجْلِسُ]] avec une {{kasra}}. Elle reste la même à toutes les personnes." }
        ] },
        { titre: "Au {{mufrad}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*فْعُلُ", "« il » : [[يَـ]] devant", "[[يَدْرُسُ]], « il étudie »"],
            ["هِيَ|*تَ*فْعُلُ", "« elle » : [[تَـ]] devant", "[[تَدْرُسُ]], « elle étudie »"],
            ["أَنْتَ|*تَ*فْعُلُ", "« tu », à un homme : [[تَـ]] devant", "[[تَدْرُسُ]], « tu étudies »"],
            ["أَنْتِ|*تَ*فْعُل*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "[[تَدْرُسينَ]], « tu étudies »"],
            ["أَنا|*أَ*فْعُلُ", "« je » : [[أَ]] devant", "[[أَدْرُسُ]], « j'étudie »"]
          ] },
          { p: "[[تَدْرُسُ]] veut dire « elle étudie » ou « tu étudies ». C'est la phrase qui dit de qui on parle." }
        ] },
        { titre: "Au {{muthanna}}", blocs: [
          { coeur: true, ex: [
            ["هُما|*يَ*فْعُل*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "[[يَدْرُسانِ]], « ils étudient »"],
            ["هُما|*تَ*فْعُل*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَدْرُسانِ]], « elles étudient »"],
            ["أَنْتُما|*تَ*فْعُل*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَدْرُسانِ]], « vous étudiez »"],
            ["أَنْتُما|*تَ*فْعُل*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَدْرُسانِ]], « vous étudiez »"],
            ["نَحْنُ|*نَ*فْعُلُ", "« nous », à deux : [[نَـ]] devant", "[[نَدْرُسُ]], « nous étudions »"]
          ] },
          { p: "Seul [[يَدْرُسانِ]] commence par [[يَـ]]. Les trois autres s'écrivent pareil : [[تَدْرُسانِ]]." }
        ] },
        { titre: "Au {{jam}}", blocs: [
          { coeur: true, ex: [
            ["هُمْ|*يَ*فْعُل*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "[[يَدْرُسونَ]], « ils étudient »"],
            ["هُنَّ|*يَ*فْعُلْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[يَدْرُسْنَ]], « elles étudient »"],
            ["أَنْتُمْ|*تَ*فْعُل*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "[[تَدْرُسونَ]], « vous étudiez »"],
            ["أَنْتُنَّ|*تَ*فْعُلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[تَدْرُسْنَ]], « vous étudiez »"],
            ["نَحْنُ|*نَ*فْعُلُ", "« nous » : [[نَـ]] devant", "[[نَدْرُسُ]], « nous étudions »"]
          ] },
          { p: "Le [[نَ]] de [[يَدْرُسْنَ]] est la {{nun-niswa}}. Il vient après un {{sukun}} et désigne les femmes. Celui de [[يَدْرُسونَ]] est la {{nun-rafa}}, qui suit le [[و]], le [[ا]] ou le [[ي]] des personnes." },
          { regle: "Le [[ن]] qui suit [[ـا]], [[ـو]] ou [[ـي]] est la {{nun-rafa}}.\nLe [[نَ]] des femmes suit un {{sukun}}." }
        ] },
        { titre: "L'{{amr}} à toutes les personnes", blocs: [
          { p: "L'{{amr}} existe seulement pour ceux à qui l'on parle, « tu » et « vous ». On le fabrique avec le {{mudari}} de la même personne. On enlève le [[تَـ]] et la {{nun-rafa}}, puis on ajoute la hamza devant." },
          { coeur: true, ex: [
            ["أَنْتَ|*اُ*فْعُلْ", "« tu », à un homme : [[اُ]] devant, {{sukun}} à la fin", "[[اُدْرُسْ]], « étudie ! »"],
            ["أَنْتِ|*اُ*فْعُل*ي*", "« tu », à une femme : [[اُ]] devant, fin [[ـي]]", "[[اُدْرُسي]], « étudie ! »"],
            ["أَنْتُما|*اُ*فْعُل*ا*", "« vous », à deux personnes : [[اُ]] devant, fin [[ـا]]", "[[اُدْرُسا]], « étudiez ! »"],
            ["أَنْتُمْ|*اُ*فْعُل*وا*", "« vous », à des hommes : [[اُ]] devant, fin [[ـوا]]", "[[اُدْرُسوا]], « étudiez ! »"],
            ["أَنْتُنَّ|*اُ*فْعُلْ*نَ*", "« vous », à des femmes : [[اُ]] devant, {{sukun}}, puis [[ـنَ]]", "[[اُدْرُسْنَ]], « étudiez ! »"]
          ] },
          { p: "La {{nun-niswa}} reste dans [[اُدْرُسْنَ]], puisque c'est un {{damir}}. La {{nun-rafa}} tombe : [[تَدْرُسونَ]] donne [[اُدْرُسوا]], avec un [[ا]] qu'on n'entend pas." },
          { regle: "{{amr}} = {{mudari}} de « tu » ou « vous », sans [[تَـ]] ni {{nun-rafa}}, avec une hamza devant." }
        ] },
        { titre: "Avec [[جَلَسَ]]", blocs: [
          { ex: [
            ["تَجْلِسينَ ← اِجْلِسي", "« assieds-toi ! », à une femme", "[[أَنْتِ]]"],
            ["تَجْلِسونَ ← اِجْلِسوا", "« asseyez-vous ! », à des hommes", "[[أَنْتُمْ]]"],
            ["تَجْلِسْنَ ← اِجْلِسْنَ", "« asseyez-vous ! », à des femmes", "[[أَنْتُنَّ]]"]
          ] },
          { p: "Le [[ل]] porte une {{kasra}}, alors la hamza en prend une aussi : [[اِ]]." }
        ] }
      ],
      questions: [
        { id: "s3g-1", q: "À quelle personne est ce verbe ?", ar: "يَدْرُسْنَ", arChoix: true, choix: ["هُنَّ", "هُمْ", "أَنْتُنَّ", "نَحْنُ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـنَ]] après un {{sukun}} : « elles étudient ». Pour [[أَنْتُنَّ]], le verbe commencerait par [[تَـ]]." },
        { id: "s3g-2", q: "À quelle personne est ce verbe ?", ar: "تَدْرُسينَ", arChoix: true, choix: ["أَنْتِ", "أَنْتَ", "هِيَ", "أَنْتُنَّ"], bon: 0,
          pourquoi: "La {{ya-mukhataba}} montre qu'on parle à une femme : « tu étudies »." },
        { id: "s3g-3", q: "À quelle personne est ce verbe ?", ar: "نَدْرُسُ", arChoix: true, choix: ["نَحْنُ", "أَنا", "هُمْ", "أَنْتُمْ"], bon: 0,
          pourquoi: "La lettre [[نَـ]] du {{mudari}} dit « nous », pour deux comme pour plusieurs." },
        { id: "s3g-4", q: "Qui peut faire l'action ?", ar: "تَدْرُسُ", choix: ["« Elle », ou « tu » pour un homme", "« Je », seulement", "« Il », seulement", "« Vous », pour des hommes"], bon: 0,
          pourquoi: "[[تَدْرُسُ]] veut dire « elle étudie » ou « tu étudies ». La phrase dit de qui on parle." },
        { id: "s3g-5", q: "À quelle personne est ce verbe ?", ar: "يَكْتُبانِ", arChoix: true, choix: ["هُما", "هُمْ", "أَنْتُما", "هُنَّ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière : « ils écrivent », eux deux. Avec [[أَنْتُما]], le verbe commencerait par [[تَـ]]." },
        { id: "s3g-6", q: "Comment dit-on « ils étudient » ?", arChoix: true, choix: ["يَدْرُسونَ", "تَدْرُسونَ", "يَدْرُسْنَ", "يَدْرُسانِ"], bon: 0,
          pourquoi: "[[يَـ]] pour « ils », la {{waw-jamaa}} pour le groupe d'hommes, puis la {{nun-rafa}}." },
        { id: "s3g-7", q: "Comment dit-on « vous écrivez », à des femmes ?", arChoix: true, choix: ["تَكْتُبْنَ", "يَكْتُبْنَ", "تَكْتُبونَ", "تَكْتُبينَ"], bon: 0,
          pourquoi: "[[تَـ]] pour « vous » et la {{nun-niswa}} pour les femmes. [[يَكْتُبْنَ]] veut dire « elles écrivent »." },
        { id: "s3g-8", q: "Comment dit-on « je bois » ?", arChoix: true, choix: ["أَشْرَبُ", "نَشْرَبُ", "يَشْرَبُ", "أَشْرِبُ"], bon: 0,
          pourquoi: "[[أَ]] pour « je ». Le {{mudari}} de [[شَرِبَ]] a une {{fatha}} au milieu : [[يَشْرَبُ]]." },
        { id: "s3g-9", q: "Dans [[يَدْرُسونَ]], quel est le rôle du [[ن]] final ?", choix: ["C'est la [[نونُ الرَّفْعِ]]", "C'est la [[نونُ النِّسْوَةِ]]", "C'est la [[نا الفاعِلينَ]]", "Il fait partie du {{jidhr}}"], bon: 0,
          pourquoi: "Il suit la {{waw-jamaa}} : c'est la {{nun-rafa}}. La {{nun-niswa}} suit un {{sukun}}." },
        { id: "s3g-10", q: "Comment dit-on « étudie ! » à une femme ?", arChoix: true, choix: ["اُدْرُسي", "اُدْرُسْ", "اُدْرُسْنَ", "تَدْرُسينَ"], bon: 0,
          pourquoi: "On part de [[تَدْرُسينَ]]. Sans [[تَـ]] ni {{nun-rafa}}, avec la hamza devant, on obtient [[اُدْرُسي]]." },
        { id: "s3g-11", q: "Comment dit-on « écrivez ! » à des hommes ?", arChoix: true, choix: ["اُكْتُبوا", "اُكْتُبونَ", "تَكْتُبوا", "اُكْتُبْنَ"], bon: 0,
          pourquoi: "On part de [[تَكْتُبونَ]], on enlève [[تَـ]] et la {{nun-rafa}}, puis on ajoute la hamza. L'[[ا]] final ne se prononce pas." },
        { id: "s3g-12", q: "Comment dit-on « asseyez-vous ! » à des femmes ?", arChoix: true, choix: ["اِجْلِسْنَ", "اِجْلِسوا", "اُجْلُسْنَ", "تَجْلِسْنَ"], bon: 0,
          pourquoi: "La {{nun-niswa}} reste, car c'est un {{damir}}. Le [[ل]] porte une {{kasra}}, donc la hamza aussi : [[اِ]]." },
        { id: "s3g-13", q: "Quel nom arabe désigne la forme « étudie ! » ?", arChoix: true, choix: ["أَمْر", "ماضٍ", "مُضارِع", "مَصْدَر"], bon: 0,
          pourquoi: "L'{{amr}} sert à donner un ordre : [[اُدْرُسْ]]." },
        { id: "s3g-14", q: "À quel nombre est ce verbe ?", ar: "يَدْرُسونَ", choix: ["Au {{jam}}", "Au {{muthanna}}", "Au {{mufrad}}", "À l'{{amr}}"], bon: 0,
          pourquoi: "La {{waw-jamaa}} désigne un groupe : « ils étudient »." },
        { id: "s3g-15", q: "Comment s'appelle le [[نَ]] de [[يَدْرُسْنَ]] ?", arChoix: true, choix: ["نونُ النِّسْوَةِ", "نونُ الرَّفْعِ", "نا الفاعِلينَ", "نا المَفْعولينَ"], bon: 0,
          pourquoi: "Il suit un {{sukun}} et désigne des femmes : « elles étudient »." }
      ]
    },
    // --- Leçon 8 : livre p. 62 (PDF 64), le verbe أَفْعَلَ à toutes les personnes
    {
      id: "s3h", titre: "Le verbe [[أَفْعَلَ]] à toutes les personnes", resume: "Conjuguer « envoyer », un verbe à une lettre ajoutée",
      pages: [
        { titre: "Une hamza ajoutée", blocs: [
          { p: "[[أَرْسَلَ]] « envoyer » a quatre lettres. Son {{jidhr}} est formé par [[ر س ل]], et la hamza du début est ajoutée. Le verbe est donc {{mazid}}, et son {{wazn}} est [[أَفْعَلَ]]." },
          { ex: [
            ["أَرْسَلَ", "« il a envoyé »", "{{madi}}"],
            ["يُرْسِلُ", "« il envoie »", "{{mudari}}"],
            ["أَرْسِلْ", "« envoie ! »", "{{amr}}"]
          ] },
          { p: "Au {{madi}}, les fins sont celles de [[دَرَسَ]]. Au {{mudari}}, la hamza ajoutée disparaît, la lettre du {{mudari}} prend une {{damma}} et la lettre avant la dernière prend une {{kasra}}." },
          { regle: "Au {{mudari}}, la lettre du début porte une {{damma}} : [[يُرْسِلُ]].\nAvant la dernière lettre, une {{kasra}}." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|أَفْعَلَ", "« il » : aucune fin", "[[أَرْسَلَ]], « il a envoyé »"],
            ["هِيَ|أَفْعَلَ*تْ*", "« elle » : fin [[ـتْ]]", "[[أَرْسَلَتْ]], « elle a envoyé »"],
            ["أَنْتَ|أَفْعَلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "[[أَرْسَلْتَ]], « tu as envoyé »"],
            ["أَنْتِ|أَفْعَلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "[[أَرْسَلْتِ]], « tu as envoyé »"],
            ["أَنا|أَفْعَلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "[[أَرْسَلْتُ]], « j'ai envoyé »"],
            ["هُما|أَفْعَلَ*ا*", "« ils », eux deux : fin [[ـا]]", "[[أَرْسَلَا]], « ils ont envoyé »"],
            ["هُما|أَفْعَلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[أَرْسَلَتا]], « elles ont envoyé »"],
            ["أَنْتُما|أَفْعَلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "[[أَرْسَلْتُما]], « vous avez envoyé »"],
            ["أَنْتُما|أَفْعَلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "[[أَرْسَلْتُما]], « vous avez envoyé »"],
            ["نَحْنُ|أَفْعَلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "[[أَرْسَلْنا]], « nous avons envoyé »"],
            ["هُمْ|أَفْعَلُ*وا*", "« ils » : fin [[ـوا]]", "[[أَرْسَلُوا]], « ils ont envoyé »"],
            ["هُنَّ|أَفْعَلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "[[أَرْسَلْنَ]], « elles ont envoyé »"],
            ["أَنْتُمْ|أَفْعَلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "[[أَرْسَلْتُمْ]], « vous avez envoyé »"],
            ["أَنْتُنَّ|أَفْعَلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "[[أَرْسَلْتُنَّ]], « vous avez envoyé »"],
            ["نَحْنُ|أَفْعَلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "[[أَرْسَلْنا]], « nous avons envoyé »"]
          ] },
          { p: "Seule la fin change, comme pour [[دَرَسَ]]. La hamza et le {{sukun}} du [[ف]] restent à toutes les personnes." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يُ*فْعِلُ", "« il » : [[يُـ]] devant", "[[يُرْسِلُ]], « il envoie »"],
            ["هِيَ|*تُ*فْعِلُ", "« elle » : [[تُـ]] devant", "[[تُرْسِلُ]], « elle envoie »"],
            ["أَنْتَ|*تُ*فْعِلُ", "« tu », à un homme : [[تُـ]] devant", "[[تُرْسِلُ]], « tu envoies »"],
            ["أَنْتِ|*تُ*فْعِل*ي*نَ", "« tu », à une femme : [[تُـ]] devant, [[ـينَ]] derrière", "[[تُرْسِلينَ]], « tu envoies »"],
            ["أَنا|*أُ*فْعِلُ", "« je » : [[أُ]] devant", "[[أُرْسِلُ]], « j'envoie »"],
            ["هُما|*يُ*فْعِل*ا*نِ", "« ils », eux deux : [[يُـ]] devant, [[ـانِ]] derrière", "[[يُرْسِلانِ]], « ils envoient »"],
            ["هُما|*تُ*فْعِل*ا*نِ", "« elles », elles deux : [[تُـ]] devant, [[ـانِ]] derrière", "[[تُرْسِلانِ]], « elles envoient »"],
            ["أَنْتُما|*تُ*فْعِل*ا*نِ", "« vous », deux hommes : [[تُـ]] devant, [[ـانِ]] derrière", "[[تُرْسِلانِ]], « vous envoyez »"],
            ["أَنْتُما|*تُ*فْعِل*ا*نِ", "« vous », deux femmes : [[تُـ]] devant, [[ـانِ]] derrière", "[[تُرْسِلانِ]], « vous envoyez »"],
            ["نَحْنُ|*نُ*فْعِلُ", "« nous », à deux : [[نُـ]] devant", "[[نُرْسِلُ]], « nous envoyons »"],
            ["هُمْ|*يُ*فْعِل*و*نَ", "« ils » : [[يُـ]] devant, [[ـونَ]] derrière", "[[يُرْسِلونَ]], « ils envoient »"],
            ["هُنَّ|*يُ*فْعِلْ*نَ*", "« elles » : [[يُـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[يُرْسِلْنَ]], « elles envoient »"],
            ["أَنْتُمْ|*تُ*فْعِل*و*نَ", "« vous », des hommes : [[تُـ]] devant, [[ـونَ]] derrière", "[[تُرْسِلونَ]], « vous envoyez »"],
            ["أَنْتُنَّ|*تُ*فْعِلْ*نَ*", "« vous », des femmes : [[تُـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[تُرْسِلْنَ]], « vous envoyez »"],
            ["نَحْنُ|*نُ*فْعِلُ", "« nous » : [[نُـ]] devant", "[[نُرْسِلُ]], « nous envoyons »"]
          ] },
          { p: "Toutes les personnes gardent la {{damma}} au début : [[أُرْسِلُ]], [[نُرْسِلُ]], [[يُرْسِلونَ]]. Avec une {{fatha}}, on reconnaît plutôt un verbe {{mujarrad}}, comme [[يَدْرُسُ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On part du {{mudari}} de « tu » : [[تُرْسِلُ]]. Sans [[تُـ]], il reste [[رْسِلُ]], qui commence par un {{sukun}}. On remet donc la hamza du {{madi}}, avec sa {{fatha}}, et on finit par un {{sukun}}." },
          { coeur: true, ex: [
            ["أَنْتَ|*أَ*فْعِلْ", "« tu », à un homme : [[أَ]] devant, {{sukun}} à la fin", "[[أَرْسِلْ]], « envoie ! »"],
            ["أَنْتِ|*أَ*فْعِل*ي*", "« tu », à une femme : [[أَ]] devant, fin [[ـي]]", "[[أَرْسِلي]], « envoie ! »"],
            ["أَنْتُما|*أَ*فْعِل*ا*", "« vous », à deux personnes : [[أَ]] devant, fin [[ـا]]", "[[أَرْسِلا]], « envoyez ! »"],
            ["أَنْتُمْ|*أَ*فْعِل*وا*", "« vous », à des hommes : [[أَ]] devant, fin [[ـوا]]", "[[أَرْسِلوا]], « envoyez ! »"],
            ["أَنْتُنَّ|*أَ*فْعِلْ*نَ*", "« vous », à des femmes : [[أَ]] devant, {{sukun}}, puis [[ـنَ]]", "[[أَرْسِلْنَ]], « envoyez ! »"]
          ] },
          { regle: "L'{{amr}} de ce {{wazn}} commence par [[أَ]], avec une {{fatha}}." }
        ] },
        { titre: "Un autre verbe : [[أَخْرَجَ]]", blocs: [
          { p: "Tous les verbes de ce {{wazn}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["أَخْرَجْتُ", "« j'ai fait sortir »", "{{madi}}"],
            ["يُخْرِجُ", "« il fait sortir »", "{{mudari}}"],
            ["أَخْرِجْ", "« fais sortir ! »", "{{amr}}"]
          ] },
          { p: "Avec [[خَرَجَ]] « sortir », on forme [[أَخْرَجَ]] « faire sortir ». Il se conjugue comme [[أَرْسَلَ]] : [[يُخْرِجُ]], [[أَخْرِجْ]]." }
        ] }
      ],
      questions: [
        { id: "s3h-1", q: "À quelle personne est ce verbe ?", ar: "أَرْسَلْتُمْ", arChoix: true, choix: ["أَنْتُمْ", "أَنْتُما", "أَنْتُنَّ", "هُمْ"], bon: 0,
          pourquoi: "La fin [[ـتُمْ]] va avec [[أَنْتُمْ]] : « vous avez envoyé », à des hommes." },
        { id: "s3h-2", q: "À quelle personne est ce verbe ?", ar: "تُرْسِلينَ", arChoix: true, choix: ["أَنْتِ", "أَنْتَ", "هِيَ", "أَنْتُنَّ"], bon: 0,
          pourquoi: "La {{ya-mukhataba}} montre qu'on parle à une femme : « tu envoies »." },
        { id: "s3h-3", q: "À quelle personne est ce verbe ?", ar: "أُرْسِلُ", arChoix: true, choix: ["أَنا", "نَحْنُ", "هُوَ", "أَنْتَ"], bon: 0,
          pourquoi: "La lettre [[أُ]] du {{mudari}} dit « je ». Comme les autres lettres du {{mudari}} de ce {{wazn}}, elle porte une {{damma}}." },
        { id: "s3h-4", q: "Comment dit-on « il envoie » ?", arChoix: true, choix: ["يُرْسِلُ", "يَرْسِلُ", "يُرْسَلُ", "يَرْسُلُ"], bon: 0,
          pourquoi: "Une {{damma}} sur [[يُـ]] et une {{kasra}} sous le [[س]]. Avec une {{fatha}} sur le [[س]], [[يُرْسَلُ]] veut dire « il est envoyé » : c'est le {{majhul}}." },
        { id: "s3h-5", q: "Comment dit-on « elles envoient » ?", arChoix: true, choix: ["يُرْسِلْنَ", "يُرْسِلونَ", "تُرْسِلْنَ", "أَرْسَلْنَ"], bon: 0,
          pourquoi: "[[يُـ]] pour « elles », puis la {{nun-niswa}}. [[أَرْسَلْنَ]] veut dire « elles ont envoyé »." },
        { id: "s3h-6", q: "Comment dit-on « envoie ! » à un homme ?", arChoix: true, choix: ["أَرْسِلْ", "اِرْسِلْ", "أَرْسَلَ", "تُرْسِلْ"], bon: 0,
          pourquoi: "L'{{amr}} de ce {{wazn}} reprend la hamza du {{madi}}, avec sa {{fatha}}. [[أَرْسَلَ]] est le {{madi}} : « il a envoyé »." },
        { id: "s3h-7", q: "Comment dit-on « envoyez ! » à des hommes ?", arChoix: true, choix: ["أَرْسِلوا", "أَرْسِلونَ", "أَرْسَلوا", "تُرْسِلوا"], bon: 0,
          pourquoi: "On part de [[تُرْسِلونَ]]. Le [[تُـ]] et la {{nun-rafa}} tombent, la hamza revient. Avec une {{fatha}} sur le [[س]], [[أَرْسَلوا]] veut dire « ils ont envoyé »." },
        { id: "s3h-8", q: "Quel est le {{wazn}} de [[أَرْسَلَ]] ?", arChoix: true, choix: ["أَفْعَلَ", "فَعَّلَ", "فاعَلَ", "اِفْتَعَلَ"], bon: 0,
          pourquoi: "La hamza ajoutée est devant [[ر س ل]], comme devant [[ف ع ل]] dans [[أَفْعَلَ]]." },
        { id: "s3h-9", q: "Combien de lettres sont ajoutées au {{jidhr}} dans ce verbe ?", ar: "أَرْسَلَ", choix: ["Une : le verbe est {{mazid}} d'une lettre", "Aucune : le verbe est {{mujarrad}}", "Deux", "Trois"], bon: 0,
          pourquoi: "Seule la hamza du début est ajoutée à [[ر س ل]]." },
        { id: "s3h-10", q: "Au {{mudari}} de [[أَرْسَلَ]], quelle voyelle porte la lettre du début ?", choix: ["Une {{damma}}", "Une {{fatha}}", "Une {{kasra}}", "Un {{sukun}}"], bon: 0,
          pourquoi: "[[يُرْسِلُ]], [[تُرْسِلُ]], [[أُرْسِلُ]], [[نُرْسِلُ]] : la {{damma}} est partout." },
        { id: "s3h-11", q: "Comment dit-on « nous avons envoyé » ?", arChoix: true, choix: ["أَرْسَلْنا", "نُرْسِلُ", "أَرْسَلْنَ", "أَرْسَلَنا"], bon: 0,
          pourquoi: "Le [[ل]] porte un {{sukun}} avant la {{na-failin}}. Avec une {{fatha}}, [[أَرْسَلَنا]] veut dire « il nous a envoyés »." },
        { id: "s3h-12", q: "Quel verbe veut dire « faire sortir », sur le {{wazn}} de [[أَرْسَلَ]] ?", arChoix: true, choix: ["أَخْرَجَ", "خَرَجَ", "اِسْتَخْرَجَ", "تَخارَجَ"], bon: 0,
          pourquoi: "La hamza ajoutée donne l'idée de faire faire l'action : [[خَرَجَ]] « sortir » devient [[أَخْرَجَ]] « faire sortir »." },
        { id: "s3h-13", q: "À quel nombre est ce verbe ?", ar: "يُرْسِلانِ", choix: ["Au {{muthanna}}", "Au {{mufrad}}", "Au {{jam}}", "À l'{{amr}}"], bon: 0,
          pourquoi: "L'{{alif-ithnayn}} montre deux personnes : « ils envoient, eux deux »." }
      ]
    },
    // --- Leçon 9 : livre p. 63 (PDF 65), le verbe فَعَّلَ à toutes les personnes
    {
      id: "s3i", titre: "Le verbe [[فَعَّلَ]] à toutes les personnes", resume: "Conjuguer « enseigner », un verbe à la lettre redoublée",
      pages: [
        { titre: "Une lettre redoublée", blocs: [
          { p: "[[دَرَّسَ]] « enseigner » vient de [[دَرَسَ]] « étudier ». Son [[ر]] porte une {{shadda}}, qui compte pour une lettre ajoutée. Le verbe est donc {{mazid}}, et son {{wazn}} est [[فَعَّلَ]]." },
          { racine: ["u8-14"] },
          { ex: [
            ["دَرَّسَ", "« il a enseigné »", "{{madi}}"],
            ["يُدَرِّسُ", "« il enseigne »", "{{mudari}}"],
            ["دَرِّسْ", "« enseigne ! »", "{{amr}}"]
          ] },
          { p: "La {{shadda}} reste à toutes les personnes. Au {{mudari}}, on retrouve ce qu'on a vu avec [[أَرْسَلَ]] : la lettre du début porte une {{damma}}, et le [[ر]], avant la dernière lettre, une {{kasra}}." },
          { regle: "La {{shadda}} ne quitte jamais le verbe.\nAu {{mudari}}, [[يُـ]] porte une {{damma}}." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|فَعَّلَ", "« il » : aucune fin", "[[دَرَّسَ]], « il a enseigné »"],
            ["هِيَ|فَعَّلَ*تْ*", "« elle » : fin [[ـتْ]]", "[[دَرَّسَتْ]], « elle a enseigné »"],
            ["أَنْتَ|فَعَّلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "[[دَرَّسْتَ]], « tu as enseigné »"],
            ["أَنْتِ|فَعَّلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "[[دَرَّسْتِ]], « tu as enseigné »"],
            ["أَنا|فَعَّلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "[[دَرَّسْتُ]], « j'ai enseigné »"],
            ["هُما|فَعَّلَ*ا*", "« ils », eux deux : fin [[ـا]]", "[[دَرَّسَا]], « ils ont enseigné »"],
            ["هُما|فَعَّلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[دَرَّسَتا]], « elles ont enseigné »"],
            ["أَنْتُما|فَعَّلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "[[دَرَّسْتُما]], « vous avez enseigné »"],
            ["أَنْتُما|فَعَّلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "[[دَرَّسْتُما]], « vous avez enseigné »"],
            ["نَحْنُ|فَعَّلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "[[دَرَّسْنا]], « nous avons enseigné »"],
            ["هُمْ|فَعَّلُ*وا*", "« ils » : fin [[ـوا]]", "[[دَرَّسُوا]], « ils ont enseigné »"],
            ["هُنَّ|فَعَّلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "[[دَرَّسْنَ]], « elles ont enseigné »"],
            ["أَنْتُمْ|فَعَّلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "[[دَرَّسْتُمْ]], « vous avez enseigné »"],
            ["أَنْتُنَّ|فَعَّلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "[[دَرَّسْتُنَّ]], « vous avez enseigné »"],
            ["نَحْنُ|فَعَّلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "[[دَرَّسْنا]], « nous avons enseigné »"]
          ] },
          { p: "Avec « nous », on garde la {{shadda}} : [[دَرَّسْنا]]. Sans elle, [[دَرَسْنا]] veut dire « nous avons étudié »." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يُ*فَعِّلُ", "« il » : [[يُـ]] devant", "[[يُدَرِّسُ]], « il enseigne »"],
            ["هِيَ|*تُ*فَعِّلُ", "« elle » : [[تُـ]] devant", "[[تُدَرِّسُ]], « elle enseigne »"],
            ["أَنْتَ|*تُ*فَعِّلُ", "« tu », à un homme : [[تُـ]] devant", "[[تُدَرِّسُ]], « tu enseignes »"],
            ["أَنْتِ|*تُ*فَعِّل*ي*نَ", "« tu », à une femme : [[تُـ]] devant, [[ـينَ]] derrière", "[[تُدَرِّسينَ]], « tu enseignes »"],
            ["أَنا|*أُ*فَعِّلُ", "« je » : [[أُ]] devant", "[[أُدَرِّسُ]], « j'enseigne »"],
            ["هُما|*يُ*فَعِّل*ا*نِ", "« ils », eux deux : [[يُـ]] devant, [[ـانِ]] derrière", "[[يُدَرِّسانِ]], « ils enseignent »"],
            ["هُما|*تُ*فَعِّل*ا*نِ", "« elles », elles deux : [[تُـ]] devant, [[ـانِ]] derrière", "[[تُدَرِّسانِ]], « elles enseignent »"],
            ["أَنْتُما|*تُ*فَعِّل*ا*نِ", "« vous », deux hommes : [[تُـ]] devant, [[ـانِ]] derrière", "[[تُدَرِّسانِ]], « vous enseignez »"],
            ["أَنْتُما|*تُ*فَعِّل*ا*نِ", "« vous », deux femmes : [[تُـ]] devant, [[ـانِ]] derrière", "[[تُدَرِّسانِ]], « vous enseignez »"],
            ["نَحْنُ|*نُ*فَعِّلُ", "« nous », à deux : [[نُـ]] devant", "[[نُدَرِّسُ]], « nous enseignons »"],
            ["هُمْ|*يُ*فَعِّل*و*نَ", "« ils » : [[يُـ]] devant, [[ـونَ]] derrière", "[[يُدَرِّسونَ]], « ils enseignent »"],
            ["هُنَّ|*يُ*فَعِّلْ*نَ*", "« elles » : [[يُـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[يُدَرِّسْنَ]], « elles enseignent »"],
            ["أَنْتُمْ|*تُ*فَعِّل*و*نَ", "« vous », des hommes : [[تُـ]] devant, [[ـونَ]] derrière", "[[تُدَرِّسونَ]], « vous enseignez »"],
            ["أَنْتُنَّ|*تُ*فَعِّلْ*نَ*", "« vous », des femmes : [[تُـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[تُدَرِّسْنَ]], « vous enseignez »"],
            ["نَحْنُ|*نُ*فَعِّلُ", "« nous » : [[نُـ]] devant", "[[نُدَرِّسُ]], « nous enseignons »"]
          ] },
          { p: "« Je » se dit [[أُدَرِّسُ]], avec une {{damma}} sur la hamza, comme les autres lettres du {{mudari}}." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تُـ]] de [[تُدَرِّسُ]]. Il reste [[دَرِّسُ]], qui commence par une voyelle. On n'ajoute donc pas de hamza, et on finit par un {{sukun}}." },
          { coeur: true, ex: [
            ["أَنْتَ|فَعِّلْ", "« tu », à un homme : {{sukun}} à la fin", "[[دَرِّسْ]], « enseigne ! »"],
            ["أَنْتِ|فَعِّل*ي*", "« tu », à une femme : fin [[ـي]]", "[[دَرِّسي]], « enseigne ! »"],
            ["أَنْتُما|فَعِّل*ا*", "« vous », à deux personnes : fin [[ـا]]", "[[دَرِّسا]], « enseignez ! »"],
            ["أَنْتُمْ|فَعِّل*وا*", "« vous », à des hommes : fin [[ـوا]]", "[[دَرِّسوا]], « enseignez ! »"],
            ["أَنْتُنَّ|فَعِّلْ*نَ*", "« vous », à des femmes : {{sukun}}, puis [[ـنَ]]", "[[دَرِّسْنَ]], « enseignez ! »"]
          ] },
          { regle: "L'{{amr}} de ce {{wazn}} commence sans hamza : [[دَرِّسْ]]." }
        ] },
        { titre: "Un autre verbe : [[فَضَّلَ]]", blocs: [
          { p: "Tous les verbes de ce {{wazn}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["فَضَّلْتُ", "« j'ai préféré »", "{{madi}}"],
            ["يُفَضِّلُ", "« il préfère »", "{{mudari}}"],
            ["فَضِّلْ", "« préfère ! »", "{{amr}}"]
          ] },
          { p: "[[فَضَّلَ]] « préférer », vu dans le cours, suit ce modèle : [[يُفَضِّلُ]], [[فَضِّلْ]]." }
        ] }
      ],
      questions: [
        { id: "s3i-1", q: "À quelle personne est ce verbe ?", ar: "دَرَّسْتِ", arChoix: true, choix: ["أَنْتِ", "أَنْتَ", "أَنا", "هِيَ"], bon: 0,
          pourquoi: "Le [[ت]] porte une {{kasra}} : « tu as enseigné », à une femme." },
        { id: "s3i-2", q: "À quelle personne est ce verbe ?", ar: "يُدَرِّسْنَ", arChoix: true, choix: ["هُنَّ", "هُمْ", "أَنْتُنَّ", "نَحْنُ"], bon: 0,
          pourquoi: "[[يُـ]] devant et la {{nun-niswa}} derrière : « elles enseignent ». Pour [[أَنْتُنَّ]], le verbe commencerait par [[تُـ]]." },
        { id: "s3i-3", q: "À quelle personne est ce verbe ?", ar: "نُدَرِّسُ", arChoix: true, choix: ["نَحْنُ", "أَنا", "هُمْ", "أَنْتُمْ"], bon: 0,
          pourquoi: "La lettre [[نُـ]] du {{mudari}} dit « nous », pour deux comme pour plusieurs." },
        { id: "s3i-4", q: "Comment dit-on « j'enseigne » ?", arChoix: true, choix: ["أُدَرِّسُ", "أَدَرِّسُ", "أَدْرُسُ", "يُدَرِّسُ"], bon: 0,
          pourquoi: "Comme les autres lettres du {{mudari}} de ce {{wazn}}, la hamza de « je » porte une {{damma}}. [[أَدْرُسُ]] veut dire « j'étudie »." },
        { id: "s3i-5", q: "Comment dit-on « nous avons enseigné » ?", arChoix: true, choix: ["دَرَّسْنا", "دَرَسْنا", "دَرَّسَنا", "نُدَرِّسُ"], bon: 0,
          pourquoi: "La {{shadda}} reste : [[دَرَّسْنا]]. Sans elle, [[دَرَسْنا]] veut dire « nous avons étudié ». Avec une {{fatha}} sur le [[س]], [[دَرَّسَنا]] veut dire « il nous a enseigné »." },
        { id: "s3i-6", q: "Comment dit-on « enseigne ! » à une femme ?", arChoix: true, choix: ["دَرِّسي", "دَرِّسْ", "اُدْرُسي", "تُدَرِّسينَ"], bon: 0,
          pourquoi: "On part de [[تُدَرِّسينَ]]. Sans [[تُـ]] ni {{nun-rafa}}, il reste [[دَرِّسي]], qui commence par une voyelle : pas de hamza." },
        { id: "s3i-7", q: "Comment dit-on « enseignez ! » à des femmes ?", arChoix: true, choix: ["دَرِّسْنَ", "دَرِّسوا", "دَرَّسْنَ", "تُدَرِّسْنَ"], bon: 0,
          pourquoi: "La {{nun-niswa}} reste, car c'est un {{damir}}. [[دَرَّسْنَ]], avec une {{fatha}} sur le [[ر]], veut dire « elles ont enseigné »." },
        { id: "s3i-8", q: "Quel est le {{wazn}} de [[دَرَّسَ]] ?", arChoix: true, choix: ["فَعَّلَ", "فَعَلَ", "فاعَلَ", "تَفَعَّلَ"], bon: 0,
          pourquoi: "La {{shadda}} est sur la deuxième lettre, comme sur le [[ع]] de [[فَعَّلَ]]." },
        { id: "s3i-9", q: "Pourquoi [[دَرَّسَ]] est-il {{mazid}} ?", choix: ["Sa {{shadda}} redouble le [[ر]], ce qui compte pour une lettre", "Il commence par une hamza", "Il a un [[ا]] après la première lettre", "Il a seulement trois lettres"], bon: 0,
          pourquoi: "Le [[ر]] est écrit une fois mais se dit deux fois. Cette lettre en plus est ajoutée à [[د ر س]]." },
        { id: "s3i-10", q: "Comment s'appelle le signe [[ـّ]] ?", arChoix: true, choix: ["شَدَّة", "سُكون", "فَتْحَة", "تَنْوين"], bon: 0,
          pourquoi: "La {{shadda}} fait dire la lettre deux fois : [[دَرَّسَ]]." },
        { id: "s3i-11", q: "Qui peut faire l'action ?", ar: "تُدَرِّسانِ", choix: ["« Elles deux », ou « vous deux »", "« Eux deux », seulement", "« Elle », seulement", "« Nous »"], bon: 0,
          pourquoi: "[[تُـ]] devant et [[ـانِ]] derrière : « elles enseignent, elles deux » ou « vous enseignez, vous deux ». Pour « eux deux », on dirait [[يُدَرِّسانِ]]." },
        { id: "s3i-12", q: "Comment dit-on « ils ont enseigné » ?", arChoix: true, choix: ["دَرَّسوا", "دَرَسوا", "يُدَرِّسونَ", "دَرَّسا"], bon: 0,
          pourquoi: "La {{shadda}} reste et la {{waw-jamaa}} marque le groupe. [[دَرَّسا]] se dit de deux personnes." }
      ]
    },
    // --- Leçon 10 : livre p. 64 (PDF 66), le verbe فاعَلَ à toutes les personnes
    {
      id: "s3j", titre: "Le verbe [[فاعَلَ]] à toutes les personnes", resume: "Conjuguer « regarder », un verbe allongé par un alif",
      pages: [
        { titre: "Un [[ا]] ajouté", blocs: [
          { p: "[[شاهَدَ]] « regarder » a un [[ا]] après sa première lettre. Son {{jidhr}} est formé par [[ش ه د]], et ce [[ا]] est ajouté. Le verbe est donc {{mazid}}, et son {{wazn}} est [[فاعَلَ]]." },
          { racine: ["u4-31"] },
          { ex: [
            ["شاهَدَ", "« il a regardé »", "{{madi}}"],
            ["يُشاهِدُ", "« il regarde »", "{{mudari}}"],
            ["شاهِدْ", "« regarde ! »", "{{amr}}"]
          ] },
          { p: "Le [[ا]] reste à toutes les personnes. Au {{mudari}}, la lettre du début porte une {{damma}}, comme pour [[أَرْسَلَ]] et [[دَرَّسَ]]. Le [[ه]], avant la dernière lettre, prend une {{kasra}}." },
          { regle: "Au {{madi}}, une {{fatha}} sur le [[ه]].\nAu {{mudari}} et à l'{{amr}}, une {{kasra}}." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|فاعَلَ", "« il » : aucune fin", "[[شاهَدَ]], « il a regardé »"],
            ["هِيَ|فاعَلَ*تْ*", "« elle » : fin [[ـتْ]]", "[[شاهَدَتْ]], « elle a regardé »"],
            ["أَنْتَ|فاعَلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "[[شاهَدْتَ]], « tu as regardé »"],
            ["أَنْتِ|فاعَلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "[[شاهَدْتِ]], « tu as regardé »"],
            ["أَنا|فاعَلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "[[شاهَدْتُ]], « j'ai regardé »"],
            ["هُما|فاعَلَ*ا*", "« ils », eux deux : fin [[ـا]]", "[[شاهَدَا]], « ils ont regardé »"],
            ["هُما|فاعَلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[شاهَدَتا]], « elles ont regardé »"],
            ["أَنْتُما|فاعَلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "[[شاهَدْتُما]], « vous avez regardé »"],
            ["أَنْتُما|فاعَلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "[[شاهَدْتُما]], « vous avez regardé »"],
            ["نَحْنُ|فاعَلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "[[شاهَدْنا]], « nous avons regardé »"],
            ["هُمْ|فاعَلُ*وا*", "« ils » : fin [[ـوا]]", "[[شاهَدُوا]], « ils ont regardé »"],
            ["هُنَّ|فاعَلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "[[شاهَدْنَ]], « elles ont regardé »"],
            ["أَنْتُمْ|فاعَلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "[[شاهَدْتُمْ]], « vous avez regardé »"],
            ["أَنْتُنَّ|فاعَلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "[[شاهَدْتُنَّ]], « vous avez regardé »"],
            ["نَحْنُ|فاعَلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "[[شاهَدْنا]], « nous avons regardé »"]
          ] },
          { p: "Seule la fin change, comme pour [[دَرَسَ]]. Le [[ه]] garde sa {{fatha}} quand il n'a pas de {{sukun}}." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يُ*فاعِلُ", "« il » : [[يُـ]] devant", "[[يُشاهِدُ]], « il regarde »"],
            ["هِيَ|*تُ*فاعِلُ", "« elle » : [[تُـ]] devant", "[[تُشاهِدُ]], « elle regarde »"],
            ["أَنْتَ|*تُ*فاعِلُ", "« tu », à un homme : [[تُـ]] devant", "[[تُشاهِدُ]], « tu regardes »"],
            ["أَنْتِ|*تُ*فاعِل*ي*نَ", "« tu », à une femme : [[تُـ]] devant, [[ـينَ]] derrière", "[[تُشاهِدينَ]], « tu regardes »"],
            ["أَنا|*أُ*فاعِلُ", "« je » : [[أُ]] devant", "[[أُشاهِدُ]], « je regarde »"],
            ["هُما|*يُ*فاعِل*ا*نِ", "« ils », eux deux : [[يُـ]] devant, [[ـانِ]] derrière", "[[يُشاهِدانِ]], « ils regardent »"],
            ["هُما|*تُ*فاعِل*ا*نِ", "« elles », elles deux : [[تُـ]] devant, [[ـانِ]] derrière", "[[تُشاهِدانِ]], « elles regardent »"],
            ["أَنْتُما|*تُ*فاعِل*ا*نِ", "« vous », deux hommes : [[تُـ]] devant, [[ـانِ]] derrière", "[[تُشاهِدانِ]], « vous regardez »"],
            ["أَنْتُما|*تُ*فاعِل*ا*نِ", "« vous », deux femmes : [[تُـ]] devant, [[ـانِ]] derrière", "[[تُشاهِدانِ]], « vous regardez »"],
            ["نَحْنُ|*نُ*فاعِلُ", "« nous », à deux : [[نُـ]] devant", "[[نُشاهِدُ]], « nous regardons »"],
            ["هُمْ|*يُ*فاعِل*و*نَ", "« ils » : [[يُـ]] devant, [[ـونَ]] derrière", "[[يُشاهِدونَ]], « ils regardent »"],
            ["هُنَّ|*يُ*فاعِلْ*نَ*", "« elles » : [[يُـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[يُشاهِدْنَ]], « elles regardent »"],
            ["أَنْتُمْ|*تُ*فاعِل*و*نَ", "« vous », des hommes : [[تُـ]] devant, [[ـونَ]] derrière", "[[تُشاهِدونَ]], « vous regardez »"],
            ["أَنْتُنَّ|*تُ*فاعِلْ*نَ*", "« vous », des femmes : [[تُـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[تُشاهِدْنَ]], « vous regardez »"],
            ["نَحْنُ|*نُ*فاعِلُ", "« nous » : [[نُـ]] devant", "[[نُشاهِدُ]], « nous regardons »"]
          ] },
          { p: "La {{kasra}} reste sous le [[ه]] à toutes les personnes, au {{muthanna}} aussi : [[يُشاهِدانِ]]. Avec une {{fatha}}, [[يُشاهَدانِ]] voudrait dire « ils sont regardés »." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تُـ]] de [[تُشاهِدُ]]. Il reste [[شاهِدُ]], qui commence par une voyelle. On n'ajoute donc pas de hamza, et on finit par un {{sukun}}." },
          { coeur: true, ex: [
            ["أَنْتَ|فاعِلْ", "« tu », à un homme : {{sukun}} à la fin", "[[شاهِدْ]], « regarde ! »"],
            ["أَنْتِ|فاعِل*ي*", "« tu », à une femme : fin [[ـي]]", "[[شاهِدي]], « regarde ! »"],
            ["أَنْتُما|فاعِل*ا*", "« vous », à deux personnes : fin [[ـا]]", "[[شاهِدا]], « regardez ! »"],
            ["أَنْتُمْ|فاعِل*وا*", "« vous », à des hommes : fin [[ـوا]]", "[[شاهِدوا]], « regardez ! »"],
            ["أَنْتُنَّ|فاعِلْ*نَ*", "« vous », à des femmes : {{sukun}}, puis [[ـنَ]]", "[[شاهِدْنَ]], « regardez ! »"]
          ] },
          { regle: "L'{{amr}} de ce {{wazn}} commence sans hamza : [[شاهِدْ]]." }
        ] },
        { titre: "Un autre verbe : [[سافَرَ]]", blocs: [
          { p: "Tous les verbes de ce {{wazn}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["سافَرْتُ", "« j'ai voyagé »", "{{madi}}"],
            ["يُسافِرُ", "« il voyage »", "{{mudari}}"],
            ["سافِرْ", "« voyage ! »", "{{amr}}"]
          ] },
          { p: "[[سافَرَ]] « voyager » suit ce modèle : [[يُسافِرُ]], [[سافِرْ]]." }
        ] }
      ],
      questions: [
        { id: "s3j-1", q: "À quelle personne est ce verbe ?", ar: "شاهَدَتا", arChoix: true, choix: ["هُما", "هِيَ", "أَنْتُما", "هُنَّ"], bon: 0,
          pourquoi: "[[ـتا]], c'est la {{ta-tanith}} suivie de l'[[ا]] des deux : « elles ont regardé, elles deux »." },
        { id: "s3j-2", q: "À quelle personne est ce verbe ?", ar: "تُشاهِدونَ", arChoix: true, choix: ["أَنْتُمْ", "هُمْ", "أَنْتُما", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[تُـ]] devant et la {{waw-jamaa}} derrière : « vous regardez », à des hommes. Avec [[يُـ]], ce serait « ils regardent »." },
        { id: "s3j-3", q: "À quelle personne est ce verbe ?", ar: "شاهَدْتُنَّ", arChoix: true, choix: ["أَنْتُنَّ", "هُنَّ", "أَنْتُمْ", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]] : « vous avez regardé », à des femmes." },
        { id: "s3j-4", q: "Comment dit-on « ils regardent », eux deux ?", arChoix: true, choix: ["يُشاهِدانِ", "يُشاهَدانِ", "تُشاهِدانِ", "شاهَدا"], bon: 0,
          pourquoi: "La {{kasra}} reste sous le [[ه]] au {{muthanna}}. Avec une {{fatha}}, [[يُشاهَدانِ]] veut dire « ils sont regardés »." },
        { id: "s3j-5", q: "Comment dit-on « je regarde » ?", arChoix: true, choix: ["أُشاهِدُ", "أَشاهِدُ", "أُشاهَدُ", "نُشاهِدُ"], bon: 0,
          pourquoi: "Une {{damma}} sur la hamza de « je » et une {{kasra}} sous le [[ه]]." },
        { id: "s3j-6", q: "Comment dit-on « regarde ! » à un homme ?", arChoix: true, choix: ["شاهِدْ", "شاهَدْ", "أَشاهِدْ", "شاهِدوا"], bon: 0,
          pourquoi: "Le mot commence par une voyelle, donc pas de hamza. La {{kasra}} du {{mudari}} reste sous le [[ه]]." },
        { id: "s3j-7", q: "Comment dit-on « regardez ! » à deux personnes ?", arChoix: true, choix: ["شاهِدا", "شاهَدا", "شاهِدوا", "تُشاهِدانِ"], bon: 0,
          pourquoi: "On part de [[تُشاهِدانِ]] et on enlève le [[تُـ]] et la {{nun-rafa}}. [[شاهَدا]], avec une {{fatha}}, veut dire « ils ont regardé, eux deux »." },
        { id: "s3j-8", q: "Quel est le {{wazn}} de [[شاهَدَ]] ?", arChoix: true, choix: ["فاعَلَ", "فَعَّلَ", "تَفاعَلَ", "أَفْعَلَ"], bon: 0,
          pourquoi: "Le [[ا]] ajouté suit la première lettre, comme dans [[فاعَلَ]]." },
        { id: "s3j-9", q: "Dans [[شاهَدَ]], quelle lettre est ajoutée au {{jidhr}} ?", arChoix: true, choix: ["ا", "ش", "ه", "د"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ش ه د]]. Le [[ا]] s'y ajoute." },
        { id: "s3j-10", q: "Quelle voyelle porte le [[ه]] de [[يُشاهِدُ]] ?", choix: ["Une {{kasra}}", "Une {{fatha}}", "Une {{damma}}", "Un {{sukun}}"], bon: 0,
          pourquoi: "Au {{mudari}}, la lettre avant la dernière porte une {{kasra}}. Au {{madi}}, le [[ه]] de [[شاهَدَ]] porte une {{fatha}}." },
        { id: "s3j-11", q: "Parmi ces verbes, lequel vient d'un verbe {{mujarrad}} ?", arChoix: true, choix: ["يَدْرُسُ", "يُشاهِدُ", "يُدَرِّسُ", "يُرْسِلُ"], bon: 0,
          pourquoi: "[[يَدْرُسُ]] vient de [[دَرَسَ]], et sa lettre du début porte une {{fatha}}. Les trois autres commencent par [[يُـ]] : ils sont {{mazid}} d'une lettre." },
        { id: "s3j-12", q: "Comment dit-on « vous avez regardé », à deux personnes ?", arChoix: true, choix: ["شاهَدْتُما", "شاهَدْتُمْ", "تُشاهِدانِ", "شاهَدا"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]], pour deux hommes comme pour deux femmes." }
      ]
    },
    // --- Leçon 11 : livre p. 65 (PDF 67), le verbe تَفاعَلَ à toutes les personnes
    {
      id: "s3k", titre: "Le verbe [[تَفاعَلَ]] à toutes les personnes", resume: "Conjuguer « échanger », un verbe à deux lettres ajoutées",
      pages: [
        { titre: "Un [[تَـ]] et un [[ا]] ajoutés", blocs: [
          { p: "[[تَبادَلَ]] « échanger » a cinq lettres. Son {{jidhr}} est formé par [[ب د ل]]. Le [[تَـ]] du début et le [[ا]] qui suit le [[ب]] sont ajoutés. Le verbe est donc {{mazid}} de deux lettres, et son {{wazn}} est [[تَفاعَلَ]]." },
          { ex: [
            ["تَبادَلَ", "« il a échangé »", "{{madi}}"],
            ["يَتَبادَلُ", "« il échange »", "{{mudari}}"],
            ["تَبادَلْ", "« échange ! »", "{{amr}}"]
          ] },
          { p: "Au {{mudari}}, la lettre du début porte une {{fatha}}, comme pour [[دَرَسَ]]. Toutes les lettres du {{madi}} restent en place, et le [[د]] garde sa {{fatha}}." },
          { regle: "Au {{mudari}}, une {{fatha}} sur la lettre du début : [[يَتَبادَلُ]].\nAvant la dernière lettre, une {{fatha}}, comme au {{madi}}." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|تَفاعَلَ", "« il » : aucune fin", "[[تَبادَلَ]], « il a échangé »"],
            ["هِيَ|تَفاعَلَ*تْ*", "« elle » : fin [[ـتْ]]", "[[تَبادَلَتْ]], « elle a échangé »"],
            ["أَنْتَ|تَفاعَلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "[[تَبادَلْتَ]], « tu as échangé »"],
            ["أَنْتِ|تَفاعَلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "[[تَبادَلْتِ]], « tu as échangé »"],
            ["أَنا|تَفاعَلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "[[تَبادَلْتُ]], « j'ai échangé »"],
            ["هُما|تَفاعَلَ*ا*", "« ils », eux deux : fin [[ـا]]", "[[تَبادَلَا]], « ils ont échangé »"],
            ["هُما|تَفاعَلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[تَبادَلَتا]], « elles ont échangé »"],
            ["أَنْتُما|تَفاعَلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "[[تَبادَلْتُما]], « vous avez échangé »"],
            ["أَنْتُما|تَفاعَلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "[[تَبادَلْتُما]], « vous avez échangé »"],
            ["نَحْنُ|تَفاعَلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "[[تَبادَلْنا]], « nous avons échangé »"],
            ["هُمْ|تَفاعَلُ*وا*", "« ils » : fin [[ـوا]]", "[[تَبادَلُوا]], « ils ont échangé »"],
            ["هُنَّ|تَفاعَلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "[[تَبادَلْنَ]], « elles ont échangé »"],
            ["أَنْتُمْ|تَفاعَلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "[[تَبادَلْتُمْ]], « vous avez échangé »"],
            ["أَنْتُنَّ|تَفاعَلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "[[تَبادَلْتُنَّ]], « vous avez échangé »"],
            ["نَحْنُ|تَفاعَلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "[[تَبادَلْنا]], « nous avons échangé »"]
          ] },
          { p: "Seule la fin change, comme pour [[دَرَسَ]]." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*تَفاعَلُ", "« il » : [[يَـ]] devant", "[[يَتَبادَلُ]], « il échange »"],
            ["هِيَ|*تَ*تَفاعَلُ", "« elle » : [[تَـ]] devant", "[[تَتَبادَلُ]], « elle échange »"],
            ["أَنْتَ|*تَ*تَفاعَلُ", "« tu », à un homme : [[تَـ]] devant", "[[تَتَبادَلُ]], « tu échanges »"],
            ["أَنْتِ|*تَ*تَفاعَل*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "[[تَتَبادَلينَ]], « tu échanges »"],
            ["أَنا|*أَ*تَفاعَلُ", "« je » : [[أَ]] devant", "[[أَتَبادَلُ]], « j'échange »"],
            ["هُما|*يَ*تَفاعَل*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "[[يَتَبادَلانِ]], « ils échangent »"],
            ["هُما|*تَ*تَفاعَل*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَتَبادَلانِ]], « elles échangent »"],
            ["أَنْتُما|*تَ*تَفاعَل*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَتَبادَلانِ]], « vous échangez »"],
            ["أَنْتُما|*تَ*تَفاعَل*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَتَبادَلانِ]], « vous échangez »"],
            ["نَحْنُ|*نَ*تَفاعَلُ", "« nous », à deux : [[نَـ]] devant", "[[نَتَبادَلُ]], « nous échangeons »"],
            ["هُمْ|*يَ*تَفاعَل*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "[[يَتَبادَلونَ]], « ils échangent »"],
            ["هُنَّ|*يَ*تَفاعَلْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[يَتَبادَلْنَ]], « elles échangent »"],
            ["أَنْتُمْ|*تَ*تَفاعَل*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "[[تَتَبادَلونَ]], « vous échangez »"],
            ["أَنْتُنَّ|*تَ*تَفاعَلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[تَتَبادَلْنَ]], « vous échangez »"],
            ["نَحْنُ|*نَ*تَفاعَلُ", "« nous » : [[نَـ]] devant", "[[نَتَبادَلُ]], « nous échangeons »"]
          ] },
          { p: "Le [[د]] garde sa {{fatha}} à toutes les personnes : [[يَتَبادَلونَ]]. Avec [[فاعَلَ]], il prendrait une {{kasra}}, comme dans [[يُشاهِدُ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَتَبادَلُ]]. Il reste [[تَبادَلُ]], qui commence par une voyelle. On n'ajoute donc pas de hamza, et on finit par un {{sukun}}." },
          { coeur: true, ex: [
            ["أَنْتَ|تَفاعَلْ", "« tu », à un homme : {{sukun}} à la fin", "[[تَبادَلْ]], « échange ! »"],
            ["أَنْتِ|تَفاعَل*ي*", "« tu », à une femme : fin [[ـي]]", "[[تَبادَلي]], « échange ! »"],
            ["أَنْتُما|تَفاعَل*ا*", "« vous », à deux personnes : fin [[ـا]]", "[[تَبادَلا]], « échangez ! »"],
            ["أَنْتُمْ|تَفاعَل*وا*", "« vous », à des hommes : fin [[ـوا]]", "[[تَبادَلوا]], « échangez ! »"],
            ["أَنْتُنَّ|تَفاعَلْ*نَ*", "« vous », à des femmes : {{sukun}}, puis [[ـنَ]]", "[[تَبادَلْنَ]], « échangez ! »"]
          ] },
          { regle: "L'{{amr}} de ce {{wazn}} ressemble au {{madi}}, avec un {{sukun}} à la fin : [[تَبادَلْ]]." }
        ] },
        { titre: "Un autre verbe : [[تَكاتَبَ]]", blocs: [
          { p: "Tous les verbes de ce {{wazn}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["تَكاتَبْنا", "« nous nous sommes écrit »", "{{madi}}"],
            ["يَتَكاتَبانِ", "« ils s'écrivent, eux deux »", "{{mudari}}"],
            ["تَكاتَبوا", "« écrivez-vous ! »", "{{amr}}"]
          ] },
          { p: "[[تَكاتَبَ]] vient de [[ك ت ب]], le {{jidhr}} de [[كَتَبَ]]. Avec ce {{wazn}}, l'action se fait l'un envers l'autre : « s'écrire »." }
        ] }
      ],
      questions: [
        { id: "s3k-1", q: "À quelle personne est ce verbe ?", ar: "تَبادَلَتا", arChoix: true, choix: ["هُما", "هِيَ", "أَنْتُما", "هُنَّ"], bon: 0,
          pourquoi: "[[ـتا]], c'est la {{ta-tanith}} suivie de l'[[ا]] des deux : « elles ont échangé, elles deux »." },
        { id: "s3k-2", q: "À quelle personne est ce verbe ?", ar: "تَتَبادَلونَ", arChoix: true, choix: ["أَنْتُمْ", "هُمْ", "أَنْتُما", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[تَـ]] devant et la {{waw-jamaa}} derrière : « vous échangez », à des hommes. Avec [[يَـ]], ce serait « ils échangent »." },
        { id: "s3k-3", q: "À quelle personne est ce verbe ?", ar: "تَبادَلْتُنَّ", arChoix: true, choix: ["أَنْتُنَّ", "هُنَّ", "أَنْتُمْ", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]] : « vous avez échangé », à des femmes." },
        { id: "s3k-4", q: "Comment dit-on « j'échange » ?", arChoix: true, choix: ["أَتَبادَلُ", "أُتَبادَلُ", "نَتَبادَلُ", "أَتَبادِلُ"], bon: 0,
          pourquoi: "La hamza de « je » porte une {{fatha}}. Une {{damma}}, comme dans [[أُرْسِلُ]], ne va qu'avec [[أَفْعَلَ]], [[فَعَّلَ]] et [[فاعَلَ]]." },
        { id: "s3k-5", q: "Comment dit-on « échange ! » à un homme ?", arChoix: true, choix: ["تَبادَلْ", "تَبادِلْ", "اِتَبادَلْ", "تَتَبادَلْ"], bon: 0,
          pourquoi: "Le mot commence par une voyelle, donc pas de hamza. La {{fatha}} reste sur le [[د]]." },
        { id: "s3k-6", q: "Comment dit-on « échangez ! » à deux personnes ?", arChoix: true, choix: ["تَبادَلا", "تَبادَلَا", "تَتَبادَلانِ", "تَبادَلوا"], bon: 0,
          pourquoi: "On part de [[تَتَبادَلانِ]] et on enlève le [[تَـ]] et la {{nun-rafa}}. [[تَبادَلَا]] veut dire « ils ont échangé, eux deux »." },
        { id: "s3k-7", q: "Quel est le {{wazn}} de [[تَبادَلَ]] ?", arChoix: true, choix: ["تَفاعَلَ", "فاعَلَ", "تَفَعَّلَ", "اِفْتَعَلَ"], bon: 0,
          pourquoi: "Le [[تَـ]] du début et le [[ا]] après la première lettre donnent [[تَفاعَلَ]]. Sans le [[تَـ]], ce serait [[فاعَلَ]]." },
        { id: "s3k-8", q: "Combien de lettres [[تَبادَلَ]] ajoute-t-il à son {{jidhr}} ?", choix: ["Deux", "Une", "Trois", "Aucune"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ب د ل]]. Le [[تَـ]] et le [[ا]] s'y ajoutent." },
        { id: "s3k-9", q: "Quelle voyelle porte le [[د]] de [[يَتَبادَلُ]] ?", choix: ["Une {{fatha}}", "Une {{kasra}}", "Une {{damma}}", "Un {{sukun}}"], bon: 0,
          pourquoi: "Avec [[تَفاعَلَ]], la lettre avant la dernière garde sa {{fatha}} au {{mudari}}. Avec [[فاعَلَ]], elle prend une {{kasra}} : [[يُشاهِدُ]]." },
        { id: "s3k-10", q: "Que veut dire [[تَبادَلْ]], avec un {{sukun}} à la fin ?", choix: ["« échange ! »", "« il a échangé »", "« il échange »", "« échangez ! »"], bon: 0,
          pourquoi: "C'est l'{{amr}} pour un homme. Le {{madi}} finit par une {{fatha}} : [[تَبادَلَ]]." },
        { id: "s3k-11", q: "Comment dit-on « ils échangent », eux deux ?", arChoix: true, choix: ["يَتَبادَلانِ", "تَتَبادَلانِ", "تَبادَلَا", "يَتَبادِلانِ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. Avec [[تَـ]], ce serait « elles », elles deux." },
        { id: "s3k-12", q: "Comment dit-on « vous avez échangé », à deux personnes ?", arChoix: true, choix: ["تَبادَلْتُما", "تَبادَلْتُمْ", "تَتَبادَلانِ", "تَبادَلَا"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]], pour deux hommes comme pour deux femmes." }
      ]
    },
    // --- Leçon 12 : livre p. 66 (PDF 68), le verbe تَفَعَّلَ à toutes les personnes
    {
      id: "s3l", titre: "Le verbe [[تَفَعَّلَ]] à toutes les personnes", resume: "Conjuguer « apprendre », un verbe à deux lettres ajoutées",
      pages: [
        { titre: "Un [[تَـ]] ajouté et une lettre redoublée", blocs: [
          { p: "[[تَعَلَّمَ]] « apprendre » a un [[تَـ]] devant et un [[ل]] qui porte une {{shadda}}. Son {{jidhr}} est formé par [[ع ل م]]. Le verbe est donc {{mazid}} de deux lettres, et son {{wazn}} est [[تَفَعَّلَ]]." },
          { ex: [
            ["تَعَلَّمَ", "« il a appris »", "{{madi}}"],
            ["يَتَعَلَّمُ", "« il apprend »", "{{mudari}}"],
            ["تَعَلَّمْ", "« apprends ! »", "{{amr}}"]
          ] },
          { p: "Au {{mudari}}, la lettre du début porte une {{fatha}}. Le [[ل]] garde sa {{shadda}} et sa {{fatha}}." },
          { regle: "Au {{mudari}}, une {{fatha}} sur la lettre du début : [[يَتَعَلَّمُ]].\nLa {{shadda}} reste à toutes les personnes." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|تَفَعَّلَ", "« il » : aucune fin", "[[تَعَلَّمَ]], « il a appris »"],
            ["هِيَ|تَفَعَّلَ*تْ*", "« elle » : fin [[ـتْ]]", "[[تَعَلَّمَتْ]], « elle a appris »"],
            ["أَنْتَ|تَفَعَّلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "[[تَعَلَّمْتَ]], « tu as appris »"],
            ["أَنْتِ|تَفَعَّلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "[[تَعَلَّمْتِ]], « tu as appris »"],
            ["أَنا|تَفَعَّلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "[[تَعَلَّمْتُ]], « j'ai appris »"],
            ["هُما|تَفَعَّلَ*ا*", "« ils », eux deux : fin [[ـا]]", "[[تَعَلَّمَا]], « ils ont appris »"],
            ["هُما|تَفَعَّلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[تَعَلَّمَتا]], « elles ont appris »"],
            ["أَنْتُما|تَفَعَّلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "[[تَعَلَّمْتُما]], « vous avez appris »"],
            ["أَنْتُما|تَفَعَّلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "[[تَعَلَّمْتُما]], « vous avez appris »"],
            ["نَحْنُ|تَفَعَّلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "[[تَعَلَّمْنا]], « nous avons appris »"],
            ["هُمْ|تَفَعَّلُ*وا*", "« ils » : fin [[ـوا]]", "[[تَعَلَّمُوا]], « ils ont appris »"],
            ["هُنَّ|تَفَعَّلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "[[تَعَلَّمْنَ]], « elles ont appris »"],
            ["أَنْتُمْ|تَفَعَّلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "[[تَعَلَّمْتُمْ]], « vous avez appris »"],
            ["أَنْتُنَّ|تَفَعَّلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "[[تَعَلَّمْتُنَّ]], « vous avez appris »"],
            ["نَحْنُ|تَفَعَّلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "[[تَعَلَّمْنا]], « nous avons appris »"]
          ] },
          { p: "Seule la fin change, comme pour [[دَرَسَ]]. La {{shadda}} du [[ل]] reste." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*تَفَعَّلُ", "« il » : [[يَـ]] devant", "[[يَتَعَلَّمُ]], « il apprend »"],
            ["هِيَ|*تَ*تَفَعَّلُ", "« elle » : [[تَـ]] devant", "[[تَتَعَلَّمُ]], « elle apprend »"],
            ["أَنْتَ|*تَ*تَفَعَّلُ", "« tu », à un homme : [[تَـ]] devant", "[[تَتَعَلَّمُ]], « tu apprends »"],
            ["أَنْتِ|*تَ*تَفَعَّل*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "[[تَتَعَلَّمينَ]], « tu apprends »"],
            ["أَنا|*أَ*تَفَعَّلُ", "« je » : [[أَ]] devant", "[[أَتَعَلَّمُ]], « j'apprends »"],
            ["هُما|*يَ*تَفَعَّل*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "[[يَتَعَلَّمانِ]], « ils apprennent »"],
            ["هُما|*تَ*تَفَعَّل*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَتَعَلَّمانِ]], « elles apprennent »"],
            ["أَنْتُما|*تَ*تَفَعَّل*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَتَعَلَّمانِ]], « vous apprenez »"],
            ["أَنْتُما|*تَ*تَفَعَّل*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَتَعَلَّمانِ]], « vous apprenez »"],
            ["نَحْنُ|*نَ*تَفَعَّلُ", "« nous », à deux : [[نَـ]] devant", "[[نَتَعَلَّمُ]], « nous apprenons »"],
            ["هُمْ|*يَ*تَفَعَّل*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "[[يَتَعَلَّمونَ]], « ils apprennent »"],
            ["هُنَّ|*يَ*تَفَعَّلْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[يَتَعَلَّمْنَ]], « elles apprennent »"],
            ["أَنْتُمْ|*تَ*تَفَعَّل*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "[[تَتَعَلَّمونَ]], « vous apprenez »"],
            ["أَنْتُنَّ|*تَ*تَفَعَّلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[تَتَعَلَّمْنَ]], « vous apprenez »"],
            ["نَحْنُ|*نَ*تَفَعَّلُ", "« nous » : [[نَـ]] devant", "[[نَتَعَلَّمُ]], « nous apprenons »"]
          ] },
          { p: "Le [[ل]] garde sa {{fatha}} à toutes les personnes : [[يَتَعَلَّمونَ]]. Avec [[فَعَّلَ]], il prendrait une {{kasra}}, comme dans [[يُدَرِّسُ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَتَعَلَّمُ]]. Il reste [[تَعَلَّمُ]], qui commence par une voyelle. On n'ajoute donc pas de hamza, et on finit par un {{sukun}}." },
          { coeur: true, ex: [
            ["أَنْتَ|تَفَعَّلْ", "« tu », à un homme : {{sukun}} à la fin", "[[تَعَلَّمْ]], « apprends ! »"],
            ["أَنْتِ|تَفَعَّل*ي*", "« tu », à une femme : fin [[ـي]]", "[[تَعَلَّمي]], « apprends ! »"],
            ["أَنْتُما|تَفَعَّل*ا*", "« vous », à deux personnes : fin [[ـا]]", "[[تَعَلَّما]], « apprenez ! »"],
            ["أَنْتُمْ|تَفَعَّل*وا*", "« vous », à des hommes : fin [[ـوا]]", "[[تَعَلَّموا]], « apprenez ! »"],
            ["أَنْتُنَّ|تَفَعَّلْ*نَ*", "« vous », à des femmes : {{sukun}}, puis [[ـنَ]]", "[[تَعَلَّمْنَ]], « apprenez ! »"]
          ] },
          { regle: "L'{{amr}} de ce {{wazn}} ressemble au {{madi}}, avec un {{sukun}} à la fin : [[تَعَلَّمْ]]." }
        ] },
        { titre: "Un autre verbe : [[تَكَلَّمَ]]", blocs: [
          { p: "Tous les verbes de ce {{wazn}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["تَكَلَّمْتُ", "« j'ai parlé »", "{{madi}}"],
            ["يَتَكَلَّمُ", "« il parle »", "{{mudari}}"],
            ["تَكَلَّمْ", "« parle ! »", "{{amr}}"]
          ] },
          { p: "[[تَفَضَّلْ]] « je t'en prie », vu dans le cours, est l'{{amr}} de [[تَفَضَّلَ]]. Ce verbe suit lui aussi ce modèle." }
        ] }
      ],
      questions: [
        { id: "s3l-1", q: "À quelle personne est ce verbe ?", ar: "تَعَلَّمَتا", arChoix: true, choix: ["هُما", "هِيَ", "أَنْتُما", "هُنَّ"], bon: 0,
          pourquoi: "[[ـتا]], c'est la {{ta-tanith}} suivie de l'[[ا]] des deux : « elles ont appris, elles deux »." },
        { id: "s3l-2", q: "À quelle personne est ce verbe ?", ar: "تَتَعَلَّمونَ", arChoix: true, choix: ["أَنْتُمْ", "هُمْ", "أَنْتُما", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[تَـ]] devant et la {{waw-jamaa}} derrière : « vous apprenez », à des hommes. Avec [[يَـ]], ce serait « ils apprennent »." },
        { id: "s3l-3", q: "À quelle personne est ce verbe ?", ar: "تَعَلَّمْتُنَّ", arChoix: true, choix: ["أَنْتُنَّ", "هُنَّ", "أَنْتُمْ", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]] : « vous avez appris », à des femmes." },
        { id: "s3l-4", q: "Comment dit-on « j'apprends » ?", arChoix: true, choix: ["أَتَعَلَّمُ", "أُتَعَلَّمُ", "نَتَعَلَّمُ", "أَتَعَلِّمُ"], bon: 0,
          pourquoi: "La hamza de « je » porte une {{fatha}}. Une {{damma}}, comme dans [[أُرْسِلُ]], ne va qu'avec [[أَفْعَلَ]], [[فَعَّلَ]] et [[فاعَلَ]]." },
        { id: "s3l-5", q: "Comment dit-on « apprends ! » à un homme ?", arChoix: true, choix: ["تَعَلَّمْ", "تَعَلِّمْ", "اِتَعَلَّمْ", "تُعَلِّمْ"], bon: 0,
          pourquoi: "Le mot commence par une voyelle, donc pas de hamza. La {{fatha}} reste sur le [[ل]]." },
        { id: "s3l-6", q: "Comment dit-on « apprenez ! » à deux personnes ?", arChoix: true, choix: ["تَعَلَّما", "تَعَلَّمَا", "تَتَعَلَّمانِ", "تَعَلَّموا"], bon: 0,
          pourquoi: "On part de [[تَتَعَلَّمانِ]] et on enlève le [[تَـ]] et la {{nun-rafa}}. [[تَعَلَّمَا]] veut dire « ils ont appris, eux deux »." },
        { id: "s3l-7", q: "Quel est le {{wazn}} de [[تَعَلَّمَ]] ?", arChoix: true, choix: ["تَفَعَّلَ", "فَعَّلَ", "تَفاعَلَ", "اِفْتَعَلَ"], bon: 0,
          pourquoi: "Le [[تَـ]] du début et la {{shadda}} sur la deuxième lettre donnent [[تَفَعَّلَ]]. Sans le [[تَـ]], ce serait [[فَعَّلَ]]." },
        { id: "s3l-8", q: "Combien de lettres [[تَعَلَّمَ]] ajoute-t-il à son {{jidhr}} ?", choix: ["Deux", "Une", "Trois", "Aucune"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ع ل م]]. Le [[تَـ]] s'y ajoute, et la {{shadda}} compte pour une lettre." },
        { id: "s3l-9", q: "Le [[ل]] de [[يَتَعَلَّمُ]] porte une {{shadda}}, et quelle voyelle ?", choix: ["Une {{fatha}}", "Une {{kasra}}", "Une {{damma}}", "Un {{sukun}}"], bon: 0,
          pourquoi: "Avec [[تَفَعَّلَ]], la {{fatha}} reste au {{mudari}}. Avec [[فَعَّلَ]], elle devient une {{kasra}} : [[يُدَرِّسُ]]." },
        { id: "s3l-10", q: "Que veut dire [[تَعَلَّمْ]], avec un {{sukun}} à la fin ?", choix: ["« apprends ! »", "« il a appris »", "« il apprend »", "« apprenez ! »"], bon: 0,
          pourquoi: "C'est l'{{amr}} pour un homme. Le {{madi}} finit par une {{fatha}} : [[تَعَلَّمَ]]." },
        { id: "s3l-11", q: "Comment dit-on « ils apprennent », eux deux ?", arChoix: true, choix: ["يَتَعَلَّمانِ", "تَتَعَلَّمانِ", "تَعَلَّمَا", "يَتَعَلِّمانِ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. Avec [[تَـ]], ce serait « elles », elles deux." },
        { id: "s3l-12", q: "Comment dit-on « vous avez appris », à deux personnes ?", arChoix: true, choix: ["تَعَلَّمْتُما", "تَعَلَّمْتُمْ", "تَتَعَلَّمانِ", "تَعَلَّمَا"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]], pour deux hommes comme pour deux femmes." }
      ]
    },
    // --- Leçon 13 : livre p. 67 (PDF 69), le verbe اِفْتَعَلَ à toutes les personnes
    {
      id: "s3m", titre: "Le verbe [[اِفْتَعَلَ]] à toutes les personnes", resume: "Conjuguer « attendre », un verbe à deux lettres ajoutées",
      pages: [
        { titre: "Une hamza et un [[ت]] ajoutés", blocs: [
          { p: "[[اِنْتَظَرَ]] « attendre » a cinq lettres. Son {{jidhr}} est formé par [[ن ظ ر]]. La hamza du début et le [[ت]] qui suit le [[ن]] sont ajoutés. Le verbe est donc {{mazid}} de deux lettres, et son {{wazn}} est [[اِفْتَعَلَ]]." },
          { racine: ["u6-31"] },
          { ex: [
            ["اِنْتَظَرَ", "« il a attendu »", "{{madi}}"],
            ["يَنْتَظِرُ", "« il attend »", "{{mudari}}"],
            ["اِنْتَظِرْ", "« attends ! »", "{{amr}}"]
          ] },
          { p: "Au {{mudari}}, la hamza du début disparaît, et la lettre du {{mudari}} prend une {{fatha}}. Avant la dernière lettre, le [[ظ]] prend une {{kasra}}." },
          { regle: "Au {{madi}}, une {{fatha}} sur le [[ظ]].\nAu {{mudari}} et à l'{{amr}}, une {{kasra}}." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|اِفْتَعَلَ", "« il » : aucune fin", "[[اِنْتَظَرَ]], « il a attendu »"],
            ["هِيَ|اِفْتَعَلَ*تْ*", "« elle » : fin [[ـتْ]]", "[[اِنْتَظَرَتْ]], « elle a attendu »"],
            ["أَنْتَ|اِفْتَعَلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "[[اِنْتَظَرْتَ]], « tu as attendu »"],
            ["أَنْتِ|اِفْتَعَلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "[[اِنْتَظَرْتِ]], « tu as attendu »"],
            ["أَنا|اِفْتَعَلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "[[اِنْتَظَرْتُ]], « j'ai attendu »"],
            ["هُما|اِفْتَعَلَ*ا*", "« ils », eux deux : fin [[ـا]]", "[[اِنْتَظَرَا]], « ils ont attendu »"],
            ["هُما|اِفْتَعَلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[اِنْتَظَرَتا]], « elles ont attendu »"],
            ["أَنْتُما|اِفْتَعَلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "[[اِنْتَظَرْتُما]], « vous avez attendu »"],
            ["أَنْتُما|اِفْتَعَلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "[[اِنْتَظَرْتُما]], « vous avez attendu »"],
            ["نَحْنُ|اِفْتَعَلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "[[اِنْتَظَرْنا]], « nous avons attendu »"],
            ["هُمْ|اِفْتَعَلُ*وا*", "« ils » : fin [[ـوا]]", "[[اِنْتَظَرُوا]], « ils ont attendu »"],
            ["هُنَّ|اِفْتَعَلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "[[اِنْتَظَرْنَ]], « elles ont attendu »"],
            ["أَنْتُمْ|اِفْتَعَلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "[[اِنْتَظَرْتُمْ]], « vous avez attendu »"],
            ["أَنْتُنَّ|اِفْتَعَلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "[[اِنْتَظَرْتُنَّ]], « vous avez attendu »"],
            ["نَحْنُ|اِفْتَعَلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "[[اِنْتَظَرْنا]], « nous avons attendu »"]
          ] },
          { p: "Seule la fin change, comme pour [[دَرَسَ]]. La hamza du début reste à toutes les personnes." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*فْتَعِلُ", "« il » : [[يَـ]] devant", "[[يَنْتَظِرُ]], « il attend »"],
            ["هِيَ|*تَ*فْتَعِلُ", "« elle » : [[تَـ]] devant", "[[تَنْتَظِرُ]], « elle attend »"],
            ["أَنْتَ|*تَ*فْتَعِلُ", "« tu », à un homme : [[تَـ]] devant", "[[تَنْتَظِرُ]], « tu attends »"],
            ["أَنْتِ|*تَ*فْتَعِل*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "[[تَنْتَظِرينَ]], « tu attends »"],
            ["أَنا|*أَ*فْتَعِلُ", "« je » : [[أَ]] devant", "[[أَنْتَظِرُ]], « j'attends »"],
            ["هُما|*يَ*فْتَعِل*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "[[يَنْتَظِرانِ]], « ils attendent »"],
            ["هُما|*تَ*فْتَعِل*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَنْتَظِرانِ]], « elles attendent »"],
            ["أَنْتُما|*تَ*فْتَعِل*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَنْتَظِرانِ]], « vous attendez »"],
            ["أَنْتُما|*تَ*فْتَعِل*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَنْتَظِرانِ]], « vous attendez »"],
            ["نَحْنُ|*نَ*فْتَعِلُ", "« nous », à deux : [[نَـ]] devant", "[[نَنْتَظِرُ]], « nous attendons »"],
            ["هُمْ|*يَ*فْتَعِل*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "[[يَنْتَظِرونَ]], « ils attendent »"],
            ["هُنَّ|*يَ*فْتَعِلْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[يَنْتَظِرْنَ]], « elles attendent »"],
            ["أَنْتُمْ|*تَ*فْتَعِل*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "[[تَنْتَظِرونَ]], « vous attendez »"],
            ["أَنْتُنَّ|*تَ*فْتَعِلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[تَنْتَظِرْنَ]], « vous attendez »"],
            ["نَحْنُ|*نَ*فْتَعِلُ", "« nous » : [[نَـ]] devant", "[[نَنْتَظِرُ]], « nous attendons »"]
          ] },
          { p: "La {{kasra}} reste sous le [[ظ]] à toutes les personnes : [[يَنْتَظِرونَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَنْتَظِرُ]]. Il reste [[نْتَظِرُ]], qui commence par un {{sukun}}. On ajoute donc une hamza avec une {{kasra}}, [[اِ]], et on finit par un {{sukun}}." },
          { coeur: true, ex: [
            ["أَنْتَ|*اِ*فْتَعِلْ", "« tu », à un homme : [[اِ]] devant, {{sukun}} à la fin", "[[اِنْتَظِرْ]], « attends ! »"],
            ["أَنْتِ|*اِ*فْتَعِل*ي*", "« tu », à une femme : [[اِ]] devant, fin [[ـي]]", "[[اِنْتَظِري]], « attends ! »"],
            ["أَنْتُما|*اِ*فْتَعِل*ا*", "« vous », à deux personnes : [[اِ]] devant, fin [[ـا]]", "[[اِنْتَظِرا]], « attendez ! »"],
            ["أَنْتُمْ|*اِ*فْتَعِل*وا*", "« vous », à des hommes : [[اِ]] devant, fin [[ـوا]]", "[[اِنْتَظِروا]], « attendez ! »"],
            ["أَنْتُنَّ|*اِ*فْتَعِلْ*نَ*", "« vous », à des femmes : [[اِ]] devant, {{sukun}}, puis [[ـنَ]]", "[[اِنْتَظِرْنَ]], « attendez ! »"]
          ] },
          { regle: "L'{{amr}} de ce {{wazn}} commence par [[اِ]] : [[اِنْتَظِرْ]]." }
        ] },
        { titre: "Un autre verbe : [[اِشْتَغَلَ]]", blocs: [
          { p: "Tous les verbes de ce {{wazn}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["اِشْتَغَلْتُ", "« j'ai travaillé »", "{{madi}}"],
            ["يَشْتَغِلُ", "« il travaille »", "{{mudari}}"],
            ["اِشْتَغِلْ", "« travaille ! »", "{{amr}}"]
          ] },
          { p: "[[اِشْتَغَلَ]] vient de [[ش غ ل]]. Le [[ت]] ajouté se place après la première lettre du {{jidhr}}, ici le [[ش]]." }
        ] }
      ],
      questions: [
        { id: "s3m-1", q: "À quelle personne est ce verbe ?", ar: "اِنْتَظَرَتا", arChoix: true, choix: ["هُما", "هِيَ", "أَنْتُما", "هُنَّ"], bon: 0,
          pourquoi: "[[ـتا]], c'est la {{ta-tanith}} suivie de l'[[ا]] des deux : « elles ont attendu, elles deux »." },
        { id: "s3m-2", q: "À quelle personne est ce verbe ?", ar: "تَنْتَظِرونَ", arChoix: true, choix: ["أَنْتُمْ", "هُمْ", "أَنْتُما", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[تَـ]] devant et la {{waw-jamaa}} derrière : « vous attendez », à des hommes. Avec [[يَـ]], ce serait « ils attendent »." },
        { id: "s3m-3", q: "À quelle personne est ce verbe ?", ar: "اِنْتَظَرْتُنَّ", arChoix: true, choix: ["أَنْتُنَّ", "هُنَّ", "أَنْتُمْ", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]] : « vous avez attendu », à des femmes." },
        { id: "s3m-4", q: "Comment dit-on « j'attends » ?", arChoix: true, choix: ["أَنْتَظِرُ", "أُنْتَظِرُ", "نَنْتَظِرُ", "أَنْتَظَرُ"], bon: 0,
          pourquoi: "La hamza de « je » porte une {{fatha}}. Une {{damma}}, comme dans [[أُرْسِلُ]], ne va qu'avec [[أَفْعَلَ]], [[فَعَّلَ]] et [[فاعَلَ]]." },
        { id: "s3m-5", q: "Comment dit-on « attends ! » à un homme ?", arChoix: true, choix: ["اِنْتَظِرْ", "اِنْتَظَرْ", "تَنْتَظِرْ", "أَنْتَظِرْ"], bon: 0,
          pourquoi: "Sans [[تَـ]], le mot commence par un {{sukun}}, on ajoute [[اِ]]. La {{kasra}} du {{mudari}} reste sous le [[ظ]]." },
        { id: "s3m-6", q: "Comment dit-on « attendez ! » à deux personnes ?", arChoix: true, choix: ["اِنْتَظِرا", "اِنْتَظَرَا", "تَنْتَظِرانِ", "اِنْتَظِروا"], bon: 0,
          pourquoi: "On part de [[تَنْتَظِرانِ]] et on enlève le [[تَـ]] et la {{nun-rafa}}. [[اِنْتَظَرَا]] veut dire « ils ont attendu, eux deux »." },
        { id: "s3m-7", q: "Quel est le {{wazn}} de [[اِنْتَظَرَ]] ?", arChoix: true, choix: ["اِفْتَعَلَ", "اِنْفَعَلَ", "تَفاعَلَ", "اِسْتَفْعَلَ"], bon: 0,
          pourquoi: "La hamza du début et le [[ت]] après la première lettre donnent [[اِفْتَعَلَ]]." },
        { id: "s3m-8", q: "Combien de lettres [[اِنْتَظَرَ]] ajoute-t-il à son {{jidhr}} ?", choix: ["Deux", "Une", "Trois", "Aucune"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ن ظ ر]]. La hamza et le [[ت]] s'y ajoutent." },
        { id: "s3m-9", q: "Dans [[اِنْتَظَرَ]], quelle lettre s'ajoute après la première lettre du {{jidhr}} ?", arChoix: true, choix: ["ت", "ن", "ظ", "ر"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ن ظ ر]]. Le [[ت]] se glisse après le [[ن]], et la hamza se place devant." },
        { id: "s3m-10", q: "Que devient la hamza de [[اِنْتَظَرَ]] au {{mudari}} ?", choix: ["Elle disparaît", "Elle reste", "Elle prend une {{damma}}", "Elle devient un [[ت]]"], bon: 0,
          pourquoi: "Dans [[يَنْتَظِرُ]], la lettre du {{mudari}} prend sa place, avec une {{fatha}}." },
        { id: "s3m-11", q: "Comment dit-on « ils attendent », eux deux ?", arChoix: true, choix: ["يَنْتَظِرانِ", "تَنْتَظِرانِ", "اِنْتَظَرَا", "يَنْتَظَرانِ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. Avec [[تَـ]], ce serait « elles », elles deux." },
        { id: "s3m-12", q: "Comment dit-on « vous avez attendu », à deux personnes ?", arChoix: true, choix: ["اِنْتَظَرْتُما", "اِنْتَظَرْتُمْ", "تَنْتَظِرانِ", "اِنْتَظَرَا"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]], pour deux hommes comme pour deux femmes." }
      ]
    },
    // --- Leçon 14 : livre p. 68 (PDF 70), le verbe اِنْفَعَلَ à toutes les personnes
    {
      id: "s3n", titre: "Le verbe [[اِنْفَعَلَ]] à toutes les personnes", resume: "Conjuguer « partir », un verbe à deux lettres ajoutées",
      pages: [
        { titre: "Une hamza et un [[ن]] ajoutés", blocs: [
          { p: "[[اِنْطَلَقَ]] « partir » a cinq lettres. Son {{jidhr}} est formé par [[ط ل ق]]. La hamza et le [[ن]] du début sont ajoutés. Le verbe est donc {{mazid}} de deux lettres, et son {{wazn}} est [[اِنْفَعَلَ]]." },
          { ex: [
            ["اِنْطَلَقَ", "« il est parti »", "{{madi}}"],
            ["يَنْطَلِقُ", "« il part »", "{{mudari}}"],
            ["اِنْطَلِقْ", "« pars ! »", "{{amr}}"]
          ] },
          { p: "Il se conjugue comme [[اِنْتَظَرَ]] : au {{mudari}}, la hamza disparaît, la lettre du début prend une {{fatha}}, et le [[ل]] prend une {{kasra}}." },
          { regle: "Au {{madi}}, une {{fatha}} sur le [[ل]].\nAu {{mudari}} et à l'{{amr}}, une {{kasra}}." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|اِنْفَعَلَ", "« il » : aucune fin", "[[اِنْطَلَقَ]], « il est parti »"],
            ["هِيَ|اِنْفَعَلَ*تْ*", "« elle » : fin [[ـتْ]]", "[[اِنْطَلَقَتْ]], « elle est partie »"],
            ["أَنْتَ|اِنْفَعَلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "[[اِنْطَلَقْتَ]], « tu es parti »"],
            ["أَنْتِ|اِنْفَعَلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "[[اِنْطَلَقْتِ]], « tu es partie »"],
            ["أَنا|اِنْفَعَلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "[[اِنْطَلَقْتُ]], « je suis parti »"],
            ["هُما|اِنْفَعَلَ*ا*", "« ils », eux deux : fin [[ـا]]", "[[اِنْطَلَقَا]], « ils sont partis »"],
            ["هُما|اِنْفَعَلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[اِنْطَلَقَتا]], « elles sont parties »"],
            ["أَنْتُما|اِنْفَعَلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "[[اِنْطَلَقْتُما]], « vous êtes partis »"],
            ["أَنْتُما|اِنْفَعَلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "[[اِنْطَلَقْتُما]], « vous êtes parties »"],
            ["نَحْنُ|اِنْفَعَلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "[[اِنْطَلَقْنا]], « nous sommes partis »"],
            ["هُمْ|اِنْفَعَلُ*وا*", "« ils » : fin [[ـوا]]", "[[اِنْطَلَقُوا]], « ils sont partis »"],
            ["هُنَّ|اِنْفَعَلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "[[اِنْطَلَقْنَ]], « elles sont parties »"],
            ["أَنْتُمْ|اِنْفَعَلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "[[اِنْطَلَقْتُمْ]], « vous êtes partis »"],
            ["أَنْتُنَّ|اِنْفَعَلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "[[اِنْطَلَقْتُنَّ]], « vous êtes parties »"],
            ["نَحْنُ|اِنْفَعَلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "[[اِنْطَلَقْنا]], « nous sommes partis »"]
          ] },
          { p: "Seule la fin change, comme pour [[دَرَسَ]]. La hamza du début reste à toutes les personnes." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*نْفَعِلُ", "« il » : [[يَـ]] devant", "[[يَنْطَلِقُ]], « il part »"],
            ["هِيَ|*تَ*نْفَعِلُ", "« elle » : [[تَـ]] devant", "[[تَنْطَلِقُ]], « elle part »"],
            ["أَنْتَ|*تَ*نْفَعِلُ", "« tu », à un homme : [[تَـ]] devant", "[[تَنْطَلِقُ]], « tu pars »"],
            ["أَنْتِ|*تَ*نْفَعِل*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "[[تَنْطَلِقينَ]], « tu pars »"],
            ["أَنا|*أَ*نْفَعِلُ", "« je » : [[أَ]] devant", "[[أَنْطَلِقُ]], « je pars »"],
            ["هُما|*يَ*نْفَعِل*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "[[يَنْطَلِقانِ]], « ils partent »"],
            ["هُما|*تَ*نْفَعِل*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَنْطَلِقانِ]], « elles partent »"],
            ["أَنْتُما|*تَ*نْفَعِل*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَنْطَلِقانِ]], « vous partez »"],
            ["أَنْتُما|*تَ*نْفَعِل*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَنْطَلِقانِ]], « vous partez »"],
            ["نَحْنُ|*نَ*نْفَعِلُ", "« nous », à deux : [[نَـ]] devant", "[[نَنْطَلِقُ]], « nous partons »"],
            ["هُمْ|*يَ*نْفَعِل*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "[[يَنْطَلِقونَ]], « ils partent »"],
            ["هُنَّ|*يَ*نْفَعِلْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[يَنْطَلِقْنَ]], « elles partent »"],
            ["أَنْتُمْ|*تَ*نْفَعِل*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "[[تَنْطَلِقونَ]], « vous partez »"],
            ["أَنْتُنَّ|*تَ*نْفَعِلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[تَنْطَلِقْنَ]], « vous partez »"],
            ["نَحْنُ|*نَ*نْفَعِلُ", "« nous » : [[نَـ]] devant", "[[نَنْطَلِقُ]], « nous partons »"]
          ] },
          { p: "La {{kasra}} reste sous le [[ل]] à toutes les personnes. Avec [[هُمْ]] et [[أَنْتُمْ]], le verbe finit par la {{nun-rafa}} : [[يَنْطَلِقونَ]], [[تَنْطَلِقونَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَنْطَلِقُ]]. Il reste [[نْطَلِقُ]], qui commence par un {{sukun}}. On ajoute donc [[اِ]], et on finit par un {{sukun}}." },
          { coeur: true, ex: [
            ["أَنْتَ|*اِ*نْفَعِلْ", "« tu », à un homme : [[اِ]] devant, {{sukun}} à la fin", "[[اِنْطَلِقْ]], « pars ! »"],
            ["أَنْتِ|*اِ*نْفَعِل*ي*", "« tu », à une femme : [[اِ]] devant, fin [[ـي]]", "[[اِنْطَلِقي]], « pars ! »"],
            ["أَنْتُما|*اِ*نْفَعِل*ا*", "« vous », à deux personnes : [[اِ]] devant, fin [[ـا]]", "[[اِنْطَلِقا]], « partez ! »"],
            ["أَنْتُمْ|*اِ*نْفَعِل*وا*", "« vous », à des hommes : [[اِ]] devant, fin [[ـوا]]", "[[اِنْطَلِقوا]], « partez ! »"],
            ["أَنْتُنَّ|*اِ*نْفَعِلْ*نَ*", "« vous », à des femmes : [[اِ]] devant, {{sukun}}, puis [[ـنَ]]", "[[اِنْطَلِقْنَ]], « partez ! »"]
          ] },
          { regle: "L'{{amr}} de ce {{wazn}} commence par [[اِ]] : [[اِنْطَلِقْ]]." }
        ] },
        { titre: "Un autre verbe : [[اِنْصَرَفَ]]", blocs: [
          { p: "Tous les verbes de ce {{wazn}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["اِنْصَرَفْتُ", "« je suis parti »", "{{madi}}"],
            ["يَنْصَرِفُ", "« il s'en va »", "{{mudari}}"],
            ["اِنْصَرِفْ", "« va-t'en ! »", "{{amr}}"]
          ] },
          { p: "Dans [[اِنْتَظَرَ]], le [[ن]] fait partie du {{jidhr}}, formé par [[ن ظ ر]]. La lettre ajoutée est le [[ت]], et le {{wazn}} est donc [[اِفْتَعَلَ]]." }
        ] }
      ],
      questions: [
        { id: "s3n-1", q: "À quelle personne est ce verbe ?", ar: "اِنْطَلَقَتا", arChoix: true, choix: ["هُما", "هِيَ", "أَنْتُما", "هُنَّ"], bon: 0,
          pourquoi: "[[ـتا]], c'est la {{ta-tanith}} suivie de l'[[ا]] des deux : « elles sont parties, elles deux »." },
        { id: "s3n-2", q: "À quelle personne est ce verbe ?", ar: "تَنْطَلِقونَ", arChoix: true, choix: ["أَنْتُمْ", "هُمْ", "أَنْتُما", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[تَـ]] devant et la {{waw-jamaa}} derrière : « vous partez », à des hommes. Avec [[يَـ]], ce serait « ils partent »." },
        { id: "s3n-3", q: "À quelle personne est ce verbe ?", ar: "اِنْطَلَقْتُنَّ", arChoix: true, choix: ["أَنْتُنَّ", "هُنَّ", "أَنْتُمْ", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]] : « vous êtes parties », à des femmes." },
        { id: "s3n-4", q: "Comment dit-on « je pars » ?", arChoix: true, choix: ["أَنْطَلِقُ", "أُنْطَلِقُ", "نَنْطَلِقُ", "أَنْطَلَقُ"], bon: 0,
          pourquoi: "La hamza de « je » porte une {{fatha}}. Une {{damma}}, comme dans [[أُرْسِلُ]], ne va qu'avec [[أَفْعَلَ]], [[فَعَّلَ]] et [[فاعَلَ]]." },
        { id: "s3n-5", q: "Comment dit-on « pars ! » à un homme ?", arChoix: true, choix: ["اِنْطَلِقْ", "اِنْطَلَقْ", "تَنْطَلِقْ", "أَنْطَلِقْ"], bon: 0,
          pourquoi: "Sans [[تَـ]], le mot commence par un {{sukun}}, on ajoute [[اِ]]. La {{kasra}} du {{mudari}} reste sous le [[ل]]." },
        { id: "s3n-6", q: "Comment dit-on « partez ! » à deux personnes ?", arChoix: true, choix: ["اِنْطَلِقا", "اِنْطَلَقَا", "تَنْطَلِقانِ", "اِنْطَلِقوا"], bon: 0,
          pourquoi: "On part de [[تَنْطَلِقانِ]] et on enlève le [[تَـ]] et la {{nun-rafa}}. [[اِنْطَلَقَا]] veut dire « ils sont partis, eux deux »." },
        { id: "s3n-7", q: "Quel est le {{wazn}} de [[اِنْطَلَقَ]] ?", arChoix: true, choix: ["اِنْفَعَلَ", "اِفْتَعَلَ", "اِسْتَفْعَلَ", "تَفاعَلَ"], bon: 0,
          pourquoi: "La hamza et le [[ن]] placés devant le {{jidhr}} donnent [[اِنْفَعَلَ]]." },
        { id: "s3n-8", q: "Combien de lettres [[اِنْطَلَقَ]] ajoute-t-il à son {{jidhr}} ?", choix: ["Deux", "Une", "Trois", "Aucune"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ط ل ق]]. La hamza et le [[ن]] s'y ajoutent." },
        { id: "s3n-9", q: "Quel est le {{wazn}} de [[اِنْتَظَرَ]] ?", arChoix: true, choix: ["اِفْتَعَلَ", "اِنْفَعَلَ", "تَفاعَلَ", "اِسْتَفْعَلَ"], bon: 0,
          pourquoi: "Le [[ن]] de [[اِنْتَظَرَ]] fait partie du {{jidhr}}, formé par [[ن ظ ر]]. La lettre ajoutée après lui est le [[ت]], d'où [[اِفْتَعَلَ]]." },
        { id: "s3n-10", q: "Comment dit-on « ils partent » ?", arChoix: true, choix: ["يَنْطَلِقونَ", "يَنْطَلِقوا", "يَنْطَلَقونَ", "اِنْطَلَقوا"], bon: 0,
          pourquoi: "Au {{mudari}}, la {{waw-jamaa}} est suivie de la {{nun-rafa}} : [[يَنْطَلِقونَ]]. [[اِنْطَلَقوا]] veut dire « ils sont partis »." },
        { id: "s3n-11", q: "Comment dit-on « ils partent », eux deux ?", arChoix: true, choix: ["يَنْطَلِقانِ", "تَنْطَلِقانِ", "اِنْطَلَقَا", "يَنْطَلَقانِ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. Avec [[تَـ]], ce serait « elles », elles deux." },
        { id: "s3n-12", q: "Comment dit-on « vous êtes partis », à deux personnes ?", arChoix: true, choix: ["اِنْطَلَقْتُما", "اِنْطَلَقْتُمْ", "تَنْطَلِقانِ", "اِنْطَلَقَا"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]], pour deux hommes comme pour deux femmes." }
      ]
    },
    // --- Leçon 15 : livre p. 69 (PDF 71), le verbe اِفْعَلَّ à toutes les personnes
    {
      id: "s3o", titre: "Le verbe [[اِفْعَلَّ]] à toutes les personnes", resume: "Conjuguer « rougir », un verbe de couleur",
      pages: [
        { titre: "Une hamza ajoutée et une lettre doublée", blocs: [
          { p: "[[اِحْمَرَّ]] « rougir » a une hamza devant et un [[ر]] doublé à la fin. Son {{jidhr}} est formé par [[ح م ر]], comme [[أَحْمَر]] « rouge ». Le verbe est donc {{mazid}} de deux lettres, et son {{wazn}} est [[اِفْعَلَّ]]." },
          { ex: [
            ["اِحْمَرَّ", "« il a rougi »", "{{madi}}"],
            ["يَحْمَرُّ", "« il rougit »", "{{mudari}}"],
            ["اِحْمَرَّ", "« rougis ! »", "{{amr}}"]
          ] },
          { p: "Ce {{wazn}} sert pour les couleurs. Au {{mudari}}, la hamza disparaît et la lettre du début prend une {{fatha}} : [[يَحْمَرُّ]]." },
          { regle: "Quand le [[ر]] devrait porter un {{sukun}}, le [[رّ]] se défait : [[اِحْمَرَرْتُ]].\nSinon, il reste doublé : [[اِحْمَرَّتْ]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|اِفْعَلَّ", "« il » : aucune fin", "[[اِحْمَرَّ]], « il a rougi »"],
            ["هِيَ|اِفْعَلَّ*تْ*", "« elle » : fin [[ـتْ]]", "[[اِحْمَرَّتْ]], « elle a rougi »"],
            ["أَنْتَ|اِفْعَلَلْ*تَ*", "« tu », à un homme : fin [[ـلَلْتَ]]", "[[اِحْمَرَرْتَ]], « tu as rougi »"],
            ["أَنْتِ|اِفْعَلَلْ*تِ*", "« tu », à une femme : fin [[ـلَلْتِ]]", "[[اِحْمَرَرْتِ]], « tu as rougi »"],
            ["أَنا|اِفْعَلَلْ*تُ*", "« je » : fin [[ـلَلْتُ]]", "[[اِحْمَرَرْتُ]], « j'ai rougi »"],
            ["هُما|اِفْعَلَّ*ا*", "« ils », eux deux : fin [[ـا]]", "[[اِحْمَرَّا]], « ils ont rougi »"],
            ["هُما|اِفْعَلَّ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[اِحْمَرَّتا]], « elles ont rougi »"],
            ["أَنْتُما|اِفْعَلَلْ*تُما*", "« vous », deux hommes : fin [[ـلَلْتُما]]", "[[اِحْمَرَرْتُما]], « vous avez rougi »"],
            ["أَنْتُما|اِفْعَلَلْ*تُما*", "« vous », deux femmes : fin [[ـلَلْتُما]]", "[[اِحْمَرَرْتُما]], « vous avez rougi »"],
            ["نَحْنُ|اِفْعَلَلْ*نا*", "« nous », à deux : fin [[ـلَلْنا]]", "[[اِحْمَرَرْنا]], « nous avons rougi »"],
            ["هُمْ|اِفْعَلُّ*وا*", "« ils » : fin [[ـوا]]", "[[اِحْمَرُّوا]], « ils ont rougi »"],
            ["هُنَّ|اِفْعَلَلْ*نَ*", "« elles » : fin [[ـلَلْنَ]]", "[[اِحْمَرَرْنَ]], « elles ont rougi »"],
            ["أَنْتُمْ|اِفْعَلَلْ*تُمْ*", "« vous », des hommes : fin [[ـلَلْتُمْ]]", "[[اِحْمَرَرْتُمْ]], « vous avez rougi »"],
            ["أَنْتُنَّ|اِفْعَلَلْ*تُنَّ*", "« vous », des femmes : fin [[ـلَلْتُنَّ]]", "[[اِحْمَرَرْتُنَّ]], « vous avez rougi »"],
            ["نَحْنُ|اِفْعَلَلْ*نا*", "« nous » : fin [[ـلَلْنا]]", "[[اِحْمَرَرْنا]], « nous avons rougi »"]
          ] },
          { p: "Avec [[ـتَ]], [[ـنا]] ou [[ـنَ]], le [[ر]] se défait. Avec [[ـتْ]], [[ـا]] ou [[ـوا]], il reste doublé." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*فْعَلُّ", "« il » : [[يَـ]] devant", "[[يَحْمَرُّ]], « il rougit »"],
            ["هِيَ|*تَ*فْعَلُّ", "« elle » : [[تَـ]] devant", "[[تَحْمَرُّ]], « elle rougit »"],
            ["أَنْتَ|*تَ*فْعَلُّ", "« tu », à un homme : [[تَـ]] devant", "[[تَحْمَرُّ]], « tu rougis »"],
            ["أَنْتِ|*تَ*فْعَلّ*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "[[تَحْمَرّينَ]], « tu rougis »"],
            ["أَنا|*أَ*فْعَلُّ", "« je » : [[أَ]] devant", "[[أَحْمَرُّ]], « je rougis »"],
            ["هُما|*يَ*فْعَلّ*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "[[يَحْمَرّانِ]], « ils rougissent »"],
            ["هُما|*تَ*فْعَلّ*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَحْمَرّانِ]], « elles rougissent »"],
            ["أَنْتُما|*تَ*فْعَلّ*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَحْمَرّانِ]], « vous rougissez »"],
            ["أَنْتُما|*تَ*فْعَلّ*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَحْمَرّانِ]], « vous rougissez »"],
            ["نَحْنُ|*نَ*فْعَلُّ", "« nous », à deux : [[نَـ]] devant", "[[نَحْمَرُّ]], « nous rougissons »"],
            ["هُمْ|*يَ*فْعَلّ*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "[[يَحْمَرّونَ]], « ils rougissent »"],
            ["هُنَّ|*يَ*فْعَلِلْ*نَ*", "« elles » : [[يَـ]] devant, fin [[ـلِلْنَ]]", "[[يَحْمَرِرْنَ]], « elles rougissent »"],
            ["أَنْتُمْ|*تَ*فْعَلّ*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "[[تَحْمَرّونَ]], « vous rougissez »"],
            ["أَنْتُنَّ|*تَ*فْعَلِلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, fin [[ـلِلْنَ]]", "[[تَحْمَرِرْنَ]], « vous rougissez »"],
            ["نَحْنُ|*نَ*فْعَلُّ", "« nous » : [[نَـ]] devant", "[[نَحْمَرُّ]], « nous rougissons »"]
          ] },
          { p: "Le [[ر]] reste doublé partout, sauf devant le {{nun-niswa}} : [[يَحْمَرِرْنَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَحْمَرُّ]]. Il reste [[حْمَرُّ]], qui commence par un {{sukun}}. On ajoute donc [[اِ]]. Le [[رّ]] ne prend pas de {{sukun}}, il garde une {{fatha}}." },
          { coeur: true, ex: [
            ["أَنْتَ|*اِ*فْعَلَّ", "« tu », à un homme : [[اِ]] devant, {{fatha}} sur le [[لّ]]", "[[اِحْمَرَّ]], « rougis ! »"],
            ["أَنْتِ|*اِ*فْعَلّ*ي*", "« tu », à une femme : [[اِ]] devant, fin [[ـي]]", "[[اِحْمَرّي]], « rougis ! »"],
            ["أَنْتُما|*اِ*فْعَلّ*ا*", "« vous », à deux personnes : [[اِ]] devant, fin [[ـا]]", "[[اِحْمَرّا]], « rougissez ! »"],
            ["أَنْتُمْ|*اِ*فْعَلّ*وا*", "« vous », à des hommes : [[اِ]] devant, fin [[ـوا]]", "[[اِحْمَرّوا]], « rougissez ! »"],
            ["أَنْتُنَّ|*اِ*فْعَلِلْ*نَ*", "« vous », à des femmes : [[اِ]] devant, fin [[ـلِلْنَ]]", "[[اِحْمَرِرْنَ]], « rougissez ! »"]
          ] },
          { regle: "L'{{amr}} pour un homme a la même forme que le {{madi}} : [[اِحْمَرَّ]]." }
        ] },
        { titre: "Un autre verbe : [[اِصْفَرَّ]]", blocs: [
          { p: "Tous les verbes de ce {{wazn}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["اِصْفَرَرْتُ", "« j'ai jauni »", "{{madi}}"],
            ["يَصْفَرُّ", "« il jaunit »", "{{mudari}}"],
            ["اِصْفَرَّتْ", "« elle a jauni »", "{{madi}}"]
          ] },
          { p: "[[اِصْفَرَّ]] vient de [[ص ف ر]], comme [[أَصْفَر]] « jaune »." }
        ] }
      ],
      questions: [
        { id: "s3o-1", q: "À quelle personne est ce verbe ?", ar: "اِحْمَرَّتا", arChoix: true, choix: ["هُما", "هِيَ", "أَنْتُما", "هُنَّ"], bon: 0,
          pourquoi: "[[ـتا]], c'est la {{ta-tanith}} suivie de l'[[ا]] des deux : « elles ont rougi, elles deux »." },
        { id: "s3o-2", q: "À quelle personne est ce verbe ?", ar: "تَحْمَرّونَ", arChoix: true, choix: ["أَنْتُمْ", "هُمْ", "أَنْتُما", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[تَـ]] devant et la {{waw-jamaa}} derrière : « vous rougissez », à des hommes. Avec [[يَـ]], ce serait « ils rougissent »." },
        { id: "s3o-3", q: "À quelle personne est ce verbe ?", ar: "اِحْمَرَرْتُنَّ", arChoix: true, choix: ["أَنْتُنَّ", "هُنَّ", "أَنْتُمْ", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]] : « vous avez rougi », à des femmes." },
        { id: "s3o-4", q: "Comment dit-on « je rougis » ?", arChoix: true, choix: ["أَحْمَرُّ", "أُحْمَرُّ", "نَحْمَرُّ", "أَحْمَرِرُ"], bon: 0,
          pourquoi: "La hamza de « je » porte une {{fatha}}. Une {{damma}}, comme dans [[أُرْسِلُ]], ne va qu'avec [[أَفْعَلَ]], [[فَعَّلَ]] et [[فاعَلَ]]." },
        { id: "s3o-5", q: "Comment dit-on « rougis ! » à un homme ?", arChoix: true, choix: ["اِحْمَرَّ", "اِحْمَرْ", "اِحْمَرُّ", "تَحْمَرَّ"], bon: 0,
          pourquoi: "On ajoute [[اِ]], et le [[رّ]] garde une {{fatha}} au lieu du {{sukun}}." },
        { id: "s3o-6", q: "Comment dit-on « rougissez ! » à deux personnes ?", arChoix: true, choix: ["اِحْمَرّا", "اِحْمَرِرا", "تَحْمَرّانِ", "اِحْمَرّوا"], bon: 0,
          pourquoi: "On part de [[تَحْمَرّانِ]] et on enlève le [[تَـ]] et la {{nun-rafa}}. Le [[رّ]] reste doublé, car il ne porte pas de {{sukun}}." },
        { id: "s3o-7", q: "Quel est le {{wazn}} de [[اِحْمَرَّ]] ?", arChoix: true, choix: ["اِفْعَلَّ", "اِفْتَعَلَ", "اِنْفَعَلَ", "فَعَّلَ"], bon: 0,
          pourquoi: "La hamza du début et la dernière lettre doublée donnent [[اِفْعَلَّ]]." },
        { id: "s3o-8", q: "Combien de lettres [[اِحْمَرَّ]] ajoute-t-il à son {{jidhr}} ?", choix: ["Deux", "Une", "Trois", "Aucune"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ح م ر]]. La hamza s'y ajoute, et le [[ر]] est doublé." },
        { id: "s3o-9", q: "Comment dit-on « j'ai rougi » ?", arChoix: true, choix: ["اِحْمَرَرْتُ", "اِحْمَرَّتُ", "اِحْمَرْتُ", "اِحْمَرَّتْ"], bon: 0,
          pourquoi: "Devant [[ـتُ]], le [[ر]] devrait porter un {{sukun}}, alors le [[رّ]] se défait. [[اِحْمَرَّتْ]] veut dire « elle a rougi »." },
        { id: "s3o-10", q: "Le {{wazn}} est [[اِفْعَلَّ]]. À quoi sert-il surtout ?", choix: ["Aux couleurs", "À une demande", "À une action faite l'un envers l'autre", "À une action subie"], bon: 0,
          pourquoi: "[[اِحْمَرَّ]] « rougir » et [[اِصْفَرَّ]] « jaunir » viennent de [[أَحْمَر]] et [[أَصْفَر]]." },
        { id: "s3o-11", q: "Comment dit-on « ils rougissent », eux deux ?", arChoix: true, choix: ["يَحْمَرّانِ", "تَحْمَرّانِ", "اِحْمَرَّا", "يَحْمَرِرانِ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. Avec [[تَـ]], ce serait « elles », elles deux." },
        { id: "s3o-12", q: "Comment dit-on « vous avez rougi », à deux personnes ?", arChoix: true, choix: ["اِحْمَرَرْتُما", "اِحْمَرَرْتُمْ", "تَحْمَرّانِ", "اِحْمَرَّا"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]], pour deux hommes comme pour deux femmes." }
      ]
    },
    // --- Leçon 16 : livre p. 70 (PDF 72), le verbe اِسْتَفْعَلَ à toutes les personnes
    {
      id: "s3p", titre: "Le verbe [[اِسْتَفْعَلَ]] à toutes les personnes", resume: "Conjuguer « utiliser », un verbe à trois lettres ajoutées",
      pages: [
        { titre: "Trois lettres ajoutées", blocs: [
          { p: "[[اِسْتَخْدَمَ]] « utiliser » a six lettres. Son {{jidhr}} est formé par [[خ د م]]. La hamza, le [[س]] et le [[ت]] du début sont ajoutés. Le verbe est donc {{mazid}} de trois lettres, et son {{wazn}} est [[اِسْتَفْعَلَ]]." },
          { ex: [
            ["اِسْتَخْدَمَ", "« il a utilisé »", "{{madi}}"],
            ["يَسْتَخْدِمُ", "« il utilise »", "{{mudari}}"],
            ["اِسْتَخْدِمْ", "« utilise ! »", "{{amr}}"]
          ] },
          { p: "Au {{mudari}}, la hamza disparaît et la lettre du début prend une {{fatha}}. Avant la dernière lettre, le [[د]] prend une {{kasra}}." },
          { regle: "Au {{madi}}, une {{fatha}} sur le [[د]].\nAu {{mudari}} et à l'{{amr}}, une {{kasra}}." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|اِسْتَفْعَلَ", "« il » : aucune fin", "[[اِسْتَخْدَمَ]], « il a utilisé »"],
            ["هِيَ|اِسْتَفْعَلَ*تْ*", "« elle » : fin [[ـتْ]]", "[[اِسْتَخْدَمَتْ]], « elle a utilisé »"],
            ["أَنْتَ|اِسْتَفْعَلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "[[اِسْتَخْدَمْتَ]], « tu as utilisé »"],
            ["أَنْتِ|اِسْتَفْعَلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "[[اِسْتَخْدَمْتِ]], « tu as utilisé »"],
            ["أَنا|اِسْتَفْعَلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "[[اِسْتَخْدَمْتُ]], « j'ai utilisé »"],
            ["هُما|اِسْتَفْعَلَ*ا*", "« ils », eux deux : fin [[ـا]]", "[[اِسْتَخْدَمَا]], « ils ont utilisé »"],
            ["هُما|اِسْتَفْعَلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "[[اِسْتَخْدَمَتا]], « elles ont utilisé »"],
            ["أَنْتُما|اِسْتَفْعَلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "[[اِسْتَخْدَمْتُما]], « vous avez utilisé »"],
            ["أَنْتُما|اِسْتَفْعَلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "[[اِسْتَخْدَمْتُما]], « vous avez utilisé »"],
            ["نَحْنُ|اِسْتَفْعَلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "[[اِسْتَخْدَمْنا]], « nous avons utilisé »"],
            ["هُمْ|اِسْتَفْعَلُ*وا*", "« ils » : fin [[ـوا]]", "[[اِسْتَخْدَمُوا]], « ils ont utilisé »"],
            ["هُنَّ|اِسْتَفْعَلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "[[اِسْتَخْدَمْنَ]], « elles ont utilisé »"],
            ["أَنْتُمْ|اِسْتَفْعَلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "[[اِسْتَخْدَمْتُمْ]], « vous avez utilisé »"],
            ["أَنْتُنَّ|اِسْتَفْعَلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "[[اِسْتَخْدَمْتُنَّ]], « vous avez utilisé »"],
            ["نَحْنُ|اِسْتَفْعَلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "[[اِسْتَخْدَمْنا]], « nous avons utilisé »"]
          ] },
          { p: "Seule la fin change, comme pour [[دَرَسَ]]. La hamza du début reste à toutes les personnes." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*سْتَفْعِلُ", "« il » : [[يَـ]] devant", "[[يَسْتَخْدِمُ]], « il utilise »"],
            ["هِيَ|*تَ*سْتَفْعِلُ", "« elle » : [[تَـ]] devant", "[[تَسْتَخْدِمُ]], « elle utilise »"],
            ["أَنْتَ|*تَ*سْتَفْعِلُ", "« tu », à un homme : [[تَـ]] devant", "[[تَسْتَخْدِمُ]], « tu utilises »"],
            ["أَنْتِ|*تَ*سْتَفْعِل*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "[[تَسْتَخْدِمينَ]], « tu utilises »"],
            ["أَنا|*أَ*سْتَفْعِلُ", "« je » : [[أَ]] devant", "[[أَسْتَخْدِمُ]], « j'utilise »"],
            ["هُما|*يَ*سْتَفْعِل*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "[[يَسْتَخْدِمانِ]], « ils utilisent »"],
            ["هُما|*تَ*سْتَفْعِل*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَسْتَخْدِمانِ]], « elles utilisent »"],
            ["أَنْتُما|*تَ*سْتَفْعِل*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَسْتَخْدِمانِ]], « vous utilisez »"],
            ["أَنْتُما|*تَ*سْتَفْعِل*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "[[تَسْتَخْدِمانِ]], « vous utilisez »"],
            ["نَحْنُ|*نَ*سْتَفْعِلُ", "« nous », à deux : [[نَـ]] devant", "[[نَسْتَخْدِمُ]], « nous utilisons »"],
            ["هُمْ|*يَ*سْتَفْعِل*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "[[يَسْتَخْدِمونَ]], « ils utilisent »"],
            ["هُنَّ|*يَ*سْتَفْعِلْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[يَسْتَخْدِمْنَ]], « elles utilisent »"],
            ["أَنْتُمْ|*تَ*سْتَفْعِل*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "[[تَسْتَخْدِمونَ]], « vous utilisez »"],
            ["أَنْتُنَّ|*تَ*سْتَفْعِلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "[[تَسْتَخْدِمْنَ]], « vous utilisez »"],
            ["نَحْنُ|*نَ*سْتَفْعِلُ", "« nous » : [[نَـ]] devant", "[[نَسْتَخْدِمُ]], « nous utilisons »"]
          ] },
          { p: "La {{kasra}} reste sous le [[د]] à toutes les personnes : [[يَسْتَخْدِمونَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَسْتَخْدِمُ]]. Il reste [[سْتَخْدِمُ]], qui commence par un {{sukun}}. On ajoute donc [[اِ]], et on finit par un {{sukun}}." },
          { coeur: true, ex: [
            ["أَنْتَ|*اِ*سْتَفْعِلْ", "« tu », à un homme : [[اِ]] devant, {{sukun}} à la fin", "[[اِسْتَخْدِمْ]], « utilise ! »"],
            ["أَنْتِ|*اِ*سْتَفْعِل*ي*", "« tu », à une femme : [[اِ]] devant, fin [[ـي]]", "[[اِسْتَخْدِمي]], « utilise ! »"],
            ["أَنْتُما|*اِ*سْتَفْعِل*ا*", "« vous », à deux personnes : [[اِ]] devant, fin [[ـا]]", "[[اِسْتَخْدِما]], « utilisez ! »"],
            ["أَنْتُمْ|*اِ*سْتَفْعِل*وا*", "« vous », à des hommes : [[اِ]] devant, fin [[ـوا]]", "[[اِسْتَخْدِموا]], « utilisez ! »"],
            ["أَنْتُنَّ|*اِ*سْتَفْعِلْ*نَ*", "« vous », à des femmes : [[اِ]] devant, {{sukun}}, puis [[ـنَ]]", "[[اِسْتَخْدِمْنَ]], « utilisez ! »"]
          ] },
          { regle: "L'{{amr}} de ce {{wazn}} commence par [[اِ]] : [[اِسْتَخْدِمْ]]." }
        ] },
        { titre: "Un autre verbe : [[اِسْتَقْبَلَ]]", blocs: [
          { p: "Tous les verbes de ce {{wazn}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["اِسْتَقْبَلْتُ", "« j'ai accueilli »", "{{madi}}"],
            ["يَسْتَقْبِلُ", "« il accueille »", "{{mudari}}"],
            ["اِسْتَقْبِلْ", "« accueille ! »", "{{amr}}"]
          ] },
          { p: "[[اِسْتَيْقَظَ]] « se réveiller », vu dans le cours, suit ce modèle : [[يَسْتَيْقِظُ]], [[اِسْتَيْقِظْ]]." }
        ] }
      ],
      questions: [
        { id: "s3p-1", q: "À quelle personne est ce verbe ?", ar: "اِسْتَخْدَمَتا", arChoix: true, choix: ["هُما", "هِيَ", "أَنْتُما", "هُنَّ"], bon: 0,
          pourquoi: "[[ـتا]], c'est la {{ta-tanith}} suivie de l'[[ا]] des deux : « elles ont utilisé, elles deux »." },
        { id: "s3p-2", q: "À quelle personne est ce verbe ?", ar: "تَسْتَخْدِمونَ", arChoix: true, choix: ["أَنْتُمْ", "هُمْ", "أَنْتُما", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[تَـ]] devant et la {{waw-jamaa}} derrière : « vous utilisez », à des hommes. Avec [[يَـ]], ce serait « ils utilisent »." },
        { id: "s3p-3", q: "À quelle personne est ce verbe ?", ar: "اِسْتَخْدَمْتُنَّ", arChoix: true, choix: ["أَنْتُنَّ", "هُنَّ", "أَنْتُمْ", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]] : « vous avez utilisé », à des femmes." },
        { id: "s3p-4", q: "Comment dit-on « j'utilise » ?", arChoix: true, choix: ["أَسْتَخْدِمُ", "أُسْتَخْدِمُ", "نَسْتَخْدِمُ", "أَسْتَخْدَمُ"], bon: 0,
          pourquoi: "La hamza de « je » porte une {{fatha}}. Une {{damma}}, comme dans [[أُرْسِلُ]], ne va qu'avec [[أَفْعَلَ]], [[فَعَّلَ]] et [[فاعَلَ]]." },
        { id: "s3p-5", q: "Comment dit-on « utilise ! » à un homme ?", arChoix: true, choix: ["اِسْتَخْدِمْ", "اِسْتَخْدَمْ", "تَسْتَخْدِمْ", "أَسْتَخْدِمْ"], bon: 0,
          pourquoi: "Sans [[تَـ]], le mot commence par un {{sukun}}, on ajoute [[اِ]]. La {{kasra}} du {{mudari}} reste sous le [[د]]." },
        { id: "s3p-6", q: "Comment dit-on « utilisez ! » à deux personnes ?", arChoix: true, choix: ["اِسْتَخْدِما", "اِسْتَخْدَمَا", "تَسْتَخْدِمانِ", "اِسْتَخْدِموا"], bon: 0,
          pourquoi: "On part de [[تَسْتَخْدِمانِ]] et on enlève le [[تَـ]] et la {{nun-rafa}}. [[اِسْتَخْدَمَا]] veut dire « ils ont utilisé, eux deux »." },
        { id: "s3p-7", q: "Quel est le {{wazn}} de [[اِسْتَخْدَمَ]] ?", arChoix: true, choix: ["اِسْتَفْعَلَ", "اِفْتَعَلَ", "تَفاعَلَ", "اِنْفَعَلَ"], bon: 0,
          pourquoi: "La hamza, le [[س]] et le [[ت]] placés devant le {{jidhr}} donnent [[اِسْتَفْعَلَ]]." },
        { id: "s3p-8", q: "Combien de lettres [[اِسْتَخْدَمَ]] ajoute-t-il à son {{jidhr}} ?", choix: ["Trois", "Deux", "Une", "Aucune"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[خ د م]]. La hamza, le [[س]] et le [[ت]] s'y ajoutent." },
        { id: "s3p-9", q: "Dans [[اِسْتَخْدَمَ]], quelles lettres s'ajoutent au {{jidhr}} ?", arChoix: true, choix: ["ا · س · ت", "س · ت · خ", "ا · ت · م", "خ · د · م"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[خ د م]]. Les trois lettres du début, la hamza, le [[س]] et le [[ت]], sont ajoutées." },
        { id: "s3p-10", q: "Le {{wazn}} est [[اِسْتَفْعَلَ]]. Quelle idée donne-t-il souvent ?", choix: ["Une demande", "Une couleur", "Une action faite l'un envers l'autre", "Une action subie"], bon: 0,
          pourquoi: "[[اِسْتَفْعَلَ]] exprime souvent une demande ou une recherche. On apprend toujours le sens de chaque verbe." },
        { id: "s3p-11", q: "Comment dit-on « ils utilisent », eux deux ?", arChoix: true, choix: ["يَسْتَخْدِمانِ", "تَسْتَخْدِمانِ", "اِسْتَخْدَمَا", "يَسْتَخْدَمانِ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. Avec [[تَـ]], ce serait « elles », elles deux." },
        { id: "s3p-12", q: "Comment dit-on « vous avez utilisé », à deux personnes ?", arChoix: true, choix: ["اِسْتَخْدَمْتُما", "اِسْتَخْدَمْتُمْ", "تَسْتَخْدِمانِ", "اِسْتَخْدَمَا"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]], pour deux hommes comme pour deux femmes." }
      ]
    },
    // --- Leçon 17 : livre p. 48 (PDF 50), le verbe مَدَّ à toutes les personnes
    {
      id: "s3q", titre: "Le verbe [[مَدَّ]] à toutes les personnes", resume: "Conjuguer « tendre », un verbe {{mudaaf}}",
      pages: [
        { titre: "Deux [[د]] en une seule lettre", blocs: [
          { p: "[[مَدَّ]] « tendre » vient du {{jidhr}} formé par [[م د د]]. Sa 2e et sa 3e lettre sont la même : il est {{mudaaf}}. Les deux [[د]] s'écrivent une seule fois, avec une {{shadda}}." },
          { ex: [
            ["مَدَّ", "« il a tendu »", "{{madi}}"],
            ["يَمُدُّ", "« il tend »", "{{mudari}}"],
            ["مُدَّ", "« tends ! »", "{{amr}}"]
          ] },
          { p: "Le [[دّ]] reste doublé tant que le second [[د]] porte une voyelle. S'il devait porter un {{sukun}}, les deux [[د]] se séparent. Vous avez vu la même chose avec [[اِحْمَرَّ]]." },
          { p: "Le modèle [[فَعَلَ]] n'a pas de lettre doublée. Les tableaux violets de cette leçon prennent donc [[مَدَّ]] lui-même." },
          { regle: "Le second [[د]] porte une voyelle : [[مَدَّتْ]].\nIl devrait porter un {{sukun}} : le [[دّ]] se défait, [[مَدَدْتُ]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|مَدَّ", "« il » : aucune fin", "« il a tendu »"],
            ["هِيَ|مَدَّ*تْ*", "« elle » : fin [[ـتْ]]", "« elle a tendu »"],
            ["أَنْتَ|مَدَدْ*تَ*", "« tu », à un homme : le [[دّ]] se défait, puis [[ـتَ]]", "« tu as tendu »"],
            ["أَنْتِ|مَدَدْ*تِ*", "« tu », à une femme : le [[دّ]] se défait, puis [[ـتِ]]", "« tu as tendu »"],
            ["أَنا|مَدَدْ*تُ*", "« je » : le [[دّ]] se défait, puis [[ـتُ]]", "« j'ai tendu »"],
            ["هُما|مَدَّ*ا*", "« ils », eux deux : fin [[ـا]]", "« ils ont tendu »"],
            ["هُما|مَدَّ*تا*", "« elles », elles deux : fin [[ـتا]]", "« elles ont tendu »"],
            ["أَنْتُما|مَدَدْ*تُما*", "« vous », deux hommes : le [[دّ]] se défait, puis [[ـتُما]]", "« vous avez tendu »"],
            ["أَنْتُما|مَدَدْ*تُما*", "« vous », deux femmes : le [[دّ]] se défait, puis [[ـتُما]]", "« vous avez tendu »"],
            ["نَحْنُ|مَدَدْ*نا*", "« nous », à deux : le [[دّ]] se défait, puis [[ـنا]]", "« nous avons tendu »"],
            ["هُمْ|مَدُّ*وا*", "« ils » : fin [[ـوا]]", "« ils ont tendu »"],
            ["هُنَّ|مَدَدْ*نَ*", "« elles » : le [[دّ]] se défait, puis [[ـنَ]]", "« elles ont tendu »"],
            ["أَنْتُمْ|مَدَدْ*تُمْ*", "« vous », des hommes : le [[دّ]] se défait, puis [[ـتُمْ]]", "« vous avez tendu »"],
            ["أَنْتُنَّ|مَدَدْ*تُنَّ*", "« vous », des femmes : le [[دّ]] se défait, puis [[ـتُنَّ]]", "« vous avez tendu »"],
            ["نَحْنُ|مَدَدْ*نا*", "« nous » : le [[دّ]] se défait, puis [[ـنا]]", "« nous avons tendu »"]
          ] },
          { p: "Avec [[ـتْ]], [[ـا]] ou [[ـوا]], le [[دّ]] reste doublé. Avec les fins qui commencent par [[ت]] ou [[ن]], le second [[د]] prend un {{sukun}}, et le [[دّ]] se défait." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*مُدُّ", "« il » : [[يَـ]] devant", "« il tend »"],
            ["هِيَ|*تَ*مُدُّ", "« elle » : [[تَـ]] devant", "« elle tend »"],
            ["أَنْتَ|*تَ*مُدُّ", "« tu », à un homme : [[تَـ]] devant", "« tu tends »"],
            ["أَنْتِ|*تَ*مُدّ*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "« tu tends »"],
            ["أَنا|*أَ*مُدُّ", "« je » : [[أَ]] devant", "« je tends »"],
            ["هُما|*يَ*مُدّ*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "« ils tendent »"],
            ["هُما|*تَ*مُدّ*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "« elles tendent »"],
            ["أَنْتُما|*تَ*مُدّ*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous tendez »"],
            ["أَنْتُما|*تَ*مُدّ*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous tendez »"],
            ["نَحْنُ|*نَ*مُدُّ", "« nous », à deux : [[نَـ]] devant", "« nous tendons »"],
            ["هُمْ|*يَ*مُدّ*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "« ils tendent »"],
            ["هُنَّ|*يَ*مْدُدْ*نَ*", "« elles » : [[يَـ]] devant, le [[دّ]] se défait, puis [[ـنَ]]", "« elles tendent »"],
            ["أَنْتُمْ|*تَ*مُدّ*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "« vous tendez »"],
            ["أَنْتُنَّ|*تَ*مْدُدْ*نَ*", "« vous », des femmes : [[تَـ]] devant, le [[دّ]] se défait, puis [[ـنَ]]", "« vous tendez »"],
            ["نَحْنُ|*نَ*مُدُّ", "« nous » : [[نَـ]] devant", "« nous tendons »"]
          ] },
          { p: "Au {{mudari}}, la {{damma}} se place sur le [[م]] : [[يَمُدُّ]]. Le [[دّ]] reste doublé partout, sauf devant la {{nun-niswa}} : [[يَمْدُدْنَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَمُدُّ]]. Il reste [[مُدُّ]], qui commence par une voyelle : on n'ajoute pas de hamza. Le [[دّ]] ne peut pas prendre de {{sukun}}, il prend une {{fatha}}." },
          { coeur: true, ex: [
            ["أَنْتَ|مُدَّ", "« tu », à un homme : {{fatha}} sur le [[دّ]]", "« tends ! », aussi [[اُمْدُدْ]]"],
            ["أَنْتِ|مُدّ*ي*", "« tu », à une femme : fin [[ـي]]", "« tends ! », aussi [[اُمْدُدي]]"],
            ["أَنْتُما|مُدّ*ا*", "« vous », à deux personnes : fin [[ـا]]", "« tendez ! », aussi [[اُمْدُدا]]"],
            ["أَنْتُمْ|مُدّ*وا*", "« vous », à des hommes : fin [[ـوا]]", "« tendez ! », aussi [[اُمْدُدوا]]"],
            ["أَنْتُنَّ|*اُ*مْدُدْ*نَ*", "« vous », à des femmes : [[اُ]] devant, le [[دّ]] se défait, puis [[ـنَ]]", "« tendez ! »"]
          ] },
          { regle: "Pour un homme, l'{{amr}} finit par une {{fatha}} : [[مُدَّ]].\nPour des femmes, le [[دّ]] se défait : [[اُمْدُدْنَ]]." },
          { p: "Les formes notées « aussi » sont plus longues : le [[دّ]] s'y défait partout, et le mot commence par [[اُ]]. Elles sont justes, mais plus rares." }
        ] },
        { titre: "Un autre verbe : [[رَدَّ]]", blocs: [
          { p: "Tous les verbes {{mudaaf}} se conjuguent comme dans le tableau violet." },
          { ex: [
            ["رَدَدْ*تُ*", "« j'ai rendu »", "{{madi}}"],
            ["*يَ*رُدّ*و*نَ", "« ils rendent »", "{{mudari}}"],
            ["رُدَّ", "« rends ! »", "{{amr}}"]
          ] },
          { p: "La voyelle du {{mudari}} dépend du verbe, comme pour [[دَرَسَ]] et [[جَلَسَ]]. [[يَمُدُّ]] et [[يَرُدُّ]] ont une {{damma}}, alors que [[يَفِرُّ]] « il fuit » a une {{kasra}}." }
        ] }
      ],
      questions: [
        { id: "s3q-1", q: "À quelle personne est ce verbe ?", ar: "مَدَدْتُمْ", arChoix: true, choix: ["أَنْتُمْ", "أَنْتُما", "أَنْتُنَّ", "هُمْ"], bon: 0,
          pourquoi: "La fin [[ـتُمْ]] va avec [[أَنْتُمْ]] : « vous avez tendu », à des hommes." },
        { id: "s3q-2", q: "Comment dit-on « j'ai tendu » ?", arChoix: true, choix: ["مَدَدْتُ", "مَدَّتْ", "مَدَدْنا", "مَدَدْتُما"], bon: 0,
          pourquoi: "Devant [[ـتُ]], le second [[د]] devrait porter un {{sukun}}, alors le [[دّ]] se défait. [[مَدَّتْ]] veut dire « elle a tendu »." },
        { id: "s3q-3", q: "Comment dit-on « ils ont tendu » ?", arChoix: true, choix: ["مَدّوا", "مَدَدْنَ", "مَدَدْتُمْ", "يَمُدّونَ"], bon: 0,
          pourquoi: "Avant [[ـوا]], le [[د]] porte une voyelle, donc le [[دّ]] reste doublé. [[يَمُدّونَ]] veut dire « ils tendent »." },
        { id: "s3q-4", q: "À quelle personne est ce verbe ?", ar: "يَمْدُدْنَ", arChoix: true, choix: ["هُنَّ", "هُمْ", "أَنْتُنَّ", "نَحْنُ"], bon: 0,
          pourquoi: "[[يَـ]] devant et la {{nun-niswa}} derrière : « elles tendent ». Devant ce [[ـنَ]], le [[دّ]] se défait." },
        { id: "s3q-5", q: "Comment dit-on « tu tends », à une femme ?", arChoix: true, choix: ["تَمُدّينَ", "يَمُدّونَ", "تَمُدّانِ", "مَدَدْتِ"], bon: 0,
          pourquoi: "[[تَـ]] devant et [[ـينَ]] derrière. Le second [[د]] porte une voyelle, le [[دّ]] reste donc doublé." },
        { id: "s3q-6", q: "Comment dit-on « tends ! » à un homme ?", arChoix: true, choix: ["مُدَّ", "مَدَّ", "تَمُدُّ", "مُدّي"], bon: 0,
          pourquoi: "On enlève le [[تَـ]] de [[تَمُدُّ]]. Le [[دّ]] ne peut pas prendre de {{sukun}}, il prend une {{fatha}}. [[مَدَّ]] veut dire « il a tendu »." },
        { id: "s3q-7", q: "Comment dit-on « tendez ! » à des femmes ?", arChoix: true, choix: ["اُمْدُدْنَ", "مُدّوا", "مَدَدْنَ", "مُدّي"], bon: 0,
          pourquoi: "Devant [[ـنَ]], le [[دّ]] se défait. Le mot commence alors par un {{sukun}}, et on ajoute [[اُ]] devant." },
        { id: "s3q-8", q: "De quelle sorte est le {{jidhr}} de [[مَدَّ]] ?", choix: ["{{mudaaf}}", "{{mahmuz}}", "{{salim}}", "{{mithal}}"], bon: 0,
          pourquoi: "Sa 2e et sa 3e lettre sont la même : [[م د د]]." },
        { id: "s3q-9", q: "Pourquoi écrit-on deux [[د]] dans [[مَدَدْتُ]] ?", choix: ["Le second [[د]] porte un {{sukun}}", "Le verbe est au {{mudari}}", "Le verbe est au féminin", "Le verbe est {{mazid}}"], bon: 0,
          pourquoi: "Devant [[ـتُ]], le second [[د]] porte un {{sukun}}. Les deux [[د]] ne peuvent plus s'écrire ensemble avec une {{shadda}}." },
        { id: "s3q-10", q: "Comment dit-on « ils tendent », eux deux ?", arChoix: true, choix: ["يَمُدّانِ", "تَمُدّانِ", "مَدّا", "يَمُدّونَ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. Avec [[تَـ]], ce serait « elles », elles deux." },
        { id: "s3q-11", q: "Quelle autre forme peut-on entendre pour [[مُدَّ]] « tends ! » ?", arChoix: true, choix: ["اُمْدُدْ", "مَدَدْتَ", "يَمُدُّ", "مُدّوا"], bon: 0,
          pourquoi: "Dans la forme longue, le [[دّ]] se défait, et le mot commence par [[اُ]]. Elle est juste, mais plus rare." },
        { id: "s3q-12", q: "Comment dit-on « il rend » ?", arChoix: true, choix: ["يَرُدُّ", "رَدَّ", "رُدَّ", "يَرُدّونَ"], bon: 0,
          pourquoi: "[[رَدَّ]] se conjugue comme [[مَدَّ]] : [[يَرُدُّ]], comme [[يَمُدُّ]]. [[رُدَّ]] veut dire « rends ! »." }
      ]
    },
    // --- Leçon 18 : livre p. 49 (PDF 51), le verbe أَكَلَ à toutes les personnes
    {
      id: "s3r", titre: "Le verbe [[أَكَلَ]] à toutes les personnes", resume: "Conjuguer « manger », un verbe {{mahmuz}}",
      pages: [
        { titre: "Une hamza en première lettre", blocs: [
          { p: "[[أَكَلَ]] « manger » vient du {{jidhr}} formé par [[ء ك ل]]. Sa première lettre est une hamza : il est {{mahmuz}}." },
          { racine: ["u5-05"] },
          { ex: [
            ["أَكَلَ", "« il a mangé »", "{{madi}}"],
            ["يَأْكُلُ", "« il mange »", "{{mudari}}"],
            ["كُلْ", "« mange ! »", "{{amr}}"]
          ] },
          { p: "Presque tout se conjugue comme [[دَرَسَ]]. Deux formes changent : « je » au {{mudari}}, et l'{{amr}}." },
          { regle: "« je mange » : [[أَ]] et la hamza s'écrivent [[آ]], [[آكُلُ]].\nL'{{amr}} perd sa hamza : [[كُلْ]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { p: "Au {{madi}}, [[أَكَلَ]] suit le modèle de [[دَرَسَ]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|أَكَلَ", "« il » : aucune fin", "« il a mangé »"],
            ["هِيَ|أَكَلَ*تْ*", "« elle » : fin [[ـتْ]]", "« elle a mangé »"],
            ["أَنْتَ|أَكَلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "« tu as mangé »"],
            ["أَنْتِ|أَكَلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "« tu as mangé »"],
            ["أَنا|أَكَلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "« j'ai mangé »"],
            ["هُما|أَكَلَ*ا*", "« ils », eux deux : fin [[ـا]]", "« ils ont mangé »"],
            ["هُما|أَكَلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "« elles ont mangé »"],
            ["أَنْتُما|أَكَلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "« vous avez mangé »"],
            ["أَنْتُما|أَكَلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "« vous avez mangé »"],
            ["نَحْنُ|أَكَلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "« nous avons mangé »"],
            ["هُمْ|أَكَلُ*وا*", "« ils » : fin [[ـوا]]", "« ils ont mangé »"],
            ["هُنَّ|أَكَلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "« elles ont mangé »"],
            ["أَنْتُمْ|أَكَلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "« vous avez mangé »"],
            ["أَنْتُنَّ|أَكَلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "« vous avez mangé »"],
            ["نَحْنُ|أَكَلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "« nous avons mangé »"]
          ] }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*أْكُلُ", "« il » : [[يَـ]] devant", "« il mange »"],
            ["هِيَ|*تَ*أْكُلُ", "« elle » : [[تَـ]] devant", "« elle mange »"],
            ["أَنْتَ|*تَ*أْكُلُ", "« tu », à un homme : [[تَـ]] devant", "« tu manges »"],
            ["أَنْتِ|*تَ*أْكُل*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "« tu manges »"],
            ["أَنا|*آ*كُلُ", "« je » : [[أَ]] devant et la hamza s'écrivent [[آ]]", "« je mange »"],
            ["هُما|*يَ*أْكُل*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "« ils mangent »"],
            ["هُما|*تَ*أْكُل*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "« elles mangent »"],
            ["أَنْتُما|*تَ*أْكُل*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous mangez »"],
            ["أَنْتُما|*تَ*أْكُل*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous mangez »"],
            ["نَحْنُ|*نَ*أْكُلُ", "« nous », à deux : [[نَـ]] devant", "« nous mangeons »"],
            ["هُمْ|*يَ*أْكُل*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "« ils mangent »"],
            ["هُنَّ|*يَ*أْكُلْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "« elles mangent »"],
            ["أَنْتُمْ|*تَ*أْكُل*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "« vous mangez »"],
            ["أَنْتُنَّ|*تَ*أْكُلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "« vous mangez »"],
            ["نَحْنُ|*نَ*أْكُلُ", "« nous » : [[نَـ]] devant", "« nous mangeons »"]
          ] },
          { p: "Seule la ligne de « je » change. La lettre [[أَ]] du {{mudari}} et la hamza du {{jidhr}} s'écrivent ensemble [[آ]], qu'on prononce avec un « a » long. Ailleurs, la hamza garde son {{sukun}} : [[يَأْكُلونَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَأْكُلُ]]. La hamza du {{jidhr}} tombe aussi, et il reste [[كُلْ]]. Le mot commence par une voyelle : on n'ajoute rien." },
          { coeur: true, ex: [
            ["أَنْتَ|كُلْ", "« tu », à un homme : {{sukun}} à la fin", "« mange ! »"],
            ["أَنْتِ|كُل*ي*", "« tu », à une femme : fin [[ـي]]", "« mange ! »"],
            ["أَنْتُما|كُل*ا*", "« vous », à deux personnes : fin [[ـا]]", "« mangez ! »"],
            ["أَنْتُمْ|كُل*وا*", "« vous », à des hommes : fin [[ـوا]]", "« mangez ! »"],
            ["أَنْتُنَّ|كُلْ*نَ*", "« vous », à des femmes : {{sukun}}, puis [[ـنَ]]", "« mangez ! »"]
          ] },
          { regle: "L'{{amr}} de [[أَكَلَ]] est court : [[كُلْ]], [[كُلوا]]." },
          { p: "La recette donnerait [[اُؤْكُلْ]]. Cette forme se trouve dans les livres de {{sarf}}, mais on ne l'emploie presque jamais." }
        ] },
        { titre: "Un autre verbe : [[أَخَذَ]]", blocs: [
          { p: "[[أَخَذَ]] « prendre » suit le même modèle." },
          { ex: [
            ["*آ*خُذُ", "« je prends »", "{{mudari}}"],
            ["*يَ*أْخُذ*و*نَ", "« ils prennent »", "{{mudari}}"],
            ["خُذْ", "« prends ! »", "{{amr}}"]
          ] },
          { p: "Peu de verbes perdent ainsi leur hamza à l'{{amr}}. Les plus courants sont [[أَكَلَ]] et [[أَخَذَ]]." }
        ] }
      ],
      questions: [
        { id: "s3r-1", q: "Comment dit-on « je mange » ?", arChoix: true, choix: ["آكُلُ", "أَكَلْتُ", "نَأْكُلُ", "يَأْكُلُ"], bon: 0,
          pourquoi: "La lettre [[أَ]] du {{mudari}} et la hamza du {{jidhr}} s'écrivent ensemble [[آ]]. [[أَكَلْتُ]] veut dire « j'ai mangé »." },
        { id: "s3r-2", q: "Comment dit-on « mange ! » à un homme ?", arChoix: true, choix: ["كُلْ", "أَكَلَ", "تَأْكُلُ", "كُلي"], bon: 0,
          pourquoi: "La hamza tombe : [[كُلْ]]. [[كُلي]] se dit à une femme." },
        { id: "s3r-3", q: "Comment dit-on « mangez ! » à des hommes ?", arChoix: true, choix: ["كُلوا", "أَكَلوا", "يَأْكُلونَ", "كُلْنَ"], bon: 0,
          pourquoi: "[[ـوا]] derrière [[كُلْ]]. [[أَكَلوا]] veut dire « ils ont mangé »." },
        { id: "s3r-4", q: "À quelle personne est ce verbe ?", ar: "أَكَلْتُنَّ", arChoix: true, choix: ["أَنْتُنَّ", "هُنَّ", "أَنْتُمْ", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]] : « vous avez mangé », à des femmes." },
        { id: "s3r-5", q: "À quelle personne est ce verbe ?", ar: "تَأْكُلينَ", arChoix: true, choix: ["أَنْتِ", "هِيَ", "أَنْتَ", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[تَـ]] devant et [[ـينَ]] derrière : « tu manges », à une femme." },
        { id: "s3r-6", q: "De quelle sorte est le {{jidhr}} de [[أَكَلَ]] ?", choix: ["{{mahmuz}}", "{{mudaaf}}", "{{salim}}", "{{mithal}}"], bon: 0,
          pourquoi: "Sa première lettre est une hamza : [[ء ك ل]]." },
        { id: "s3r-7", q: "Comment dit-on « nous avons mangé » ?", arChoix: true, choix: ["أَكَلْنا", "أَكَلْنَ", "نَأْكُلُ", "أَكَلوا"], bon: 0,
          pourquoi: "Au {{madi}}, [[أَكَلَ]] suit [[دَرَسَ]] : {{sukun}}, puis [[ـنا]]. [[نَأْكُلُ]] veut dire « nous mangeons »." },
        { id: "s3r-8", q: "Que représente le signe [[آ]] dans [[آكُلُ]] ?", choix: ["Deux hamzas réunies", "Une {{shadda}}", "La {{nun-rafa}}", "Un {{sukun}}"], bon: 0,
          pourquoi: "[[أَ]], la lettre du {{mudari}} pour « je », et la hamza du {{jidhr}} s'écrivent ensemble [[آ]]." },
        { id: "s3r-9", q: "Comment dit-on « je prends » ?", arChoix: true, choix: ["آخُذُ", "أَخَذْتُ", "نَأْخُذُ", "خُذْ"], bon: 0,
          pourquoi: "[[أَخَذَ]] suit [[أَكَلَ]] : [[آخُذُ]], comme [[آكُلُ]]. [[أَخَذْتُ]] veut dire « j'ai pris »." },
        { id: "s3r-10", q: "Comment dit-on « prends ! » à un homme ?", arChoix: true, choix: ["خُذْ", "أَخَذَ", "تَأْخُذُ", "خُذي"], bon: 0,
          pourquoi: "Comme dans [[كُلْ]], la hamza tombe : [[خُذْ]]. [[خُذي]] se dit à une femme." },
        { id: "s3r-11", q: "Comment dit-on « ils mangent », eux deux ?", arChoix: true, choix: ["يَأْكُلانِ", "تَأْكُلانِ", "أَكَلا", "كُلا"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. [[أَكَلا]] veut dire « ils ont mangé », eux deux." },
        { id: "s3r-12", q: "Quelle forme de l'{{amr}} ne s'emploie presque jamais ?", arChoix: true, choix: ["اُؤْكُلْ", "كُلْ", "كُلوا", "كُلي"], bon: 0,
          pourquoi: "La recette donnerait [[اُؤْكُلْ]], mais on dit [[كُلْ]]." }
      ]
    },
    // --- Leçon 19 : livre p. 50 (PDF 52), le verbe سَأَلَ à toutes les personnes
    {
      id: "s3s", titre: "Le verbe [[سَأَلَ]] à toutes les personnes", resume: "Conjuguer « demander », un verbe {{mahmuz}}",
      pages: [
        { titre: "Une hamza au milieu", blocs: [
          { p: "[[سَأَلَ]] « demander » vient du {{jidhr}} formé par [[س ء ل]]. Sa 2e lettre est une hamza : il est {{mahmuz}}. Vous l'avez déjà croisé dans [[سَأَلْتُمونيها]], le mot qui réunit les lettres ajoutées." },
          { ex: [
            ["سَأَلَ", "« il a demandé »", "{{madi}}"],
            ["يَسْأَلُ", "« il demande »", "{{mudari}}"],
            ["سَلْ", "« demande ! »", "{{amr}}"]
          ] },
          { p: "Au {{madi}} et au {{mudari}}, il se conjugue comme [[ذَهَبَ]] et [[يَذْهَبُ]]. La hamza garde sa place, et elle reste écrite sur un [[ا]]. Seul l'{{amr}} change." },
          { regle: "Au {{mudari}}, la hamza porte une {{fatha}} : [[يَسْأَلُ]].\nL'{{amr}} perd sa hamza : [[سَلْ]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { p: "Au {{madi}}, [[سَأَلَ]] suit le modèle de [[دَرَسَ]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|سَأَلَ", "« il » : aucune fin", "« il a demandé »"],
            ["هِيَ|سَأَلَ*تْ*", "« elle » : fin [[ـتْ]]", "« elle a demandé »"],
            ["أَنْتَ|سَأَلْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "« tu as demandé »"],
            ["أَنْتِ|سَأَلْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "« tu as demandé »"],
            ["أَنا|سَأَلْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "« j'ai demandé »"],
            ["هُما|سَأَلَ*ا*", "« ils », eux deux : fin [[ـا]]", "« ils ont demandé »"],
            ["هُما|سَأَلَ*تا*", "« elles », elles deux : fin [[ـتا]]", "« elles ont demandé »"],
            ["أَنْتُما|سَأَلْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "« vous avez demandé »"],
            ["أَنْتُما|سَأَلْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "« vous avez demandé »"],
            ["نَحْنُ|سَأَلْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "« nous avons demandé »"],
            ["هُمْ|سَأَلُ*وا*", "« ils » : fin [[ـوا]]", "« ils ont demandé »"],
            ["هُنَّ|سَأَلْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "« elles ont demandé »"],
            ["أَنْتُمْ|سَأَلْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "« vous avez demandé »"],
            ["أَنْتُنَّ|سَأَلْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "« vous avez demandé »"],
            ["نَحْنُ|سَأَلْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "« nous avons demandé »"]
          ] }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { p: "Au {{mudari}}, la hamza porte une {{fatha}}, comme le [[ه]] de [[يَذْهَبُ]]. Le reste suit [[يَدْرُسُ]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|*يَ*سْأَلُ", "« il » : [[يَـ]] devant", "« il demande »"],
            ["هِيَ|*تَ*سْأَلُ", "« elle » : [[تَـ]] devant", "« elle demande »"],
            ["أَنْتَ|*تَ*سْأَلُ", "« tu », à un homme : [[تَـ]] devant", "« tu demandes »"],
            ["أَنْتِ|*تَ*سْأَل*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "« tu demandes »"],
            ["أَنا|*أَ*سْأَلُ", "« je » : [[أَ]] devant", "« je demande »"],
            ["هُما|*يَ*سْأَل*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "« ils demandent »"],
            ["هُما|*تَ*سْأَل*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "« elles demandent »"],
            ["أَنْتُما|*تَ*سْأَل*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous demandez »"],
            ["أَنْتُما|*تَ*سْأَل*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous demandez »"],
            ["نَحْنُ|*نَ*سْأَلُ", "« nous », à deux : [[نَـ]] devant", "« nous demandons »"],
            ["هُمْ|*يَ*سْأَل*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "« ils demandent »"],
            ["هُنَّ|*يَ*سْأَلْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "« elles demandent »"],
            ["أَنْتُمْ|*تَ*سْأَل*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "« vous demandez »"],
            ["أَنْتُنَّ|*تَ*سْأَلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "« vous demandez »"],
            ["نَحْنُ|*نَ*سْأَلُ", "« nous » : [[نَـ]] devant", "« nous demandons »"]
          ] }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَسْأَلُ]]. La hamza tombe aussi, et sa {{fatha}} passe sur le [[س]] : [[سَلْ]]. Le mot commence par une voyelle, on n'ajoute rien." },
          { coeur: true, ex: [
            ["أَنْتَ|سَلْ", "« tu », à un homme : {{sukun}} à la fin", "« demande ! », aussi [[اِسْأَلْ]]"],
            ["أَنْتِ|سَل*ي*", "« tu », à une femme : fin [[ـي]]", "« demande ! », aussi [[اِسْأَلي]]"],
            ["أَنْتُما|سَل*ا*", "« vous », à deux personnes : fin [[ـا]]", "« demandez ! », aussi [[اِسْأَلا]]"],
            ["أَنْتُمْ|سَل*وا*", "« vous », à des hommes : fin [[ـوا]]", "« demandez ! », aussi [[اِسْأَلوا]]"],
            ["أَنْتُنَّ|سَلْ*نَ*", "« vous », à des femmes : {{sukun}}, puis [[ـنَ]]", "« demandez ! », aussi [[اِسْأَلْنَ]]"]
          ] },
          { regle: "Forme courte : [[سَلْ]].\nForme longue, faite avec la recette : [[اِسْأَلْ]]." },
          { p: "Les deux formes sont justes, et on entend souvent les deux. Après [[فَـ]], on emploie surtout la forme longue : [[فَاسْأَلْ]] « alors demande »." }
        ] }
      ],
      questions: [
        { id: "s3s-1", q: "Comment dit-on « il demande » ?", arChoix: true, choix: ["يَسْأَلُ", "يَسْأُلُ", "سَأَلَ", "يَسْأَلونَ"], bon: 0,
          pourquoi: "Au {{mudari}}, la hamza porte une {{fatha}} : [[يَسْأَلُ]]." },
        { id: "s3s-2", q: "Comment dit-on « demande ! » à un homme, avec la forme courte ?", arChoix: true, choix: ["سَلْ", "سَأَلَ", "تَسْأَلُ", "سَلي"], bon: 0,
          pourquoi: "La hamza tombe et sa {{fatha}} passe sur le [[س]] : [[سَلْ]]. [[سَلي]] se dit à une femme." },
        { id: "s3s-3", q: "Quelle est la forme longue de [[سَلْ]] ?", arChoix: true, choix: ["اِسْأَلْ", "اُسْأُلْ", "أَسْأَلُ", "سَأَلَ"], bon: 0,
          pourquoi: "Avec la recette : [[تَسْأَلُ]] sans [[تَـ]], un {{sukun}} à la fin, et [[اِ]] devant." },
        { id: "s3s-4", q: "Comment dit-on « demandez ! » à des hommes ?", arChoix: true, choix: ["سَلوا", "سَأَلوا", "يَسْأَلونَ", "سَلْنَ"], bon: 0,
          pourquoi: "[[ـوا]] derrière [[سَلْ]]. [[سَأَلوا]] veut dire « ils ont demandé »." },
        { id: "s3s-5", q: "À quelle personne est ce verbe ?", ar: "سَأَلْتُما", arChoix: true, choix: ["أَنْتُما", "أَنْتُمْ", "هُما", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]] : « vous avez demandé », à deux personnes." },
        { id: "s3s-6", q: "À quelle personne est ce verbe ?", ar: "يَسْأَلْنَ", arChoix: true, choix: ["هُنَّ", "هُمْ", "نَحْنُ", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[يَـ]] devant et la {{nun-niswa}} derrière : « elles demandent »." },
        { id: "s3s-7", q: "Où est la hamza dans le {{jidhr}} de [[سَأَلَ]] ?", choix: ["À la 2e place", "À la 1re place", "À la 3e place", "Il n'en a pas"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[س ء ل]]. [[أَكَلَ]] a la hamza à la 1re place, [[بَدَأَ]] à la 3e." },
        { id: "s3s-8", q: "Comment dit-on « vous demandez », à des hommes ?", arChoix: true, choix: ["تَسْأَلونَ", "يَسْأَلونَ", "سَأَلْتُمْ", "تَسْأَلْنَ"], bon: 0,
          pourquoi: "[[تَـ]] devant et [[ـونَ]] derrière. [[سَأَلْتُمْ]] veut dire « vous avez demandé »." },
        { id: "s3s-9", q: "Comment dit-on « demande ! » à une femme ?", arChoix: true, choix: ["سَلي", "سَلْ", "سَأَلَتْ", "تَسْأَلينَ"], bon: 0,
          pourquoi: "[[ـي]] derrière [[سَلْ]]. [[تَسْأَلينَ]] veut dire « tu demandes »." },
        { id: "s3s-10", q: "De quelle sorte est le {{jidhr}} de [[سَأَلَ]] ?", choix: ["{{mahmuz}}", "{{mudaaf}}", "{{salim}}", "{{ajwaf}}"], bon: 0,
          pourquoi: "Il contient une hamza, et il reste {{sahih}}." }
      ]
    },
    // --- Leçon 20 : livre p. 51 (PDF 53), le verbe بَدَأَ à toutes les personnes
    {
      id: "s3t", titre: "Le verbe [[بَدَأَ]] à toutes les personnes", resume: "Conjuguer « commencer », un verbe {{mahmuz}}",
      pages: [
        { titre: "Une hamza à la fin", blocs: [
          { p: "[[بَدَأَ]] « commencer » vient du {{jidhr}} formé par [[ب د ء]]. Sa dernière lettre est une hamza : il est {{mahmuz}}." },
          { racine: ["u7-15"] },
          { ex: [
            ["بَدَأَ", "« il a commencé »", "{{madi}}"],
            ["يَبْدَأُ", "« il commence »", "{{mudari}}"],
            ["اِبْدَأْ", "« commence ! »", "{{amr}}"]
          ] },
          { p: "Les voyelles se placent comme pour [[ذَهَبَ]] et [[يَذْهَبُ]]. La nouveauté est l'écriture de la hamza quand une fin vient s'y coller." },
          { regle: "Devant [[و]], la hamza s'écrit [[ؤ]] : [[بَدَؤوا]].\nDevant [[ي]], elle s'écrit [[ئ]] : [[تَبْدَئينَ]].\nSuivie de [[ا]], elle s'écrit [[آ]] : [[بَدَآ]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|بَدَأَ", "« il » : aucune fin", "« il a commencé »"],
            ["هِيَ|بَدَأَ*تْ*", "« elle » : fin [[ـتْ]]", "« elle a commencé »"],
            ["أَنْتَ|بَدَأْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "« tu as commencé »"],
            ["أَنْتِ|بَدَأْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "« tu as commencé »"],
            ["أَنا|بَدَأْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "« j'ai commencé »"],
            ["هُما|بَدَ*آ*", "« ils », eux deux : fin [[ـا]], [[أَ]] et [[ا]] s'écrivent [[آ]]", "« ils ont commencé »"],
            ["هُما|بَدَأَ*تا*", "« elles », elles deux : fin [[ـتا]]", "« elles ont commencé »"],
            ["أَنْتُما|بَدَأْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "« vous avez commencé »"],
            ["أَنْتُما|بَدَأْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "« vous avez commencé »"],
            ["نَحْنُ|بَدَأْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "« nous avons commencé »"],
            ["هُمْ|بَدَ*ؤوا*", "« ils » : fin [[ـوا]], la hamza s'écrit [[ؤ]]", "« ils ont commencé »"],
            ["هُنَّ|بَدَأْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "« elles ont commencé »"],
            ["أَنْتُمْ|بَدَأْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "« vous avez commencé »"],
            ["أَنْتُنَّ|بَدَأْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "« vous avez commencé »"],
            ["نَحْنُ|بَدَأْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "« nous avons commencé »"]
          ] },
          { p: "Partout ailleurs, la hamza reste écrite sur un [[ا]] : [[بَدَأْتُ]], [[بَدَأَتْ]]. Seuls [[بَدَآ]] et [[بَدَؤوا]] s'écrivent autrement." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*بْدَأُ", "« il » : [[يَـ]] devant", "« il commence »"],
            ["هِيَ|*تَ*بْدَأُ", "« elle » : [[تَـ]] devant", "« elle commence »"],
            ["أَنْتَ|*تَ*بْدَأُ", "« tu », à un homme : [[تَـ]] devant", "« tu commences »"],
            ["أَنْتِ|*تَ*بْدَ*ئي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière, la hamza s'écrit [[ئ]]", "« tu commences »"],
            ["أَنا|*أَ*بْدَأُ", "« je » : [[أَ]] devant", "« je commence »"],
            ["هُما|*يَ*بْدَ*آ*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière, on écrit [[آ]]", "« ils commencent »"],
            ["هُما|*تَ*بْدَ*آ*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière, on écrit [[آ]]", "« elles commencent »"],
            ["أَنْتُما|*تَ*بْدَ*آ*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière, on écrit [[آ]]", "« vous commencez »"],
            ["أَنْتُما|*تَ*بْدَ*آ*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière, on écrit [[آ]]", "« vous commencez »"],
            ["نَحْنُ|*نَ*بْدَأُ", "« nous », à deux : [[نَـ]] devant", "« nous commençons »"],
            ["هُمْ|*يَ*بْدَ*ؤو*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière, la hamza s'écrit [[ؤ]]", "« ils commencent »"],
            ["هُنَّ|*يَ*بْدَأْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "« elles commencent »"],
            ["أَنْتُمْ|*تَ*بْدَ*ؤو*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière, la hamza s'écrit [[ؤ]]", "« vous commencez »"],
            ["أَنْتُنَّ|*تَ*بْدَأْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "« vous commencez »"],
            ["نَحْنُ|*نَ*بْدَأُ", "« nous » : [[نَـ]] devant", "« nous commençons »"]
          ] },
          { p: "Les fins sont celles de [[يَدْرُسُ]]. La hamza prend la forme de la lettre qui la suit : [[ئ]] devant [[ي]], [[ؤ]] devant [[و]], et [[آ]] avec [[ا]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَبْدَأُ]]. Il reste [[بْدَأُ]], qui commence par un {{sukun}} : on ajoute [[اِ]], et la hamza prend un {{sukun}}. Ici, rien ne tombe." },
          { coeur: true, ex: [
            ["أَنْتَ|*اِ*بْدَأْ", "« tu », à un homme : [[اِ]] devant, {{sukun}} à la fin", "« commence ! »"],
            ["أَنْتِ|*اِ*بْدَ*ئي*", "« tu », à une femme : [[اِ]] devant, fin [[ـي]], la hamza s'écrit [[ئ]]", "« commence ! »"],
            ["أَنْتُما|*اِ*بْدَ*آ*", "« vous », à deux personnes : [[اِ]] devant, fin [[ـا]], on écrit [[آ]]", "« commencez ! »"],
            ["أَنْتُمْ|*اِ*بْدَ*ؤوا*", "« vous », à des hommes : [[اِ]] devant, fin [[ـوا]], la hamza s'écrit [[ؤ]]", "« commencez ! »"],
            ["أَنْتُنَّ|*اِ*بْدَأْ*نَ*", "« vous », à des femmes : [[اِ]] devant, {{sukun}}, puis [[ـنَ]]", "« commencez ! »"]
          ] },
          { regle: "L'{{amr}} de [[بَدَأَ]] suit la recette : [[اِبْدَأْ]].\nLa hamza garde sa place." }
        ] },
        { titre: "Un autre verbe : [[قَرَأَ]]", blocs: [
          { p: "[[قَرَأَ]] « lire » a lui aussi une hamza à la fin. Il se conjugue comme [[بَدَأَ]]." },
          { ex: [
            ["قَرَ*ؤوا*", "« ils ont lu »", "{{madi}}"],
            ["*تَ*قْرَ*ئي*نَ", "« tu lis », à une femme", "{{mudari}}"],
            ["*اِ*قْرَأْ", "« lis ! »", "{{amr}}"]
          ] }
        ] }
      ],
      questions: [
        { id: "s3t-1", q: "Comment dit-on « ils ont commencé » ?", arChoix: true, choix: ["بَدَؤوا", "بَدَأْنا", "بَدَآ", "يَبْدَؤونَ"], bon: 0,
          pourquoi: "La {{waw-jamaa}} suit la hamza, qui s'écrit alors [[ؤ]]. [[بَدَآ]] se dit de deux personnes." },
        { id: "s3t-2", q: "À quelle personne est ce verbe ?", ar: "تَبْدَئينَ", arChoix: true, choix: ["أَنْتِ", "أَنْتَ", "هِيَ", "أَنْتُنَّ"], bon: 0,
          pourquoi: "[[تَـ]] devant et [[ـينَ]] derrière : « tu commences », à une femme. Devant [[ي]], la hamza s'écrit [[ئ]]." },
        { id: "s3t-3", q: "À quelle personne est ce verbe ?", ar: "بَدَآ", arChoix: true, choix: ["هُما", "هُمْ", "نَحْنُ", "أَنْتُما"], bon: 0,
          pourquoi: "[[آ]], c'est la hamza suivie de l'[[ا]] des deux : « ils ont commencé », eux deux." },
        { id: "s3t-4", q: "Pourquoi la hamza de [[بَدَؤوا]] s'écrit-elle sur un [[و]] ?", choix: ["Elle est suivie de la {{waw-jamaa}}", "Le verbe est au {{mudari}}", "Le verbe est {{mudaaf}}", "Elle est au début du mot"], bon: 0,
          pourquoi: "Devant la {{waw-jamaa}}, la hamza prend une {{damma}} et s'écrit [[ؤ]]." },
        { id: "s3t-5", q: "Comment dit-on « commence ! » à un homme ?", arChoix: true, choix: ["اِبْدَأْ", "بَدَأَ", "تَبْدَأُ", "اِبْدَئي"], bon: 0,
          pourquoi: "La recette s'applique : [[اِ]] devant, {{sukun}} sur la hamza. Rien ne tombe, à la différence de [[سَلْ]]." },
        { id: "s3t-6", q: "Comment dit-on « commencez ! » à des hommes ?", arChoix: true, choix: ["اِبْدَؤوا", "بَدَؤوا", "يَبْدَؤونَ", "اِبْدَأْنَ"], bon: 0,
          pourquoi: "[[اِ]] devant et [[ـوا]] derrière. [[بَدَؤوا]] veut dire « ils ont commencé »." },
        { id: "s3t-7", q: "Comment dit-on « ils commencent », eux deux ?", arChoix: true, choix: ["يَبْدَآنِ", "تَبْدَآنِ", "بَدَآ", "يَبْدَؤونَ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. La hamza suivie de [[ا]] s'écrit [[آ]]." },
        { id: "s3t-8", q: "Où est la hamza dans le {{jidhr}} de [[بَدَأَ]] ?", choix: ["À la 3e place", "À la 1re place", "À la 2e place", "Il n'en a pas"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[ب د ء]]. La hamza est la dernière lettre." },
        { id: "s3t-9", q: "Comment dit-on « elles commencent » ?", arChoix: true, choix: ["يَبْدَأْنَ", "يَبْدَؤونَ", "بَدَأْنَ", "تَبْدَئينَ"], bon: 0,
          pourquoi: "La {{nun-niswa}} suit un {{sukun}}, et la hamza reste sur un [[ا]]. [[بَدَأْنَ]] veut dire « elles ont commencé »." },
        { id: "s3t-10", q: "Comment dit-on « lis ! » à un homme ?", arChoix: true, choix: ["اِقْرَأْ", "اُقْرُأْ", "قَرَأَ", "اِقْرَئي"], bon: 0,
          pourquoi: "[[قَرَأَ]] suit [[بَدَأَ]] : [[يَقْرَأُ]], puis [[اِقْرَأْ]]. [[اِقْرَئي]] se dit à une femme." },
        { id: "s3t-11", q: "Que représente le signe [[آ]] dans [[بَدَآ]] ?", choix: ["Une hamza suivie d'un [[ا]]", "Une {{shadda}}", "La {{nun-rafa}}", "Un {{sukun}}"], bon: 0,
          pourquoi: "La hamza du {{jidhr}} et l'[[ا]] des deux s'écrivent ensemble [[آ]]." }
      ]
    }
  ]
});
