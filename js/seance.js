// Séance du jour et « Aller à… » : l'écran d'ouverture ne montre plus la liste des leçons, mais le programme du jour.
//   Aujourd'hui (#accueil) : jusqu'à trois étapes préparées par l'appli, un seul bouton pour les enchaîner.
//     1. les mots : ce qui est à revoir, puis quelques nouveautés tirées d'une seule file (voir nouveautesDuJour) ;
//     2. une règle : les cartes de grammaire à revoir, sinon la leçon de grammaire suivante (une fois l'alphabet vu) ;
//     3. de la lecture : un texte quand ses mots sont connus (js/textes.js), sinon une planche de syllabes.
//     Une étape sans objet n'est pas montrée. Tout fait : « Une séance de plus » recompose un programme.
//   Aller à… (#aller) : un champ pour retrouver une leçon, un mot ou un texte, et les anciens onglets (le manuel,
//     le glossaire, la grammaire, la lecture, les textes, les voix).
// La file des nouveautés est la même pour tout le monde et ne dépend pas des unités : les mots du manuel dans leur ordre,
// et les mots ajoutés sans leçon (LECON_LIBRE, js/assemblage.js) qui s'y glissent un peu à chaque séance.
// Les boutons portent des actions « j-… », traitées ici par jourClick (appelé par js/app.js).

const LIBRES_PAR_SEANCE = 2;   // places réservées aux mots hors manuel parmi les nouveautés d'une séance
const LIBRES_APRES = 20;       // nombre de mots à connaître avant d'en recevoir : un débutant commence par le manuel

// Durées moyennes, en secondes : elles servent à composer une séance qui tient dans l'objectif choisi (réglages)
// et à annoncer sa durée d'après ce qui est réellement servi. Ce sont des valeurs de départ : chaque étape terminée
// est chronométrée (jourMesure), ce qui ajuste le rythme de l'élève sur son appareil et alimente les statistiques
// (événement « jour_etape » ; supabase/lecture_durees.sql donne les médianes pour recaler ces valeurs).
const T_REVOIR = 12, T_MOT = 38, T_LETTRE = 24, T_CARTE = 15, T_PAGE = 30, T_TEXTE = 60, T_QUESTION = 12, T_PLANCHE = 90;
const PART_MOTS = 0.25;        // part de l'objectif que les mots gardent quoi qu'il arrive
const budget = () => S.goal * 60;
// Rythme de l'élève par étape : durée mesurée / durée prévue, entre la moitié et le double ; 1 tant que rien n'est mesuré
const rythme = m => Math.min(2, Math.max(0.5, (S.rythme || {})[m] || 1));

let jourSait = false;          // « Je sais déjà lire » : la confirmation est affichée
let allerQuery = "";           // texte cherché dans « Aller à… »

// État du jour : { d : date, fait : étapes terminées, tours : séances de plus déjà demandées, regle, pl : repères de lancement }
function jourEtat() {
  if (!S.jour || S.jour.d !== today()) S.jour = { d: today(), fait: {}, tours: 0 };
  return S.jour;
}
function jourFait(etape) { jourMesure(etape); jourEtat().fait[etape] = true; saveState(); }
// Fin d'une étape lancée depuis la séance : sa durée réelle part aux statistiques à côté de la durée prévue, et le rythme
// de l'élève s'en rapproche peu à peu. Une étape interrompue ou laissée ouverte (durée invraisemblable) ne compte pas.
function jourMesure(etape) {
  const j = jourEtat(), en = j.en; if (!en || en.id !== etape) return;
  delete j.en;
  const reel = Math.round((Date.now() - en.t) / 1000);
  if (!(en.s > 0) || reel < 5 || reel > 4 * en.s + 120) return;
  if (typeof noter === "function") noter("jour_etape", etape, { prevu_s: en.s, reel_s: reel, objectif: S.goal, q: en.q, due: en.due, neufs: en.neufs });
  const vu = Math.min(2, Math.max(0.5, rythme(etape) * reel / en.s));
  S.rythme = S.rythme || {};
  S.rythme[etape] = Math.round((0.6 * rythme(etape) + 0.4 * vu) * 100) / 100;
}

// Leçons du manuel, dans l'ordre, sans les groupes de l'alphabet
const leconsManuel = () => UNITS.flatMap(u => u.lessons.map(([l]) => l)).filter(l => !isAlpha(l));
const motsLibres = () => ITEMS.filter(it => it.l === LECON_LIBRE);

// Les nouveautés de la prochaine séance. L'alphabet d'abord, par groupes entiers. Ensuite les mots : ceux de la leçon
// mise en tête par l'élève (S.tete), puis le manuel dans l'ordre, avec quelques places pour les mots hors manuel.
function nouveautesDuJour(max = CHUNK_WORDS) {
  const groupe = UNITS[0].lessons.map(([l]) => itemsOf(l).filter(it => !isSeen(it))).find(g => g.length);
  if (groupe) return groupe.slice(0, CHUNK_LETTERS);
  const neuf = it => it.type === "word" && !isSeen(it);
  const tete = S.tete && !isAlpha(S.tete) ? itemsOf(S.tete).filter(neuf) : [];
  const manuel = leconsManuel().filter(l => l !== S.tete).flatMap(l => itemsOf(l).filter(neuf));
  const vus = WORDS.filter(isSeen).length;
  const libres = vus >= LIBRES_APRES || !manuel.length ? motsLibres().filter(neuf) : [];
  // Séance plus courte : les mots hors manuel gardent une place sur trois
  const file = [...tete, ...manuel], place = Math.min(LIBRES_PAR_SEANCE, libres.length, Math.floor(max / 3));
  const choisis = file.slice(0, max - place);
  return [...choisis, ...libres.slice(0, max - choisis.length)];
}
const revisionsDuJour = () => ITEMS.filter(isDue).sort((a, b) => S.cards[a.id].s - S.cards[b.id].s).slice(0, GOALS[S.goal]);

// Les mots de la séance : ce qui tient dans le temps laissé par la règle et la lecture. Les révisions passent d'abord,
// mais quelques nouveautés gardent leur place ; ce qui ne tient pas attend « Une séance de plus » ou le lendemain.
function motsDuJour(reste = budget()) {
  reste /= rythme("mots");
  const dues = revisionsDuJour(), file = nouveautesDuJour();
  if (file.length && file[0].type === "letter") return { due: dues.slice(0, Math.max(0, Math.floor((reste - file.length * T_LETTRE) / T_REVOIR))), neufs: file };
  const garde = Math.min(file.length, Math.max(2, Math.floor(0.4 * reste / T_MOT)));
  const due = dues.slice(0, Math.max(0, Math.floor((reste - garde * T_MOT) / T_REVOIR)));
  const n = Math.min(file.length, Math.max(garde, Math.floor((reste - due.length * T_REVOIR) / T_MOT)));
  return { due, neufs: nouveautesDuJour(n) };
}
const coutMots = m => Math.round(rythme("mots") * (m.due.length * T_REVOIR + m.neufs.length * (m.neufs.length && m.neufs[0].type === "letter" ? T_LETTRE : T_MOT)));
const coutRegle = r => Math.round(rythme("regle") * (r.revoir ? r.revoir * T_CARTE
  : r.lecon.pages.length * T_PAGE + (gQuestions(r.lecon).length + (gNazmOn() ? (r.lecon.vers || []).length : 0)) * T_CARTE));
const coutLecture = l => Math.round(rythme("lire") * (l.planche ? T_PLANCHE
  : T_TEXTE + (3 + l.texte.comprendre.length + (typeof txCibles === "function" ? txCibles(l.texte).length : 0)) * T_QUESTION));

// Étape 1 : une seule séance, les révisions puis les nouveautés (présentation, question, association, question inverse)
function startJour() {
  const { due, neufs } = jourEtapes().mots || motsDuJour();
  if (!due.length && !neufs.length) return false;
  sess = blankSession("jour", "Séance du jour");
  shuffle(due).forEach(it => { sess.st[it.id] = { need: 1, err: false }; sess.tasks.push({ kind: "q", id: it.id, ex: reviewExercise(it) }); });
  neufs.forEach(it => {
    sess.st[it.id] = { need: 2, err: false };
    sess.tasks.push({ kind: "intro", id: it.id });
    sess.tasks.push({ kind: "q", id: it.id, ex: it.type === "letter" ? letterEx(it, 1) : "ar2fr" });
  });
  const mots = neufs.filter(i => i.type === "word");
  if (mots.length >= 3) sess.tasks.push({ kind: "match", ids: mots.slice(0, 5).map(i => i.id) });
  shuffle(neufs.slice()).forEach(it => {
    sess.tasks.push({ kind: "q", id: it.id, ex: it.type === "letter" ? letterEx(it, 2) : "fr2ar" });
    // Lettre : on termine par l'écrire au tableau, au doigt ou au stylet, et le modèle vérifie le tracé (jamais pour les mots pour l'instant)
    if (it.type === "letter") sess.tasks.push({ kind: "q", id: it.id, ex: "trace" });
  });
  sess.n = due.length + neufs.length;
  showTask();
  return true;
}

// Étape 2 : la règle du jour. Rien tant que l'alphabet n'est pas vu ; une leçon nouvelle par jour au plus.
function regleDuJour() {
  if (typeof gLessons !== "function" || !LETTERS.every(isSeen)) return null;
  const due = gramDue().length;
  if (due) return { revoir: Math.min(due, 15, Math.max(4, Math.floor(budget() / 4 / T_CARTE / rythme("regle")))) };   // un quart de la séance au plus
  const j = jourEtat();
  if (j.tours || j.regleNeuve) return null;
  // Une leçon trop longue pour l'objectif choisi n'entre pas dans la séance : elle reste dans « Aller à… », Grammaire
  const l = gLessons().find(x => !gDone(x));
  return l && coutRegle({ lecon: l }) <= (1 - PART_MOTS) * budget() ? { lecon: l } : null;
}
// Étape 3 : la lecture du jour. Un texte jamais lu dont les mots sont connus passe devant ; sinon la première planche
// non finie dont les lettres sont vues ; sinon un texte à relire.
function lectureDuJour() {
  const t = typeof texteDuJour === "function" ? texteDuJour() : null;
  if (t && !(S.textes || {})[t.id]) return { texte: t };
  const p = typeof PLANCHES === "undefined" ? null
    : PLANCHES.find(x => plVues(x) < plSyllabes(x).length && x.lettres.every(c => { const l = LETTERS.find(y => y.ar === c); return l && isSeen(l); }));
  if (p) return { planche: p };
  return t ? { texte: t } : null;
}

// Le programme : les étapes qui ont un objet, avec leur état et leur durée (s, en secondes). Une étape déjà faite reste
// affichée, cochée. Le tout est composé pour tenir dans l'objectif choisi : les mots prennent le temps que laissent
// la règle et la lecture ; si ces deux-là ne tiennent pas ensemble, une seule est proposée ce jour-là (j.sans).
function jourEtapes() {
  const j = jourEtat(), etapes = [];
  let r = j.sans === "regle" && !j.fait.regle ? null : regleDuJour();
  let l = j.sans === "lire" && !j.fait.lire ? null : lectureDuJour();
  // Planche : faite dès qu'une syllabe de plus a été écoutée depuis son ouverture
  const plFaite = j.pl && typeof PLANCHES !== "undefined" && PLANCHES.some(p => p.id === j.pl.id && plVues(p) > j.pl.v);
  if (plFaite) jourMesure("lire");
  const lu = Boolean(j.fait.lire || plFaite);
  if (!j.sans && r && l && !j.fait.regle && !lu && coutRegle(r) + coutLecture(l) > (1 - PART_MOTS) * budget()) {
    j.sans = Number(today().slice(-2)) % 2 ? "lire" : "regle";   // la règle un jour, la lecture l'autre
    if (j.sans === "regle") r = null; else l = null;
  }
  const sr = r && !j.fait.regle ? coutRegle(r) : 0, sl = l && !lu ? coutLecture(l) : 0;
  const m = motsDuJour(Math.max(PART_MOTS * budget(), budget() - sr - sl));
  const due = m.due.length, neufs = m.neufs;
  etapes.mots = m;
  if (j.fait.mots || due || neufs.length) {
    const quoi = neufs.length && neufs[0].type === "letter" ? "lettre" : "mot";
    const detail = [due ? `${due} à revoir` : "", neufs.length ? `${neufs.length} ${quoi}${neufs.length > 1 ? "s" : ""} à découvrir` : ""].filter(Boolean).join(" · ");
    etapes.push({ id: "mots", titre: neufs.length && quoi === "lettre" ? "Les lettres" : "Les mots", detail: j.fait.mots ? "Fait" : detail, fait: Boolean(j.fait.mots), s: j.fait.mots ? 0 : coutMots(m),
      due, neufs: neufs.length, quoi, libres: neufs.filter(it => it.l === LECON_LIBRE).length });
  }
  if (j.fait.regle || r) etapes.push({ id: "regle", titre: "Une règle", fait: Boolean(j.fait.regle), s: sr,
    detail: j.fait.regle ? "Fait" : r.revoir ? `${r.revoir} carte${r.revoir > 1 ? "s" : ""} de grammaire à revoir` : "Nouvelle leçon : " + gText(r.lecon.titre, true), html: true });
  if (lu || l) etapes.push({ id: "lire", titre: "De la lecture", fait: lu, s: sl,
    detail: lu ? "Fait" : l.texte ? "Un texte : " + l.texte.titre : "Une planche de syllabes : " + l.planche.fr });
  return etapes;
}

// Lance la première étape qui reste à faire
function jourLancer() {
  const e = jourEtapes().find(x => !x.fait); if (!e) return;
  const j = jourEtat();
  // Repère de départ de l'étape, pour la chronométrer (jourMesure)
  const depart = (q, plus) => { j.en = { id: e.id, t: Date.now(), s: e.s, q, ...plus }; saveState(); };
  if (e.id === "mots") { if (!startJour()) jourFait("mots"); else depart(e.quoi, { due: e.due, neufs: e.neufs }); return; }
  if (e.id === "regle") {
    const r = regleDuJour(); if (!r) { jourFait("regle"); return; }
    depart(r.revoir ? "revoir" : "lecon:" + r.lecon.id, { due: r.revoir || null });
    if (r.revoir) gStartReview(); else gStartLesson(r.lecon.id);
    if (gs && r.revoir) gs.steps = gs.steps.slice(0, r.revoir);   // pas plus de cartes qu'annoncé
    if (gs) { gs.jour = true; location.hash = "#grammaire"; }
    return;
  }
  const l = lectureDuJour(); if (!l) { jourFait("lire"); return; }
  depart(l.texte ? "texte:" + l.texte.id : "planche:" + l.planche.id);
  if (l.texte) { texteOuvrir(l.texte.id, true); return; }
  j.pl = { id: l.planche.id, v: plVues(l.planche) }; saveState();
  plClick("g-pl-open", { dataset: { id: l.planche.id } });
}

const ICONE_FAIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

// Écran d'ouverture : le programme du jour et un seul bouton
function viewJour() {
  const etapes = jourEtapes(), reste = etapes.filter(e => !e.fait), j = jourEtat();
  const commence = etapes.some(e => e.fait), fini = etapes.length > 0 && !reste.length;
  const known = ITEMS.filter(isKnown).length, seen = ITEMS.filter(isSeen).length;
  // Une ligne par matière, chacune avec sa couleur : revoir, découvrir, règle, lecture. Les mots donnent deux lignes.
  const ligne = (e, m, t, detail) => `<li class="m-${m} ${e.fait ? "fait" : e === reste[0] ? "ici" : ""}">
      <span class="jour-n">${e.fait ? ICONE_FAIT : ""}</span>
      <span class="jour-t"><b>${t}</b>${detail ? `<small>${detail}</small>` : ""}</span></li>`;
  const lignes = etapes.map(e => {
    if (e.id !== "mots") return ligne(e, e.id, e.titre, e.html ? e.detail : esc(e.detail));
    // Les mots sont faits : la ligne dit combien de nouveautés ont été apprises aujourd'hui et mène à leur liste
    if (e.fait) { const n = new Set((S.days[today()] || {}).newIds || []).size;
      return ligne(e, "neuf", e.titre, n ? `<a href="#mots" data-act="j-recents">${n} nouveauté${n > 1 ? "s" : ""} apprise${n > 1 ? "s" : ""} : les revoir ›</a>` : "Fait"); }
    return (e.due ? ligne(e, "revoir", `${e.due} à revoir`) : "")
      + (e.neufs ? ligne(e, "neuf", `${e.neufs} ${e.quoi}${e.neufs > 1 ? "s" : ""} à découvrir`, e.libres ? `dont ${e.libres} hors manuel` : "") : "");
  }).join("");
  // La barre montre la part de chaque matière dans la durée de la séance ; une part faite s'éteint
  const part = (m, poids, fait) => poids ? `<span class="m-${m} ${fait ? "fait" : ""}" style="flex:${poids}"></span>` : "";
  const parts = etapes.map(e => e.id !== "mots" ? part(e.id, e.fait ? 90 : e.s, e.fait)
    : e.fait ? part("neuf", 120, true) : part("revoir", e.due * T_REVOIR, false) + part("neuf", e.neufs * (e.quoi === "lettre" ? T_LETTRE : T_MOT), false)).join("");
  // Durée annoncée : celle de ce qui reste réellement à faire, pas l'objectif
  const minutes = Math.max(1, Math.round(reste.reduce((t, e) => t + e.s, 0) / 60));
  const titre = !etapes.length ? "Rien à revoir aujourd'hui" : fini ? "Séance du jour terminée" : commence ? "Votre séance continue" : j.tours ? "Une séance de plus" : "Votre séance du jour";
  // Tout est fait : on peut continuer tant qu'il reste des nouveautés ou des cartes à revoir
  const bouton = !etapes.length ? "" : !fini ? `<button class="btn" data-act="j-go">${commence ? "Continuer" : "Commencer"}</button>`
    : nouveautesDuJour().length || revisionsDuJour().length ? `<button class="btn ghost" data-act="j-plus">Une séance de plus</button>` : "";
  // Débutant : passer l'alphabet d'un coup, avec une confirmation pour éviter le geste involontaire
  const alphabet = LETTERS.some(l => !isSeen(l)) && !commence
    ? (jourSait ? `<div class="row center"><button class="btn small" data-act="known-unit-yes" data-u="0">Oui, passer l'alphabet en révision</button><button class="btn small ghost" data-act="j-sait-non">Annuler</button></div>`
      : `<button class="linkbtn" data-act="j-sait">Je sais déjà lire l'arabe</button>`) : "";
  const tete = S.tete && itemsOf(S.tete).some(it => !isSeen(it))
    ? `<p class="jour-tete">En tête de vos nouveautés : ${lessonHtml(S.tete)} <button class="linkbtn" data-act="j-tete" data-l="${S.tete}">Retirer</button></p>` : "";
  // Tant qu'il reste à faire, le grand titre est la durée de ce qui reste, composé d'après l'objectif des réglages
  const duree = etapes.length && !fini;
  return `<section class="card jour" id="jour-carte"><h3>${duree ? titre : "Aujourd'hui"}</h3><h2>${duree ? `Environ ${minutes} minute${minutes > 1 ? "s" : ""}` : titre}</h2>
      ${etapes.length ? `<ol class="jour-etapes">${lignes}</ol><div class="jour-parts" aria-hidden="true">${parts}</div>` : `<p class="muted">Aucune carte n'arrive à échéance aujourd'hui et il ne reste rien à découvrir. Les prochaines révisions arriveront à leur date.</p>`}
      ${tete}${bouton}${fini ? `<p class="muted jour-fin">Le programme d'aujourd'hui est fait. Revenez demain, ou continuez si vous en avez envie.</p>` : ""}</section>
    ${alphabet}
    <a class="jour-bilan" href="#parcours"><span><b>${known}</b> acquis</span><span><b>${seen - known}</b> en cours</span><span><b>${ITEMS.length - seen}</b> à découvrir</span><i aria-hidden="true">›</i></a>`;
}

// --- Aller à… : retrouver une leçon, un mot, un texte ; et les anciens onglets
function allerResultats() {
  const q = plain(allerQuery.trim()); if (!q) return "";
  const res = [];
  // Leçons du manuel : par numéro (« 2.3 »), par titre, par thème de l'unité
  UNITS.forEach(u => u.lessons.forEach(([l]) => {
    if (res.length < 6 && (plain(lessonLabel(l)).includes(q) || plain(lessonShort(l)) === q || plain(u.fr).includes(q)))
      res.push(`<button class="glesson" data-act="node" data-l="${l}"><span><b>${lessonHtml(l)}</b><small>${esc(u.fr)}</small></span><span class="pill">Leçon ›</span></button>`);
  }));
  // Leçons de grammaire
  if (typeof gLessons === "function") gLessons().forEach(l => {
    if (res.length < 6 && plain(gText(l.titre, true).replace(/<[^>]+>/g, "")).includes(q))
      res.push(`<button class="glesson" data-act="j-gram" data-id="${l.id}"><span><b>${gText(l.titre, true)}</b><small>Grammaire</small></span><span class="pill">Règle ›</span></button>`);
  });
  // Textes
  if (typeof TEXTES !== "undefined") TEXTES.forEach(t => {
    if (res.length < 6 && plain(t.titre).includes(q))
      res.push(`<button class="glesson" data-act="tx-ouvrir" data-id="${t.id}"><span><b>${esc(t.titre)}</b><small>Texte</small></span><span class="pill">Lire ›</span></button>`);
  });
  // Mots : en français, en arabe ou en translittération. Le mot ouvre le glossaire sur lui.
  ITEMS.filter(it => it.type === "word" && (plain(it.fr).includes(q) || plain(it.ar).includes(q) || plain(it.tr).includes(q))).slice(0, Math.max(0, 6 - res.length)).forEach(it =>
    res.push(`<button class="glesson" data-act="j-mot" data-id="${it.id}"><span><b>${AR(it.ar)}</b><small>${esc(it.fr)}</small></span><span class="pill">${esc(lessonShort(it.l) === "+" ? "Ajouté" : lessonShort(it.l))} ›</span></button>`));
  return res.length ? res.join("") : `<p class="muted">Rien ne correspond. Essayez un numéro de leçon (2.3), un thème ou un mot.</p>`;
}
function viewAller() {
  const due = typeof gramDue === "function" ? gramDue().length : 0, voix = aTraiter();
  const libres = motsLibres().length;
  const tuile = (href, titre, detail, badge) => `<a class="aller-tuile" href="${href}"><b>${titre}</b><small>${detail}</small>${badge ? `<i class="tbadge">${badge}</i>` : ""}</a>`;
  return `<h2>Aller à…</h2>
    <label class="vh" for="aq">Chercher une leçon, un mot ou un texte</label>
    <input type="search" id="aq" class="field" placeholder="Une leçon, un mot, un texte…" value="${esc(allerQuery)}" data-aq="1">
    <div id="alist" class="aller-liste">${allerResultats()}</div>
    <div class="aller-grille">
      ${tuile("#parcours", "Le manuel", `${UNITS.length} unités, leçon par leçon`)}
      ${tuile("#mots", "Glossaire", `${plural(WORDS.length, "mot")}${libres ? `, dont ${libres} hors manuel` : ""}`)}
      ${tuile("#grammaire", "Grammaire", due ? plural(due, "carte") + " à revoir" : "Les règles, une par une", due)}
      ${tuile("#lire", "Lire l'arabe", "Syllabes et pages du livre")}
      ${tuile("#texte", "Textes", "Lire, comprendre, s'exercer")}
      ${tuile("#voix", "Voix", voix ? plural(voix, "voix") + " à traiter" : "Écouter, enregistrer", voix)}
    </div>
    ${me && motsOk ? `<button class="btn ghost" data-act="voc-add" data-l="${LECON_LIBRE}">Ajouter un mot</button>
      <p class="muted">Pas besoin de choisir une leçon : le mot rejoint les nouveautés de tout le monde, après relecture.</p>` : ""}
    ${sheet === "choix" ? viewPick() : sheet === "alphabet" ? viewAlphabet() : sheet ? viewSheet(sheet) : ""}${viewEditForm()}`;
}

// Ce que l'élève a découvert ces deux dernières semaines, jour par jour, du plus récent au plus ancien :
// une nouveauté apprise ne disparaît pas, elle se retrouve en tête du glossaire.
const RECENTS = -7;   // clé de cette section parmi les sections pliables du glossaire
function apprisRecemment() {
  const res = [], d = new Date(today() + "T12:00:00");
  for (let i = 0; i < 14; i++, d.setDate(d.getDate() - 1)) {
    const its = [...new Set((S.days[keyOf(d)] || {}).newIds || [])].map(id => BY_ID[id]).filter(Boolean);
    if (its.length) res.push({ i, its, nom: i === 0 ? "Aujourd'hui" : i === 1 ? "Hier" : d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) });
  }
  return res;
}
function recentsGlossaire() {
  const jours = apprisRecemment(); if (!jours.length) return "";
  const lo = Boolean(listOpen[RECENTS]), n = jours.reduce((t, j) => t + j.its.length, 0), auj = jours[0].i === 0 ? jours[0].its.length : 0;
  return `<section class="panel recents"><button class="lhead" data-act="list-toggle" data-l="${RECENTS}" aria-expanded="${lo}">
      <span>Appris récemment</span><span class="muted">${auj ? auj + " aujourd'hui" : n} ${lo ? "▾" : "▸"}</span></button>
    ${lo ? jours.map(j => `<h4>${esc(j.nom)}</h4><div>${j.its.map(it => wordRow(it)).join("")}</div>`).join("") : ""}</section>`;
}

// Glossaire : les mots ajoutés sans leçon du manuel ont leur section, après les unités
function motsLibresGlossaire() {
  const its = motsLibres(); if (!its.length && !(me && motsOk)) return "";
  const lo = Boolean(listOpen[LECON_LIBRE]);
  return `<section class="panel"><button class="lhead" data-act="list-toggle" data-l="${LECON_LIBRE}" aria-expanded="${lo}">
      <span>Mots ajoutés, hors manuel</span><span class="muted">${its.filter(isKnown).length} / ${its.length} ${lo ? "▾" : "▸"}</span></button>
    ${lo ? `<div>${its.map(it => wordRow(it)).join("")}</div>${me && motsOk ? `<button class="btn small ghost" data-act="voc-add" data-l="${LECON_LIBRE}">Ajouter un mot</button>` : ""}` : ""}</section>`;
}

// Appuis de la séance du jour, de « Aller à… » et des textes (« tx-… », js/textes.js)
function jourClick(act, el) {
  if (act.startsWith("tx-")) { texteClick(act, el); return; }
  switch (act) {
    case "j-go": accueilNoeud(); jourLancer(); break;                       // à la dernière étape de l'accueil, ce bouton le termine
    case "j-plus": { const j = jourEtat(); S.jour = { d: j.d, fait: {}, tours: j.tours + 1, regleNeuve: j.regleNeuve }; saveState(); jourLancer(); break; }
    case "j-sait": jourSait = true; break;
    case "j-sait-non": jourSait = false; break;
    // Mettre une leçon en tête des nouveautés (ou l'en retirer) : rien n'est sauté ni validé, seul l'ordre change
    case "j-tete": { const l = Number(el.dataset.l); if (S.tete === l) delete S.tete; else S.tete = l; saveState(); toast(S.tete ? "Cette leçon passe en tête de votre séance du jour." : "Ordre du manuel rétabli."); break; }
    case "j-gram": location.hash = "#grammaire"; gStartLesson(el.dataset.id); break;
    // Depuis l'accueil : le glossaire s'ouvre avec la section des nouveautés dépliée, en tête de liste
    case "j-recents": listOpen[RECENTS] = true; location.hash = "#mots"; break;
    case "j-mot": { const it = BY_ID[el.dataset.id]; wordQuery = it ? it.fr : ""; location.hash = "#mots"; break; }
  }
  render();
}
