// Mufrad — Liens par RACINE vers les dictionnaires classiques.
//
// Un dictionnaire classique arabe ne se feuillette pas par mot écrit mais par RACINE
// (les 3 lettres radicales, ex. س ل م). La racine de chaque mot du cours est le champ
// « racine » de js/lexique.js (3 lettres séparées par une espace, vérifiées par un humain).
//
// Ce fichier ne fait que fabriquer des adresses : il n'ouvre aucun accès réseau et ne
// recopie aucune définition. Chaque source est déclarée en clair (nom, ouvrage, mode de lien)
// pour pouvoir en ajouter, en retirer ou en corriger une sans toucher au reste de l'application.
// Le même tableau est prévu côté base de données dans supabase/0012_dictionnaires.sql.

// Nettoie une racine pour la mettre dans une adresse : enlève les espaces et les voyelles brèves.
// « س ل م » -> « سلم »
const dicoRacine = r => String(r || "").replace(/[\s\u064B-\u0652\u0670]/g, "");

// Les sources affichées sous la racine d'un mot.
//  - mode « racine » : l'adresse se construit avec les 3 lettres de la racine ;
//  - mode « mot »    : l'adresse se construit avec le mot arabe écrit tel quel (recherche plein texte).
// url(racine, mot) reçoit la racine nettoyée (« سلم ») et le mot écrit avec ses voyelles (« سَلْم »).
const DICOS = [
  {
    id: "hawramani",
    nom: "Arabic Lexicon (Hawramani)",
    ouvrage: "19 dictionnaires classiques : Lisān al-ʿArab, Ṣiḥāḥ, Qāmūs, Maqāyīs, Lane…",
    mode: "racine",
    url: (r, m) => "https://arabiclexicon.hawramani.com/search/" + encodeURIComponent(r)
  },
  {
    id: "shamela",
    nom: "Maktabat al-Shāmila",
    ouvrage: "Recherche dans toute la bibliothèque (Lisān, Tāj al-ʿArūs, Muḥkam…)",
    mode: "mot",
    url: (r, m) => "https://shamela.ws/search?q=" + encodeURIComponent(m)
  },
  {
    id: "ejtaal",
    nom: "Arabic Almanac (Ejtaal)",
    ouvrage: "Reproductions page par page : Lane, Lisān, Kazimirski, Belot, Wehr (utile pour vérifier avec le professeur)",
    mode: "racine",
    url: (r, m) => "https://ejtaal.net/aa/#Q=" + encodeURIComponent(r)
  }
];

// Les liens à afficher pour un mot : une entrée par source exploitable.
// On a toujours besoin de la racine pour les sources « racine » ; sans racine, seule la recherche par mot reste.
function dicoLinks(racine, mot) {
  const r = dicoRacine(racine);
  return DICOS.filter(d => (d.mode === "racine" ? r.length > 0 : String(mot || "").length > 0))
    .map(d => ({ id: d.id, nom: d.nom, ouvrage: d.ouvrage, url: d.url(r, mot) }));
}

// Bloc HTML « Dictionnaires classiques » posé sous la racine d'un mot.
// Renvoie "" si le mot n'a ni racine ni écriture arabe (rien à proposer).
function dicoHtml(racine, mot) {
  const liens = dicoLinks(racine, mot);
  if (!liens.length) return "";
  const r = dicoRacine(racine);
  return `<div class="dicos"><p class="dicos-t">Dictionnaires classiques${r ? `, à la racine ${AR(racine, "rac")}` : ""}</p>
    <ul>${liens.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.nom)}</a>
      <span class="muted">${esc(l.ouvrage)}</span></li>`).join("")}</ul>
    <p class="muted">Ces dictionnaires rangent leurs entrées par racine : la page s'ouvre à la racine du mot, pas forcément à ce mot-ci.</p></div>`;
}
