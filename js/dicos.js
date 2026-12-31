// Mufrad — Liens par RACINE vers les dictionnaires classiques, et extraits proposés.
//
// Un dictionnaire classique arabe ne se feuillette pas par mot écrit mais par RACINE
// (les 3 lettres radicales, ex. س ل م). La racine de chaque mot du cours est le champ
// « racine » de js/lexique.js (3 lettres séparées par une espace, vérifiées par un humain).
//
// Deux choses différentes sont affichées sous un mot, et il ne faut pas les confondre :
//  1. des LIENS (DICOS ci-dessous) : on quitte l'application pour aller chercher soi-même ;
//  2. des EXTRAITS COURTS (DICOS_REFS, dans js/dicos-refs.js) : lus directement dans l'application,
//     lus par l'audit du 31/12 dans Kazimirski 1860, Belot 1913 et la bibliothèque Shamela.
//     Chaque extrait est une SUGGESTION à valider par un humain (professeur) : rien n'est « validé ».
//     Jamais une définition entière : l'extrait est coupé à 300 caractères au plus.
//
// Ce fichier ne fait aucune requête réseau. Chaque source est déclarée en clair (nom, ouvrage,
// mode de lien) pour pouvoir en ajouter, en retirer ou en corriger une sans toucher au reste.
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

// Les extraits proposés pour un mot (suggestions de l'audit), ou [] si l'on n'en a pas.
// DICOS_REFS est défini par js/dicos-refs.js ; s'il manque (fichier non chargé), on n'affiche rien.
function dicoRefs(id) {
  const e = (typeof DICOS_REFS !== "undefined" && id && DICOS_REFS[id]) || null;
  return e && Array.isArray(e.refs) ? e.refs : [];
}

// Un extrait peut être en arabe (Shamela) ou en français/latin (Kazimirski, Belot) :
// on choisit le sens d'écriture d'après les caractères présents.
const dicoArabe = t => /[\u0600-\u06FF]/.test(String(t || ""));

// Une référence affichée dans l'application : l'extrait court, puis sa source (auteur, ouvrage, volume, page)
// et un lien cliquable vers la page d'origine — le lien reste une OPTION, l'extrait est lisible sur place.
function dicoRefHtml(ref) {
  const ar = dicoArabe(ref.extrait) || dicoArabe(ref.ouvrage);
  const morceaux = [ref.auteur, ref.ouvrage].filter(Boolean).map(esc);
  const vol = [ref.volume && "vol. " + ref.volume, ref.page && "p. " + ref.page].filter(Boolean).map(esc).join(", ");
  const lien = ref.url ? ` — <a href="${esc(ref.url)}" target="_blank" rel="noopener">page d'origine ↗</a>` : "";
  return `<div class="dicos-ref">
      <p class="dicos-x"${ar ? ' dir="rtl" lang="ar"' : ""}>${esc(ref.extrait)}</p>
      <p class="muted dicos-src">${esc(ref.src || "")}${morceaux.length ? (ref.src ? " · " : "") + morceaux.join(" · ") : ""}${vol ? (ref.src || morceaux.length ? ", " : "") + vol : ""}${lien}</p>
    </div>`;
}

// Bloc HTML « Dictionnaires classiques » posé sous la racine d'un mot.
// `id` est l'identifiant du mot dans js/lexique.js (pour retrouver ses extraits dans DICOS_REFS).
// Renvoie "" si le mot n'a ni racine ni écriture arabe et aucun extrait (rien à proposer).
function dicoHtml(racine, mot, id) {
  const liens = dicoLinks(racine, mot), refs = dicoRefs(id);
  if (!liens.length && !refs.length) return "";
  const r = dicoRacine(racine);
  const blocRefs = refs.length
    ? `<div class="dicos-refs"><p class="dicos-st">Extraits proposés <span class="muted">— suggestions, à valider par le professeur</span></p>
        ${refs.map(dicoRefHtml).join("")}</div>`
    : "";
  const blocLiens = liens.length
    ? `<p class="dicos-t">Dictionnaires classiques${r ? `, à la racine ${AR(racine, "rac")}` : ""}</p>
    <ul>${liens.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.nom)}</a>
      <span class="muted">${esc(l.ouvrage)}</span></li>`).join("")}</ul>
    <p class="muted">Ces dictionnaires rangent leurs entrées par racine : la page s'ouvre à la racine du mot, pas forcément à ce mot-ci.</p>`
    : "";
  return `<div class="dicos">${blocRefs}${blocLiens}</div>`;
}
