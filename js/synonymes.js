// Mufrad — « Dis-le autrement » : l'exercice des synonymes.
//
// Décision prise le 2026-12-31 : cet exercice est HORS répétition espacée (FSRS / SM-2).
//   - Répondre par un synonyme ne touche JAMAIS la carte du mot cible (S.cards), ni le journal
//     (S.log), ni les jours (S.days). Seul le mot cible, révisé ailleurs, note sa carte.
//     Pourquoi : un synonyme validerait le mot plus facilement, et l'intervalle deviendrait factice.
//   - Les essais sur les liens mot↔mot sont comptés à part, dans S.liens (un compteur par lien).
//
// Deux choses différentes, à ne jamais mélanger :
//   - VARIANTES acceptées : le MÊME mot sous une autre forme (féminin, pluriel, orthographe).
//     Aucun compteur, aucun lien : ce n'est pas un synonyme.
//   - SYNONYMES : un AUTRE mot, qui forme un LIEN mot↔mot, avec une nuance :
//       « strict » = même sens ; « proche » = sens voisin, nuance à connaître.
//     La nuance suit al-ʿAskarī, الفروق اللغوية (al-Furūq al-lughawiyya).
//
// Validation : un lien n'est jamais validé par un modèle. Il ne s'affiche et ne se révise que si
// un relecteur (contributeur) l'a validé : soit l'état est « valide » dans les données, soit un
// relecteur a enregistré sa décision à la main dans S.synValides[cle] = "valide" | "refuse".
// Ce module ne contient aucune donnée d'interface : il se teste seul (tests/synonymes.js).

const SYN_SOURCE = "al-ʿAskarī, الفروق اللغوية";

// Variantes acceptées : même mot, autre forme. Ce ne sont PAS des synonymes.
const SYN_VARIANTES = [
  { a: "w35", b: "u7-30", quoi: "même mot, masculin / féminin : مُدَرِّس · مُدَرِّسَة" }
];

// Liens mot↔mot PROPOSÉS (état « propose ») : rien n'est publié tant qu'un relecteur n'a pas tranché.
//   a, b    : identifiants de deux mots (voir js/unites/*.js)
//   nuance  : "strict" (même sens) ou "proche" (sens voisin)
//   note    : explication montrée après la réponse — proposition à confirmer par le relecteur
//   ref     : passage à relire dans la source
//   etat    : "propose" | "valide" | "refuse"
const SYN_LIENS = [
  { a: "x05", b: "x16", nuance: "strict",
    note: "même sens : « père ». وَالِد insiste sur le fait d'engendrer (racine و ل د) ; أَب est le mot général.",
    ref: "al-ʿAskarī, باب الفرق بين الأب والوالد", etat: "propose" },
  { a: "x06", b: "x17", nuance: "strict",
    note: "même sens : « mère ». وَالِدَة insiste sur le fait d'engendrer (racine و ل د) ; أُمّ est le mot général.",
    ref: "al-ʿAskarī, باب الفرق بين الأم والوالدة", etat: "propose" },
  { a: "x08", b: "u7-30", nuance: "proche",
    note: "sens proche : مُعَلِّمَة = celle qui enseigne (racine ع ل م) ; مُدَرِّسَة = celle qui fait la leçon (racine د ر س).",
    ref: "à relire dans al-ʿAskarī (racines علم / درس)", etat: "propose" },
  { a: "u4-31", b: "u7-16", nuance: "proche",
    note: "sens proche : شاهَدَ = voir, assister à ; نَظَرَ = diriger son regard vers.",
    ref: "à relire dans al-ʿAskarī (racines شهد / نظر)", etat: "propose" },
  { a: "x18", b: "u8-18", nuance: "proche",
    note: "sens proche : أَوْلاد = les enfants (ceux qu'on a eus) ; أَطْفال = les enfants petits (racine ط ف ل : petit).",
    ref: "à relire dans al-ʿAskarī (racines ولد / طفل)", etat: "propose" }
];

// Clé d'un lien, toujours dans le même ordre : x05|أَب devient « x05|x16 » comme « x16|x05 ».
const synCle = (a, b) => [String(a), String(b)].sort().join("|");

// Ce lien est-il publié (validé par un relecteur) ? La décision locale d'un relecteur prime.
function synEstValide(lien, valides) {
  const v = valides && valides[synCle(lien.a, lien.b)];
  if (v === "refuse") return false;
  if (v === "valide") return true;
  return lien.etat === "valide";
}

// Les seuls liens qui donnent des questions : ceux validés par un relecteur.
function synPublies(liens, valides) {
  return (liens || []).filter(l => synEstValide(l, valides));
}

// Deux mots sont-ils variantes l'un de l'autre (même mot, autre forme) ?
function synSontVariantes(a, b, variantes) {
  return (variantes || SYN_VARIANTES).some(v => (v.a === a && v.b === b) || (v.a === b && v.b === a));
}

// Les variantes d'un mot : leurs identifiants (pour ne jamais les présenter comme « un autre mot »).
function synVariantesDe(id, variantes) {
  return (variantes || SYN_VARIANTES).filter(v => v.a === id || v.b === id).map(v => (v.a === id ? v.b : v.a));
}

// Mélange sans modifier la liste reçue (copie d'abord) ; `alea` permet un tirage fixe dans les tests.
function synMelanger(liste, alea) {
  const a = liste.slice(), r = alea || Math.random;
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Mauvaises réponses crédibles pour une question « cible → attendu » :
//   - des mots (pas des lettres), ni la cible, ni la bonne réponse ;
//   - pas un autre synonyme publié de la cible (sinon il y aurait deux bonnes réponses) ;
//   - pas une variante de la cible ni le même mot arabe / le même sens français ;
//   - d'abord des mots déjà rencontrés par l'apprenant, complétés au besoin par d'autres.
function synDistracteurs(cible, attendu, items, liens, valides, vus, n, alea) {
  const parId = {}; for (const it of items) parId[it.id] = it;
  const c = parId[cible], a = parId[attendu];
  const lies = new Set();   // tous les mots déjà reliés à la cible (validés ou non)
  for (const l of liens || []) { if (l.a === cible) lies.add(l.b); if (l.b === cible) lies.add(l.a); }
  const ok = it => it && it.type === "word" && it.id !== cible && it.id !== attendu
    && !lies.has(it.id) && !synSontVariantes(cible, it.id) && it.ar !== c.ar && it.ar !== a.ar
    && it.fr !== c.fr && it.fr !== a.fr;
  const pris = [], vusPris = new Set();
  for (const liste of [items.filter(it => ok(it) && vus.has(it.id)), items.filter(it => ok(it) && !vus.has(it.id))]) {
    for (const it of synMelanger(liste, alea)) {
      if (pris.length >= n) break;
      if (!vusPris.has(it.id)) { vusPris.add(it.id); pris.push(it.id); }
    }
  }
  return pris;
}

// Construit les questions de l'exercice.
//   liens   : liste de liens (SYN_LIENS, éventuellement enrichie par la base)
//   valides : décisions locales d'un relecteur { cle: "valide" | "refuse" } (peut être vide)
//   vus     : Set (ou liste) des identifiants de mots déjà rencontrés : on n'interroge que sur ceux-là
//   items   : tous les éléments (ITEMS)
//   max     : nombre maximum de questions (0 ou absent = toutes)
//   rnd     : générateur de hasard (facultatif, pour les tests)
// Chaque question : { cible, attendu, lien, choix } — `choix` = identifiants mélangés (attendu + 3 autres).
function synQuestions(liens, valides, vus, items, max, rnd) {
  const alea = rnd || Math.random;
  const parId = {}; for (const it of items) parId[it.id] = it;
  const vu = vus instanceof Set ? vus : new Set(vus || []);
  const qs = [];
  for (const lien of synPublies(liens, valides)) {
    // Les deux sens : on peut demander « autre façon de dire x05 » ou « de x16 ».
    for (const [cible, attendu] of [[lien.a, lien.b], [lien.b, lien.a]]) {
      if (!vu.has(cible) || !parId[cible] || !parId[attendu]) continue;   // mot cible pas encore appris, ou introuvable
      const choix = [attendu, ...synDistracteurs(cible, attendu, items, liens, valides, vu, 3, alea)];
      if (choix.length < 2) continue;   // sans mauvaise réponse crédible, pas de question
      qs.push({ cible, attendu, lien, choix: synMelanger(choix, alea) });
    }
  }
  const mel = synMelanger(qs, alea);
  return max ? mel.slice(0, max) : mel;
}

// Compte une réponse sur un lien, dans S.liens[cle] = { ok, non }.
// N'ÉCRIT JAMAIS dans S.cards, S.log ni S.days : l'exercice reste hors répétition espacée.
function synNoter(S, lien, ok) {
  const cle = synCle(lien.a, lien.b);
  if (!S.liens) S.liens = {};
  const e = S.liens[cle] || (S.liens[cle] = { ok: 0, non: 0 });
  if (ok) e.ok++; else e.non++;
  return e;
}

// Décision d'un relecteur, gardée sur l'appareil : S.synValides[cle] = "valide" | "refuse".
function synValider(S, a, b, etat) {
  const cle = synCle(a, b);
  if (!S.synValides) S.synValides = {};
  if (etat === "valide" || etat === "refuse") S.synValides[cle] = etat;
  else delete S.synValides[cle];
  return cle;
}

// Fusion de deux compteurs de liens (synchronisation) : on garde le plus grand de chaque côté.
// Ce choix est sans ordre et sans double comptage : refusionner la même copie ne change plus rien.
function synFusionLiens(x, y) {
  const out = {};
  const cles = [...new Set([...Object.keys(x || {}), ...Object.keys(y || {})])].sort();
  for (const k of cles) {
    const a = (x || {})[k] || {}, b = (y || {})[k] || {};
    out[k] = { ok: Math.max(a.ok || 0, b.ok || 0), non: Math.max(a.non || 0, b.non || 0) };
  }
  return out;
}

// Totaux pour l'affichage : réussis, manqués, et nombre de liens effectivement comptés.
function synTotal(liens) {
  const l = Object.values(liens || {});
  return { ok: l.reduce((n, e) => n + (e.ok || 0), 0), non: l.reduce((n, e) => n + (e.non || 0), 0), cles: l.length };
}

// --- Reprise forcée de l'autre forme ---
// Quand un lien vient d'être travaillé, le mot PARTENAIRE (l'autre forme) est noté pour être revu
// plus tard, par défaut le lendemain, dans le sens inverse (français → arabe, la traduction classique).
// Ce rappel ne touche JAMAIS la carte du mot cible : c'est une file d'attente à part (S.rappels = { id: "AAAA-MM-JJ" }),
// sans calendrier de répétition espacée. Le jour venu, le partenaire est posé comme n'importe quel mot de la
// révision du jour, avec sa propre carte : c'est donc le partenaire qui travaille, pas le mot cible.
const SYN_RAPPEL_JOURS = 1;   // nombre de jours avant de forcer l'autre forme
const SYN_RAPPEL_MAX = 3;     // au plus ce nombre de rappels forcés par séance du jour

// Pose (ou avance à plus tôt) un rappel pour un mot. Si le mot est déjà attendu plus tôt, on ne le repousse pas.
function synRappelPoser(S, id, quand) {
  if (!S.rappels) S.rappels = {};
  if (!quand) return;
  if (!S.rappels[id] || quand < S.rappels[id]) S.rappels[id] = quand;
}

// Rappels arrivés à échéance le jour donné (liste d'identifiants, triée pour rester stable).
function synRappelsDus(S, jour) {
  return Object.entries(S.rappels || {}).filter(([, q]) => q <= jour).map(([id]) => id).sort();
}

// Fusion de deux files de rappels (synchronisation) : on garde la date la plus proche de chaque côté.
function synFusionRappels(x, y) {
  const out = {};
  [...new Set([...Object.keys(x || {}), ...Object.keys(y || {})])].sort().forEach(id => {
    const a = (x || {})[id], b = (y || {})[id];
    out[id] = a && b ? (a < b ? a : b) : (a || b);
  });
  return out;
}
