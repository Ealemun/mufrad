"use strict";
/* Mufrad — ṣarf, chapitre 4 : les verbes à lettre faible (ṣarf al-muʿtall).
   Source : Shifaa, « Les cours de Shifaa » (Sarf), pages 52 à 61 du livre (PDF 54 à 63) :
   مثال (وجد), أجوف (قال, باع, خاف), ناقص (دعا, رمى, لقي, سعى), لفيف (روى, وقى), leçons s4a à s4j.
   Explications rédigées pour Mufrad, exemples pris dans le vocabulaire du cours. À relire par un enseignant. */
GRAMMAIRE.push({
  n: 104,
  domaine: "sarf",
  titre: "Les verbes à lettre faible",
  ar: "صَرْفُ المُعْتَلِّ",
  conseil: "Conseillé après l'unité 8",
  relu: false,
  lecons: [
    // --- Leçon 21 : livre p. 52 (PDF 54), le verbe وَجَدَ à toutes les personnes
    {
      id: "s4a", titre: "Le verbe [[وَجَدَ]] à toutes les personnes", resume: "Conjuguer « trouver », un verbe {{mithal}}",
      pages: [
        { titre: "Un [[و]] en première lettre", blocs: [
          { p: "[[وَجَدَ]] « trouver » vient du {{jidhr}} formé par [[و ج د]]. Sa première lettre est un [[و]], une lettre faible : il est {{mithal}}." },
          { ex: [
            ["وَجَدَ", "« il a trouvé »", "{{madi}}"],
            ["يَجِدُ", "« il trouve »", "{{mudari}}"],
            ["جِدْ", "« trouve ! »", "{{amr}}"]
          ] },
          { p: "Au {{madi}}, rien ne change. Au {{mudari}}, le [[و]] disparaît : on dit [[يَجِدُ]], et non [[يَوْجِدُ]]. Le reste de la conjugaison en découle." },
          { regle: "Au {{madi}}, le [[و]] reste : [[وَجَدْتُ]].\nAu {{mudari}}, il tombe : [[يَجِدُ]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { p: "Au {{madi}}, [[وَجَدَ]] suit le modèle de [[دَرَسَ]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|وَجَدَ", "« il » : aucune fin", "« il a trouvé »"],
            ["هِيَ|وَجَدَ*تْ*", "« elle » : fin [[ـتْ]]", "« elle a trouvé »"],
            ["أَنْتَ|وَجَدْ*تَ*", "« tu », à un homme : {{sukun}}, puis [[ـتَ]]", "« tu as trouvé »"],
            ["أَنْتِ|وَجَدْ*تِ*", "« tu », à une femme : {{sukun}}, puis [[ـتِ]]", "« tu as trouvé »"],
            ["أَنا|وَجَدْ*تُ*", "« je » : {{sukun}}, puis [[ـتُ]]", "« j'ai trouvé »"],
            ["هُما|وَجَدَ*ا*", "« ils », eux deux : fin [[ـا]]", "« ils ont trouvé »"],
            ["هُما|وَجَدَ*تا*", "« elles », elles deux : fin [[ـتا]]", "« elles ont trouvé »"],
            ["أَنْتُما|وَجَدْ*تُما*", "« vous », deux hommes : {{sukun}}, puis [[ـتُما]]", "« vous avez trouvé »"],
            ["أَنْتُما|وَجَدْ*تُما*", "« vous », deux femmes : {{sukun}}, puis [[ـتُما]]", "« vous avez trouvé »"],
            ["نَحْنُ|وَجَدْ*نا*", "« nous », à deux : {{sukun}}, puis [[ـنا]]", "« nous avons trouvé »"],
            ["هُمْ|وَجَدُ*وا*", "« ils » : fin [[ـوا]]", "« ils ont trouvé »"],
            ["هُنَّ|وَجَدْ*نَ*", "« elles » : {{sukun}}, puis [[ـنَ]]", "« elles ont trouvé »"],
            ["أَنْتُمْ|وَجَدْ*تُمْ*", "« vous », des hommes : {{sukun}}, puis [[ـتُمْ]]", "« vous avez trouvé »"],
            ["أَنْتُنَّ|وَجَدْ*تُنَّ*", "« vous », des femmes : {{sukun}}, puis [[ـتُنَّ]]", "« vous avez trouvé »"],
            ["نَحْنُ|وَجَدْ*نا*", "« nous » : {{sukun}}, puis [[ـنا]]", "« nous avons trouvé »"]
          ] }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*جِدُ", "« il » : [[يَـ]] devant", "« il trouve »"],
            ["هِيَ|*تَ*جِدُ", "« elle » : [[تَـ]] devant", "« elle trouve »"],
            ["أَنْتَ|*تَ*جِدُ", "« tu », à un homme : [[تَـ]] devant", "« tu trouves »"],
            ["أَنْتِ|*تَ*جِد*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "« tu trouves »"],
            ["أَنا|*أَ*جِدُ", "« je » : [[أَ]] devant", "« je trouve »"],
            ["هُما|*يَ*جِد*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "« ils trouvent »"],
            ["هُما|*تَ*جِد*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "« elles trouvent »"],
            ["أَنْتُما|*تَ*جِد*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous trouvez »"],
            ["أَنْتُما|*تَ*جِد*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous trouvez »"],
            ["نَحْنُ|*نَ*جِدُ", "« nous », à deux : [[نَـ]] devant", "« nous trouvons »"],
            ["هُمْ|*يَ*جِد*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "« ils trouvent »"],
            ["هُنَّ|*يَ*جِدْ*نَ*", "« elles » : [[يَـ]] devant, {{sukun}}, puis [[ـنَ]]", "« elles trouvent »"],
            ["أَنْتُمْ|*تَ*جِد*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "« vous trouvez »"],
            ["أَنْتُنَّ|*تَ*جِدْ*نَ*", "« vous », des femmes : [[تَـ]] devant, {{sukun}}, puis [[ـنَ]]", "« vous trouvez »"],
            ["نَحْنُ|*نَ*جِدُ", "« nous » : [[نَـ]] devant", "« nous trouvons »"]
          ] },
          { p: "Il ne reste que deux lettres du {{jidhr}} : [[ج]] et [[د]]. Le [[ج]] porte une {{kasra}}, et les lettres ajoutées devant et derrière sont celles de [[يَدْرُسُ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَجِدُ]]. Il reste [[جِدُ]], qui commence par une voyelle : on n'ajoute rien, et la fin prend un {{sukun}}." },
          { coeur: true, ex: [
            ["أَنْتَ|جِدْ", "« tu », à un homme : {{sukun}} à la fin", "« trouve ! »"],
            ["أَنْتِ|جِد*ي*", "« tu », à une femme : fin [[ـي]]", "« trouve ! »"],
            ["أَنْتُما|جِد*ا*", "« vous », à deux personnes : fin [[ـا]]", "« trouvez ! »"],
            ["أَنْتُمْ|جِد*وا*", "« vous », à des hommes : fin [[ـوا]]", "« trouvez ! »"],
            ["أَنْتُنَّ|جِدْ*نَ*", "« vous », à des femmes : {{sukun}}, puis [[ـنَ]]", "« trouvez ! »"]
          ] },
          { regle: "L'{{amr}} de [[وَجَدَ]] tient en deux lettres : [[جِدْ]]." }
        ] },
        { titre: "Un autre verbe : [[وَضَعَ]]", blocs: [
          { p: "[[وَضَعَ]] « poser » perd lui aussi son [[و]] au {{mudari}} et à l'{{amr}}." },
          { racine: ["u6-05"] },
          { ex: [
            ["وَضَعْ*تُ*", "« j'ai posé »", "{{madi}}"],
            ["*يَ*ضَع*و*نَ", "« ils posent »", "{{mudari}}"],
            ["ضَعْ", "« pose ! »", "{{amr}}"]
          ] },
          { p: "Ici le [[ض]] porte une {{fatha}} : [[يَضَعُ]]. Le [[و]] tombe quand même. C'est le cas de la plupart des verbes dont le {{jidhr}} commence par [[و]]." }
        ] }
      ],
      questions: [
        { id: "s4a-1", q: "Comment dit-on « il trouve » ?", arChoix: true, choix: ["يَجِدُ", "وَجَدَ", "يَوْجَدُ", "جِدْ"], bon: 0,
          pourquoi: "Au {{mudari}}, le [[و]] tombe : [[يَجِدُ]]. [[وَجَدَ]] veut dire « il a trouvé »." },
        { id: "s4a-2", q: "Comment dit-on « j'ai trouvé » ?", arChoix: true, choix: ["وَجَدْتُ", "أَجِدُ", "وَجَدَتْ", "جِدْ"], bon: 0,
          pourquoi: "Au {{madi}}, le [[و]] reste : {{sukun}}, puis [[ـتُ]]. [[أَجِدُ]] veut dire « je trouve »." },
        { id: "s4a-3", q: "Comment dit-on « trouve ! » à un homme ?", arChoix: true, choix: ["جِدْ", "وَجَدَ", "تَجِدُ", "جِدي"], bon: 0,
          pourquoi: "On enlève le [[تَـ]] de [[تَجِدُ]] et on met un {{sukun}} à la fin. [[جِدي]] se dit à une femme." },
        { id: "s4a-4", q: "Quelle lettre du {{jidhr}} tombe dans [[يَجِدُ]] ?", choix: ["Le [[و]]", "Le [[ج]]", "Le [[د]]", "Aucune"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[و ج د]]. Au {{mudari}}, le [[و]] disparaît." },
        { id: "s4a-5", q: "De quelle sorte est le {{jidhr}} de [[وَجَدَ]] ?", choix: ["{{mithal}}", "{{ajwaf}}", "{{naqis}}", "{{mahmuz}}"], bon: 0,
          pourquoi: "Sa première lettre est faible : [[و ج د]]." },
        { id: "s4a-6", q: "À quelle personne est ce verbe ?", ar: "يَجِدْنَ", arChoix: true, choix: ["هُنَّ", "هُمْ", "أَنْتُنَّ", "نَحْنُ"], bon: 0,
          pourquoi: "[[يَـ]] devant et la {{nun-niswa}} derrière : « elles trouvent »." },
        { id: "s4a-7", q: "Comment dit-on « tu trouves », à une femme ?", arChoix: true, choix: ["تَجِدينَ", "تَجِدونَ", "وَجَدْتِ", "جِدي"], bon: 0,
          pourquoi: "[[تَـ]] devant et [[ـينَ]] derrière. [[وَجَدْتِ]] veut dire « tu as trouvé »." },
        { id: "s4a-8", q: "Comment dit-on « trouvez ! » à des hommes ?", arChoix: true, choix: ["جِدوا", "وَجَدوا", "يَجِدونَ", "جِدْنَ"], bon: 0,
          pourquoi: "[[ـوا]] derrière [[جِدْ]]. [[وَجَدوا]] veut dire « ils ont trouvé »." },
        { id: "s4a-9", q: "Comment dit-on « pose ! » à un homme ?", arChoix: true, choix: ["ضَعْ", "وَضَعَ", "يَضَعُ", "ضَعي"], bon: 0,
          pourquoi: "[[وَضَعَ]] perd son [[و]] comme [[وَجَدَ]] : [[يَضَعُ]], puis [[ضَعْ]]." },
        { id: "s4a-10", q: "Comment dit-on « nous posons » ?", arChoix: true, choix: ["نَضَعُ", "وَضَعْنا", "يَضَعُ", "ضَعوا"], bon: 0,
          pourquoi: "[[نَـ]] devant, sans [[و]]. [[وَضَعْنا]] veut dire « nous avons posé »." }
      ]
    },
    // --- Leçon 22 : livre p. 53 (PDF 55), le verbe قالَ à toutes les personnes
    {
      id: "s4b", titre: "Le verbe [[قالَ]] à toutes les personnes", resume: "Conjuguer « dire », un verbe {{ajwaf}}",
      pages: [
        { titre: "Une lettre faible au milieu", blocs: [
          { p: "[[قالَ]] « dire » vient du {{jidhr}} formé par [[ق و ل]]. Sa 2e lettre est un [[و]] : il est {{ajwaf}}, « creux »." },
          { ex: [
            ["قالَ", "« il a dit »", "{{madi}}"],
            ["يَقولُ", "« il dit »", "{{mudari}}"],
            ["قُلْ", "« dis ! »", "{{amr}}"]
          ] },
          { p: "Au {{madi}}, le [[و]] du milieu s'écrit [[ا]] : [[قالَ]]. Au {{mudari}}, on l'entend comme un « ou » long : [[يَقولُ]]." },
          { p: "Cette voyelle longue ne supporte pas un {{sukun}} juste après elle. Quand la 3e lettre prend un {{sukun}}, la voyelle longue tombe, et il reste une voyelle courte." },
          { regle: "La 3e lettre porte une voyelle : [[قالَ]], [[يَقولُ]].\nElle porte un {{sukun}} : la voyelle longue tombe, [[قُلْتُ]], [[قُلْ]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|قالَ", "« il » : aucune fin", "« il a dit »"],
            ["هِيَ|قالَ*تْ*", "« elle » : fin [[ـتْ]]", "« elle a dit »"],
            ["أَنْتَ|قُلْ*تَ*", "« tu », à un homme : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـتَ]]", "« tu as dit »"],
            ["أَنْتِ|قُلْ*تِ*", "« tu », à une femme : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـتِ]]", "« tu as dit »"],
            ["أَنا|قُلْ*تُ*", "« je » : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـتُ]]", "« j'ai dit »"],
            ["هُما|قالَ*ا*", "« ils », eux deux : fin [[ـا]]", "« ils ont dit »"],
            ["هُما|قالَ*تا*", "« elles », elles deux : fin [[ـتا]]", "« elles ont dit »"],
            ["أَنْتُما|قُلْ*تُما*", "« vous », deux hommes : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـتُما]]", "« vous avez dit »"],
            ["أَنْتُما|قُلْ*تُما*", "« vous », deux femmes : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـتُما]]", "« vous avez dit »"],
            ["نَحْنُ|قُلْ*نا*", "« nous », à deux : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـنا]]", "« nous avons dit »"],
            ["هُمْ|قالُ*وا*", "« ils » : fin [[ـوا]]", "« ils ont dit »"],
            ["هُنَّ|قُلْ*نَ*", "« elles » : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـنَ]]", "« elles ont dit »"],
            ["أَنْتُمْ|قُلْ*تُمْ*", "« vous », des hommes : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـتُمْ]]", "« vous avez dit »"],
            ["أَنْتُنَّ|قُلْ*تُنَّ*", "« vous », des femmes : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـتُنَّ]]", "« vous avez dit »"],
            ["نَحْنُ|قُلْ*نا*", "« nous » : l'[[ا]] tombe, {{damma}} sur [[ق]], {{sukun}}, puis [[ـنا]]", "« nous avons dit »"]
          ] },
          { p: "Avec [[ـتْ]], [[ـا]], [[ـتا]] et [[ـوا]], le [[ل]] garde une voyelle et l'[[ا]] reste. Avec les autres fins, le [[ل]] prend un {{sukun}} : l'[[ا]] tombe et le [[ق]] prend une {{damma}}." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*قولُ", "« il » : [[يَـ]] devant", "« il dit »"],
            ["هِيَ|*تَ*قولُ", "« elle » : [[تَـ]] devant", "« elle dit »"],
            ["أَنْتَ|*تَ*قولُ", "« tu », à un homme : [[تَـ]] devant", "« tu dis »"],
            ["أَنْتِ|*تَ*قول*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "« tu dis »"],
            ["أَنا|*أَ*قولُ", "« je » : [[أَ]] devant", "« je dis »"],
            ["هُما|*يَ*قول*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "« ils disent »"],
            ["هُما|*تَ*قول*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "« elles disent »"],
            ["أَنْتُما|*تَ*قول*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous dites »"],
            ["أَنْتُما|*تَ*قول*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous dites »"],
            ["نَحْنُ|*نَ*قولُ", "« nous », à deux : [[نَـ]] devant", "« nous disons »"],
            ["هُمْ|*يَ*قول*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "« ils disent »"],
            ["هُنَّ|*يَ*قُلْ*نَ*", "« elles » : [[يَـ]] devant, le [[و]] tombe, {{sukun}}, puis [[ـنَ]]", "« elles disent »"],
            ["أَنْتُمْ|*تَ*قول*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "« vous dites »"],
            ["أَنْتُنَّ|*تَ*قُلْ*نَ*", "« vous », des femmes : [[تَـ]] devant, le [[و]] tombe, {{sukun}}, puis [[ـنَ]]", "« vous dites »"],
            ["نَحْنُ|*نَ*قولُ", "« nous » : [[نَـ]] devant", "« nous disons »"]
          ] },
          { p: "Partout le [[و]] reste, sauf devant la {{nun-niswa}}. Là, le [[ل]] prend un {{sukun}}, et il reste [[يَقُلْنَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَقولُ]]. Il reste [[قولُ]], qui commence par une voyelle : on n'ajoute rien. La fin prend un {{sukun}}, et le [[و]] tombe." },
          { coeur: true, ex: [
            ["أَنْتَ|قُلْ", "« tu », à un homme : le [[و]] tombe, {{sukun}} à la fin", "« dis ! »"],
            ["أَنْتِ|قول*ي*", "« tu », à une femme : fin [[ـي]], le [[و]] reste", "« dis ! »"],
            ["أَنْتُما|قول*ا*", "« vous », à deux personnes : fin [[ـا]], le [[و]] reste", "« dites ! »"],
            ["أَنْتُمْ|قول*وا*", "« vous », à des hommes : fin [[ـوا]], le [[و]] reste", "« dites ! »"],
            ["أَنْتُنَّ|قُلْ*نَ*", "« vous », à des femmes : le [[و]] tombe, {{sukun}}, puis [[ـنَ]]", "« dites ! »"]
          ] },
          { regle: "Pour un homme : [[قُلْ]].\nAvec [[ـي]], [[ـا]] ou [[ـوا]], le [[ل]] garde une voyelle et le [[و]] revient : [[قولي]]." }
        ] },
        { titre: "Un autre verbe : [[زارَ]]", blocs: [
          { p: "[[زارَ]] « rendre visite » a lui aussi un [[و]] au milieu : [[ز و ر]]. Il se conjugue comme [[قالَ]]." },
          { ex: [
            ["زُرْ*تُ*", "« j'ai rendu visite »", "{{madi}}"],
            ["*يَ*زور*و*نَ", "« ils rendent visite »", "{{mudari}}"],
            ["زُرْ", "« rends visite ! »", "{{amr}}"]
          ] }
        ] }
      ],
      questions: [
        { id: "s4b-1", q: "Comment dit-on « j'ai dit » ?", arChoix: true, choix: ["قُلْتُ", "قالَتْ", "أَقولُ", "قُلْنا"], bon: 0,
          pourquoi: "Devant [[ـتُ]], le [[ل]] prend un {{sukun}}. L'[[ا]] tombe et le [[ق]] prend une {{damma}}. [[قالَتْ]] veut dire « elle a dit »." },
        { id: "s4b-2", q: "Comment dit-on « ils ont dit » ?", arChoix: true, choix: ["قالوا", "قُلْنَ", "قُلْتُمْ", "يَقولونَ"], bon: 0,
          pourquoi: "Avec [[ـوا]], le [[ل]] garde une voyelle, donc l'[[ا]] reste. [[قُلْنَ]] veut dire « elles ont dit »." },
        { id: "s4b-3", q: "Pourquoi l'[[ا]] tombe-t-il dans [[قُلْتُ]] ?", choix: ["Le [[ل]] porte un {{sukun}}", "Le verbe est au {{mudari}}", "Le verbe est au féminin", "Le verbe est {{mazid}}"], bon: 0,
          pourquoi: "Une voyelle longue ne peut pas être suivie d'une lettre avec un {{sukun}}. L'[[ا]] tombe." },
        { id: "s4b-4", q: "Comment dit-on « elles disent » ?", arChoix: true, choix: ["يَقُلْنَ", "يَقولونَ", "قُلْنَ", "تَقولينَ"], bon: 0,
          pourquoi: "Devant la {{nun-niswa}}, le [[ل]] prend un {{sukun}}, et le [[و]] tombe." },
        { id: "s4b-5", q: "Comment dit-on « dis ! » à un homme ?", arChoix: true, choix: ["قُلْ", "قالَ", "يَقولُ", "قولي"], bon: 0,
          pourquoi: "La fin prend un {{sukun}}, et le [[و]] tombe. [[قولي]] se dit à une femme." },
        { id: "s4b-6", q: "Comment dit-on « dites ! » à des hommes ?", arChoix: true, choix: ["قولوا", "قالوا", "قُلْنَ", "يَقولونَ"], bon: 0,
          pourquoi: "Avec [[ـوا]], le [[ل]] garde une voyelle, et le [[و]] revient. [[قالوا]] veut dire « ils ont dit »." },
        { id: "s4b-7", q: "De quelle sorte est le {{jidhr}} de [[قالَ]] ?", choix: ["{{ajwaf}}", "{{mithal}}", "{{naqis}}", "{{mudaaf}}"], bon: 0,
          pourquoi: "Sa lettre du milieu est faible : [[ق و ل]]." },
        { id: "s4b-8", q: "Que devient le [[و]] du {{jidhr}} dans [[قالَ]] ?", choix: ["Il s'écrit [[ا]]", "Il disparaît", "Il prend une {{shadda}}", "Il devient [[ي]]"], bon: 0,
          pourquoi: "Au {{madi}}, le [[و]] du milieu s'écrit [[ا]] : [[قالَ]]." },
        { id: "s4b-9", q: "À quelle personne est ce verbe ?", ar: "قُلْتُما", arChoix: true, choix: ["أَنْتُما", "أَنْتُمْ", "هُما", "أَنْتُنَّ"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]] : « vous avez dit », à deux personnes." },
        { id: "s4b-10", q: "Comment dit-on « j'ai rendu visite » ?", arChoix: true, choix: ["زُرْتُ", "زارَتْ", "أَزورُ", "زُرْ"], bon: 0,
          pourquoi: "[[زارَ]] suit [[قالَ]] : [[زُرْتُ]], comme [[قُلْتُ]]. [[أَزورُ]] veut dire « je rends visite »." }
      ]
    },
    // --- Leçon 23 : livre p. 54 (PDF 56), le verbe باعَ à toutes les personnes
    {
      id: "s4c", titre: "Le verbe [[باعَ]] à toutes les personnes", resume: "Conjuguer « vendre », un verbe {{ajwaf}} avec [[ي]]",
      pages: [
        { titre: "Un [[ي]] au milieu", blocs: [
          { p: "[[باعَ]] « vendre » vient du {{jidhr}} formé par [[ب ي ع]]. Sa lettre du milieu est un [[ي]] : il est {{ajwaf}}, comme [[قالَ]]." },
          { ex: [
            ["باعَ", "« il a vendu »", "{{madi}}"],
            ["يَبيعُ", "« il vend »", "{{mudari}}"],
            ["بِعْ", "« vends ! »", "{{amr}}"]
          ] },
          { p: "La règle est celle de [[قالَ]] : quand la 3e lettre prend un {{sukun}}, la voyelle longue tombe. Mais la voyelle courte qui reste est une {{kasra}}, celle du [[ي]]." },
          { regle: "[[قالَ]] donne [[قُلْتُ]], avec une {{damma}}.\n[[باعَ]] donne [[بِعْتُ]], avec une {{kasra}}." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|باعَ", "« il » : aucune fin", "« il a vendu »"],
            ["هِيَ|باعَ*تْ*", "« elle » : fin [[ـتْ]]", "« elle a vendu »"],
            ["أَنْتَ|بِعْ*تَ*", "« tu », à un homme : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـتَ]]", "« tu as vendu »"],
            ["أَنْتِ|بِعْ*تِ*", "« tu », à une femme : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـتِ]]", "« tu as vendu »"],
            ["أَنا|بِعْ*تُ*", "« je » : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـتُ]]", "« j'ai vendu »"],
            ["هُما|باعَ*ا*", "« ils », eux deux : fin [[ـا]]", "« ils ont vendu »"],
            ["هُما|باعَ*تا*", "« elles », elles deux : fin [[ـتا]]", "« elles ont vendu »"],
            ["أَنْتُما|بِعْ*تُما*", "« vous », deux hommes : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـتُما]]", "« vous avez vendu »"],
            ["أَنْتُما|بِعْ*تُما*", "« vous », deux femmes : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـتُما]]", "« vous avez vendu »"],
            ["نَحْنُ|بِعْ*نا*", "« nous », à deux : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـنا]]", "« nous avons vendu »"],
            ["هُمْ|باعُ*وا*", "« ils » : fin [[ـوا]]", "« ils ont vendu »"],
            ["هُنَّ|بِعْ*نَ*", "« elles » : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـنَ]]", "« elles ont vendu »"],
            ["أَنْتُمْ|بِعْ*تُمْ*", "« vous », des hommes : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـتُمْ]]", "« vous avez vendu »"],
            ["أَنْتُنَّ|بِعْ*تُنَّ*", "« vous », des femmes : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـتُنَّ]]", "« vous avez vendu »"],
            ["نَحْنُ|بِعْ*نا*", "« nous » : l'[[ا]] tombe, {{kasra}} sur [[ب]], {{sukun}}, puis [[ـنا]]", "« nous avons vendu »"]
          ] },
          { p: "Les mêmes lignes que pour [[قالَ]] perdent l'[[ا]]. La différence est la voyelle du [[ب]] : [[بِعْتُ]], et non [[بُعْتُ]]." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*بيعُ", "« il » : [[يَـ]] devant", "« il vend »"],
            ["هِيَ|*تَ*بيعُ", "« elle » : [[تَـ]] devant", "« elle vend »"],
            ["أَنْتَ|*تَ*بيعُ", "« tu », à un homme : [[تَـ]] devant", "« tu vends »"],
            ["أَنْتِ|*تَ*بيع*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "« tu vends »"],
            ["أَنا|*أَ*بيعُ", "« je » : [[أَ]] devant", "« je vends »"],
            ["هُما|*يَ*بيع*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "« ils vendent »"],
            ["هُما|*تَ*بيع*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "« elles vendent »"],
            ["أَنْتُما|*تَ*بيع*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous vendez »"],
            ["أَنْتُما|*تَ*بيع*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous vendez »"],
            ["نَحْنُ|*نَ*بيعُ", "« nous », à deux : [[نَـ]] devant", "« nous vendons »"],
            ["هُمْ|*يَ*بيع*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "« ils vendent »"],
            ["هُنَّ|*يَ*بِعْ*نَ*", "« elles » : [[يَـ]] devant, le [[ي]] tombe, {{sukun}}, puis [[ـنَ]]", "« elles vendent »"],
            ["أَنْتُمْ|*تَ*بيع*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "« vous vendez »"],
            ["أَنْتُنَّ|*تَ*بِعْ*نَ*", "« vous », des femmes : [[تَـ]] devant, le [[ي]] tombe, {{sukun}}, puis [[ـنَ]]", "« vous vendez »"],
            ["نَحْنُ|*نَ*بيعُ", "« nous » : [[نَـ]] devant", "« nous vendons »"]
          ] },
          { p: "On entend un « i » long : [[يَبيعُ]]. Devant la {{nun-niswa}}, il redevient court : [[يَبِعْنَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَبيعُ]]. La fin prend un {{sukun}}, et le [[ي]] tombe : [[بِعْ]]." },
          { coeur: true, ex: [
            ["أَنْتَ|بِعْ", "« tu », à un homme : le [[ي]] tombe, {{sukun}} à la fin", "« vends ! »"],
            ["أَنْتِ|بيع*ي*", "« tu », à une femme : fin [[ـي]], le [[ي]] reste", "« vends ! »"],
            ["أَنْتُما|بيع*ا*", "« vous », à deux personnes : fin [[ـا]], le [[ي]] reste", "« vendez ! »"],
            ["أَنْتُمْ|بيع*وا*", "« vous », à des hommes : fin [[ـوا]], le [[ي]] reste", "« vendez ! »"],
            ["أَنْتُنَّ|بِعْ*نَ*", "« vous », à des femmes : le [[ي]] tombe, {{sukun}}, puis [[ـنَ]]", "« vendez ! »"]
          ] }
        ] },
        { titre: "D'autres verbes", blocs: [
          { p: "[[سارَ]] « marcher » ([[س ي ر]]) suit [[باعَ]] partout." },
          { ex: [
            ["سِرْ*تُ*", "« j'ai marché »", "{{madi}}"],
            ["*يَ*سير*و*نَ", "« ils marchent »", "{{mudari}}"],
            ["سِرْ", "« marche ! »", "{{amr}}"]
          ] },
          { p: "[[جاءَ]] « venir » a aussi un [[ي]] au milieu : [[ج ي ء]]. Au {{mudari}}, il fait [[يَجيءُ]], comme [[يَبيعُ]]." },
          { racine: ["u7-09"] }
        ] }
      ],
      questions: [
        { id: "s4c-1", q: "Comment dit-on « j'ai vendu » ?", arChoix: true, choix: ["بِعْتُ", "بُعْتُ", "باعَتْ", "أَبيعُ"], bon: 0,
          pourquoi: "L'[[ا]] tombe, et le [[ب]] prend une {{kasra}}, celle du [[ي]] du {{jidhr}}. [[أَبيعُ]] veut dire « je vends »." },
        { id: "s4c-2", q: "Pourquoi [[بِعْتُ]] a-t-il une {{kasra}}, alors que [[قُلْتُ]] a une {{damma}} ?", choix: ["La lettre du milieu est [[ي]], et non [[و]]", "Le verbe est au féminin", "Le verbe est {{mazid}}", "Le verbe est au {{mudari}}"], bon: 0,
          pourquoi: "Le {{jidhr}} de [[باعَ]] est [[ب ي ع]], celui de [[قالَ]] est [[ق و ل]]. La voyelle courte suit la lettre faible." },
        { id: "s4c-3", q: "Comment dit-on « il vend » ?", arChoix: true, choix: ["يَبيعُ", "يَبوعُ", "باعَ", "بِعْ"], bon: 0,
          pourquoi: "On entend le [[ي]] du {{jidhr}} : [[يَبيعُ]]." },
        { id: "s4c-4", q: "Comment dit-on « elles vendent » ?", arChoix: true, choix: ["يَبِعْنَ", "يَبيعونَ", "بِعْنَ", "تَبيعينَ"], bon: 0,
          pourquoi: "Devant la {{nun-niswa}}, le [[ع]] prend un {{sukun}}, et le [[ي]] tombe." },
        { id: "s4c-5", q: "Comment dit-on « vends ! » à une femme ?", arChoix: true, choix: ["بيعي", "بِعْ", "باعَتْ", "تَبيعينَ"], bon: 0,
          pourquoi: "Avec [[ـي]], le [[ع]] garde une voyelle, et le [[ي]] du {{jidhr}} revient." },
        { id: "s4c-6", q: "Comment dit-on « ils ont vendu » ?", arChoix: true, choix: ["باعوا", "بِعْنَ", "بيعوا", "يَبيعونَ"], bon: 0,
          pourquoi: "Avec [[ـوا]], l'[[ا]] reste. [[بيعوا]] veut dire « vendez ! »." },
        { id: "s4c-7", q: "De quelle sorte est le {{jidhr}} de [[باعَ]] ?", choix: ["{{ajwaf}}", "{{mithal}}", "{{naqis}}", "{{lafif}}"], bon: 0,
          pourquoi: "Sa lettre du milieu est faible : [[ب ي ع]]." },
        { id: "s4c-8", q: "À quelle personne est ce verbe ?", ar: "بِعْنا", arChoix: true, choix: ["نَحْنُ", "هُنَّ", "أَنا", "هُما"], bon: 0,
          pourquoi: "La fin [[ـنا]] va avec [[نَحْنُ]] : « nous avons vendu »." },
        { id: "s4c-9", q: "Comment dit-on « marche ! » à un homme ?", arChoix: true, choix: ["سِرْ", "سارَ", "يَسيرُ", "سيري"], bon: 0,
          pourquoi: "[[سارَ]] suit [[باعَ]] : [[سِرْ]], comme [[بِعْ]]. [[سيري]] se dit à une femme." }
      ]
    },
    // --- Leçon 24 : livre p. 55 (PDF 57), le verbe خافَ à toutes les personnes
    {
      id: "s4d", titre: "Le verbe [[خافَ]] à toutes les personnes", resume: "Conjuguer « craindre », un verbe {{ajwaf}} avec [[ا]] au {{mudari}}",
      pages: [
        { titre: "Un [[ا]] aussi au {{mudari}}", blocs: [
          { p: "[[خافَ]] « craindre, avoir peur » vient du {{jidhr}} formé par [[خ و ف]]. Il est {{ajwaf}}, comme [[قالَ]]." },
          { ex: [
            ["خافَ", "« il a craint »", "{{madi}}"],
            ["يَخافُ", "« il craint »", "{{mudari}}"],
            ["خَفْ", "« crains ! »", "{{amr}}"]
          ] },
          { p: "Au {{mudari}}, on entend un « a » long : [[يَخافُ]], et non [[يَخوفُ]]. Au {{madi}}, quand l'[[ا]] tombe, le [[خ]] prend une {{kasra}} : [[خِفْتُ]]." },
          { regle: "{{madi}} : [[خِفْتُ]], comme [[بِعْتُ]].\n{{mudari}} : [[يَخافُ]], avec un [[ا]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { p: "Au {{madi}}, [[خافَ]] suit le modèle de [[باعَ]] : [[خِفْتُ]], comme [[بِعْتُ]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|خافَ", "« il » : aucune fin", "« il a craint »"],
            ["هِيَ|خافَ*تْ*", "« elle » : fin [[ـتْ]]", "« elle a craint »"],
            ["أَنْتَ|خِفْ*تَ*", "« tu », à un homme : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـتَ]]", "« tu as craint »"],
            ["أَنْتِ|خِفْ*تِ*", "« tu », à une femme : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـتِ]]", "« tu as craint »"],
            ["أَنا|خِفْ*تُ*", "« je » : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـتُ]]", "« j'ai craint »"],
            ["هُما|خافَ*ا*", "« ils », eux deux : fin [[ـا]]", "« ils ont craint »"],
            ["هُما|خافَ*تا*", "« elles », elles deux : fin [[ـتا]]", "« elles ont craint »"],
            ["أَنْتُما|خِفْ*تُما*", "« vous », deux hommes : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـتُما]]", "« vous avez craint »"],
            ["أَنْتُما|خِفْ*تُما*", "« vous », deux femmes : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـتُما]]", "« vous avez craint »"],
            ["نَحْنُ|خِفْ*نا*", "« nous », à deux : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـنا]]", "« nous avons craint »"],
            ["هُمْ|خافُ*وا*", "« ils » : fin [[ـوا]]", "« ils ont craint »"],
            ["هُنَّ|خِفْ*نَ*", "« elles » : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـنَ]]", "« elles ont craint »"],
            ["أَنْتُمْ|خِفْ*تُمْ*", "« vous », des hommes : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـتُمْ]]", "« vous avez craint »"],
            ["أَنْتُنَّ|خِفْ*تُنَّ*", "« vous », des femmes : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـتُنَّ]]", "« vous avez craint »"],
            ["نَحْنُ|خِفْ*نا*", "« nous » : l'[[ا]] tombe, {{kasra}} sur [[خ]], {{sukun}}, puis [[ـنا]]", "« nous avons craint »"]
          ] }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*خافُ", "« il » : [[يَـ]] devant", "« il craint »"],
            ["هِيَ|*تَ*خافُ", "« elle » : [[تَـ]] devant", "« elle craint »"],
            ["أَنْتَ|*تَ*خافُ", "« tu », à un homme : [[تَـ]] devant", "« tu crains »"],
            ["أَنْتِ|*تَ*خاف*ي*نَ", "« tu », à une femme : [[تَـ]] devant, [[ـينَ]] derrière", "« tu crains »"],
            ["أَنا|*أَ*خافُ", "« je » : [[أَ]] devant", "« je crains »"],
            ["هُما|*يَ*خاف*ا*نِ", "« ils », eux deux : [[يَـ]] devant, [[ـانِ]] derrière", "« ils craignent »"],
            ["هُما|*تَ*خاف*ا*نِ", "« elles », elles deux : [[تَـ]] devant, [[ـانِ]] derrière", "« elles craignent »"],
            ["أَنْتُما|*تَ*خاف*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous craignez »"],
            ["أَنْتُما|*تَ*خاف*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, [[ـانِ]] derrière", "« vous craignez »"],
            ["نَحْنُ|*نَ*خافُ", "« nous », à deux : [[نَـ]] devant", "« nous craignons »"],
            ["هُمْ|*يَ*خاف*و*نَ", "« ils » : [[يَـ]] devant, [[ـونَ]] derrière", "« ils craignent »"],
            ["هُنَّ|*يَ*خَفْ*نَ*", "« elles » : [[يَـ]] devant, l'[[ا]] tombe, {{sukun}}, puis [[ـنَ]]", "« elles craignent »"],
            ["أَنْتُمْ|*تَ*خاف*و*نَ", "« vous », des hommes : [[تَـ]] devant, [[ـونَ]] derrière", "« vous craignez »"],
            ["أَنْتُنَّ|*تَ*خَفْ*نَ*", "« vous », des femmes : [[تَـ]] devant, l'[[ا]] tombe, {{sukun}}, puis [[ـنَ]]", "« vous craignez »"],
            ["نَحْنُ|*نَ*خافُ", "« nous » : [[نَـ]] devant", "« nous craignons »"]
          ] },
          { p: "L'[[ا]] reste partout, sauf devant la {{nun-niswa}}. Là, il tombe et le [[خ]] garde une {{fatha}} : [[يَخَفْنَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَخافُ]]. La fin prend un {{sukun}}, l'[[ا]] tombe, et il reste [[خَفْ]]." },
          { coeur: true, ex: [
            ["أَنْتَ|خَفْ", "« tu », à un homme : l'[[ا]] tombe, {{sukun}} à la fin", "« crains ! »"],
            ["أَنْتِ|خاف*ي*", "« tu », à une femme : fin [[ـي]], l'[[ا]] reste", "« crains ! »"],
            ["أَنْتُما|خاف*ا*", "« vous », à deux personnes : fin [[ـا]], l'[[ا]] reste", "« craignez ! »"],
            ["أَنْتُمْ|خاف*وا*", "« vous », à des hommes : fin [[ـوا]], l'[[ا]] reste", "« craignez ! »"],
            ["أَنْتُنَّ|خَفْ*نَ*", "« vous », à des femmes : l'[[ا]] tombe, {{sukun}}, puis [[ـنَ]]", "« craignez ! »"]
          ] }
        ] },
        { titre: "Un autre verbe : [[نامَ]]", blocs: [
          { p: "[[نامَ]] « dormir » ([[ن و م]]) se conjugue comme [[خافَ]]." },
          { racine: ["u4-01"] },
          { ex: [
            ["نِمْ*تُ*", "« j'ai dormi »", "{{madi}}"],
            ["*يَ*نام*و*نَ", "« ils dorment »", "{{mudari}}"],
            ["نَمْ", "« dors ! »", "{{amr}}"]
          ] },
          { p: "Pour savoir si un verbe {{ajwaf}} fait [[يَقولُ]], [[يَبيعُ]] ou [[يَخافُ]], il faut l'apprendre avec son {{mudari}}, comme pour [[دَرَسَ]] et [[ذَهَبَ]]." }
        ] }
      ],
      questions: [
        { id: "s4d-1", q: "Comment dit-on « il craint » ?", arChoix: true, choix: ["يَخافُ", "يَخوفُ", "خافَ", "خَفْ"], bon: 0,
          pourquoi: "Au {{mudari}}, [[خافَ]] garde un [[ا]] : [[يَخافُ]]." },
        { id: "s4d-2", q: "Comment dit-on « j'ai craint » ?", arChoix: true, choix: ["خِفْتُ", "خُفْتُ", "خافَتْ", "أَخافُ"], bon: 0,
          pourquoi: "L'[[ا]] tombe et le [[خ]] prend une {{kasra}}, comme [[بِعْتُ]]. [[أَخافُ]] veut dire « je crains »." },
        { id: "s4d-3", q: "Comment dit-on « crains ! » à un homme ?", arChoix: true, choix: ["خَفْ", "خِفْ", "خافَ", "خافي"], bon: 0,
          pourquoi: "On enlève le [[تَـ]] de [[تَخافُ]] : la fin prend un {{sukun}}, l'[[ا]] tombe, et le [[خ]] garde sa {{fatha}}." },
        { id: "s4d-4", q: "Comment dit-on « elles craignent » ?", arChoix: true, choix: ["يَخَفْنَ", "يَخافونَ", "خِفْنَ", "تَخافينَ"], bon: 0,
          pourquoi: "Devant la {{nun-niswa}}, l'[[ا]] tombe. [[خِفْنَ]] veut dire « elles ont craint »." },
        { id: "s4d-5", q: "Comment dit-on « craignez ! » à des hommes ?", arChoix: true, choix: ["خافوا", "خِفْتُمْ", "يَخافونَ", "خَفْنَ"], bon: 0,
          pourquoi: "Avec [[ـوا]], le [[ف]] garde une voyelle et l'[[ا]] reste." },
        { id: "s4d-6", q: "À quelle personne est ce verbe ?", ar: "تَخافينَ", arChoix: true, choix: ["أَنْتِ", "أَنْتَ", "هِيَ", "أَنْتُمْ"], bon: 0,
          pourquoi: "[[تَـ]] devant et [[ـينَ]] derrière : « tu crains », à une femme." },
        { id: "s4d-7", q: "Quelle est la lettre faible du {{jidhr}} de [[خافَ]] ?", choix: ["Un [[و]], à la 2e place", "Un [[و]], à la 1re place", "Un [[ي]], à la 2e place", "Un [[ي]], à la 3e place"], bon: 0,
          pourquoi: "Le {{jidhr}} est formé par [[خ و ف]]. On ne voit pas le [[و]], ni au {{madi}} ni au {{mudari}}." },
        { id: "s4d-8", q: "Comment dit-on « dors ! » à un homme ?", arChoix: true, choix: ["نَمْ", "نامَ", "يَنامُ", "نامي"], bon: 0,
          pourquoi: "[[نامَ]] suit [[خافَ]] : [[نَمْ]], comme [[خَفْ]]. [[نامي]] se dit à une femme." },
        { id: "s4d-9", q: "Comment dit-on « j'ai dormi » ?", arChoix: true, choix: ["نِمْتُ", "نُمْتُ", "أَنامُ", "نامَتْ"], bon: 0,
          pourquoi: "[[نامَ]] fait [[نِمْتُ]], avec une {{kasra}}, comme [[خِفْتُ]]." }
      ]
    },
    // --- Leçon 25 : livre p. 56 (PDF 58), le verbe دَعا à toutes les personnes
    {
      id: "s4e", titre: "Le verbe [[دَعا]] à toutes les personnes", resume: "Conjuguer « appeler », un verbe {{naqis}}",
      pages: [
        { titre: "Une lettre faible à la fin", blocs: [
          { p: "[[دَعا]] « appeler, invoquer » vient du {{jidhr}} formé par [[د ع و]]. Sa dernière lettre est un [[و]] : il est {{naqis}}." },
          { ex: [
            ["دَعا", "« il a appelé »", "{{madi}}"],
            ["يَدْعو", "« il appelle »", "{{mudari}}"],
            ["اُدْعُ", "« appelle ! »", "{{amr}}"]
          ] },
          { p: "C'est la dernière lettre qui reçoit les fins. Comme elle est faible, elle change de forme, et elle tombe souvent : c'est pour cela qu'on dit {{naqis}}, « incomplet »." },
          { regle: "Fin qui commence par [[ت]] ou [[ن]] : le [[و]] revient, [[دَعَوْتُ]].\nFin [[ـتْ]], [[ـتا]] ou [[ـوا]] : le [[و]] tombe, [[دَعَتْ]], [[دَعَوْا]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|دَعا", "« il » : le [[و]] s'écrit [[ا]]", "« il a appelé »"],
            ["هِيَ|دَعَ*تْ*", "« elle » : le [[و]] tombe, fin [[ـتْ]]", "« elle a appelé »"],
            ["أَنْتَ|دَعَوْ*تَ*", "« tu », à un homme : le [[و]] revient, {{sukun}}, puis [[ـتَ]]", "« tu as appelé »"],
            ["أَنْتِ|دَعَوْ*تِ*", "« tu », à une femme : le [[و]] revient, {{sukun}}, puis [[ـتِ]]", "« tu as appelé »"],
            ["أَنا|دَعَوْ*تُ*", "« je » : le [[و]] revient, {{sukun}}, puis [[ـتُ]]", "« j'ai appelé »"],
            ["هُما|دَعَو*ا*", "« ils », eux deux : le [[و]] revient, fin [[ـا]]", "« ils ont appelé »"],
            ["هُما|دَعَ*تا*", "« elles », elles deux : le [[و]] tombe, fin [[ـتا]]", "« elles ont appelé »"],
            ["أَنْتُما|دَعَوْ*تُما*", "« vous », deux hommes : le [[و]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez appelé »"],
            ["أَنْتُما|دَعَوْ*تُما*", "« vous », deux femmes : le [[و]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez appelé »"],
            ["نَحْنُ|دَعَوْ*نا*", "« nous », à deux : le [[و]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons appelé »"],
            ["هُمْ|دَعَ*وْا*", "« ils » : le [[و]] tombe, fin [[ـوْا]]", "« ils ont appelé »"],
            ["هُنَّ|دَعَوْ*نَ*", "« elles » : le [[و]] revient, {{sukun}}, puis [[ـنَ]]", "« elles ont appelé »"],
            ["أَنْتُمْ|دَعَوْ*تُمْ*", "« vous », des hommes : le [[و]] revient, {{sukun}}, puis [[ـتُمْ]]", "« vous avez appelé »"],
            ["أَنْتُنَّ|دَعَوْ*تُنَّ*", "« vous », des femmes : le [[و]] revient, {{sukun}}, puis [[ـتُنَّ]]", "« vous avez appelé »"],
            ["نَحْنُ|دَعَوْ*نا*", "« nous » : le [[و]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons appelé »"]
          ] },
          { p: "Pour deux hommes, on garde le [[و]] : [[دَعَوا]]. Pour plusieurs, il tombe : [[دَعَوْا]]. On les distingue à l'oreille, « da'awâ » et « da'aw »." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*دْعو", "« il » : [[يَـ]] devant, [[ـو]] sans voyelle", "« il appelle »"],
            ["هِيَ|*تَ*دْعو", "« elle » : [[تَـ]] devant, [[ـو]] sans voyelle", "« elle appelle »"],
            ["أَنْتَ|*تَ*دْعو", "« tu », à un homme : [[تَـ]] devant, [[ـو]] sans voyelle", "« tu appelles »"],
            ["أَنْتِ|*تَ*دْع*ي*نَ", "« tu », à une femme : [[تَـ]] devant, le [[و]] tombe, [[ـينَ]] derrière", "« tu appelles »"],
            ["أَنا|*أَ*دْعو", "« je » : [[أَ]] devant, [[ـو]] sans voyelle", "« j'appelle »"],
            ["هُما|*يَ*دْعُو*ا*نِ", "« ils », eux deux : [[يَـ]] devant, le [[و]] reste, [[ـانِ]] derrière", "« ils appellent »"],
            ["هُما|*تَ*دْعُو*ا*نِ", "« elles », elles deux : [[تَـ]] devant, le [[و]] reste, [[ـانِ]] derrière", "« elles appellent »"],
            ["أَنْتُما|*تَ*دْعُو*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, le [[و]] reste, [[ـانِ]] derrière", "« vous appelez »"],
            ["أَنْتُما|*تَ*دْعُو*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, le [[و]] reste, [[ـانِ]] derrière", "« vous appelez »"],
            ["نَحْنُ|*نَ*دْعو", "« nous », à deux : [[نَـ]] devant, [[ـو]] sans voyelle", "« nous appelons »"],
            ["هُمْ|*يَ*دْع*و*نَ", "« ils » : [[يَـ]] devant, le [[و]] tombe, [[ـونَ]] derrière", "« ils appellent »"],
            ["هُنَّ|*يَ*دْعو*نَ*", "« elles » : [[يَـ]] devant, le [[و]] reste, [[ـنَ]] derrière", "« elles appellent »"],
            ["أَنْتُمْ|*تَ*دْع*و*نَ", "« vous », des hommes : [[تَـ]] devant, le [[و]] tombe, [[ـونَ]] derrière", "« vous appelez »"],
            ["أَنْتُنَّ|*تَ*دْعو*نَ*", "« vous », des femmes : [[تَـ]] devant, le [[و]] reste, [[ـنَ]] derrière", "« vous appelez »"],
            ["نَحْنُ|*نَ*دْعو", "« nous » : [[نَـ]] devant, [[ـو]] sans voyelle", "« nous appelons »"]
          ] },
          { p: "Les fins ressemblent à celles de [[يَدْرُسُ]], mais la {{damma}} de la fin ne s'entend pas : [[يَدْعو]]." },
          { p: "Regardez [[هُمْ]] et [[هُنَّ]]. Les deux disent [[يَدْعونَ]]. Pour [[هُمْ]], le [[و]] du {{jidhr}} est tombé, et [[ـونَ]] est la fin du pluriel. Pour [[هُنَّ]], le [[و]] est celui du {{jidhr}}, suivi de la {{nun-niswa}}. Seule la phrase permet de les distinguer. Il en va de même pour [[أَنْتُمْ]] et [[أَنْتُنَّ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَدْعو]]. Il reste [[دْعو]], qui commence par un {{sukun}} : on ajoute [[اُ]], comme pour [[اُدْرُسْ]]. Là où [[اُدْرُسْ]] prend un {{sukun}}, le [[و]] tombe." },
          { coeur: true, ex: [
            ["أَنْتَ|*اُ*دْعُ", "« tu », à un homme : [[اُ]] devant, le [[و]] tombe", "« appelle ! »"],
            ["أَنْتِ|*اُ*دْع*ي*", "« tu », à une femme : [[اُ]] devant, le [[و]] tombe, fin [[ـي]]", "« appelle ! »"],
            ["أَنْتُما|*اُ*دْعُو*ا*", "« vous », à deux personnes : [[اُ]] devant, le [[و]] reste, fin [[ـا]]", "« appelez ! »"],
            ["أَنْتُمْ|*اُ*دْع*وا*", "« vous », à des hommes : [[اُ]] devant, le [[و]] tombe, fin [[ـوا]]", "« appelez ! »"],
            ["أَنْتُنَّ|*اُ*دْعو*نَ*", "« vous », à des femmes : [[اُ]] devant, le [[و]] reste, fin [[ـنَ]]", "« appelez ! »"]
          ] },
          { regle: "Pour un homme : [[اُدْعُ]], sans [[و]].\nPour des hommes : [[اُدْعوا]], qui s'écrit comme pour deux personnes, mais se prononce plus court." }
        ] },
        { titre: "Un autre verbe : [[رَجا]]", blocs: [
          { p: "[[رَجا]] « espérer » ([[ر ج و]]) se conjugue comme [[دَعا]]." },
          { ex: [
            ["رَجَوْ*تُ*", "« j'ai espéré »", "{{madi}}"],
            ["*يَ*رْجو", "« il espère »", "{{mudari}}"],
            ["*اُ*رْجُ", "« espère ! »", "{{amr}}"]
          ] }
        ] }
      ],
      questions: [
        { id: "s4e-1", q: "Comment dit-on « j'ai appelé » ?", arChoix: true, choix: ["دَعَوْتُ", "دَعَتْ", "أَدْعو", "دَعَوْنا"], bon: 0,
          pourquoi: "Devant [[ـتُ]], le [[و]] du {{jidhr}} revient : [[دَعَوْتُ]]. [[دَعَتْ]] veut dire « elle a appelé »." },
        { id: "s4e-2", q: "Comment dit-on « elle a appelé » ?", arChoix: true, choix: ["دَعَتْ", "دَعَوْتُ", "تَدْعو", "دَعَتا"], bon: 0,
          pourquoi: "Devant [[ـتْ]], le [[و]] tombe. [[دَعَتا]] se dit de deux femmes." },
        { id: "s4e-3", q: "Comment dit-on « ils ont appelé », eux tous ?", arChoix: true, choix: ["دَعَوْا", "دَعَوْنَ", "دَعَتا", "يَدْعونَ"], bon: 0,
          pourquoi: "Devant la {{waw-jamaa}}, le [[و]] du {{jidhr}} tombe. [[دَعَوْنَ]] veut dire « elles ont appelé »." },
        { id: "s4e-4", q: "Comment dit-on « il appelle » ?", arChoix: true, choix: ["يَدْعو", "دَعا", "يَدْعونَ", "اُدْعُ"], bon: 0,
          pourquoi: "Au {{mudari}}, le [[و]] du {{jidhr}} termine le mot, sans voyelle : [[يَدْعو]]." },
        { id: "s4e-5", q: "Comment dit-on « tu appelles », à une femme ?", arChoix: true, choix: ["تَدْعينَ", "تَدْعو", "دَعَوْتِ", "اُدْعي"], bon: 0,
          pourquoi: "Le [[و]] tombe, et il reste [[ـينَ]]. [[اُدْعي]] veut dire « appelle ! » à une femme." },
        { id: "s4e-6", q: "Comment dit-on « appelle ! » à un homme ?", arChoix: true, choix: ["اُدْعُ", "اُدْعو", "دَعا", "اُدْعي"], bon: 0,
          pourquoi: "On ajoute [[اُ]] devant, et le [[و]] tombe à la fin : [[اُدْعُ]]." },
        { id: "s4e-7", q: "À quelle personne est ce verbe ?", ar: "دَعَوْتُنَّ", arChoix: true, choix: ["أَنْتُنَّ", "هُنَّ", "أَنْتُمْ", "أَنْتِ"], bon: 0,
          pourquoi: "La fin [[ـتُنَّ]] va avec [[أَنْتُنَّ]] : « vous avez appelé », à des femmes." },
        { id: "s4e-8", q: "De quelle sorte est le {{jidhr}} de [[دَعا]] ?", choix: ["{{naqis}}", "{{ajwaf}}", "{{mithal}}", "{{mahmuz}}"], bon: 0,
          pourquoi: "Sa dernière lettre est faible : [[د ع و]]." },
        { id: "s4e-9", q: "Que devient le [[و]] du {{jidhr}} dans [[دَعا]] ?", choix: ["Il s'écrit [[ا]]", "Il disparaît", "Il devient [[ي]]", "Il prend une {{shadda}}"], bon: 0,
          pourquoi: "Au bout du mot, au {{madi}}, le [[و]] s'écrit [[ا]] : [[دَعا]]." },
        { id: "s4e-10", q: "Pourquoi dit-on {{naqis}}, « incomplet », pour [[دَعا]] ?", choix: ["Sa dernière lettre tombe souvent", "Il n'a que deux lettres", "Il n'a pas de {{mudari}}", "Il n'a pas d'{{amr}}"], bon: 0,
          pourquoi: "La dernière lettre du {{jidhr}} tombe souvent : [[دَعَتْ]], [[اُدْعُ]]." },
        { id: "s4e-11", q: "Comment dit-on « j'ai espéré » ?", arChoix: true, choix: ["رَجَوْتُ", "رَجَتْ", "أَرْجو", "اُرْجُ"], bon: 0,
          pourquoi: "[[رَجا]] suit [[دَعا]] : [[رَجَوْتُ]], comme [[دَعَوْتُ]]." }
      ]
    },
    // --- Leçon 26 : livre p. 57 (PDF 59), le verbe رَمى à toutes les personnes
    {
      id: "s4f", titre: "Le verbe [[رَمى]] à toutes les personnes", resume: "Conjuguer « lancer », un verbe {{naqis}} avec [[ي]]",
      pages: [
        { titre: "Un [[ي]] à la fin", blocs: [
          { p: "[[رَمى]] « lancer » vient du {{jidhr}} formé par [[ر م ي]]. Sa dernière lettre est un [[ي]] : il est {{naqis}}, comme [[دَعا]]." },
          { ex: [
            ["رَمى", "« il a lancé »", "{{madi}}"],
            ["يَرْمي", "« il lance »", "{{mudari}}"],
            ["اِرْمِ", "« lance ! »", "{{amr}}"]
          ] },
          { p: "Au bout du mot, au {{madi}}, le [[ي]] s'écrit [[ى]], un alif sans points qu'on prononce « a » long. Le reste suit [[دَعا]], avec [[ي]] à la place de [[و]]." },
          { regle: "Le [[و]] de [[دَعَوْتُ]] devient [[ي]] : [[رَمَيْتُ]].\nAu {{mudari}}, on entend un « i » long : [[يَرْمي]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|رَمى", "« il » : le [[ي]] s'écrit [[ى]]", "« il a lancé »"],
            ["هِيَ|رَمَ*تْ*", "« elle » : le [[ي]] tombe, fin [[ـتْ]]", "« elle a lancé »"],
            ["أَنْتَ|رَمَيْ*تَ*", "« tu », à un homme : le [[ي]] revient, {{sukun}}, puis [[ـتَ]]", "« tu as lancé »"],
            ["أَنْتِ|رَمَيْ*تِ*", "« tu », à une femme : le [[ي]] revient, {{sukun}}, puis [[ـتِ]]", "« tu as lancé »"],
            ["أَنا|رَمَيْ*تُ*", "« je » : le [[ي]] revient, {{sukun}}, puis [[ـتُ]]", "« j'ai lancé »"],
            ["هُما|رَمَي*ا*", "« ils », eux deux : le [[ي]] revient, fin [[ـا]]", "« ils ont lancé »"],
            ["هُما|رَمَ*تا*", "« elles », elles deux : le [[ي]] tombe, fin [[ـتا]]", "« elles ont lancé »"],
            ["أَنْتُما|رَمَيْ*تُما*", "« vous », deux hommes : le [[ي]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez lancé »"],
            ["أَنْتُما|رَمَيْ*تُما*", "« vous », deux femmes : le [[ي]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez lancé »"],
            ["نَحْنُ|رَمَيْ*نا*", "« nous », à deux : le [[ي]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons lancé »"],
            ["هُمْ|رَمَ*وْا*", "« ils » : le [[ي]] tombe, fin [[ـوْا]]", "« ils ont lancé »"],
            ["هُنَّ|رَمَيْ*نَ*", "« elles » : le [[ي]] revient, {{sukun}}, puis [[ـنَ]]", "« elles ont lancé »"],
            ["أَنْتُمْ|رَمَيْ*تُمْ*", "« vous », des hommes : le [[ي]] revient, {{sukun}}, puis [[ـتُمْ]]", "« vous avez lancé »"],
            ["أَنْتُنَّ|رَمَيْ*تُنَّ*", "« vous », des femmes : le [[ي]] revient, {{sukun}}, puis [[ـتُنَّ]]", "« vous avez lancé »"],
            ["نَحْنُ|رَمَيْ*نا*", "« nous » : le [[ي]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons lancé »"]
          ] },
          { p: "Les mêmes lignes que pour [[دَعا]] perdent la lettre faible : [[رَمَتْ]], [[رَمَتا]], [[رَمَوْا]]." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*رْمي", "« il » : [[يَـ]] devant, [[ـي]] sans voyelle", "« il lance »"],
            ["هِيَ|*تَ*رْمي", "« elle » : [[تَـ]] devant, [[ـي]] sans voyelle", "« elle lance »"],
            ["أَنْتَ|*تَ*رْمي", "« tu », à un homme : [[تَـ]] devant, [[ـي]] sans voyelle", "« tu lances »"],
            ["أَنْتِ|*تَ*رْم*ي*نَ", "« tu », à une femme : [[تَـ]] devant, le [[ي]] tombe, [[ـينَ]] derrière", "« tu lances »"],
            ["أَنا|*أَ*رْمي", "« je » : [[أَ]] devant, [[ـي]] sans voyelle", "« je lance »"],
            ["هُما|*يَ*رْمِي*ا*نِ", "« ils », eux deux : [[يَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« ils lancent »"],
            ["هُما|*تَ*رْمِي*ا*نِ", "« elles », elles deux : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« elles lancent »"],
            ["أَنْتُما|*تَ*رْمِي*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« vous lancez »"],
            ["أَنْتُما|*تَ*رْمِي*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« vous lancez »"],
            ["نَحْنُ|*نَ*رْمي", "« nous », à deux : [[نَـ]] devant, [[ـي]] sans voyelle", "« nous lançons »"],
            ["هُمْ|*يَ*رْم*و*نَ", "« ils » : [[يَـ]] devant, le [[ي]] tombe, [[ـونَ]] derrière", "« ils lancent »"],
            ["هُنَّ|*يَ*رْمي*نَ*", "« elles » : [[يَـ]] devant, le [[ي]] reste, [[ـنَ]] derrière", "« elles lancent »"],
            ["أَنْتُمْ|*تَ*رْم*و*نَ", "« vous », des hommes : [[تَـ]] devant, le [[ي]] tombe, [[ـونَ]] derrière", "« vous lancez »"],
            ["أَنْتُنَّ|*تَ*رْمي*نَ*", "« vous », des femmes : [[تَـ]] devant, le [[ي]] reste, [[ـنَ]] derrière", "« vous lancez »"],
            ["نَحْنُ|*نَ*رْمي", "« nous » : [[نَـ]] devant, [[ـي]] sans voyelle", "« nous lançons »"]
          ] },
          { p: "[[أَنْتِ]] et [[أَنْتُنَّ]] disent tous les deux [[تَرْمينَ]]. Pour [[أَنْتِ]], le [[ي]] du {{jidhr}} est tombé et [[ـينَ]] est la fin du féminin. Pour [[أَنْتُنَّ]], c'est le [[ي]] du {{jidhr}}, suivi de la {{nun-niswa}}. Il en va de même pour [[يَرْمينَ]], « elles lancent », à côté de [[تَرْمينَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَرْمي]]. Il reste [[رْمي]] : on ajoute [[اِ]], comme pour [[اِجْلِسْ]]. Là où [[اِجْلِسْ]] prend un {{sukun}}, le [[ي]] tombe." },
          { coeur: true, ex: [
            ["أَنْتَ|*اِ*رْمِ", "« tu », à un homme : [[اِ]] devant, le [[ي]] tombe", "« lance ! »"],
            ["أَنْتِ|*اِ*رْم*ي*", "« tu », à une femme : [[اِ]] devant, le [[ي]] tombe, fin [[ـي]]", "« lance ! »"],
            ["أَنْتُما|*اِ*رْمِي*ا*", "« vous », à deux personnes : [[اِ]] devant, le [[ي]] reste, fin [[ـا]]", "« lancez ! »"],
            ["أَنْتُمْ|*اِ*رْم*وا*", "« vous », à des hommes : [[اِ]] devant, le [[ي]] tombe, fin [[ـوا]]", "« lancez ! »"],
            ["أَنْتُنَّ|*اِ*رْمي*نَ*", "« vous », à des femmes : [[اِ]] devant, le [[ي]] reste, fin [[ـنَ]]", "« lancez ! »"]
          ] },
          { regle: "Pour un homme : [[اِرْمِ]].\nPour une femme : [[اِرْمي]]." }
        ] },
        { titre: "D'autres verbes", blocs: [
          { p: "[[مَشى]] « marcher » se conjugue comme [[رَمى]] : [[مَشَيْتُ]], [[يَمْشي]], [[اِمْشِ]]." },
          { p: "Les verbes {{mazid}} dont le {{jidhr}} finit par [[ي]] gardent la même fin au {{mudari}}. [[اِنْتَهى]] « se terminer » fait [[يَنْتَهي]], comme [[يَرْمي]]." },
          { racine: ["u7-14"] }
        ] }
      ],
      questions: [
        { id: "s4f-1", q: "Comment dit-on « j'ai lancé » ?", arChoix: true, choix: ["رَمَيْتُ", "رَمَتْ", "أَرْمي", "رَمَيْنا"], bon: 0,
          pourquoi: "Devant [[ـتُ]], le [[ي]] du {{jidhr}} revient : [[رَمَيْتُ]]." },
        { id: "s4f-2", q: "Comment dit-on « ils ont lancé », eux tous ?", arChoix: true, choix: ["رَمَوْا", "رَمَيْنَ", "يَرْمونَ", "رَمَتا"], bon: 0,
          pourquoi: "Devant la {{waw-jamaa}}, le [[ي]] tombe. [[رَمَيْنَ]] veut dire « elles ont lancé »." },
        { id: "s4f-3", q: "Comment dit-on « il lance » ?", arChoix: true, choix: ["يَرْمي", "رَمى", "يَرْمو", "اِرْمِ"], bon: 0,
          pourquoi: "Au {{mudari}}, on entend le [[ي]] du {{jidhr}} : [[يَرْمي]]." },
        { id: "s4f-4", q: "Comment dit-on « ils lancent », eux tous ?", arChoix: true, choix: ["يَرْمونَ", "يَرْمِيانِ", "رَمَوْا", "تَرْمينَ"], bon: 0,
          pourquoi: "Le [[ي]] tombe, et il reste [[ـونَ]]. [[يَرْمِيانِ]] se dit de deux personnes." },
        { id: "s4f-5", q: "Comment dit-on « lance ! » à un homme ?", arChoix: true, choix: ["اِرْمِ", "اِرْمي", "رَمى", "تَرْمي"], bon: 0,
          pourquoi: "On ajoute [[اِ]] devant, et le [[ي]] tombe. [[اِرْمي]] se dit à une femme." },
        { id: "s4f-6", q: "Comment dit-on « lancez ! » à des hommes ?", arChoix: true, choix: ["اِرْموا", "رَمَوْا", "اِرْمينَ", "يَرْمونَ"], bon: 0,
          pourquoi: "[[اِ]] devant et [[ـوا]] derrière. [[اِرْمينَ]] se dit à des femmes." },
        { id: "s4f-7", q: "Comment s'écrit le [[ي]] au bout de [[رَمى]] ?", choix: ["[[ى]], sans points", "[[ا]]", "[[ي]], avec ses points", "Il ne s'écrit pas"], bon: 0,
          pourquoi: "Au bout du mot, le [[ي]] du {{jidhr}} s'écrit [[ى]], et on entend un « a » long." },
        { id: "s4f-8", q: "De quelle sorte est le {{jidhr}} de [[رَمى]] ?", choix: ["{{naqis}}", "{{ajwaf}}", "{{lafif}}", "{{mithal}}"], bon: 0,
          pourquoi: "Sa dernière lettre est faible : [[ر م ي]]." },
        { id: "s4f-9", q: "À quelle personne est ce verbe ?", ar: "رَمَيْتُما", arChoix: true, choix: ["أَنْتُما", "أَنْتُمْ", "هُما", "نَحْنُ"], bon: 0,
          pourquoi: "La fin [[ـتُما]] va avec [[أَنْتُما]] : « vous avez lancé », à deux personnes." },
        { id: "s4f-10", q: "Comment dit-on « il marche » ?", arChoix: true, choix: ["يَمْشي", "مَشى", "اِمْشِ", "يَمْشو"], bon: 0,
          pourquoi: "[[مَشى]] suit [[رَمى]] : [[يَمْشي]], comme [[يَرْمي]]." }
      ]
    },
    // --- Leçon 27 : livre p. 58 (PDF 60), le verbe لَقِيَ à toutes les personnes
    {
      id: "s4g", titre: "Le verbe [[لَقِيَ]] à toutes les personnes", resume: "Conjuguer « rencontrer », un verbe {{naqis}} sur [[فَعِلَ]]",
      pages: [
        { titre: "Une {{kasra}} avant le [[ي]]", blocs: [
          { p: "[[لَقِيَ]] « rencontrer » vient du {{jidhr}} formé par [[ل ق ي]]. Il est {{naqis}}, comme [[رَمى]]. Mais son {{madi}} suit [[فَعِلَ]], avec une {{kasra}} sur la 2e lettre, comme [[شَرِبَ]]." },
          { ex: [
            ["لَقِيَ", "« il a rencontré »", "{{madi}}"],
            ["يَلْقى", "« il rencontre »", "{{mudari}}"],
            ["اِلْقَ", "« rencontre ! »", "{{amr}}"]
          ] },
          { p: "Après la {{kasra}}, le [[ي]] reste au {{madi}}. Au {{mudari}}, la 2e lettre porte une {{fatha}}, comme dans [[يَشْرَبُ]], et le [[ي]] s'écrit [[ى]]." },
          { regle: "{{madi}} : [[لَقيتُ]], avec un « i » long.\n{{mudari}} : [[يَلْقى]], avec un « a » long." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|لَقِيَ", "« il » : aucune fin", "« il a rencontré »"],
            ["هِيَ|لَقِيَ*تْ*", "« elle » : fin [[ـتْ]]", "« elle a rencontré »"],
            ["أَنْتَ|لَقي*تَ*", "« tu », à un homme : « i » long, puis [[ـتَ]]", "« tu as rencontré »"],
            ["أَنْتِ|لَقي*تِ*", "« tu », à une femme : « i » long, puis [[ـتِ]]", "« tu as rencontré »"],
            ["أَنا|لَقي*تُ*", "« je » : « i » long, puis [[ـتُ]]", "« j'ai rencontré »"],
            ["هُما|لَقِي*ا*", "« ils », eux deux : fin [[ـا]]", "« ils ont rencontré »"],
            ["هُما|لَقِيَ*تا*", "« elles », elles deux : fin [[ـتا]]", "« elles ont rencontré »"],
            ["أَنْتُما|لَقي*تُما*", "« vous », deux hommes : « i » long, puis [[ـتُما]]", "« vous avez rencontré »"],
            ["أَنْتُما|لَقي*تُما*", "« vous », deux femmes : « i » long, puis [[ـتُما]]", "« vous avez rencontré »"],
            ["نَحْنُ|لَقي*نا*", "« nous », à deux : « i » long, puis [[ـنا]]", "« nous avons rencontré »"],
            ["هُمْ|لَق*وا*", "« ils » : le [[ي]] tombe, fin [[ـوا]]", "« ils ont rencontré »"],
            ["هُنَّ|لَقي*نَ*", "« elles » : « i » long, puis [[ـنَ]]", "« elles ont rencontré »"],
            ["أَنْتُمْ|لَقي*تُمْ*", "« vous », des hommes : « i » long, puis [[ـتُمْ]]", "« vous avez rencontré »"],
            ["أَنْتُنَّ|لَقي*تُنَّ*", "« vous », des femmes : « i » long, puis [[ـتُنَّ]]", "« vous avez rencontré »"],
            ["نَحْنُ|لَقي*نا*", "« nous » : « i » long, puis [[ـنا]]", "« nous avons rencontré »"]
          ] },
          { p: "Presque tout suit [[شَرِبَ]]. Seule la ligne de [[هُمْ]] perd le [[ي]] : [[لَقوا]]." }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*لْقى", "« il » : [[يَـ]] devant, [[ـى]] à la fin", "« il rencontre »"],
            ["هِيَ|*تَ*لْقى", "« elle » : [[تَـ]] devant, [[ـى]] à la fin", "« elle rencontre »"],
            ["أَنْتَ|*تَ*لْقى", "« tu », à un homme : [[تَـ]] devant, [[ـى]] à la fin", "« tu rencontres »"],
            ["أَنْتِ|*تَ*لْقَ*يْ*نَ", "« tu », à une femme : [[تَـ]] devant, le [[ي]] tombe, [[ـيْنَ]] derrière", "« tu rencontres »"],
            ["أَنا|*أَ*لْقى", "« je » : [[أَ]] devant, [[ـى]] à la fin", "« je rencontre »"],
            ["هُما|*يَ*لْقَي*ا*نِ", "« ils », eux deux : [[يَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« ils rencontrent »"],
            ["هُما|*تَ*لْقَي*ا*نِ", "« elles », elles deux : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« elles rencontrent »"],
            ["أَنْتُما|*تَ*لْقَي*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« vous rencontrez »"],
            ["أَنْتُما|*تَ*لْقَي*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« vous rencontrez »"],
            ["نَحْنُ|*نَ*لْقى", "« nous », à deux : [[نَـ]] devant, [[ـى]] à la fin", "« nous rencontrons »"],
            ["هُمْ|*يَ*لْقَ*وْ*نَ", "« ils » : [[يَـ]] devant, le [[ي]] tombe, [[ـوْنَ]] derrière", "« ils rencontrent »"],
            ["هُنَّ|*يَ*لْقَيْ*نَ*", "« elles » : [[يَـ]] devant, le [[ي]] reste, [[ـنَ]] derrière", "« elles rencontrent »"],
            ["أَنْتُمْ|*تَ*لْقَ*وْ*نَ", "« vous », des hommes : [[تَـ]] devant, le [[ي]] tombe, [[ـوْنَ]] derrière", "« vous rencontrez »"],
            ["أَنْتُنَّ|*تَ*لْقَيْ*نَ*", "« vous », des femmes : [[تَـ]] devant, le [[ي]] reste, [[ـنَ]] derrière", "« vous rencontrez »"],
            ["نَحْنُ|*نَ*لْقى", "« nous » : [[نَـ]] devant, [[ـى]] à la fin", "« nous rencontrons »"]
          ] },
          { p: "Le [[ق]] garde sa {{fatha}} partout. Avec [[ـيْنَ]] et [[ـوْنَ]], on entend une diphtongue : « talqayna », « yalqawna »." },
          { p: "[[أَنْتِ]] et [[أَنْتُنَّ]] disent tous les deux [[تَلْقَيْنَ]]. Seule la phrase permet de les distinguer." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَلْقى]], et on ajoute [[اِ]]. Pour un homme, le [[ى]] tombe et il reste la {{fatha}} : [[اِلْقَ]]." },
          { coeur: true, ex: [
            ["أَنْتَ|*اِ*لْقَ", "« tu », à un homme : [[اِ]] devant, le [[ي]] tombe", "« rencontre ! »"],
            ["أَنْتِ|*اِ*لْقَ*يْ*", "« tu », à une femme : [[اِ]] devant, le [[ي]] tombe, fin [[ـيْ]]", "« rencontre ! »"],
            ["أَنْتُما|*اِ*لْقَي*ا*", "« vous », à deux personnes : [[اِ]] devant, le [[ي]] reste, fin [[ـا]]", "« rencontrez ! »"],
            ["أَنْتُمْ|*اِ*لْقَ*وْا*", "« vous », à des hommes : [[اِ]] devant, le [[ي]] tombe, fin [[ـوْا]]", "« rencontrez ! »"],
            ["أَنْتُنَّ|*اِ*لْقَيْ*نَ*", "« vous », à des femmes : [[اِ]] devant, le [[ي]] reste, fin [[ـنَ]]", "« rencontrez ! »"]
          ] }
        ] }
      ],
      questions: [
        { id: "s4g-1", q: "Comment dit-on « j'ai rencontré » ?", arChoix: true, choix: ["لَقيتُ", "لَقِيَتْ", "أَلْقى", "لَقينا"], bon: 0,
          pourquoi: "Avant [[ـتُ]], on entend un « i » long : [[لَقيتُ]]. [[أَلْقى]] veut dire « je rencontre »." },
        { id: "s4g-2", q: "Comment dit-on « ils ont rencontré », eux tous ?", arChoix: true, choix: ["لَقوا", "لَقينَ", "يَلْقَوْنَ", "لَقِيا"], bon: 0,
          pourquoi: "Le [[ي]] tombe devant la {{waw-jamaa}}. [[لَقِيا]] se dit de deux personnes." },
        { id: "s4g-3", q: "Comment dit-on « il rencontre » ?", arChoix: true, choix: ["يَلْقى", "يَلْقي", "لَقِيَ", "اِلْقَ"], bon: 0,
          pourquoi: "Au {{mudari}}, le [[ق]] porte une {{fatha}}, et le [[ي]] s'écrit [[ى]] : [[يَلْقى]]." },
        { id: "s4g-4", q: "Comment dit-on « ils rencontrent », eux tous ?", arChoix: true, choix: ["يَلْقَوْنَ", "يَلْقونَ", "لَقوا", "يَلْقَيانِ"], bon: 0,
          pourquoi: "Le [[ق]] garde sa {{fatha}} : « yalqawna ». [[يَلْقونَ]] perdrait cette {{fatha}}." },
        { id: "s4g-5", q: "Comment dit-on « rencontre ! » à un homme ?", arChoix: true, choix: ["اِلْقَ", "اِلْقِ", "لَقِيَ", "اِلْقَيْ"], bon: 0,
          pourquoi: "[[اِ]] devant, et le [[ى]] tombe : il reste la {{fatha}}. [[اِلْقَيْ]] se dit à une femme." },
        { id: "s4g-6", q: "Comment dit-on « rencontrez ! » à des hommes ?", arChoix: true, choix: ["اِلْقَوْا", "لَقوا", "اِلْقَيْنَ", "يَلْقَوْنَ"], bon: 0,
          pourquoi: "[[اِ]] devant, la {{fatha}} reste, puis [[ـوْا]]. [[اِلْقَيْنَ]] se dit à des femmes." },
        { id: "s4g-7", q: "Sur quel modèle est le {{madi}} de [[لَقِيَ]] ?", arChoix: true, choix: ["فَعِلَ", "فَعَلَ", "فَعُلَ", "فَعَّلَ"], bon: 0,
          pourquoi: "La 2e lettre porte une {{kasra}} : [[لَقِيَ]], comme [[شَرِبَ]]." },
        { id: "s4g-8", q: "De quelle sorte est le {{jidhr}} de [[لَقِيَ]] ?", choix: ["{{naqis}}", "{{ajwaf}}", "{{mithal}}", "{{mudaaf}}"], bon: 0,
          pourquoi: "Sa dernière lettre est faible : [[ل ق ي]]." },
        { id: "s4g-9", q: "À quelle personne est ce verbe ?", ar: "يَلْقَيانِ", arChoix: true, choix: ["هُما", "هُمْ", "أَنْتُما", "نَحْنُ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière : « ils rencontrent », eux deux." }
      ]
    },
    // --- Leçon 28 : livre p. 59 (PDF 61), le verbe سَعى à toutes les personnes
    {
      id: "s4h", titre: "Le verbe [[سَعى]] à toutes les personnes", resume: "Conjuguer « courir », un verbe {{naqis}} avec [[ى]] au {{mudari}}",
      pages: [
        { titre: "Deux modèles réunis", blocs: [
          { p: "[[سَعى]] « courir, s'efforcer » vient du {{jidhr}} formé par [[س ع ي]]. Il est {{naqis}}." },
          { ex: [
            ["سَعى", "« il a couru »", "{{madi}}"],
            ["يَسْعى", "« il court »", "{{mudari}}"],
            ["اِسْعَ", "« cours ! »", "{{amr}}"]
          ] },
          { p: "Au {{madi}}, il suit [[رَمى]]. Au {{mudari}} et à l'{{amr}}, il suit [[لَقِيَ]], avec un [[ى]] à la fin : [[يَسْعى]]. Vous connaissez déjà toutes ses formes." },
          { regle: "{{madi}} : [[سَعَيْتُ]], comme [[رَمَيْتُ]].\n{{mudari}} : [[يَسْعى]], comme [[يَلْقى]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { p: "Au {{madi}}, [[سَعى]] suit le modèle de [[رَمى]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|سَعى", "« il » : le [[ي]] s'écrit [[ى]]", "« il a couru »"],
            ["هِيَ|سَعَ*تْ*", "« elle » : le [[ي]] tombe, fin [[ـتْ]]", "« elle a couru »"],
            ["أَنْتَ|سَعَيْ*تَ*", "« tu », à un homme : le [[ي]] revient, {{sukun}}, puis [[ـتَ]]", "« tu as couru »"],
            ["أَنْتِ|سَعَيْ*تِ*", "« tu », à une femme : le [[ي]] revient, {{sukun}}, puis [[ـتِ]]", "« tu as couru »"],
            ["أَنا|سَعَيْ*تُ*", "« je » : le [[ي]] revient, {{sukun}}, puis [[ـتُ]]", "« j'ai couru »"],
            ["هُما|سَعَي*ا*", "« ils », eux deux : le [[ي]] revient, fin [[ـا]]", "« ils ont couru »"],
            ["هُما|سَعَ*تا*", "« elles », elles deux : le [[ي]] tombe, fin [[ـتا]]", "« elles ont couru »"],
            ["أَنْتُما|سَعَيْ*تُما*", "« vous », deux hommes : le [[ي]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez couru »"],
            ["أَنْتُما|سَعَيْ*تُما*", "« vous », deux femmes : le [[ي]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez couru »"],
            ["نَحْنُ|سَعَيْ*نا*", "« nous », à deux : le [[ي]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons couru »"],
            ["هُمْ|سَعَ*وْا*", "« ils » : le [[ي]] tombe, fin [[ـوْا]]", "« ils ont couru »"],
            ["هُنَّ|سَعَيْ*نَ*", "« elles » : le [[ي]] revient, {{sukun}}, puis [[ـنَ]]", "« elles ont couru »"],
            ["أَنْتُمْ|سَعَيْ*تُمْ*", "« vous », des hommes : le [[ي]] revient, {{sukun}}, puis [[ـتُمْ]]", "« vous avez couru »"],
            ["أَنْتُنَّ|سَعَيْ*تُنَّ*", "« vous », des femmes : le [[ي]] revient, {{sukun}}, puis [[ـتُنَّ]]", "« vous avez couru »"],
            ["نَحْنُ|سَعَيْ*نا*", "« nous » : le [[ي]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons couru »"]
          ] }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { p: "Au {{mudari}}, [[يَسْعى]] suit le modèle de [[يَلْقى]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|*يَ*سْعى", "« il » : [[يَـ]] devant, [[ـى]] à la fin", "« il court »"],
            ["هِيَ|*تَ*سْعى", "« elle » : [[تَـ]] devant, [[ـى]] à la fin", "« elle court »"],
            ["أَنْتَ|*تَ*سْعى", "« tu », à un homme : [[تَـ]] devant, [[ـى]] à la fin", "« tu cours »"],
            ["أَنْتِ|*تَ*سْعَ*يْ*نَ", "« tu », à une femme : [[تَـ]] devant, le [[ي]] tombe, [[ـيْنَ]] derrière", "« tu cours »"],
            ["أَنا|*أَ*سْعى", "« je » : [[أَ]] devant, [[ـى]] à la fin", "« je cours »"],
            ["هُما|*يَ*سْعَي*ا*نِ", "« ils », eux deux : [[يَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« ils courent »"],
            ["هُما|*تَ*سْعَي*ا*نِ", "« elles », elles deux : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« elles courent »"],
            ["أَنْتُما|*تَ*سْعَي*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« vous courez »"],
            ["أَنْتُما|*تَ*سْعَي*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« vous courez »"],
            ["نَحْنُ|*نَ*سْعى", "« nous », à deux : [[نَـ]] devant, [[ـى]] à la fin", "« nous courons »"],
            ["هُمْ|*يَ*سْعَ*وْ*نَ", "« ils » : [[يَـ]] devant, le [[ي]] tombe, [[ـوْنَ]] derrière", "« ils courent »"],
            ["هُنَّ|*يَ*سْعَيْ*نَ*", "« elles » : [[يَـ]] devant, le [[ي]] reste, [[ـنَ]] derrière", "« elles courent »"],
            ["أَنْتُمْ|*تَ*سْعَ*وْ*نَ", "« vous », des hommes : [[تَـ]] devant, le [[ي]] tombe, [[ـوْنَ]] derrière", "« vous courez »"],
            ["أَنْتُنَّ|*تَ*سْعَيْ*نَ*", "« vous », des femmes : [[تَـ]] devant, le [[ي]] reste, [[ـنَ]] derrière", "« vous courez »"],
            ["نَحْنُ|*نَ*سْعى", "« nous » : [[نَـ]] devant, [[ـى]] à la fin", "« nous courons »"]
          ] }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "L'{{amr}} suit celui de [[لَقِيَ]] : [[اِسْعَ]], comme [[اِلْقَ]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["أَنْتَ|*اِ*سْعَ", "« tu », à un homme : [[اِ]] devant, le [[ي]] tombe", "« cours ! »"],
            ["أَنْتِ|*اِ*سْعَ*يْ*", "« tu », à une femme : [[اِ]] devant, le [[ي]] tombe, fin [[ـيْ]]", "« cours ! »"],
            ["أَنْتُما|*اِ*سْعَي*ا*", "« vous », à deux personnes : [[اِ]] devant, le [[ي]] reste, fin [[ـا]]", "« courez ! »"],
            ["أَنْتُمْ|*اِ*سْعَ*وْا*", "« vous », à des hommes : [[اِ]] devant, le [[ي]] tombe, fin [[ـوْا]]", "« courez ! »"],
            ["أَنْتُنَّ|*اِ*سْعَيْ*نَ*", "« vous », à des femmes : [[اِ]] devant, le [[ي]] reste, fin [[ـنَ]]", "« courez ! »"]
          ] }
        ] }
      ],
      questions: [
        { id: "s4h-1", q: "Comment dit-on « il court » ?", arChoix: true, choix: ["يَسْعى", "يَسْعي", "سَعى", "اِسْعَ"], bon: 0,
          pourquoi: "Au {{mudari}}, [[سَعى]] suit [[يَلْقى]] : [[يَسْعى]]." },
        { id: "s4h-2", q: "Comment dit-on « j'ai couru » ?", arChoix: true, choix: ["سَعَيْتُ", "سَعَتْ", "أَسْعى", "سَعَيْنا"], bon: 0,
          pourquoi: "Au {{madi}}, [[سَعى]] suit [[رَمى]] : [[سَعَيْتُ]], comme [[رَمَيْتُ]]." },
        { id: "s4h-3", q: "Comment dit-on « ils courent », eux tous ?", arChoix: true, choix: ["يَسْعَوْنَ", "يَسْعونَ", "سَعَوْا", "يَسْعَيانِ"], bon: 0,
          pourquoi: "Le [[ع]] garde sa {{fatha}} : « yas'awna », comme [[يَلْقَوْنَ]]." },
        { id: "s4h-4", q: "Comment dit-on « cours ! » à un homme ?", arChoix: true, choix: ["اِسْعَ", "اِسْعِ", "سَعى", "اِسْعَيْ"], bon: 0,
          pourquoi: "[[اِسْعَ]], comme [[اِلْقَ]]. [[اِسْعَيْ]] se dit à une femme." },
        { id: "s4h-5", q: "Comment dit-on « ils ont couru », eux tous ?", arChoix: true, choix: ["سَعَوْا", "سَعَيْنَ", "يَسْعَوْنَ", "سَعَيا"], bon: 0,
          pourquoi: "Comme [[رَمَوْا]] : le [[ي]] tombe devant la {{waw-jamaa}}. [[سَعَيا]] se dit de deux personnes." },
        { id: "s4h-6", q: "Quel verbe suit le même {{madi}} que [[سَعى]] ?", arChoix: true, choix: ["رَمى", "لَقِيَ", "دَعا", "قالَ"], bon: 0,
          pourquoi: "[[سَعى]] et [[رَمى]] ont la même fin au {{madi}} : [[سَعَيْتُ]], [[رَمَيْتُ]]." },
        { id: "s4h-7", q: "Quel verbe suit le même {{mudari}} que [[سَعى]] ?", arChoix: true, choix: ["لَقِيَ", "رَمى", "دَعا", "وَجَدَ"], bon: 0,
          pourquoi: "[[يَسْعى]] et [[يَلْقى]] finissent tous deux par [[ى]]." },
        { id: "s4h-8", q: "De quelle sorte est le {{jidhr}} de [[سَعى]] ?", choix: ["{{naqis}}", "{{ajwaf}}", "{{lafif}}", "{{mahmuz}}"], bon: 0,
          pourquoi: "Sa dernière lettre est faible : [[س ع ي]]." }
      ]
    },
    // --- Leçon 29 : livre p. 60 (PDF 62), le verbe رَوى à toutes les personnes
    {
      id: "s4i", titre: "Le verbe [[رَوى]] à toutes les personnes", resume: "Conjuguer « rapporter », un verbe {{lafif-maqrun}} : ses deux lettres faibles se suivent",
      pages: [
        { titre: "Deux lettres faibles qui se suivent", blocs: [
          { p: "[[رَوى]] « rapporter » (une parole, un récit) vient du {{jidhr}} formé par [[ر و ي]]. Il a deux lettres faibles : il est {{lafif}}. Elles se suivent, à la 2e et à la 3e place : c'est un {{lafif-maqrun}}." },
          { ex: [
            ["رَوى", "« il a rapporté »", "{{madi}}"],
            ["يَرْوي", "« il rapporte »", "{{mudari}}"],
            ["اِرْوِ", "« rapporte ! »", "{{amr}}"]
          ] },
          { p: "Le [[و]] du milieu se comporte comme une lettre ordinaire : il reste à sa place partout. Seul le [[ي]] de la fin change, exactement comme dans [[رَمى]]." },
          { regle: "[[رَوى]] se conjugue comme [[رَمى]].\nLe [[و]] reste toujours à sa place." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { p: "Au {{madi}}, [[رَوى]] suit le modèle de [[رَمى]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|رَوى", "« il » : le [[ي]] s'écrit [[ى]]", "« il a rapporté »"],
            ["هِيَ|رَوَ*تْ*", "« elle » : le [[ي]] tombe, fin [[ـتْ]]", "« elle a rapporté »"],
            ["أَنْتَ|رَوَيْ*تَ*", "« tu », à un homme : le [[ي]] revient, {{sukun}}, puis [[ـتَ]]", "« tu as rapporté »"],
            ["أَنْتِ|رَوَيْ*تِ*", "« tu », à une femme : le [[ي]] revient, {{sukun}}, puis [[ـتِ]]", "« tu as rapporté »"],
            ["أَنا|رَوَيْ*تُ*", "« je » : le [[ي]] revient, {{sukun}}, puis [[ـتُ]]", "« j'ai rapporté »"],
            ["هُما|رَوَي*ا*", "« ils », eux deux : le [[ي]] revient, fin [[ـا]]", "« ils ont rapporté »"],
            ["هُما|رَوَ*تا*", "« elles », elles deux : le [[ي]] tombe, fin [[ـتا]]", "« elles ont rapporté »"],
            ["أَنْتُما|رَوَيْ*تُما*", "« vous », deux hommes : le [[ي]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez rapporté »"],
            ["أَنْتُما|رَوَيْ*تُما*", "« vous », deux femmes : le [[ي]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez rapporté »"],
            ["نَحْنُ|رَوَيْ*نا*", "« nous », à deux : le [[ي]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons rapporté »"],
            ["هُمْ|رَوَ*وْا*", "« ils » : le [[ي]] tombe, fin [[ـوْا]]", "« ils ont rapporté »"],
            ["هُنَّ|رَوَيْ*نَ*", "« elles » : le [[ي]] revient, {{sukun}}, puis [[ـنَ]]", "« elles ont rapporté »"],
            ["أَنْتُمْ|رَوَيْ*تُمْ*", "« vous », des hommes : le [[ي]] revient, {{sukun}}, puis [[ـتُمْ]]", "« vous avez rapporté »"],
            ["أَنْتُنَّ|رَوَيْ*تُنَّ*", "« vous », des femmes : le [[ي]] revient, {{sukun}}, puis [[ـتُنَّ]]", "« vous avez rapporté »"],
            ["نَحْنُ|رَوَيْ*نا*", "« nous » : le [[ي]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons rapporté »"]
          ] }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { p: "Au {{mudari}}, [[يَرْوي]] suit le modèle de [[يَرْمي]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|*يَ*رْوي", "« il » : [[يَـ]] devant, [[ـي]] sans voyelle", "« il rapporte »"],
            ["هِيَ|*تَ*رْوي", "« elle » : [[تَـ]] devant, [[ـي]] sans voyelle", "« elle rapporte »"],
            ["أَنْتَ|*تَ*رْوي", "« tu », à un homme : [[تَـ]] devant, [[ـي]] sans voyelle", "« tu rapportes »"],
            ["أَنْتِ|*تَ*رْو*ي*نَ", "« tu », à une femme : [[تَـ]] devant, le [[ي]] tombe, [[ـينَ]] derrière", "« tu rapportes »"],
            ["أَنا|*أَ*رْوي", "« je » : [[أَ]] devant, [[ـي]] sans voyelle", "« je rapporte »"],
            ["هُما|*يَ*رْوِي*ا*نِ", "« ils », eux deux : [[يَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« ils rapportent »"],
            ["هُما|*تَ*رْوِي*ا*نِ", "« elles », elles deux : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« elles rapportent »"],
            ["أَنْتُما|*تَ*رْوِي*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« vous rapportez »"],
            ["أَنْتُما|*تَ*رْوِي*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, le [[ي]] reste, [[ـانِ]] derrière", "« vous rapportez »"],
            ["نَحْنُ|*نَ*رْوي", "« nous », à deux : [[نَـ]] devant, [[ـي]] sans voyelle", "« nous rapportons »"],
            ["هُمْ|*يَ*رْو*و*نَ", "« ils » : [[يَـ]] devant, le [[ي]] tombe, [[ـونَ]] derrière", "« ils rapportent »"],
            ["هُنَّ|*يَ*رْوي*نَ*", "« elles » : [[يَـ]] devant, le [[ي]] reste, [[ـنَ]] derrière", "« elles rapportent »"],
            ["أَنْتُمْ|*تَ*رْو*و*نَ", "« vous », des hommes : [[تَـ]] devant, le [[ي]] tombe, [[ـونَ]] derrière", "« vous rapportez »"],
            ["أَنْتُنَّ|*تَ*رْوي*نَ*", "« vous », des femmes : [[تَـ]] devant, le [[ي]] reste, [[ـنَ]] derrière", "« vous rapportez »"],
            ["نَحْنُ|*نَ*رْوي", "« nous » : [[نَـ]] devant, [[ـي]] sans voyelle", "« nous rapportons »"]
          ] }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "L'{{amr}} suit celui de [[رَمى]] : [[اِرْوِ]], comme [[اِرْمِ]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["أَنْتَ|*اِ*رْوِ", "« tu », à un homme : [[اِ]] devant, le [[ي]] tombe", "« rapporte ! »"],
            ["أَنْتِ|*اِ*رْو*ي*", "« tu », à une femme : [[اِ]] devant, le [[ي]] tombe, fin [[ـي]]", "« rapporte ! »"],
            ["أَنْتُما|*اِ*رْوِي*ا*", "« vous », à deux personnes : [[اِ]] devant, le [[ي]] reste, fin [[ـا]]", "« rapportez ! »"],
            ["أَنْتُمْ|*اِ*رْو*وا*", "« vous », à des hommes : [[اِ]] devant, le [[ي]] tombe, fin [[ـوا]]", "« rapportez ! »"],
            ["أَنْتُنَّ|*اِ*رْوي*نَ*", "« vous », à des femmes : [[اِ]] devant, le [[ي]] reste, fin [[ـنَ]]", "« rapportez ! »"]
          ] }
        ] },
        { titre: "Un autre verbe : [[كَوَى]]", blocs: [
          { p: "[[كَوَى]] « repasser » ([[ك و ي]]) est lui aussi un {{lafif-maqrun}}, avec ses deux lettres faibles côte à côte. Il fait [[كَوَيْتُ]], [[يَكْوي]], [[اِكْوِ]]." },
          { racine: ["u4-26"] }
        ] }
      ],
      questions: [
        { id: "s4i-1", q: "Comment dit-on « il rapporte » ?", arChoix: true, choix: ["يَرْوي", "رَوى", "يَرْوونَ", "اِرْوِ"], bon: 0,
          pourquoi: "[[يَرْوي]], comme [[يَرْمي]]." },
        { id: "s4i-2", q: "Comment dit-on « j'ai rapporté » ?", arChoix: true, choix: ["رَوَيْتُ", "رَوَتْ", "أَرْوي", "رَوَيْنا"], bon: 0,
          pourquoi: "Devant [[ـتُ]], le [[ي]] revient : [[رَوَيْتُ]], comme [[رَمَيْتُ]]." },
        { id: "s4i-3", q: "Comment dit-on « rapporte ! » à un homme ?", arChoix: true, choix: ["اِرْوِ", "اِرْوي", "رَوى", "تَرْوي"], bon: 0,
          pourquoi: "[[اِ]] devant, et le [[ي]] tombe : [[اِرْوِ]]. [[اِرْوي]] se dit à une femme." },
        { id: "s4i-4", q: "Que devient le [[و]] du {{jidhr}} de [[رَوى]] ?", choix: ["Il reste à sa place", "Il s'écrit [[ا]]", "Il tombe au {{mudari}}", "Il devient [[ي]]"], bon: 0,
          pourquoi: "Le [[و]] du milieu reste à sa place à toutes les formes. Seul le [[ي]] de la fin change." },
        { id: "s4i-5", q: "Pourquoi dit-on que [[رَوى]] est un {{lafif-maqrun}} ?", choix: ["Ses deux lettres faibles se suivent", "Une autre lettre sépare ses deux lettres faibles", "Il commence par [[و]]", "Il n'a pas de {{mudari}}"], bon: 0,
          pourquoi: "Dans [[ر و ي]], les deux lettres faibles sont côte à côte, en 2e et 3e position." },
        { id: "s4i-6", q: "De quelle sorte est le {{jidhr}} de [[رَوى]] ?", choix: ["{{lafif-maqrun}}", "{{lafif-mafruq}}", "{{ajwaf}} seulement", "{{mudaaf}}"], bon: 0,
          pourquoi: "Il a deux lettres faibles, [[و]] et [[ي]], et elles se suivent." },
        { id: "s4i-7", q: "Comment dit-on « ils rapportent », eux tous ?", arChoix: true, choix: ["يَرْوونَ", "رَوَوْا", "يَرْوِيانِ", "اِرْووا"], bon: 0,
          pourquoi: "Comme [[يَرْمونَ]] : le [[ي]] tombe et il reste [[ـونَ]]." },
        { id: "s4i-8", q: "Comment dit-on « je repasse » ?", arChoix: true, choix: ["أَكْوي", "كَوَيْتُ", "يَكْوي", "اِكْوِ"], bon: 0,
          pourquoi: "[[كَوَى]] suit [[رَوى]] : [[أَكْوي]], comme [[أَرْوي]]. [[كَوَيْتُ]] veut dire « j'ai repassé »." }
      ]
    },
    // --- Leçon 30 : livre p. 61 (PDF 63), le verbe وَقى à toutes les personnes
    {
      id: "s4j", titre: "Le verbe [[وَقى]] à toutes les personnes", resume: "Conjuguer « protéger », un verbe {{lafif-mafruq}} : ses deux lettres faibles sont séparées",
      pages: [
        { titre: "Deux lettres faibles séparées", blocs: [
          { p: "[[وَقى]] « protéger, préserver » vient du {{jidhr}} formé par [[و ق ي]]. Il a deux lettres faibles : il est {{lafif}}. Elles sont à la 1re et à la 3e place, et le [[ق]] les sépare : c'est un {{lafif-mafruq}}." },
          { ex: [
            ["وَقى", "« il a protégé »", "{{madi}}"],
            ["يَقي", "« il protège »", "{{mudari}}"],
            ["قِ", "« protège ! »", "{{amr}}"]
          ] },
          { p: "Chaque lettre faible fait ce que vous avez déjà vu. Le [[و]] du début tombe au {{mudari}}, comme dans [[يَجِدُ]]. Le [[ي]] de la fin se comporte comme dans [[رَمى]]." },
          { regle: "{{mudari}} : sans [[و]], et comme [[يَرْمي]] : [[يَقي]].\n{{amr}} : il ne reste qu'une lettre, [[قِ]]." }
        ] },
        { titre: "Au {{madi}}", blocs: [
          { p: "Au {{madi}}, le [[و]] reste, et [[وَقى]] suit le modèle de [[رَمى]]. Il n'y a rien de nouveau à apprendre, c'est pourquoi ce tableau n'est pas violet." },
          { ex: [
            ["هُوَ|وَقى", "« il » : le [[ي]] s'écrit [[ى]]", "« il a protégé »"],
            ["هِيَ|وَقَ*تْ*", "« elle » : le [[ي]] tombe, fin [[ـتْ]]", "« elle a protégé »"],
            ["أَنْتَ|وَقَيْ*تَ*", "« tu », à un homme : le [[ي]] revient, {{sukun}}, puis [[ـتَ]]", "« tu as protégé »"],
            ["أَنْتِ|وَقَيْ*تِ*", "« tu », à une femme : le [[ي]] revient, {{sukun}}, puis [[ـتِ]]", "« tu as protégé »"],
            ["أَنا|وَقَيْ*تُ*", "« je » : le [[ي]] revient, {{sukun}}, puis [[ـتُ]]", "« j'ai protégé »"],
            ["هُما|وَقَي*ا*", "« ils », eux deux : le [[ي]] revient, fin [[ـا]]", "« ils ont protégé »"],
            ["هُما|وَقَ*تا*", "« elles », elles deux : le [[ي]] tombe, fin [[ـتا]]", "« elles ont protégé »"],
            ["أَنْتُما|وَقَيْ*تُما*", "« vous », deux hommes : le [[ي]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez protégé »"],
            ["أَنْتُما|وَقَيْ*تُما*", "« vous », deux femmes : le [[ي]] revient, {{sukun}}, puis [[ـتُما]]", "« vous avez protégé »"],
            ["نَحْنُ|وَقَيْ*نا*", "« nous », à deux : le [[ي]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons protégé »"],
            ["هُمْ|وَقَ*وْا*", "« ils » : le [[ي]] tombe, fin [[ـوْا]]", "« ils ont protégé »"],
            ["هُنَّ|وَقَيْ*نَ*", "« elles » : le [[ي]] revient, {{sukun}}, puis [[ـنَ]]", "« elles ont protégé »"],
            ["أَنْتُمْ|وَقَيْ*تُمْ*", "« vous », des hommes : le [[ي]] revient, {{sukun}}, puis [[ـتُمْ]]", "« vous avez protégé »"],
            ["أَنْتُنَّ|وَقَيْ*تُنَّ*", "« vous », des femmes : le [[ي]] revient, {{sukun}}, puis [[ـتُنَّ]]", "« vous avez protégé »"],
            ["نَحْنُ|وَقَيْ*نا*", "« nous » : le [[ي]] revient, {{sukun}}, puis [[ـنا]]", "« nous avons protégé »"]
          ] }
        ] },
        { titre: "Au {{mudari}}", blocs: [
          { coeur: true, ex: [
            ["هُوَ|*يَ*قي", "« il » : [[يَـ]] devant, sans [[و]], [[ـي]] sans voyelle", "« il protège »"],
            ["هِيَ|*تَ*قي", "« elle » : [[تَـ]] devant, sans [[و]], [[ـي]] sans voyelle", "« elle protège »"],
            ["أَنْتَ|*تَ*قي", "« tu », à un homme : [[تَـ]] devant, sans [[و]], [[ـي]] sans voyelle", "« tu protèges »"],
            ["أَنْتِ|*تَ*ق*ي*نَ", "« tu », à une femme : [[تَـ]] devant, sans [[و]], le [[ي]] tombe, [[ـينَ]] derrière", "« tu protèges »"],
            ["أَنا|*أَ*قي", "« je » : [[أَ]] devant, sans [[و]], [[ـي]] sans voyelle", "« je protège »"],
            ["هُما|*يَ*قِي*ا*نِ", "« ils », eux deux : [[يَـ]] devant, sans [[و]], le [[ي]] reste, [[ـانِ]] derrière", "« ils protègent »"],
            ["هُما|*تَ*قِي*ا*نِ", "« elles », elles deux : [[تَـ]] devant, sans [[و]], le [[ي]] reste, [[ـانِ]] derrière", "« elles protègent »"],
            ["أَنْتُما|*تَ*قِي*ا*نِ", "« vous », deux hommes : [[تَـ]] devant, sans [[و]], le [[ي]] reste, [[ـانِ]] derrière", "« vous protégez »"],
            ["أَنْتُما|*تَ*قِي*ا*نِ", "« vous », deux femmes : [[تَـ]] devant, sans [[و]], le [[ي]] reste, [[ـانِ]] derrière", "« vous protégez »"],
            ["نَحْنُ|*نَ*قي", "« nous », à deux : [[نَـ]] devant, sans [[و]], [[ـي]] sans voyelle", "« nous protégeons »"],
            ["هُمْ|*يَ*ق*و*نَ", "« ils » : [[يَـ]] devant, sans [[و]], le [[ي]] tombe, [[ـونَ]] derrière", "« ils protègent »"],
            ["هُنَّ|*يَ*قي*نَ*", "« elles » : [[يَـ]] devant, sans [[و]], le [[ي]] reste, [[ـنَ]] derrière", "« elles protègent »"],
            ["أَنْتُمْ|*تَ*ق*و*نَ", "« vous », des hommes : [[تَـ]] devant, sans [[و]], le [[ي]] tombe, [[ـونَ]] derrière", "« vous protégez »"],
            ["أَنْتُنَّ|*تَ*قي*نَ*", "« vous », des femmes : [[تَـ]] devant, sans [[و]], le [[ي]] reste, [[ـنَ]] derrière", "« vous protégez »"],
            ["نَحْنُ|*نَ*قي", "« nous » : [[نَـ]] devant, sans [[و]], [[ـي]] sans voyelle", "« nous protégeons »"]
          ] },
          { p: "Il ne reste du {{jidhr}} que le [[ق]] et, parfois, le [[ي]]. Les fins sont celles de [[يَرْمي]] : [[يَقونَ]], comme [[يَرْمونَ]]." }
        ] },
        { titre: "L'{{amr}}", blocs: [
          { p: "On enlève le [[تَـ]] de [[تَقي]]. Il reste [[قي]], qui commence par une voyelle : on n'ajoute rien. Pour un homme, le [[ي]] tombe, et il ne reste qu'une lettre." },
          { coeur: true, ex: [
            ["أَنْتَ|قِ", "« tu », à un homme : le [[ي]] tombe", "« protège ! »"],
            ["أَنْتِ|ق*ي*", "« tu », à une femme : le [[ي]] tombe, fin [[ـي]]", "« protège ! »"],
            ["أَنْتُما|قِي*ا*", "« vous », à deux personnes : le [[ي]] reste, fin [[ـا]]", "« protégez ! »"],
            ["أَنْتُمْ|ق*وا*", "« vous », à des hommes : le [[ي]] tombe, fin [[ـوا]]", "« protégez ! »"],
            ["أَنْتُنَّ|قي*نَ*", "« vous », à des femmes : le [[ي]] reste, fin [[ـنَ]]", "« protégez ! »"]
          ] },
          { regle: "Pour un homme : [[قِ]], une seule lettre avec sa {{kasra}}.\nPour des hommes : [[قوا]]." }
        ] }
      ],
      questions: [
        { id: "s4j-1", q: "Comment dit-on « il protège » ?", arChoix: true, choix: ["يَقي", "يَوْقي", "وَقى", "قِ"], bon: 0,
          pourquoi: "Au {{mudari}}, le [[و]] tombe comme dans [[يَجِدُ]], et la fin suit [[يَرْمي]] : [[يَقي]]." },
        { id: "s4j-2", q: "Comment dit-on « protège ! » à un homme ?", arChoix: true, choix: ["قِ", "قي", "وَقى", "يَقي"], bon: 0,
          pourquoi: "Le [[و]] et le [[ي]] tombent tous les deux : il reste [[قِ]]. [[قي]] se dit à une femme." },
        { id: "s4j-3", q: "Comment dit-on « j'ai protégé » ?", arChoix: true, choix: ["وَقَيْتُ", "وَقَتْ", "أَقي", "قَيْتُ"], bon: 0,
          pourquoi: "Au {{madi}}, le [[و]] reste et le [[ي]] revient : [[وَقَيْتُ]], comme [[رَمَيْتُ]]." },
        { id: "s4j-4", q: "Comment dit-on « protégez ! » à des hommes ?", arChoix: true, choix: ["قوا", "وَقَوْا", "يَقونَ", "قينَ"], bon: 0,
          pourquoi: "[[ـوا]] derrière le [[ق]]. [[قينَ]] se dit à des femmes." },
        { id: "s4j-5", q: "Quelles lettres du {{jidhr}} tombent dans [[قِ]] ?", choix: ["Le [[و]] et le [[ي]]", "Seulement le [[و]]", "Seulement le [[ي]]", "Aucune"], bon: 0,
          pourquoi: "Le {{jidhr}} est [[و ق ي]]. À l'{{amr}}, pour un homme, il ne reste que le [[ق]]." },
        { id: "s4j-6", q: "Pourquoi dit-on que [[وَقى]] est un {{lafif-mafruq}} ?", choix: ["Le [[ق]] sépare ses deux lettres faibles", "Ses deux lettres faibles se suivent", "Il finit par [[ا]]", "Il n'a pas d'{{amr}}"], bon: 0,
          pourquoi: "Dans [[و ق ي]], le [[ق]] est entre les deux lettres faibles." },
        { id: "s4j-7", q: "Comment dit-on « tu protèges », à une femme ?", arChoix: true, choix: ["تَقينَ", "تَقي", "وَقَيْتِ", "قي"], bon: 0,
          pourquoi: "[[تَـ]] devant, le [[ي]] tombe, puis [[ـينَ]]. [[وَقَيْتِ]] veut dire « tu as protégé »." },
        { id: "s4j-8", q: "Avec quel verbe [[وَقى]] partage-t-il la chute du [[و]] au {{mudari}} ?", arChoix: true, choix: ["وَجَدَ", "رَوى", "قالَ", "دَعا"], bon: 0,
          pourquoi: "[[يَقي]] et [[يَجِدُ]] perdent tous deux leur [[و]]. Celui de [[رَوى]] reste : [[يَرْوي]]." },
        { id: "s4j-9", q: "Comment dit-on « ils protègent », eux deux ?", arChoix: true, choix: ["يَقِيانِ", "تَقِيانِ", "وَقَيا", "يَقونَ"], bon: 0,
          pourquoi: "[[يَـ]] devant et [[ـانِ]] derrière. [[وَقَيا]] veut dire « ils ont protégé », eux deux." },
        { id: "s4j-10", q: "De quelle sorte est le {{jidhr}} de [[وَقى]] ?", choix: ["{{lafif-mafruq}}", "{{lafif-maqrun}}", "{{mithal}} seulement", "{{naqis}} seulement"], bon: 0,
          pourquoi: "Ses deux lettres faibles, [[و]] et [[ي]], sont séparées par le [[ق]]." },
        { id: "s4j-11", q: "Au {{mudari}}, que devient le [[و]] de [[رَوى]], et celui de [[وَقى]] ?", choix: ["Il reste dans [[يَرْوي]], il tombe dans [[يَقي]]", "Il tombe dans les deux", "Il reste dans les deux", "Il tombe dans [[يَرْوي]], il reste dans [[يَقي]]"], bon: 0,
          pourquoi: "Dans un {{lafif-maqrun}} comme [[رَوى]], le [[و]] est au milieu et reste. Dans un {{lafif-mafruq}} comme [[وَقى]], il est au début et tombe, comme dans [[يَجِدُ]]." }
      ]
    }
  ]
});
