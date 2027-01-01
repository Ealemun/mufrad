"use strict";
/* Mufrad — Lire l'arabe : les leçons ajoutées à celles du livre (18 à 26).
   Elles ne viennent pas d'al-Qāʿida an-Nūrāniyya (le livre s'arrête à la 17e) : elles suivent le même esprit,
   une petite règle et des mots à lire. Chaque règle a sa source, avec la page.
   Elles n'ont pas de voix enregistrée : elles se lisent sans son (jamais de voix de synthèse).
   REGLES_LECTURE : { n (18 à 26 : l'identifiant de la leçon, qui ne change plus), ar (titre arabe), fr (sous-titre français),
                     regles (phrases, l'arabe s'écrit tel quel), ex ([arabe vocalisé, lecture en lettres latines, remarque]),
                     rythmes (facultatif : { numéro de la règle -> [[arabe, nombre de temps]] }, montré par des points qui
                     s'allument un à un, puisqu'il n'y a pas de voix), besoin (ce qu'il restera à créer), source }.
   Le numéro n'est pas la place dans le parcours : celle-ci est fixée par LEC_ORDRE (js/lecture/pas.js), qui glisse chaque
   règle juste après les leçons du livre dont elle a besoin. Les leçons 25 et 26 (les temps du madd) suivent ainsi
   les voyelles longues pour l'une, la shadda et le sukūn pour l'autre.
   Les pas de ces leçons sont découpés par js/lecture/pas.js : une règle par pas, puis les mots à lire. */
const REGLES_LECTURE = [
  { n: 18, ar: "اللّامُ الشَّمْسِيَّةُ وَاللَّامُ الْقَمَرِيَّةُ", fr: "La lām de ال : dite ou effacée",
    regles: [
      "Devant ال, la lām se prononce si la lettre qui suit est « lunaire » : الْقَمَر (al-qamar).",
      "Si la lettre suivante est « solaire », la lām disparaît et cette lettre s'écrit deux fois : الشَّمْس (ash-shams).",
      "14 lettres lunaires : ا ب ج ح خ ع غ ف ق ك م ه و ي. Les 14 autres sont solaires : ت ث د ذ ر ز س ش ص ض ط ظ ل ن."
    ],
    ex: [["الْقَمَرُ", "al-qamaru", "la lune : lām dite"], ["الشَّمْسُ", "ash-shamsu", "le soleil : lām effacée"],
         ["الْبَيْتُ", "al-baytu", "la maison"], ["الرَّجُلُ", "ar-rajulu", "l'homme"],
         ["الْكِتَابُ", "al-kitābu", "le livre"], ["الدَّرْسُ", "ad-darsu", "la leçon"]],
    besoin: "planche (2 colonnes, les 28 lettres) + cette règle",
    source: "فريال زكريا العبد, الميزان في أحكام تجويد القرآن, p. 152 ; سعاد عبد الحميد, القاعدة النورانية في ثوبها الجديد, p. 134-135." },

  { n: 19, ar: "التَّاءُ الْمَرْبُوطَةُ وَالتَّاءُ الْمَفْتُوحَةُ وَالْأَلِفُ الْمَقْصُورَةُ", fr: "ة / ت, et le ى final",
    regles: [
      "ة se lit t quand on enchaîne (مَدْرَسَةٌ, madrasatun) et h quand on s'arrête (madrasah).",
      "ت se lit toujours t, même à l'arrêt : بِنْتٌ (bintun, puis bint).",
      "ى en fin de mot se lit toujours ā : فَتَى (fatā), صُغْرَى (ṣughrā). Rien ne la distingue à l'oral de ا en fin de mot : عَصَا (ʿaṣā)."
    ],
    ex: [["مَدْرَسَةٌ", "madrasatun", "une école"], ["بِنْتٌ", "bintun", "une fille"],
         ["فَتَى", "fatā", "un jeune homme"], ["صُغْرَى", "ṣughrā", "la plus petite"],
         ["عَصَا", "ʿaṣā", "un bâton"]],
    besoin: "cette règle, avec une paire ة / ت ; une mini-planche pour le ى",
    source: "عبد السلام محمد هارون, قواعد الإملاء, p. 62-64 (ة et ت) et p. 75-76 (ى)." },

  { n: 20, ar: "هَمْزَةُ الْقَطْعِ وَهَمْزَةُ الْوَصْلِ", fr: "La hamza : cinq formes, et celle qui tombe en liaison",
    regles: [
      "La hamza s'écrit de cinq façons : أَ إِ ؤ ئ ء. C'est toujours la même lettre : أَخٌ, سَأَلَ, مُؤْمِنٌ, سُئِلَ, شَيْءٌ.",
      "همزة القطع se prononce toujours : أَخٌ (un frère), إِيمَانٌ (la foi).",
      "همزة الوصل se prononce au début du mot, avec une voyelle d'appui : اِسْمٌ (ism), اِنْطَلَقَ (inṭalaqa), الْقَلَمُ (al-qalamu). En liaison, elle tombe : وَالْقَلَمُ (wal-qalamu)."
    ],
    ex: [["أَخٌ", "akhun", "un frère : hamza toujours dite"], ["إِيمَانٌ", "īmānun", "la foi"],
         ["اِسْمٌ", "ismun", "un nom : hamza dite au début"], ["اِنْطَلَقَ", "inṭalaqa", "il est parti"],
         ["وَالْقَلَمُ", "wal-qalamu", "et le stylo : hamza tombée"]],
    besoin: "planche des cinq formes + cette règle, et une planche de paires (اِنْطَلَقَ / أَنْتَ)",
    source: "عبد السلام محمد هارون, قواعد الإملاء, p. 8-14 ; ابن عقيل, شرح ابن عقيل, ج4 p. 207-209." },

  { n: 21, ar: "تَشْدِيدٌ مَعَ تَنْوِينٍ", fr: "Lettres muettes, et la lettre doublée avec un tanwin",
    regles: [
      "Trois mots ont une lettre écrite qui ne se prononce pas : مِائَة (cent), قَالُوا (ils ont dit), عَمْرٌو (Amr).",
      "La shadda = la lettre écrite deux fois : la première est sans voyelle, la seconde porte la voyelle.",
      "S'il y a un tanwin, il ne porte que sur la seconde moitié : حَقٌّ (ḥaq-qun), جَنَّةٌ (jan-na-tun), مُعَلِّمٌ (mu-ʿal-li-mun)."
    ],
    ex: [["مِائَةٌ", "miʾatun", "cent : l'alif ne se dit pas"], ["قَالُوا", "qālū", "ils ont dit"],
         ["عَمْرٌو", "ʿamrun", "Amr"], ["حَقٌّ", "ḥaqqun", "un droit"],
         ["جَنَّةٌ", "jannatun", "un jardin"], ["مُعَلِّمٌ", "muʿallimun", "un maître"]],
    besoin: "cette règle ; une planche de paires (حَقٌّ / حَاقَ)",
    source: "عبد السلام محمد هارون, قواعد الإملاء, p. 35, 38, 72 ; فريال زكريا العبد, الميزان, p. 127." },

  { n: 22, ar: "الْتِقَاءُ السَّاكِنَيْنِ", fr: "Deux lettres sans voyelle qui se suivent",
    regles: [
      "L'arabe ne laisse pas deux lettres sans voyelle se suivre.",
      "Un mot qui finit par un tanwin se lie au mot suivant qui commence par ال : كِتَابٌ الْأَمِيرُ se lit kitābun il-amīru.",
      "Quelques petits mots prennent une voyelle devant un mot à hamza de liaison : مِنَ الْبَيْتِ (mina l-bayti), قُلِ ادْعُوا (quli dʿū)."
    ],
    ex: [["مِنَ الْبَيْتِ", "mina l-bayti", "de la maison"], ["قُلِ ادْعُوا", "quli dʿū", "dis : appelez"],
         ["كِتَابٌ الْأَمِيرُ", "kitābun il-amīru", "exemple formé par la règle"]],
    besoin: "cette règle + une planche de 4 cas",
    source: "عطية قابل نصر, غاية المريد في علم التجويد, p. 190-193 ; سعاد عبد الحميد, القاعدة النورانية في ثوبها الجديد, p. 128-129." },

  { n: 23, ar: "الْوَقْفُ عَلَى آخِرِ الْكَلِمَةِ", fr: "Quand on s'arrête sur un mot",
    regles: [
      "À l'arrêt, la dernière lettre se fige : مُعَلِّمٌ (muʿallimun) devient مُعَلِّمْ (muʿallim).",
      "Le tanwin -an garde un alif : كِتَابًا (kitāban) devient كِتَابَا (kitābā).",
      "ة devient h : مَدِينَةٌ (madīnatun) devient madīnah.",
      "Le ه du possesseur se fige : كِتَابُهُ (kitābuhu) devient كِتَابُهْ (kitābuh)."
    ],
    ex: [["مُعَلِّمٌ", "muʿallimun", "enchaîné"], ["مُعَلِّمْ", "muʿallim", "à l'arrêt"],
         ["كِتَابًا", "kitāban", "enchaîné"], ["كِتَابَا", "kitābā", "à l'arrêt"],
         ["مَدِينَةٌ", "madīnatun", "enchaîné"], ["مَدِينَةْ", "madīnah", "à l'arrêt"]],
    besoin: "cette règle + une planche d'écoute",
    source: "ابن الأنباري, إيضاح الوقف والابتداء, j1 p. 281 et 357 ; محمود سيبويه البدوي, الوجيز في علم التجويد, p. 38-41." },

  { n: 24, ar: "أَصْوَاتٌ مُتَقَارِبَةٌ", fr: "Des lettres qui se confondent à l'oreille",
    regles: [
      "Le déchiffrage ne suffit pas : certaines lettres voisines se confondent si on ne les a jamais écoutées.",
      "Les couples à travailler d'abord : ت avec ط, د avec ت, س avec ص, س avec ز, ذ avec ظ, ذ avec ث, ه avec ح.",
      "Le manuel de référence range ces oppositions en quatre couples : sourde et sonore, dure et douce, haute et basse, serrée et ouverte."
    ],
    ex: [["تِينٌ", "tīnun", "des figues"], ["طِينٌ", "ṭīnun", "de la boue"],
         ["سَارَ", "sāra", "il a marché"], ["صَارَ", "ṣāra", "il est devenu"],
         ["زَارَ", "zāra", "il a visité"], ["ظَلَّ", "ẓalla", "il est resté"]],
    besoin: "cette règle + une planche de paires à écouter",
    source: "أيمن رشدي سويد, التجويد المصور, p. 128 (les 4 couples), p. 211, 223-225 (les fautes décrites)." },

  { n: 25, ar: "مِقْدَارُ الْمَدِّ الطَّبِيعِيِّ", fr: "Un temps pour une brève, deux pour une longue",
    regles: [
      "Une voyelle brève dure un temps. Les maîtres de lecture le mesurent au geste de plier un doigt.",
      "Une voyelle longue dure deux temps, le double d'une brève. On compte un, deux, puis on passe à la lettre suivante.",
      "Les petites lettres qui allongent se comptent de la même façon. Dans هٰذَا, le hā dure deux temps alors qu'aucun alif n'est écrit en grand.",
      "La durée fait partie du mot. جَمَلٌ est un chameau, جَمَالٌ est la beauté, et seule la longueur du mā les sépare."
    ],
    rythmes: { 0: [["بَ", 1], ["بِ", 1], ["بُ", 1]], 1: [["بَا", 2], ["بِي", 2], ["بُو", 2]], 3: [["مَ", 1], ["مَا", 2]] },
    ex: [["قَالَ", "qāla", "il a dit, deux temps sur qā"], ["قِيلَ", "qīla", "il a été dit, deux temps sur qī"],
         ["يَقُولُ", "yaqūlu", "il dit, deux temps sur qū"], ["جَمَلٌ", "jamalun", "un chameau, aucune longue"],
         ["جَمَالٌ", "jamālun", "la beauté, deux temps sur mā"], ["كِتَابٌ", "kitābun", "un livre, deux temps sur tā"]],
    besoin: "une planche d'écoute (la même syllabe brève puis longue), quand les voix seront enregistrées",
    source: "عطية قابل نصر, غاية المريد في علم التجويد, p. 93 (المد الطبيعي, deux حركة)." },

  { n: 26, ar: "الْمَدُّ بِسَبَبِ الْهَمْزِ وَالسُّكُونِ", fr: "Les longues qu'on tient quatre ou six temps",
    regles: [
      "Dans le Coran, un trait ondulé au-dessus d'une voyelle longue, comme dans جَآءَ, demande de la tenir plus de deux temps. La lettre qui suit décide de combien.",
      "Devant une hamza, la longue se tient quatre temps. La hamza peut être dans le même mot (جَآءَ) ou au début du mot suivant (يَآ أَيُّهَا). Certains récitants vont jusqu'à cinq, gardez quatre partout.",
      "Devant une lettre doublée dans le même mot, la longue se tient six temps, et on ne va jamais au-delà. Dans الضَّآلِّينَ, on compte jusqu'à six sur ḍā avant d'appuyer sur la lām.",
      "À l'arrêt, la dernière lettre perd sa voyelle. La longue qui la précède peut alors se tenir deux, quatre ou six temps, par exemple à la fin de نَسْتَعِينُ. Choisissez une durée et gardez la même jusqu'au bout de votre lecture.",
      "Les lettres qui ouvrent certaines sourates se lisent par leur nom. Pour الٓمٓ, on dit alif, lām, mīm. Le ā de lām et le ī de mīm sont suivis d'une lettre sans voyelle, ils se tiennent donc six temps chacun."
    ],
    rythmes: { 1: [["جَآ", 4]], 2: [["ضَآ", 6]], 3: [["عِينْ", 2], ["عِينْ", 4], ["عِينْ", 6]], 4: [["لَامْ", 6], ["مِيمْ", 6]] },
    ex: [["جَآءَ", "jāʾa", "il est venu, quatre temps"], ["السَّمَآءُ", "as-samāʾu", "le ciel, quatre temps"],
         ["يَآ أَيُّهَا", "yā ayyuhā", "ô vous, quatre temps sur yā"], ["الضَّآلِّينَ", "aḍ-ḍāllīna", "les égarés, six temps"],
         ["دَآبَّةٌ", "dābbatun", "une bête, six temps"], ["الطَّآمَّةُ", "aṭ-ṭāmmatu", "le grand bouleversement, six temps"]],
    besoin: "une planche d'écoute par durée, quand les voix seront enregistrées",
    source: "عطية قابل نصر, غاية المريد في علم التجويد, p. 96 (المتصل), p. 98 (المنفصل), p. 103 (العارض للسكون : «القصر حركتان، والتوسط أربع حركات والإشباع ست»), p. 106 (اللازم, six حركة)." }
];
// Les phrases mêlent français et arabe : chaque morceau arabe devient un <span> arabe (comme le reste de l'appli)
function lecRegleFr(texte) {
  return esc(texte).replace(/([\u0600-\u06FF\u0750-\u077F][\u0600-\u06FF\u0750-\u077F\u064B-\u065F\u0670\s\u060C]*[\u0600-\u06FF])/g, m => AR(m.trim()));
}
