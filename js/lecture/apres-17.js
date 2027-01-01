"use strict";
/* Mufrad — Lire l'arabe : les leçons d'après le livre (après la leçon 17).
   Elles ne viennent pas d'al-Qāʿida an-Nūrāniyya (le livre s'arrête à la 17e) : elles suivent le même esprit,
   une petite règle et des mots à lire. Chaque règle a sa source vérifiée, avec la page (voir docs/apres-les-17-lecons.md).
   Pour l'instant : la règle et les exemples s'affichent, sans son (les planches et leurs voix viendront après accord).
   APRES17 : { n (18 à 24), ar (titre arabe), fr (sous-titre français), regles (phrases, l'arabe s'écrit tel quel),
              ex ([arabe vocalisé, lecture en lettres latines, remarque]), besoin (ce qu'il restera à créer), source }. */
const APRES17 = [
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
    source: "أيمن رشدي سويد, التجويد المصور, p. 128 (les 4 couples), p. 211, 223-225 (les fautes décrites)." }
];
// Les phrases mêlent français et arabe : chaque morceau arabe devient un <span> arabe (comme le reste de l'appli)
function ap17Fr(texte) {
  return esc(texte).replace(/([\u0600-\u06FF\u0750-\u077F][\u0600-\u06FF\u0750-\u077F\u064B-\u065F\u0670\s\u060C]*[\u0600-\u06FF])/g, m => AR(m.trim()));
}
// Page d'une leçon d'après le livre : #apres-17-18, #apres-17-19… (le numéro dans l'adresse)
function viewApres17() {
  const n = +route().split("-")[2], l = APRES17.find(x => x.n === n);
  if (!l) { location.hash = "#lire"; return ""; }
  const lignes = l.regles.map(r => `<p>${ap17Fr(r)}</p>`).join("");
  const mots = l.ex.map(([ar, lat, note]) => `<tr><td class="ap-ar" lang="ar" dir="rtl">${esc(ar)}</td>
    <td><span class="ap-lat">${esc(lat)}</span><small class="muted">${esc(note)}</small></td></tr>`).join("");
  return `<div class="row between"><h2>${AR(l.ar)}</h2><a class="btn small ghost" href="#lire">‹ Leçons</a></div>
    <p class="muted">${esc(l.fr)} · leçon ${n} après le livre</p>
    <section class="panel ap-regle">${lignes}</section>
    <table class="ap-mots">${mots}</table>
    <p class="muted">À créer : ${esc(l.besoin)}.</p>
    <p class="muted" lang="ar" dir="rtl">${esc(l.source)}</p>`;
}
