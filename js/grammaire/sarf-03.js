"use strict";
/* Mufrad — ṣarf, chapitre 3 : le verbe et ses formes (ṣarf al-fiʿl).
   Source : Shifaa, « Les cours de Shifaa » (Sarf), pages du PDF 27 à 35 (livre 25 à 33) et la synthèse p. 36 à 41
   (fiches par forme, règle du أمر p. 38). La conjugaison complète viendra plus tard : ici, seulement de quoi
   reconnaître un verbe, son temps et sa forme.
   Explications rédigées pour Mufrad, exemples pris dans le vocabulaire du cours. À relire par un enseignant. */
GLOSSAIRE.push(
  { id: "sigha", groupe: "sarf", ar: "صيغَة", pl: "صِيَغ", fr: "forme du verbe", def: "La forme que prend un verbe selon ce qu'il exprime. Le verbe a trois صِيَغ de base : le ماضٍ, le مُضارِع et le أَمْر." },
  { id: "amr", groupe: "sarf", ar: "أَمْر", fr: "impératif", def: "Le verbe qui donne un ordre : اُدْخُلْ, « entre ! ». On le fabrique à partir du مُضارِع." },
  { id: "lazim", groupe: "sarf", ar: "لازِم", fr: "intransitif", def: "Le verbe qui n'a pas de complément d'objet : نامَ, « il a dormi »." },
  { id: "mutaaddi", groupe: "sarf", ar: "مُتَعَدٍّ", fr: "transitif", def: "Le verbe qui a un complément d'objet, parfois deux ou trois : أَكَلَ الطَّعامَ, « il a mangé la nourriture »." },
  { id: "malum", groupe: "sarf", ar: "مَعْلوم", fr: "voix active", def: "Le verbe dont celui qui agit est nommé : كَتَبَ, « il a écrit ». En entier, on dit المَبْنِيُّ لِلْمَعْلومِ." },
  { id: "majhul", groupe: "sarf", ar: "مَجْهول", fr: "voix passive", def: "Le verbe dont celui qui agit n'est pas nommé : كُتِبَ, « il a été écrit ». En entier, on dit المَبْنِيُّ لِلْمَجْهولِ." }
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
          { p: "Le livre présente chaque verbe dans un tableau à trois colonnes. Ce sont ses trois {{sigha:pl}} de base : le {{madi}}, le {{mudari}} et l'{{amr}}." },
          { ex: [
            ["دَرَسَ", "Le {{madi}} : l'action est faite.", "« il a étudié »"],
            ["يَدْرُسُ", "Le {{mudari}} : l'action se fait ou se fera.", "« il étudie »"],
            ["اُدْرُسْ", "L'{{amr}} : on demande de faire l'action.", "« étudie ! »"]
          ] },
          { p: "On cite toujours un verbe au {{madi}}, avec « il » : [[دَرَسَ]], [[كَتَبَ]], [[ذَهَبَ]]. C'est la forme la plus courte. Le plus souvent, elle se termine par une {{fatha}}." },
          { regle: "Le {{madi}} avec « il » est la forme de dictionnaire du verbe : on part toujours de lui." }
        ] },
        { titre: "La lettre du {{mudari}}", blocs: [
          { p: "Le {{mudari}} commence toujours par une lettre ajoutée devant le verbe. Le livre l'écrit en bleu. Elle indique *qui fait l'action*. Il n'y en a que quatre : [[أَ]], [[نَـ]], [[يَـ]] et [[تَـ]]." },
          { ex: [
            ["*أَ*دْرُسُ", "« j'étudie »", "[[أَ]] : je"],
            ["*نَ*دْرُسُ", "« nous étudions »", "[[نَـ]] : nous"],
            ["*يَ*دْرُسُ", "« il étudie »", "[[يَـ]] : il"],
            ["*تَ*دْرُسُ", "« tu étudies » ou « elle étudie »", "[[تَـ]] : tu, ou elle"]
          ] },
          { p: "Vous les avez déjà rencontrées dans les unités : [[أُريدُ]] « je veux », [[تُريدُ]] « tu veux », [[يَسْكُنُ]] « il habite »." },
          { p: "Attention : un {{madi}} peut aussi commencer par l'une de ces lettres. Dans [[أَكَلَ]] « il a mangé » ou [[نَظَرَ]] « il a regardé », le [[أ]] et le [[ن]] font partie de la {{jidhr}}. Regardez la fin : [[أَكَلَ]] finit par une {{fatha}}, [[يَأْكُلُ]] par une {{damma}}." }
        ] },
        { titre: "[[يَـ]] ou [[يُـ]] ?", blocs: [
          { p: "La lettre du {{mudari}} porte le plus souvent une {{fatha}}. Mais le livre fait une remarque : quand le {{madi}} a *une seule lettre ajoutée*, le {{mudari}} commence par une {{damma}}." },
          { ex: [
            ["يَدْرُسُ", "de [[دَرَسَ]], sans lettre ajoutée", "{{fatha}}"],
            ["يُدَرِّسُ", "de [[دَرَّسَ]], « enseigner » : une lettre ajoutée", "{{damma}}"],
            ["يُشاهِدُ", "de [[شاهَدَ]], « regarder » : une lettre ajoutée", "{{damma}}"],
            ["يُريدُ", "de [[أَرادَ]], « vouloir » : une lettre ajoutée", "{{damma}}"],
            ["يَنْتَظِرُ", "de [[اِنْتَظَرَ]], « attendre » : deux lettres ajoutées", "{{fatha}}"]
          ] },
          { regle: "Un {{mudari}} en [[يُـ]] vient d'un {{madi}} qui a une seule lettre ajoutée. Nous verrons lesquels dans la leçon suivante." }
        ] },
        { titre: "Fabriquer l'{{amr}}", blocs: [
          { p: "Le livre donne une recette en trois étapes. On part du {{mudari}}." },
          { ex: [
            ["يَدْخُلُ", "On part du {{mudari}}.", "« il entre »"],
            ["دْخُلُ", "1. On enlève la lettre du {{mudari}}.", ""],
            ["دْخُل*ْ*", "2. On remplace la voyelle de la dernière lettre par un {{sukun}}.", ""],
            ["*اُ*دْخُلْ", "3. Le mot commence par un {{sukun}} : on ajoute une hamza devant.", "« entre ! »"]
          ] },
          { p: "Pourquoi l'étape 3 ? Parce qu'en arabe, *on ne commence jamais un mot par un {{sukun}}*. La hamza ajoutée prend une {{damma}} si la troisième lettre en porte une, sinon une {{kasra}}." },
          { ex: [
            ["يَكْتُبُ ← اُكْتُبْ", "« écris ! »", "[[ت]] porte une {{damma}} : [[اُ]]"],
            ["يَجْلِسُ ← اِجْلِسْ", "« assieds-toi ! »", "[[ل]] porte une {{kasra}} : [[اِ]]"],
            ["يَشْرَبُ ← اِشْرَبْ", "« bois ! »", "[[ر]] porte une {{fatha}} : [[اِ]]"]
          ] },
          { p: "Si le mot ne commence pas par un {{sukun}}, on n'ajoute rien. C'est le cas de [[تَفَضَّلْ]], que vous connaissez : [[يَتَفَضَّلُ]] perd son [[يَـ]] et commence déjà par une voyelle." },
          { regle: "{{amr}} = {{mudari}} sans sa première lettre, avec un {{sukun}} à la fin, et une hamza devant s'il commence par un {{sukun}}." },
          { p: "Avec certains verbes, comme [[نامَ]] ou [[أَكَلَ]], la recette change un peu. Nous le verrons avec la conjugaison." }
        ] }
      ],
      questions: [
        { id: "s3a-1", q: "À quelle {{sigha}} est ce verbe ?", ar: "نَظَرَ", fr: "il a regardé", choix: ["Au {{madi}}", "Au {{mudari}}", "À l'{{amr}}"], bon: 0,
          pourquoi: "Le [[ن]] fait partie de la {{jidhr}} ن ظ ر, et le mot finit par une {{fatha}}. Son {{mudari}} est [[يَنْظُرُ]]." },
        { id: "s3a-2", q: "À quelle {{sigha}} est ce verbe ?", ar: "تُريدُ", fr: "tu veux", choix: ["Au {{mudari}}", "Au {{madi}}", "À l'{{amr}}"], bon: 0,
          pourquoi: "Le [[تُـ]] du début est la lettre du {{mudari}} : ici, « tu ». Le {{madi}} est [[أَرادَ]]." },
        { id: "s3a-3", q: "À quelle {{sigha}} est ce verbe ?", ar: "اُدْخُلْ", fr: "entre !", choix: ["À l'{{amr}}", "Au {{mudari}}", "Au {{madi}}"], bon: 0,
          pourquoi: "Une hamza au début, un {{sukun}} à la fin : c'est l'{{amr}} fabriqué à partir de [[يَدْخُلُ]]." },
        { id: "s3a-4", q: "Qui fait l'action ?", ar: "نَدْرُسُ", choix: ["Nous", "Je", "Il", "Tu"], bon: 0,
          pourquoi: "La lettre du {{mudari}} est [[نَـ]] : « nous étudions »." },
        { id: "s3a-5", q: "Lequel de ces verbes est au {{mudari}} ?", arChoix: true, choix: ["يَكْتُبُ", "كَتَبَ", "اُكْتُبْ", "أَكَلَ"], bon: 0,
          pourquoi: "[[يَكْتُبُ]] commence par [[يَـ]] et finit par une {{damma}}. Le [[أ]] de [[أَكَلَ]] fait partie de la {{jidhr}} : c'est un {{madi}}." },
        { id: "s3a-6", q: "Quel est l'{{amr}} de [[يَجْلِسُ]] ?", arChoix: true, choix: ["اِجْلِسْ", "اُجْلُسْ", "جَلِسْ", "يَجْلِسْ"], bon: 0,
          pourquoi: "On enlève [[يَـ]], on met un {{sukun}} à la fin : [[جْلِسْ]]. Il commence par un {{sukun}}, on ajoute une hamza. Le [[ل]] porte une {{kasra}}, donc [[اِ]]." },
        { id: "s3a-7", q: "Pourquoi [[يُدَرِّسُ]] commence-t-il par [[يُـ]] et non par [[يَـ]] ?", choix: ["Son {{madi}} [[دَرَّسَ]] a une seule lettre ajoutée", "Son {{madi}} [[دَرَّسَ]] n'a aucune lettre ajoutée", "Son {{madi}} [[دَرَّسَ]] a deux lettres ajoutées", "Sa {{jidhr}} commence par la lettre [[د]]"], bon: 0,
          pourquoi: "C'est la remarque du livre : quand le {{madi}} a une seule lettre ajoutée, le {{mudari}} commence par une {{damma}}." },
        { id: "s3a-8", q: "Quel est l'{{amr}} de [[يَتَفَضَّلُ]] ?", arChoix: true, choix: ["تَفَضَّلْ", "اِتَفَضَّلْ", "تَفَضَّلَ", "يَتَفَضَّلْ"], bon: 0,
          pourquoi: "Sans [[يَـ]], le mot commence par [[تَ]], qui porte une voyelle : pas besoin de hamza. On met le {{sukun}} à la fin : [[تَفَضَّلْ]]." }
      ]
    },
    {
      id: "s3b", titre: "Verbe {{mujarrad}} et verbe {{mazid}}", resume: "Les dix formes du verbe et l'idée que chacune ajoute",
      pages: [
        { titre: "Des lettres ajoutées à la {{jidhr}}", blocs: [
          { p: "Prenez le {{madi}} avec « il ». S'il n'a que les lettres de sa {{jidhr}}, il est {{mujarrad}}. S'il a des lettres en plus, il est {{mazid}}." },
          { racine: ["u7-27", "u8-14"] },
          { p: "[[دَرَسَ]] « étudier » n'a que ses trois lettres : il est {{mujarrad}}. [[دَرَّسَ]] « enseigner » redouble le [[ر]] : il a une lettre ajoutée, il est {{mazid}}. Le signe ـّ compte pour une lettre." },
          { racine: ["u7-16", "u6-31"] },
          { p: "De même, [[نَظَرَ]] « regarder » est {{mujarrad}}. [[اِنْتَظَرَ]] « attendre » ajoute deux lettres : la hamza du début et le [[ت]]." },
          { famille: "د ر س" },
          { regle: "Le verbe {{thulathi}} {{mujarrad}} a trois lettres. Le {{mazid}} en ajoute une, deux ou trois." }
        ] },
        { titre: "Dix {{wazn:pl}}", blocs: [
          { p: "Le livre range les verbes {{thulathi}} en quatre groupes, selon le nombre de lettres ajoutées. Chaque groupe a ses {{wazn:pl}}, écrits avec ف ع ل." },
          { ex: [
            ["فَعَلَ", "{{mujarrad}} : aucune lettre ajoutée", "1 {{wazn}}"],
            ["أَفْعَلَ · فَعَّلَ · فاعَلَ", "{{mazid}} d'une lettre", "3 {{wazn:pl}}"],
            ["تَفاعَلَ · تَفَعَّلَ · اِفْتَعَلَ · اِنْفَعَلَ · اِفْعَلَّ", "{{mazid}} de deux lettres", "5 {{wazn:pl}}"],
            ["اِسْتَفْعَلَ", "{{mazid}} de trois lettres", "1 {{wazn}}"]
          ] },
          { p: "Dans les livres en français, on numérote souvent ces formes de I à X, dans un autre ordre. Les fiches du cours utilisent ces numéros. Voici chaque forme avec son {{madi}}, son {{mudari}}, et un verbe du cours quand il y en a un." },
          { formes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }
        ] },
        { titre: "L'idée ajoutée", blocs: [
          { p: "Selon le livre, chaque {{wazn}} {{mazid}} ajoute une idée au sens de la {{jidhr}}. La forme {{mujarrad}} n'en ajoute aucune." },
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
          { p: "C'est une *tendance*. Elle ne se voit pas dans tous les verbes, et il faut toujours apprendre le sens de chaque verbe. On la voit bien dans [[فَضَّلَ]] « préférer » et sa forme réfléchie [[تَفَضَّلَ]], qui sert à inviter : « je t'en prie »." }
        ] },
        { titre: "Du {{madi}} au {{mudari}}", blocs: [
          { p: "Le tableau du livre donne le {{mudari}} de chaque forme. Deux remarques l'accompagnent." },
          { ex: [
            ["فَعَلَ ← يَفْعُلُ، يَفْعِلُ، يَفْعَلُ", "Forme {{mujarrad}} : la voyelle du [[ع]] change d'un verbe à l'autre.", "[[يَدْرُسُ]] · [[يَجْلِسُ]] · [[يَشْرَبُ]]"],
            ["أَفْعَلَ ← يُفْعِلُ", "Le [[أَ]] du {{madi}} disparaît.", "[[أَرادَ]] ← [[يُريدُ]]"],
            ["فَعَّلَ ← يُفَعِّلُ", "", "[[دَرَّسَ]] ← [[يُدَرِّسُ]]"],
            ["فاعَلَ ← يُفاعِلُ", "", "[[شاهَدَ]] ← [[يُشاهِدُ]]"],
            ["اِفْتَعَلَ ← يَفْتَعِلُ", "La hamza du début disparaît.", "[[اِنْتَظَرَ]] ← [[يَنْتَظِرُ]]"],
            ["اِسْتَفْعَلَ ← يَسْتَفْعِلُ", "", "[[اِسْتَيْقَظَ]] ← [[يَسْتَيْقِظُ]]"]
          ] },
          { regle: "Forme {{mujarrad}} : la voyelle du [[ع]] au {{mudari}} s'apprend avec chaque verbe. Formes à une lettre ajoutée : le {{mudari}} commence par [[يُـ]]." }
        ] }
      ],
      questions: [
        { id: "s3b-1", q: "Ce verbe est-il {{mujarrad}} ou {{mazid}} ?", ar: "دَرَسَ", fr: "il a étudié", choix: ["{{mujarrad}} : il n'a que les trois lettres de sa {{jidhr}}", "{{mazid}} : il a une lettre en plus de sa {{jidhr}}", "{{mazid}} : il a deux lettres en plus de sa {{jidhr}}", "{{mazid}} : il a trois lettres en plus de sa {{jidhr}}"], bon: 0,
          pourquoi: "[[دَرَسَ]] n'a que د ر س : il est {{mujarrad}}. Son voisin [[دَرَّسَ]] est {{mazid}}." },
        { id: "s3b-2", q: "Quelle lettre est ajoutée dans [[دَرَّسَ]] ?", choix: ["Un second [[ر]], marqué par le signe ـّ", "Un [[ا]] après la première lettre", "Un [[أ]] au début", "Aucune : il est {{mujarrad}}"], bon: 0,
          pourquoi: "Le signe ـّ redouble le [[ر]]. Ce second [[ر]] est la lettre ajoutée : [[دَرَّسَ]] suit [[فَعَّلَ]]." },
        { id: "s3b-3", q: "Combien de lettres le {{wazn}} [[اِسْتَفْعَلَ]] ajoute-t-il ?", choix: ["Trois", "Deux", "Une", "Quatre"], bon: 0,
          pourquoi: "La hamza, le [[س]] et le [[ت]] s'ajoutent à ف ع ل. C'est la seule forme de son groupe." },
        { id: "s3b-4", q: "Selon le livre, quelle idée ajoute le {{wazn}} [[اِسْتَفْعَلَ]] ?", choix: ["Une action liée à une demande", "Faire faire l'action", "L'action faite l'un envers l'autre", "Les couleurs et les défauts"], bon: 0,
          pourquoi: "Le livre écrit : « action liée à une demande ». Faire faire est l'idée de [[أَفْعَلَ]]." },
        { id: "s3b-5", q: "Quel {{wazn}} sert, selon le livre, pour les couleurs et les défauts ?", arChoix: true, choix: ["اِفْعَلَّ", "اِنْفَعَلَ", "اِفْتَعَلَ", "تَفَعَّلَ"], bon: 0,
          pourquoi: "C'est [[اِفْعَلَّ]], avec le dernier [[ل]] redoublé. [[اِنْفَعَلَ]] exprime l'action subie." },
        { id: "s3b-6", q: "[[تَفَعَّلَ]] est la forme réfléchie de quel {{wazn}} ?", arChoix: true, choix: ["فَعَّلَ", "فاعَلَ", "فَعَلَ", "أَفْعَلَ"], bon: 0,
          pourquoi: "On ajoute [[تَ]] devant [[فَعَّلَ]] : [[فَضَّلَ]] donne [[تَفَضَّلَ]]. La forme réfléchie de [[فاعَلَ]] est [[تَفاعَلَ]]." },
        { id: "s3b-7", q: "Quel est le {{mudari}} du {{wazn}} [[أَفْعَلَ]] ?", arChoix: true, choix: ["يُفْعِلُ", "يَفْعَلُ", "يُفَعِّلُ", "يَأَفْعَلُ"], bon: 0,
          pourquoi: "Une seule lettre ajoutée : le {{mudari}} commence par [[يُـ]], et le [[أَ]] disparaît. Ainsi [[أَحَبَّ]] donne [[يُحِبُّ]]." }
      ]
    },
    {
      id: "s3c", titre: "Reconnaître la forme d'un verbe", resume: "Retrouver le {{wazn}} d'un verbe du cours",
      pages: [
        { titre: "La méthode", blocs: [
          { p: "Devant un verbe, on cherche sa {{jidhr}}. Tout ce qui reste est ajouté. Puis on compare au {{wazn}}, lettre par lettre." },
          { ex: [
            ["يُدَ*رِّ*سُ", "{{jidhr}} د ر س, le [[ر]] redoublé.", "[[يُفَعِّلُ]] : forme II"],
            ["يُش*ا*هِدُ", "{{jidhr}} ش ه د, un [[ا]] après la première lettre.", "[[يُفاعِلُ]] : forme III"],
            ["يَنْ*تَ*ظِرُ", "{{jidhr}} ن ظ ر, un [[ت]] après la première lettre.", "[[يَفْتَعِلُ]] : forme VIII"],
            ["يَ*سْتَ*يْقِظُ", "{{jidhr}} ي ق ظ, [[سْتَ]] devant.", "[[يَسْتَفْعِلُ]] : forme X"]
          ] },
          { p: "Au {{mudari}}, mettez d'abord de côté la lettre du {{mudari}}. Elle ne fait pas partie de la forme : [[يَـ]], [[تَـ]], [[أَ]] ou [[نَـ]]." }
        ] },
        { titre: "Les indices du {{mudari}}", blocs: [
          { p: "Le début du {{mudari}} donne souvent la réponse." },
          { ex: [
            ["يُـ", "Une {{damma}} : une seule lettre ajoutée.", "forme II, III ou IV"],
            ["يَتَـ", "Un [[تَـ]] après la lettre du {{mudari}}.", "forme V ou VI"],
            ["يَسْتَـ", "[[سْتَ]] après la lettre du {{mudari}}.", "forme X"]
          ] },
          { p: "Pour départager II, III et IV, regardez ce qui suit la première lettre de la {{jidhr}} : un redoublement (II), un [[ا]] (III), ou un {{sukun}} (IV)." },
          { scheme: "يُفَعِّلُ" },
          { p: "Méfiez-vous des lettres de la {{jidhr}} qui ressemblent à des lettres ajoutées. [[يَسْكُنُ]] commence par [[يَسْ]], mais sa {{jidhr}} est س ك ن : il est {{mujarrad}}. [[يَنْتَظِرُ]] commence par [[يَنْ]], mais le [[ن]] appartient à ن ظ ر : il suit [[يَفْتَعِلُ]], pas [[يَنْفَعِلُ]]." },
          { scheme: "يَفْتَعِلُ" },
          { scheme: "يَسْتَفْعِلُ" },
          { regle: "Cherchez d'abord la {{jidhr}}. Une lettre de la {{jidhr}} n'est jamais une lettre ajoutée, même si elle y ressemble." }
        ] }
      ],
      questions: [
        { id: "s3c-1", q: "De quelle forme est ce verbe ?", ar: "يُدَرِّسُ", fr: "il enseigne", choix: ["II, [[فَعَّلَ]]", "III, [[فاعَلَ]]", "IV, [[أَفْعَلَ]]", "I, [[فَعَلَ]]"], bon: 0,
          pourquoi: "{{jidhr}} د ر س, avec le [[ر]] redoublé : [[يُفَعِّلُ]]. C'est la forme II, [[دَرَّسَ]]." },
        { id: "s3c-2", q: "De quelle forme est ce verbe ?", ar: "يَنْتَظِرُ", fr: "il attend", choix: ["VIII, [[اِفْتَعَلَ]]", "VII, [[اِنْفَعَلَ]]", "X, [[اِسْتَفْعَلَ]]", "V, [[تَفَعَّلَ]]"], bon: 0,
          pourquoi: "Le [[ن]] appartient à la {{jidhr}} ن ظ ر. La lettre ajoutée est le [[ت]] qui le suit : [[يَفْتَعِلُ]], forme VIII." },
        { id: "s3c-3", q: "De quelle forme est ce verbe ?", ar: "يَسْتَيْقِظُ", fr: "il se réveille", choix: ["X, [[اِسْتَفْعَلَ]]", "VIII, [[اِفْتَعَلَ]]", "V, [[تَفَعَّلَ]]", "I, [[فَعَلَ]]"], bon: 0,
          pourquoi: "{{jidhr}} ي ق ظ, et [[سْتَ]] devant : [[يَسْتَفْعِلُ]], forme X." },
        { id: "s3c-4", q: "De quelle forme est ce verbe ?", ar: "يُشاهِدُ", fr: "il regarde", choix: ["III, [[فاعَلَ]]", "II, [[فَعَّلَ]]", "IV, [[أَفْعَلَ]]", "VI, [[تَفاعَلَ]]"], bon: 0,
          pourquoi: "[[يُـ]] annonce une seule lettre ajoutée. C'est le [[ا]] après le [[ش]] : [[يُفاعِلُ]], forme III." },
        { id: "s3c-5", q: "De quelle forme est ce verbe ?", ar: "يَتَوَضَّأُ", fr: "il fait ses ablutions", choix: ["V, [[تَفَعَّلَ]]", "VI, [[تَفاعَلَ]]", "II, [[فَعَّلَ]]", "VIII, [[اِفْتَعَلَ]]"], bon: 0,
          pourquoi: "{{jidhr}} و ض ء. Un [[تَـ]] après la lettre du {{mudari}}, et le [[ض]] redoublé : [[يَتَفَعَّلُ]], forme V." },
        { id: "s3c-6", q: "De quelle forme est ce verbe ?", ar: "أُريدُ", fr: "je veux", choix: ["IV, [[أَفْعَلَ]]", "I, [[فَعَلَ]]", "II, [[فَعَّلَ]]", "X, [[اِسْتَفْعَلَ]]"], bon: 0,
          pourquoi: "Ici [[أُ]] est la lettre du {{mudari}} : « je ». Sa {{damma}} annonce une seule lettre ajoutée. Le {{madi}} est [[أَرادَ]], forme IV." },
        { id: "s3c-7", q: "De quelle forme est ce verbe ?", ar: "يَسْكُنُ", fr: "il habite", choix: ["I, [[فَعَلَ]]", "X, [[اِسْتَفْعَلَ]]", "VII, [[اِنْفَعَلَ]]", "VIII, [[اِفْتَعَلَ]]"], bon: 0,
          pourquoi: "Le [[س]] fait partie de la {{jidhr}} س ك ن. Rien n'est ajouté : [[سَكَنَ]] est {{mujarrad}}." },
        { id: "s3c-8", q: "Dans [[يَنْتَظِرُ]], quelle lettre est ajoutée par la forme ?", choix: ["Le [[ت]]", "Le [[ن]]", "Le [[ظ]]", "Le [[ر]]"], bon: 0,
          pourquoi: "ن ظ ر est la {{jidhr}}. Le [[يَـ]] est la lettre du {{mudari}}, et le [[ت]] est ajouté par [[اِفْتَعَلَ]]." }
      ]
    },
    {
      id: "s3d", titre: "{{lazim}} et {{mutaaddi}}, {{malum}} et {{majhul}}", resume: "Le verbe avec ou sans objet ; la voix active et la voix passive",
      pages: [
        { titre: "Avec ou sans complément d'objet", blocs: [
          { p: "Un verbe est soit {{lazim}}, soit {{mutaaddi}}. Le {{lazim}} n'a pas de complément d'objet. Le {{mutaaddi}} en a un, parfois deux ou trois." },
          { ex: [
            ["نامَ الطّالِبُ", "« L'étudiant a dormi. »", "{{lazim}} : pas d'objet"],
            ["شَرِبَ الطّالِبُ *الماءَ*", "« L'étudiant a bu l'eau. »", "{{mutaaddi}} : un objet"],
            ["أَكَلَ مُحَمَّدٌ *الطَّعامَ*", "« Mohammed a mangé la nourriture. »", "l'exemple du livre"]
          ] },
          { p: "Le livre donne aussi des verbes à deux et trois objets, comme [[ظَنَّ]] « penser que ». Ils sont plus rares : nous les verrons en {{nahw}}." },
          { p: "Dans le cours, [[نامَ]], [[جَلَسَ]], [[ذَهَبَ]] et [[اِسْتَيْقَظَ]] sont {{lazim}}. [[أَكَلَ]], [[شَرِبَ]], [[كَتَبَ]], [[قَرَأَ]], [[غَسَلَ]] et [[اِنْتَظَرَ]] sont {{mutaaddi}}." }
        ] },
        { titre: "La voix passive", blocs: [
          { p: "Jusqu'ici, tous nos verbes étaient {{malum}} : on sait qui fait l'action. Au {{majhul}}, celui qui agit n'est pas nommé. L'objet prend alors sa place." },
          { ex: [
            ["شَرِبَ الطّالِبُ الماءَ", "« L'étudiant a bu l'eau. »", "{{malum}}"],
            ["شُرِبَ الماءُ", "« L'eau a été bue. »", "{{majhul}}"]
          ] },
          { p: "Le {{majhul}} se fait donc avec un verbe {{mutaaddi}}, qui a un objet. Seules les voyelles changent. Le livre donne une règle pour chaque temps." },
          { ex: [
            ["كَتَبَ ← *كُ*تِبَ", "Au {{madi}} : {{damma}} sur les lettres avant l'avant-dernière, {{kasra}} sur l'avant-dernière.", "« il a été écrit »"],
            ["يَكْتُبُ ← يُكْتَبُ", "Au {{mudari}} : {{damma}} sur la première lettre seulement, {{fatha}} sur l'avant-dernière.", "« il est écrit »"]
          ] },
          { regle: "On ne touche jamais à la dernière lettre. Au {{madi}}, les {{sukun}} restent en place." }
        ] },
        { titre: "Le {{majhul}} des formes {{mazid}}", blocs: [
          { p: "La même règle vaut pour toutes les formes. Voici quelques verbes du cours." },
          { ex: [
            ["دَرَّسَ ← دُرِّسَ", "يُدَرِّسُ ← يُدَرَّسُ", "forme II"],
            ["شاهَدَ ← شوهِدَ", "يُشاهِدُ ← يُشاهَدُ", "forme III : le [[ا]] devient [[و]]"],
            ["اِنْتَظَرَ ← اُنْتُظِرَ", "يَنْتَظِرُ ← يُنْتَظَرُ", "forme VIII"],
            ["أَكَلَ ← أُكِلَ", "يَأْكُلُ ← يُؤْكَلُ", "la hamza change de support"]
          ] },
          { p: "Le livre note que les formes [[اِنْفَعَلَ]] et [[اِفْعَلَّ]] n'ont pas de {{majhul}}." }
        ] }
      ],
      questions: [
        { id: "s3d-1", q: "Dans cette phrase, le verbe est-il {{lazim}} ou {{mutaaddi}} ?", ar: "نامَ الطّالِبُ", fr: "L'étudiant a dormi.", choix: ["{{lazim}} : il n'a pas de complément d'objet", "{{mutaaddi}} : [[الطّالِبُ]] est son objet", "{{mutaaddi}} : il a deux objets", "{{lazim}} : il est au {{mudari}}"], bon: 0,
          pourquoi: "[[الطّالِبُ]] est celui qui dort, pas un objet. [[نامَ]] n'a pas de complément : il est {{lazim}}." },
        { id: "s3d-2", q: "Dans cette phrase, le verbe est-il {{lazim}} ou {{mutaaddi}} ?", ar: "شَرِبَ الطّالِبُ الماءَ", fr: "L'étudiant a bu l'eau.", choix: ["{{mutaaddi}} : [[الماءَ]] est son objet", "{{lazim}} : il n'a pas d'objet", "{{mutaaddi}} : [[الطّالِبُ]] est son objet", "{{lazim}} : [[الماءَ]] est celui qui agit"], bon: 0,
          pourquoi: "On boit quelque chose : [[الماءَ]] est le complément d'objet. [[الطّالِبُ]] est celui qui agit." },
        { id: "s3d-3", q: "Quel mot est le complément d'objet ?", ar: "أَكَلَ مُحَمَّدٌ الطَّعامَ", fr: "Mohammed a mangé la nourriture.", arChoix: true, choix: ["الطَّعامَ", "مُحَمَّدٌ", "أَكَلَ"], bon: 0,
          pourquoi: "C'est ce qui est mangé : [[الطَّعامَ]]. [[مُحَمَّدٌ]] est celui qui mange." },
        { id: "s3d-4", q: "Quel est le {{majhul}} de [[كَتَبَ]] ?", arChoix: true, choix: ["كُتِبَ", "كُتَبَ", "كَتِبَ", "كُتُبَ"], bon: 0,
          pourquoi: "{{damma}} sur la lettre avant l'avant-dernière, {{kasra}} sur l'avant-dernière, la dernière ne bouge pas : [[كُتِبَ]]." },
        { id: "s3d-5", q: "Quel est le {{majhul}} de [[يَشْرَبُ]] ?", arChoix: true, choix: ["يُشْرَبُ", "يُشْرِبُ", "يَشْرُبُ", "شُرِبَ"], bon: 0,
          pourquoi: "Au {{mudari}} : {{damma}} sur la première lettre, {{fatha}} sur l'avant-dernière. [[شُرِبَ]] est le {{majhul}} du {{madi}}." },
        { id: "s3d-6", q: "Que veut dire cette phrase ?", ar: "شُرِبَ الماءُ", choix: ["L'eau a été bue.", "Il a bu l'eau.", "Bois l'eau !", "Il boit l'eau."], bon: 0,
          pourquoi: "[[شُرِبَ]] est au {{majhul}} : on ne dit pas qui a bu, et [[الماءُ]] prend la place de celui qui agit." },
        { id: "s3d-7", q: "Quel est le {{majhul}} de [[دَرَّسَ]] ?", arChoix: true, choix: ["دُرِّسَ", "دَرِّسْ", "دُرَّسَ", "يُدَرِّسُ"], bon: 0,
          pourquoi: "{{damma}} sur le [[د]], {{kasra}} sur l'avant-dernière lettre, le [[ر]] redoublé : [[دُرِّسَ]]. [[دَرِّسْ]] est l'{{amr}}." },
        { id: "s3d-8", q: "Quel est le {{majhul}} de [[اِنْتَظَرَ]] ?", arChoix: true, choix: ["اُنْتُظِرَ", "اِنْتَظِرَ", "اُنْتَظَرَ", "يُنْتَظَرُ"], bon: 0,
          pourquoi: "{{damma}} sur la hamza et le [[ت]], le {{sukun}} du [[ن]] reste, {{kasra}} sur le [[ظ]] : [[اُنْتُظِرَ]]. [[يُنْتَظَرُ]] est le {{majhul}} du {{mudari}}." }
      ]
    }
  ]
});
