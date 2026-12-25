// Mufrad — écran « Statistiques », réservé aux administrateurs (adresse #statistiques).
// Lit les vues toutes prêtes de supabase/0007_statistiques.sql ; la base ne renvoie rien à qui n'est pas administrateur.
// Ce fichier ne fait qu'afficher : la collecte elle-même est dans js/app.js (section 11).

let statsData = null;        // dernières données lues : nom de la vue -> lignes
let statsMsg = "";           // message d'état (chargement, erreur)
let statsCharge = false;     // une lecture est en cours

// Vues lues, dans l'ordre où elles s'affichent, avec le nombre de lignes gardées pour l'écran.
// Les plus utiles et les plus rapides d'abord : chaque partie de l'écran apparaît dès que sa vue est arrivée.
const STATS_VUES = {
  stats_en_ligne: 1, stats_par_jour: 30, stats_semaines: 12, stats_lecons: 200, stats_questions: 10, stats_confusions: 10,
  stats_grammaire: 10, stats_audio: 10, stats_tableau: 10, stats_appareils: 10, stats_erreurs: 10, stats_heures: 200
};
// Vues facultatives (ajoutées après coup, voir supabase/0009) : si elles manquent ou échouent, le reste s'affiche normalement
const STATS_FACULTATIVES = ["stats_en_ligne"];
// Listes tronquées : un bouton « Voir plus » relit la vue avec trois fois plus de lignes
const STATS_PLUS = ["stats_questions", "stats_confusions", "stats_grammaire", "stats_audio", "stats_tableau", "stats_appareils", "stats_erreurs"];

let statsEtat = {};          // état de chaque vue : "attente", "ok" ou "echec"
let statsLimite = {};        // nombre de lignes demandé pour chaque vue (grandit avec « Voir plus »)

// Lit une vue ; renvoie l'erreur éventuelle et range les lignes (ou une liste vide) dans statsData
async function statsLire(v) {
  const r = await sb.from(v).select("*").limit(statsLimite[v]);
  statsData[v] = r.error ? [] : r.data || [];
  statsEtat[v] = r.error ? "echec" : "ok";
  return r.error || null;
}

// Lit les vues une à une (onze calculs lourds à la fois dépasseraient le délai de la base) et redessine l'écran
// après chacune : on voit les premiers chiffres tout de suite, le reste arrive au fur et à mesure.
// Une vue qui échoue (délai dépassé, par exemple) ne bloque pas les autres : sa partie le dit, et un message nomme les absentes.
async function statsCharger() {
  if (!sb || statsCharge) return;
  statsCharge = true; statsMsg = "";
  const noms = Object.keys(STATS_VUES), echecs = [];
  statsData = {}; statsEtat = {}; statsLimite = { ...STATS_VUES };
  noms.forEach(v => { statsEtat[v] = "attente"; });
  render();
  let absentes = false, premiere = "", lues = 0;
  try {
    for (const v of noms) {
      const err = await statsLire(v);
      lues++;
      if (err && !STATS_FACULTATIVES.includes(v)) {
        echecs.push(v);
        if (!premiere) premiere = err.message || "";
        if (/does not exist|schema cache/i.test(err.message || "")) { absentes = true; break; }   // inutile d'insister : rien n'est installé
      }
      render();
    }
  } catch (e) { statsData = null; statsMsg = "Lecture impossible (réseau ?)."; statsCharge = false; render(); return; }
  if (absentes) { statsData = null; statsMsg = "Les vues n'existent pas encore : exécutez supabase/0007_statistiques.sql dans l'éditeur SQL de Supabase."; }
  else if (echecs.length === noms.length - STATS_FACULTATIVES.length) { statsData = null; statsMsg = "Lecture impossible : " + premiere; }   // toutes les vues obligatoires ont échoué
  else if (echecs.length) statsMsg = "Lecture incomplète (" + premiere + ") : " + echecs.join(", ") + " n'ont pas pu être lues. Si c'est un délai dépassé, exécutez supabase/0008_statistiques_delai.sql.";
  statsCharge = false; render();
}

// « Voir plus » : relit une seule vue avec trois fois plus de lignes
async function statsPlus(v) {
  if (!sb || !statsData || !STATS_PLUS.includes(v) || statsEtat[v] === "attente") return;
  statsLimite[v] *= 3; statsEtat[v] = "attente"; render();
  try { await statsLire(v); } catch (e) { statsEtat[v] = "echec"; }
  render();
}

// Nom lisible d'un élément du vocabulaire : le mot arabe et sa traduction, sinon l'identifiant brut
// (le mot arabe sur une seule ligne, la traduction en petit dessous)
const statsMot = id => (BY_ID[id] ? `<span class="st-mot">${AR(BY_ID[id].ar)}<small>${esc(BY_ID[id].fr || "")}</small></span>` : `<code>${esc(id || "")}</code>`);
// Nom court des exercices : du mot arabe vers le français, l'inverse, à l'écoute, lettres
const STATS_EX = { ar2fr: "ar → fr", fr2ar: "fr → ar", listen: "écoute", n2l: "nom → lettre", l2n: "lettre → nom", f2l: "forme → lettre", ecrire: "écrire", dictee: "dictée" };
const statsNb = n => (n == null ? "—" : esc(String(n).replace(".", ",")));

// Un tableau simple : en-têtes, puis une ligne par entrée (cellules déjà en HTML)
function statsTable(entetes, lignes) {
  if (!lignes.length) return `<p class="muted">Pas encore de données.</p>`;
  return `<div class="st-scroll"><table class="st-table"><thead><tr>${entetes.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${lignes.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

// Visiteurs par jour sur 30 jours : barres fines, arrondies en haut.
// Le détail d'un jour s'affiche en survolant au curseur ou en touchant au doigt (voir statsPointe plus bas).
let statsSerie = [];         // les 30 jours affichés : { k (date), n (visiteurs), j (ligne complète de stats_par_jour) }
function statsBarres(jours) {
  const t = today(), parJour = {};
  jours.forEach(j => { parJour[j.jour] = j; });
  statsSerie = Array.from({ length: 30 }, (x, i) => { const k = addDays(t, i - 29); return { k, n: parJour[k] ? Number(parJour[k].visiteurs) || 0 : 0, j: parJour[k] || null }; });
  const max = Math.max(1, ...statsSerie.map(x => x.n)), W = 600, H = 140, pas = W / 30, larg = pas - 4;
  const barres = statsSerie.map((x, i) => {
    const h = x.n ? Math.max(3, (H - 20) * x.n / max) : 0;
    // Une barre vide garde un petit trait au ras de l'axe, pour qu'on voie qu'il y a un jour à cet endroit
    return h ? `<path class="st-bar" data-i="${i}" d="M${i * pas + 2},${H} v${-(h - 4)} q0,-4 4,-4 h${larg - 8} q4,0 4,4 v${h - 4} z"/>`
             : `<rect class="st-bar vide" data-i="${i}" x="${i * pas + 2}" y="${H - 2}" width="${larg}" height="2"/>`;
  }).join("");
  return `<div class="st-chart-box">
    <div class="st-tip" role="status" aria-live="polite" hidden></div>
    <svg class="st-chart" viewBox="0 0 ${W} ${H + 18}" role="img" aria-label="Visiteurs par jour sur les 30 derniers jours, au plus ${max}. Survolez ou touchez une barre pour le détail du jour.">
    <line class="st-axe" x1="0" y1="${H}" x2="${W}" y2="${H}"/>
    <text class="st-lbl" x="0" y="10">${max}</text>
    ${barres}
    <text class="st-lbl" x="0" y="${H + 15}">${statsSerie[0].k.slice(8)}/${statsSerie[0].k.slice(5, 7)}</text>
    <text class="st-lbl" x="${W}" y="${H + 15}" text-anchor="end">aujourd'hui</text></svg></div>`;
}

// Détail d'un jour, au curseur ou au doigt : la barre la plus proche du pointeur est mise en avant
// et une bulle donne la date et les chiffres du jour. La bulle reste au-dessus du graphique sans en sortir.
const STATS_JOURS = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
function statsPointe(e) {
  const box = e.target && e.target.closest ? e.target.closest(".st-chart-box") : null;
  if (!box || !statsSerie.length) return;
  const svg = box.querySelector("svg"), tip = box.querySelector(".st-tip"), r = svg.getBoundingClientRect();
  // Rang du jour sous le pointeur, d'après la position horizontale dans le graphique
  const i = Math.max(0, Math.min(29, Math.floor((e.clientX - r.left) / r.width * 30)));
  const x = statsSerie[i], j = x.j || {};
  box.querySelectorAll(".st-bar").forEach(b => b.classList.toggle("on", Number(b.dataset.i) === i));
  const date = `${STATS_JOURS[dateOf(x.k).getDay()]} ${x.k.slice(8)}/${x.k.slice(5, 7)}`;
  tip.innerHTML = `<b>${esc(date)}</b><span>${x.n} visiteur${x.n > 1 ? "s" : ""}</span>`
    + (x.j ? `<span>${statsNb(j.visites)} visite${j.visites > 1 ? "s" : ""} · ${statsNb(j.seances_finies)} séance${j.seances_finies > 1 ? "s" : ""} finie${j.seances_finies > 1 ? "s" : ""}</span>
       <span>${statsNb(j.reponses)} réponse${j.reponses > 1 ? "s" : ""}${j.reussite_pct != null ? " · " + statsNb(j.reussite_pct) + " % justes" : ""}</span>
       ${j.minutes_actives_mediane != null ? `<span>${statsNb(j.minutes_actives_mediane)} min actives (médiane)</span>` : ""}` : "");
  tip.hidden = false;
  // Placement : centré sur la barre, mais toujours dans la largeur du graphique
  const bw = box.clientWidth, centre = (i + 0.5) / 30 * r.width, tw = tip.offsetWidth;
  tip.style.left = Math.max(0, Math.min(bw - tw, centre - tw / 2)) + "px";
}
// Cacher la bulle : le curseur quitte le graphique, ou le doigt touche ailleurs sur la page
function statsCache(box) {
  if (!box) return;
  const tip = box.querySelector(".st-tip"); if (tip) tip.hidden = true;
  box.querySelectorAll(".st-bar.on").forEach(b => b.classList.remove("on"));
}
if (typeof document !== "undefined" && document.addEventListener) {
  document.addEventListener("pointermove", statsPointe);
  document.addEventListener("pointerdown", e => {
    if (e.target && e.target.closest && e.target.closest(".st-chart-box")) statsPointe(e);   // toucher une barre : détail du jour
    else if (document.querySelectorAll) document.querySelectorAll(".st-chart-box").forEach(statsCache);   // toucher ailleurs : on cache
  });
  // La souris sort du graphique : on cache (au doigt, la bulle reste jusqu'au prochain appui ailleurs)
  document.addEventListener("pointerout", e => {
    const box = e.target && e.target.closest ? e.target.closest(".st-chart-box") : null;
    if (box && e.pointerType === "mouse" && !(e.relatedTarget && box.contains(e.relatedTarget))) statsCache(box);
  });
}

function viewStats() {
  if (!sb || !me) return `<section class="panel"><h3>Statistiques</h3><p class="muted">Connectez-vous avec un compte administrateur (Réglages).</p></section>`;
  if (myLevel !== "administrateur") return `<section class="panel"><h3>Statistiques</h3><p class="muted">Réservé aux administrateurs.</p></section>`;
  if (!statsData && !statsCharge && !statsMsg) setTimeout(statsCharger, 0);
  const tete = `<section class="panel"><h3>Statistiques d'usage</h3>
    <p class="muted">Chiffres de la version publiée (les versions d'essai sont écartées). Un appareil reçoit un nouvel identifiant chaque jour : « visiteurs » compte des appareils par jour.</p>
    <div class="row"><button class="btn small ghost" data-act="stats-reload">Actualiser</button><a class="linkbtn" href="#reglages">Retour aux réglages</a></div>
    ${statsMsg ? `<p role="status"><b>${esc(statsMsg)}</b></p>` : ""}</section>`;
  if (!statsData) return tete;
  const D = statsData, g = v => D[v] || [];
  // Une partie de l'écran : « Chargement… » tant que sa vue n'est pas arrivée, un mot si elle a échoué,
  // sinon son contenu (fabriqué par fn à partir des lignes) et, si la liste est tronquée, « Voir plus »
  const partie = (titre, v, fn) => {
    const etat = statsEtat[v], l = g(v);
    const plus = STATS_PLUS.includes(v) && etat === "ok" && l.length >= statsLimite[v]
      ? `<div class="row"><button class="btn small ghost" data-act="stats-plus" data-v="${v}">Voir plus</button></div>` : "";
    return `<section class="panel"><h3>${titre}</h3>` + (etat === "attente" ? `<p class="muted" role="status">Chargement…</p>`
      : etat === "echec" ? `<p class="muted">Cette partie n'a pas pu être lue.</p>` : fn(l) + plus) + `</section>`;
  };
  const auj = g("stats_par_jour").find(j => j.jour === today()) || {};
  const sept = g("stats_par_jour").filter(j => diffDays(j.jour, today()) < 7);
  const somme = k => sept.reduce((n, j) => n + (Number(j[k]) || 0), 0);
  const rep7 = somme("reponses"), justes7 = sept.reduce((n, j) => n + (Number(j.reponses) || 0) * (Number(j.reussite_pct) || 0) / 100, 0);
  const semaine = g("stats_semaines")[0] || {};
  const enLigne = g("stats_en_ligne")[0];   // absent tant que 0009_stats_en_ligne.sql n'a pas été exécuté
  // Heure la plus fréquentée
  const heures = {}; g("stats_heures").forEach(h => { heures[h.heure] = (heures[h.heure] || 0) + Number(h.ouvertures); });
  const pic = Object.keys(heures).sort((a, b) => heures[b] - heures[a])[0];
  const jourOk = statsEtat.stats_par_jour === "ok", semOk = statsEtat.stats_semaines === "ok";   // « — » tant qu'un chiffre n'est pas arrivé
  return tete + `
    <section class="panel"><h3>En bref</h3>
      <div class="tiles"><div><b>${enLigne ? statsNb(enLigne.en_ligne) : "—"}</b>en ligne maintenant</div>
        <div><b>${enLigne ? statsNb(enLigne.actifs_30min) : "—"}</b>actifs ces 30 minutes</div></div>
      <div class="tiles"><div><b>${jourOk ? statsNb(auj.visiteurs || 0) : "—"}</b>visiteurs aujourd'hui</div>
        <div><b>${semOk ? statsNb(semaine.appareils_actifs || 0) : "—"}</b>appareils actifs cette semaine</div></div>
      <div class="tiles"><div><b>${jourOk ? statsNb(somme("seances_finies")) : "—"}</b>séances finies (7 j)</div>
        <div><b>${jourOk && rep7 ? statsNb(Math.round(100 * justes7 / rep7)) + " %" : "—"}</b>de bonnes réponses (7 j)</div></div>
      ${pic != null ? `<p class="muted">Heure la plus fréquentée : ${esc(pic)} h (heure de Paris).</p>` : ""}</section>
    ${partie("Visiteurs par jour", "stats_par_jour", l => statsBarres(l))}
    ${partie("Leçons", "stats_lecons", l => statsTable(["Leçon", "Début", "Finies", "Quittées", "Sans faire", "Min."],
        l.filter(x => x.lecon && /^\d+$/.test(x.lecon) && LESSON_TITLE[x.lecon]).map(x => [lessonHtml(Number(x.lecon)), statsNb(x.commencees), statsNb(x.finies), statsNb(x.quittees), statsNb(x.validees_sans_les_faire), statsNb(x.minutes_mediane)])))}
    ${partie("Mots les moins réussis", "stats_questions", l => statsTable(["Mot", "Exercice", "Rép.", "Réussite", "1er essai", "Sec."],
        l.map(q => [statsMot(q.element), esc(STATS_EX[q.exercice] || q.exercice || ""), statsNb(q.reponses), statsNb(q.reussite_pct) + " %", statsNb(q.reussite_premier_essai_pct) + " %", statsNb(q.secondes_mediane)])))}
    ${partie("Confusions les plus fréquentes", "stats_confusions", l => statsTable(["Mot demandé", "Pris pour", "Fois"], l.map(c => [statsMot(c.element), statsMot(c.pris_pour), statsNb(c.fois)])))}
    ${partie("Grammaire : questions les moins réussies", "stats_grammaire", l => statsTable(["Question", "Type", "Rép.", "Réussite", "À une haraka près"],
        l.map(q => [`<code>${esc(q.question)}</code>`, esc(q.type_question || ""), statsNb(q.reponses), statsNb(q.reussite_pct) + " %", statsNb(q.justes_a_une_haraka_pres)])))}
    ${partie("Écoutes", "stats_audio", l => statsTable(["Élément", "Écoutes", "Partagée", "Sa voix", "Synthèse", "Rien"],
        l.map(a => [statsMot(a.element), statsNb(a.ecoutes), statsNb(a.voix_partagee), statsNb(a.sa_voix), statsNb(a.synthese), statsNb(a.rien_a_entendre)])))}
    ${partie("Tableau d'écriture", "stats_tableau", l => statsTable(["Contexte", "Ouvertures", "Terminés", "Croix", "Rien écrit", "Doigt", "Souris", "Stylet"],
        l.map(t => [esc(t.contexte || ""), statsNb(t.ouvertures), statsNb(t.termines), statsNb(t.fermes_par_la_croix), statsNb(t.rien_ecrit), statsNb(t.au_doigt), statsNb(t.a_la_souris), statsNb(t.au_stylet)])))}
    ${partie("Appareils", "stats_appareils", l => statsTable(["Écran", "Installée", "Version", "Langue", "Appareils-jours"],
        l.map(a => [esc(a.ecran || "?"), a.installee ? "oui" : "non", esc(a.version || "?"), esc(a.langue || "?"), statsNb(a.appareils_jours)])))}
    ${partie("Erreurs techniques", "stats_erreurs", l => statsTable(["Message", "Version", "Fois", "Dernière fois"], l.map(e => [esc(e.message || ""), esc(e.version || "?"), statsNb(e.fois), esc(String(e.derniere_fois || "").slice(0, 16).replace("T", " "))])))}
    <section class="panel"><h3>Légende</h3>
      <p class="muted">Ce que veulent dire les abréviations des tableaux ci-dessus.</p>
      <dl class="st-legende">
        <dt>En ligne maintenant</dt><dd>appareils dont la dernière action date de moins de 5 minutes et qui n'ont pas quitté l'application</dd>
        <dt>Actifs ces 30 minutes</dt><dd>appareils qui ont fait quelque chose dans la demi-heure écoulée</dd>
        <dt>Rép.</dt><dd>nombre de réponses données</dd>
        <dt>Réussite</dt><dd>part de bonnes réponses, tous essais confondus</dd>
        <dt>1er essai</dt><dd>part de bonnes réponses au premier essai seulement</dd>
        <dt>Sec.</dt><dd>temps de réponse médian, en secondes</dd>
        <dt>Min.</dt><dd>durée médiane d'une leçon finie, en minutes</dd>
        <dt>Début · Finies · Quittées</dt><dd>leçons commencées, menées au bout, abandonnées en route</dd>
        <dt>Sans faire</dt><dd>leçons validées avec « Je connais déjà », sans les faire</dd>
        <dt>ar → fr · fr → ar</dt><dd>question du mot arabe vers le français, ou l'inverse</dd>
        <dt>écoute</dt><dd>question où l'on entend le mot</dd>
        <dt>nom → lettre · lettre → nom · forme → lettre</dt><dd>questions de l'alphabet</dd>
        <dt>Mot demandé · Pris pour</dt><dd>le mot interrogé, et celui que l'élève a choisi à la place</dd>
        <dt>À une haraka près</dt><dd>réponses de grammaire justes à une voyelle courte près</dd>
        <dt>Partagée · Sa voix · Synthèse · Rien</dt><dd>voix entendue : celle d'un lecteur, la sienne, la voix de l'appareil, ou aucune</dd>
        <dt>Croix</dt><dd>tableau d'écriture fermé par la croix, sans le terminer</dd>
        <dt>Rien écrit</dt><dd>tableau fermé sans aucun trait</dd>
        <dt>Doigt · Souris · Stylet</dt><dd>outil utilisé pour écrire au tableau</dd>
        <dt>Appareils-jours</dt><dd>un même appareil compte une fois par jour (son identifiant change chaque jour)</dd>
      </dl></section>
    <p class="muted">Toutes les vues, dont la rétention et l'assiduité, sont aussi lisibles dans le Table Editor de Supabase.</p>`;
}
