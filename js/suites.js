/* ============================================================
   Mufrad — suites à remettre dans l'ordre
   ------------------------------------------------------------
   Chaque suite liste des éléments du cours dans leur ordre naturel
   (nombres, ordinaux, jours, mois, heures). L'exercice mélange les
   cartes et l'apprenant les replace ; après quelques réussites du
   premier coup, il écrit toute la suite au clavier arabe.
   La suite apparaît sur le panneau de chaque leçon dont elle contient
   des mots, une fois tous ses éléments vus.
   ============================================================ */

const SUITES = [
  { id: "nombres-5", titre: "Les nombres de 1 à 5", consigne: "De un à cinq", ids: ["w40", "w41", "w42", "w43", "w44"] },
  { id: "nombres-10", titre: "Les nombres de 1 à 10", consigne: "De un à dix", ids: ["w40", "w41", "w42", "w43", "w44", "x34", "x35", "x36", "x37", "x38"] },
  { id: "ordinaux-m-5", titre: "Les ordinaux au masculin, de 1 à 5", consigne: "Du premier au cinquième", ids: ["u4-38", "u4-39", "u4-40", "u4-41", "u4-42"] },
  { id: "ordinaux-m-10", titre: "Les ordinaux au masculin, de 1 à 10", consigne: "Du premier au dixième", ids: ["u4-38", "u4-39", "u4-40", "u4-41", "u4-42", "u6-42", "u6-43", "u6-44", "u6-45", "u6-46"] },
  { id: "ordinaux-f-5", titre: "Les ordinaux au féminin, de 1 à 5", consigne: "De la première à la cinquième", ids: ["u5-55", "u5-56", "u5-57", "u5-58", "u5-59"] },
  { id: "ordinaux-f-10", titre: "Les ordinaux au féminin, de 1 à 10", consigne: "De la première à la dixième", ids: ["u5-55", "u5-56", "u5-57", "u5-58", "u5-59", "u7-46", "u7-47", "u7-48", "u7-49", "u7-50"] },
  // La semaine commence au dimanche : الأحد vient de « un », الإثنين de « deux », et ainsi de suite jusqu'au jeudi
  { id: "jours", titre: "Les jours de la semaine", consigne: "De dimanche à samedi", ids: ["u3-43", "u3-44", "u3-45", "u3-46", "u3-47", "u3-48", "u3-42"] },
  { id: "mois-hegire", titre: "Les mois de l'hégire", consigne: "Du 1er au 12e mois", ids: ["u3-49", "u3-55", "u3-56", "u3-57", "u3-58", "u3-59", "u3-60", "u7-22", "u7-23", "u3-61", "u3-62", "u3-63"] },
  // Sept heures n'est pas dans le livre : la suite saute de six à huit
  { id: "heures", titre: "Les heures", consigne: "De une heure à midi", ids: ["u8-24", "u8-25", "u8-26", "u8-27", "u8-28", "u8-29", "u8-30", "u8-31", "u8-32", "u8-33", "u8-34"] }
];
