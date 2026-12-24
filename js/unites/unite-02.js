"use strict";
/* Mufrad — unité 2 : La famille.
   Liste des mots de chaque leçon, dans l'ordre du manuel (leçons 10 à 13 ; les leçons 14 à 17 restent à lire).
   Chaque ligne a été transcrite à la main à partir des pages du livre.
   Règles : ne jamais changer un identifiant ni réordonner les lignes (la progression des apprenants en dépend) ;
   corriger une ligne sur place ; ajouter un mot à la fin, avec l'identifiant suivant. */
UNITES.push({
  n: 2,
  ar: "الأُسْرَة",
  fr: "La famille",
  relu: false,   // passe à true quand un relecteur arabophone a validé toutes les lignes
  lecons: [[10, "La famille"], [11, "L'arbre de famille"], [12, "À la maison, à la mosquée"], [13, "Les nombres de 6 à 10"]],
  mots: [
    { id: "x01", l: 10, ar: "صورَة", tr: "ṣūra", fr: "image, photo", note: "" },
    { id: "x02", l: 10, ar: "أُسْرَة", tr: "usra", fr: "famille", note: "" },
    { id: "x03", l: 10, ar: "جَدّ", tr: "jadd", fr: "grand-père", note: "" },
    { id: "x04", l: 10, ar: "جَدَّة", tr: "jadda", fr: "grand-mère", note: "" },
    { id: "x05", l: 10, ar: "والِد", tr: "wālid", fr: "père (registre soutenu)", note: "" },
    { id: "x06", l: 10, ar: "والِدَة", tr: "wālida", fr: "mère (registre soutenu)", note: "" },
    { id: "x07", l: 10, ar: "طالِب", tr: "ṭālib", fr: "étudiant", note: "" },
    { id: "x08", l: 10, ar: "مُعَلِّمَة", tr: "muʿallima", fr: "enseignante, institutrice", note: "" },
    { id: "x09", l: 10, ar: "مَنْ", tr: "man", fr: "qui ?", note: "relevé dans le dialogue" },
    { id: "x10", l: 10, ar: "ما شاءَ الله", tr: "mā shāʾa llāh", fr: "ce qu'Allah a voulu (admiration)", note: "relevé dans le dialogue" },
    { id: "x11", l: 11, ar: "شَجَرَة", tr: "shajara", fr: "arbre", note: "" },
    { id: "x12", l: 11, ar: "عَمّ", tr: "ʿamm", fr: "oncle paternel", note: "" },
    { id: "x13", l: 11, ar: "عَمَّة", tr: "ʿamma", fr: "tante paternelle", note: "" },
    { id: "x14", l: 11, ar: "اِبْن", tr: "ibn", fr: "fils", note: "" },
    { id: "x15", l: 11, ar: "اِبْنَة", tr: "ibna", fr: "fille (de quelqu'un)", note: "" },
    { id: "x16", l: 12, ar: "أَب", tr: "ab", fr: "père", note: "" },
    { id: "x17", l: 12, ar: "أُمّ", tr: "umm", fr: "mère", note: "" },
    { id: "x18", l: 12, ar: "أَوْلاد", tr: "awlād", fr: "enfants", note: "" },
    { id: "x19", l: 12, ar: "مَسْجِد", tr: "masjid", fr: "mosquée", note: "" },
    { id: "x20", l: 12, ar: "مُصَلّى", tr: "muṣallā", fr: "salle de prière", note: "" },
    { id: "x21", l: 12, ar: "القُرْآن", tr: "al-qurʾān", fr: "le Coran", note: "" },
    { id: "x22", l: 12, ar: "أَذان", tr: "adhān", fr: "appel à la prière", note: "" },
    { id: "x23", l: 12, ar: "الفَجْر", tr: "al-fajr", fr: "l'aube", note: "" },
    { id: "x24", l: 12, ar: "تَوَضَّأَ / يَتَوَضَّأُ", tr: "tawaḍḍaʾa / yatawaḍḍaʾu", fr: "faire ses ablutions", note: "" },
    { id: "x25", l: 12, ar: "قَرَأَ / يَقْرَأُ", tr: "qaraʾa / yaqraʾu", fr: "lire", note: "" },
    { id: "x26", l: 12, ar: "صَلّى / يُصَلّي", tr: "ṣallā / yuṣallī", fr: "prier", note: "" },
    { id: "x27", l: 12, ar: "غُرْفَة", tr: "ghurfa", fr: "pièce, chambre", note: "" },
    { id: "x28", l: 12, ar: "حَمّام", tr: "ḥammām", fr: "salle de bain", note: "" },
    { id: "x29", l: 12, ar: "مِعْطَف", tr: "miʿṭaf", fr: "manteau", note: "" },
    { id: "x30", l: 12, ar: "نَظّارَة", tr: "naẓẓāra", fr: "lunettes", note: "" },
    { id: "x31", l: 12, ar: "هَيّا بِنا", tr: "hayyā binā", fr: "allons-y", note: "" },
    { id: "x32", l: 12, ar: "في", tr: "fī", fr: "dans", note: "relevé dans le dialogue" },
    { id: "x33", l: 12, ar: "إِلى", tr: "ilā", fr: "vers, à (direction)", note: "relevé dans le dialogue" },
    { id: "x34", l: 13, ar: "سِتَّة", tr: "sitta", fr: "six (6)", note: "" },
    { id: "x35", l: 13, ar: "سَبْعَة", tr: "sabʿa", fr: "sept (7)", note: "" },
    { id: "x36", l: 13, ar: "ثَمانِيَة", tr: "thamāniya", fr: "huit (8)", note: "" },
    { id: "x37", l: 13, ar: "تِسْعَة", tr: "tisʿa", fr: "neuf (9)", note: "" },
    { id: "x38", l: 13, ar: "عَشَرَة", tr: "ʿashara", fr: "dix (10)", note: "" }
  ]
});
