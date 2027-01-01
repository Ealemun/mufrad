"use strict";
/* Mufrad — tableau d'écriture : écrire une lettre ou un mot au doigt, au stylet ou à la souris, pour mieux le retenir.
   S'ouvre par l'icône ✎ pendant une séance (cours ou exercice). Chargé avant l'application ; il n'utilise ses outils
   (S, sess, gs, BY_ID, sb…) qu'à l'intérieur de ses fonctions.

   Ce que le tableau fait :
   - il prend tout l'écran, avec en haut un rappel en petit de la carte ou de la question en cours (une copie, qu'on peut
     faire défiler), pour qu'on voie toujours ce sur quoi on travaille ;
   - un modèle en filigrane : le mot ou la lettre dans la police de l'application, qu'on peut masquer ;
   - pour une lettre, le sens d'écriture : numéros et flèches posés sur la lettre, et une animation où la lettre
     elle-même s'allume en suivant le chemin de la main. Les chemins de départ sont dans js/tableau-lettres.js ;
     un contributeur peut en remplacer un en écrivant lui-même la lettre (« modèle de tracé ») ;
   - ce qu'on a écrit reste sur le tableau si on le ferme et qu'on le rouvre sans avoir quitté la page en cours ;
   - sur un grand écran, le rappel est à gauche et le tableau, plus grand, à droite ;
   - chaque tracé est gardé pour entraîner la future reconnaissance d'écriture, que l'on termine ou que l'on ferme,
     sauf si la personne l'a désactivé dans les réglages : les traits (points et instants), et ce qui était à l'écran
     comme étiquette, à confirmer plus tard par un relecteur. Aucun nom ni compte n'y est attaché.

   Un trait = une liste de points [x, y, t] : x et y en millièmes de la largeur du tableau, t en millisecondes depuis le début.
   Le tableau a toujours les mêmes proportions (TB_RATIO), pour que modèle, chemins et écritures se superposent
   de la même façon sur tous les écrans. */

const TB_RATIO = 0.6;                 // hauteur du tableau = largeur × 0,6
const TB_QUEUE = "mufrad-traces-attente";   // tracés pas encore envoyés (hors ligne, ou table pas encore créée)
const TB_REFS_KEY = "mufrad-traces-modeles";
let tbEssaiLettre = null;             // prototype : lettre choisie dans Réglages pour essayer la lecture en direct (sinon null)
let tbEssaiLibre = false;             // prototype : écran vierge, on lit tout ce qui est écrit (aucun modèle affiché)
const TB_FORMES_NOMS = { isolee: "lettre isolée", debut: "début de mot", milieu: "milieu de mot", fin: "fin de mot" };
// Descriptions des positions affichées en bulle d'aide (survol à la souris, appui maintenu sur téléphone)
const TB_FORMES_AIDE = { auto: "Position devinée automatiquement (début, milieu, fin ou isolée)", isolee: "Lettre isolée", debut: "Début de mot", milieu: "Milieu de mot", fin: "Fin de mot" };
// --- Petites options de dessin (pour l'instant réservées à l'essai : rien n'est envoyé)
// Tailles du pinceau (multiplicateur de la largeur de base) et couleurs (variable du thème ou code hexadécimal)
const TB_TAILLES = [{ n: "fin", k: 0.55 }, { n: "moyen", k: 1 }, { n: "gros", k: 1.9 }];
const TB_COULEURS = ["--ink", "--gold", "#e06c5a", "#5b9bd5", "#58b368"];
let tbTaille = 1, tbCouleur = 0, tbMode = "pen";   // choix courants : taille moyenne, encre du thème, pinceau
// Icônes du tableau (SVG en ligne, trait = couleur du texte, aucun fichier à charger)
const TB_ICO = {
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  undo: '<path d="M9 6L4 11l5 5"/><path d="M4 11h10a6 6 0 0 1 0 12h-4"/>',
  again: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/>',
  done: '<path d="M4 13l5 5L20 6"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  pen: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',
  erase: '<path d="M7 17L17 7l4 4-10 10H7z"/><path d="M4 21h16"/>',
  move: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>'
};
const TB_FORMES_COURT = { auto: "auto", isolee: "isolée", debut: "début", milieu: "milieu", fin: "fin" };   // libellés courts des boutons de position
const tbIco = (nom, cls) => `<svg class="${cls || ""}" viewBox="0 0 24 24" aria-hidden="true">${TB_ICO[nom]}</svg>`;
let tbl = null;                       // tableau ouvert : éléments de la page, traits en cours, cible
let tbRefs = null;                    // chemins posés par des contributeurs : "identifiant:forme" -> { traits }
let tbMemo = { owner: null, pas: -1, items: {} };   // ce qu'on a écrit sur la page en cours de la séance : clé -> { traits, envoye }

// Ouvre le tableau sur une lettre choisie dans Réglages (essai de la lecture en direct)
function tableauEssai(id) { tbEssaiLibre = false; tbEssaiLettre = BY_ID[id] || null; tableauOpen(); }
// Écran vierge : aucun modèle, on écrit ce qu'on veut et la ligne indique en direct ce que le modèle lit
function tableauEssaiLibre() { tbEssaiLettre = null; tbEssaiLibre = true; tableauOpen(); }
// --- Ce qu'on écrit : déduit de ce qui est à l'écran au moment où le tableau s'ouvre.
// Renvoie { id, text, contexte, montre (le modèle peut s'afficher sans donner la réponse), lettre, cle (pour retrouver son tracé) }.
function tbContext() {
  const libre = { id: null, text: "", contexte: "libre", montre: false, lettre: null, cle: "libre" };
  // Prototype de lecture en direct : lettre choisie dans Réglages, on montre son modèle et on lit le tracé
  if (tbEssaiLibre) return { ...libre, contexte: "essai-libre" };   // écran vierge : rien à déduire de la page, aucun modèle
  if (tbEssaiLettre) return { ...libre, id: tbEssaiLettre.id, text: tbEssaiLettre.ar, contexte: "essai-live", montre: true, lettre: tbEssaiLettre, cle: "live:" + tbEssaiLettre.ar };
  if (typeof gs !== "undefined" && gs && !gs.over && route() === "grammaire") {
    const st = gs.steps[gs.i], vu = st.t === "q" ? String(st.q.prompt || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : "";
    return { ...libre, text: /[؀-ۿ]/.test(vu) ? vu.slice(0, 120) : "", contexte: "grammaire:" + st.t, cle: "g:" + gs.i };
  }
  if (sess && !sess.over && route() === "accueil") {
    const { task } = snapshot();
    if (!task || task.kind === "match") return { ...libre, contexte: "exo:paires", cle: "paires" };
    const it = BY_ID[task.id]; if (!it) return libre;
    // En exercice, on ne montre le modèle que si l'arabe est déjà à l'écran ; sinon il donnerait la réponse
    const montre = task.kind === "intro" || ["ar2fr", "l2n", "f2l"].includes(task.ex);
    // Exercice « écrire la lettre au tableau » (exo:trace) : la lettre attendue est un secret (cache) — ni la bulle d'aide
    // ni la ligne de lecture ne doivent la montrer avant l'heure ; seul le modèle lit le tracé quand l'élève a terminé.
    return { id: it.id, text: it.ar, contexte: task.kind === "intro" ? "cours" : "exo:" + task.ex, montre, lettre: it.type === "letter" ? it : null, cle: it.id, cache: task.ex === "trace" };
  }
  return libre;
}
const tbRefKey = () => (tbl.ctx.id ? tbl.ctx.id + ":" + tbl.forme : "");
// Séance en cours (vocabulaire ou grammaire) et page où l'on en est : dès qu'on continue, ce qui avait été écrit est oublié
const tbOwner = () => (typeof gs !== "undefined" && gs ? gs : sess || null);
const tbStep = () => (tbOwner() ? tbOwner().i : -1);
const tbCount = traits => traits.reduce((n, t) => n + t.length, 0);

// --- Ce qu'on garde d'un tracé
function tbRecord(ctx, forme, traits, largeur, appareil, modeleVisible, commeModele, suite) {
  return { element: ctx.id, forme: ctx.lettre ? forme : null, texte: ctx.text || null, contexte: (ESSAI ? "essai:" : "") + ctx.contexte + (suite ? ":suite" : ""),
    modele_visible: Boolean(modeleVisible), largeur: Math.round(largeur), hauteur: Math.round(largeur * TB_RATIO), appareil: appareil || null,
    traits, modele: Boolean(commeModele) };
}
function tbQueue() { try { return JSON.parse(localStorage.getItem(TB_QUEUE + (ESSAI ? "-" + ESSAI : "")) || "[]"); } catch (e) { return []; } }
function tbSetQueue(q) { try { localStorage.setItem(TB_QUEUE + (ESSAI ? "-" + ESSAI : ""), JSON.stringify(q.slice(-60))); } catch (e) {} }
// Envoie les tracés en attente. Une version d'essai n'envoie rien. En cas d'échec, ils restent pour la prochaine fois.
async function tbFlush() {
  const q = tbQueue();
  if (!q.length || ESSAI || !sb) return false;
  try { const r = await sb.from("traces").insert(q); if (r.error) return false; tbSetQueue([]); return true; } catch (e) { return false; }
}
// Chemins posés par des contributeurs : lus dans la base quand c'est possible, gardés sur l'appareil pour le hors ligne
async function tbLoadRefs() {
  if (tbRefs === null) { try { tbRefs = JSON.parse(localStorage.getItem(TB_REFS_KEY) || "{}"); } catch (e) { tbRefs = {}; } }
  if (!sb) return;
  try {
    const r = await sb.from("traces").select("element,forme,traits,largeur,hauteur,cree_le").eq("modele", true).order("cree_le", { ascending: true });
    if (r.error || !r.data) return;
    const refs = {};
    r.data.forEach(x => { refs[x.element + ":" + (x.forme || "isolee")] = { traits: x.traits }; });   // le plus récent l'emporte
    tbRefs = refs; try { localStorage.setItem(TB_REFS_KEY, JSON.stringify(refs)); } catch (e) {}
    if (tbl) { tbl.path = null; tbDrawGuide(); }
  } catch (e) {}
}

// --- Ouverture : le tableau est posé par-dessus la page et vit sa vie, sans être redessiné par le reste de l'application
function tableauOpen() {
  if (tbl) return;
  // Premier appui sur le crayon : il cesse de clignoter, ici et sur les prochains écrans
  if (!S.crayonVu) { S.crayonVu = true; saveState(); document.querySelectorAll('[data-act="t-open"].pulse').forEach(b => b.classList.remove("pulse")); }
  const ctx = tbContext(), root = document.createElement("div");
  root.className = "tb"; root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "Tableau d'écriture");
  // En mode essai (lettre choisie ou écran vierge) : pas de rappel de la page derrière, l'écran de lecture en haut
  if (ctx.contexte === "essai-libre" || ctx.contexte === "essai-live") root.classList.add("tb-essai");
  root.innerHTML = `<div class="tb-bar"><button class="tb-ico" data-tb="close" aria-label="Fermer le tableau">${tbIco("close")}</button><b>Tableau</b>
      <span class="tb-bar-vide"></span>
      <button class="tb-ico" data-tb="undo" aria-label="Annuler le dernier trait">${tbIco("undo")}</button>
      <button class="tb-ico" data-tb="trash" aria-label="Tout effacer (vide le tableau)">${tbIco("trash")}</button>
      <button class="tb-ico" data-tb="again" aria-label="Recommencer l'exercice (vide le tableau et remet le chrono à zéro)">${tbIco("again")}</button>
      <button class="tb-ico tb-ico-valider" data-tb="done" aria-label="Terminé : enregistrer l'écriture">${tbIco("done")}</button></div>
    <div class="tb-live" dir="ltr" aria-label="Lecture en direct" aria-live="polite"></div>
    <div class="tb-rappel" aria-label="Rappel de l'écran en cours"><div class="tb-rappel-in"></div></div>
    <div class="tb-stage"><canvas class="tb-guide"></canvas><canvas class="tb-ink" aria-label="Zone d'écriture"></canvas></div>
    <div class="tb-tools"></div><div class="tb-msg" role="status"></div><div class="tb-bulle" role="tooltip" hidden></div>`;
  // Le rappel : une copie, en petit et sans boutons actifs, de ce qui est affiché derrière (carte de cours ou question)
  const copie = root.querySelector(".tb-rappel-in"); copie.innerHTML = $view.innerHTML;
  copie.querySelectorAll(".scrim, .sheet, .gsrc, .gkb, .gkb-note").forEach(x => x.remove());
  copie.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
  copie.querySelectorAll("[data-act]").forEach(x => { x.removeAttribute("data-act"); x.setAttribute("tabindex", "-1"); });
  document.body.appendChild(root);
  tbAide(root);   // bulles d'aide des boutons (survol / appui maintenu)
  if (ctx.lettre || ctx.contexte === "essai-libre") tbOcrCharger();   // le modèle est chargé dès l'ouverture : la lecture sera prête au premier trait
  // Ce qu'on avait déjà écrit revient sur le tableau, tant qu'on est resté sur la même page de la séance
  if (tbMemo.owner !== tbOwner() || tbMemo.pas !== tbStep()) tbMemo = { owner: tbOwner(), pas: tbStep(), items: {} };
  const memo = tbMemo.items[ctx.cle];
  tbl = { root, ctx, forme: ctx.contexte === "essai-libre" ? "auto" : "isolee", formeLue: null, modele: ctx.montre, fleches: true, traits: memo ? memo.traits.map(t => t.slice()) : [], styles: [], envoye: memo ? memo.envoye : 0,
    cur: null, curSt: null, eraseId: null, pan: null, t0: 0, ouvert: Date.now(), appareil: "", anim: 0, path: null, guide: root.querySelector(".tb-guide"), ink: root.querySelector(".tb-ink") };
  root.addEventListener("click", tbClick);
  tbl.ink.addEventListener("pointerdown", tbDown); tbl.ink.addEventListener("pointermove", tbMove);
  ["pointerup", "pointercancel", "pointerleave"].forEach(ev => tbl.ink.addEventListener(ev, tbUp));
  window.addEventListener("resize", tbResize);
  // Bouton « retour » du téléphone (ou du navigateur) : il ferme le tableau au lieu de quitter l'écran. On ajoute pour cela
  // une étape à l'historique, sans changer l'adresse ; le retour la consomme et déclenche « popstate ».
  history.pushState({ tableau: true }, ""); window.addEventListener("popstate", tbRetour);
  tbResize(); tbChrome(); tbLoadRefs(); tbFlush();
  // La lettre est mesurée dans sa police : on redessine une fois la police réellement chargée
  // Sur une lettre, le sens d'écriture se joue de lui-même à l'ouverture.
  const pret = () => { if (!tbl) return; tbl.path = null; tbDrawGuide(); if (tbl.ctx.lettre && tbl.modele) tbPlay(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pret); else pret();
  if (typeof noter === "function") noter("tableau", ctx.contexte);
  gererPanneau();   // le tableau est un panneau comme les autres : focus dedans, Échap et Tab comme partout
}
function tableauClose() {
  if (!tbl) return;
  cancelAnimationFrame(tbl.anim); clearTimeout(tbl.fin); window.removeEventListener("resize", tbResize);
  window.removeEventListener("popstate", tbRetour);
  const parRetour = tbl.parRetour;
  tbl.root.remove(); tbl = null;
  // Fermé autrement que par le retour : on retire l'étape ajoutée à l'ouverture, pour qu'un retour plus tard quitte bien l'écran
  if (!parRetour && history.state && history.state.tableau) history.back();
  gererPanneau();   // focus rendu à l'élément qui avait ouvert le tableau
}
// Quitter sans « Terminé » (croix, appui au-dessus du tableau, retour du téléphone) : le tracé est gardé comme avec « Terminé ».
// Les statistiques comptent ces sorties avec la croix ; « par » précise laquelle.
function tbQuitter(par) {
  tbNoterFin("croix", par); tbKeep(false); tbRemember(); tableauClose();
}
function tbRetour() { if (tbl) { tbl.parRetour = true; tbQuitter("retour"); } }
// Taille : toute la largeur disponible, proportions fixes ; les deux calques (guide et encre) ont la netteté de l'écran
function tbResize() {
  const stage = tbl.root.querySelector(".tb-stage"), large = window.innerWidth >= 900, d = window.devicePixelRatio || 1;
  // Téléphone : toute la largeur, 40 % de la hauteur au plus. Grand écran : la colonne de droite, jusqu'à 62 % de la hauteur.
  const dispo = large ? tbl.root.clientWidth - 48 - 24 - Math.min(400, tbl.root.clientWidth * 0.34) : tbl.root.clientWidth - 24;
  const w = Math.max(240, Math.min(dispo, (window.innerHeight * (large ? 0.62 : 0.4)) / TB_RATIO, large ? 860 : 640)), h = w * TB_RATIO;
  stage.style.width = w + "px"; stage.style.height = h + "px";
  [tbl.guide, tbl.ink].forEach(c => { c.width = Math.round(w * d); c.height = Math.round(h * d); c.getContext("2d").setTransform(d, 0, 0, d, 0, 0); });
  tbl.w = w; tbl.h = h; tbl.d = d; tbl.path = null;
  tbDrawGuide(); tbDrawInk(); tbOcrLiveLire();   // l'écran de lecture est déjà en place (au repos) dès l'ouverture
}
const tbColor = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#888";

// Les boutons sous le tableau, refaits à chaque changement d'état
function tbChrome() {
  const c = tbl.ctx, essai = c.contexte === "essai-libre" || c.contexte === "essai-live";
  const contrib = typeof isContributor === "function" && me && isContributor() && c.lettre;
  // Dans la barre du haut : « annuler » et « tout effacer » ne s'allument que s'il y a quelque chose à effacer
  const bar = tbl.root.querySelector(".tb-bar");
  bar.querySelector('[data-tb="undo"]').disabled = !tbl.traits.length;
  bar.querySelector('[data-tb="trash"]').disabled = !tbl.traits.length;
  bar.querySelector('[data-tb="again"]').hidden = essai;   // en essai, « tout effacer » suffit : pas de chrono à relancer
  const outils = [];
  if (c.text && c.montre) outils.push(`<button class="mini txt" data-tb="modele" aria-pressed="${tbl.modele}" aria-label="Montrer ou masquer le tracé modèle de la lettre">${tbl.modele ? "Masquer le modèle" : "Montrer le modèle"}</button>`);
  if (c.lettre && c.montre && tbl.modele) outils.push(`<button class="mini txt" data-tb="play" aria-label="Rejouer le tracé modèle pas à pas">Voir le tracé</button><button class="mini txt" data-tb="fleches" aria-pressed="${tbl.fleches}" aria-label="Montrer ou cacher les flèches de sens du tracé">${tbl.fleches ? "Sans les flèches" : "Avec les flèches"}</button>`);
  if (contrib) outils.push(`<button class="mini txt" data-tb="ref" ${tbl.traits.length ? "" : "disabled"} aria-label="Enregistrer ce tracé comme modèle pour la classe">Enregistrer comme modèle de tracé</button>`);
  if (essai) {
    // Modes : pinceau, gomme (efface le trait touché), déplacer (tout le dessin suit le doigt)
    const mode = (m, ico, lab) => `<button class="tb-ico" data-tb="mode" data-m="${m}" aria-pressed="${tbMode === m}" aria-label="${lab}" title="${lab}">${tbIco(ico)}</button>`;
    // Tailles du pinceau : un rond de plus en plus gros ; couleurs : une pastille
    const tailles = TB_TAILLES.map((t, i) => `<button class="tb-taille" data-tb="taille" data-i="${i}" aria-pressed="${tbTaille === i}" aria-label="Pinceau ${t.n}" title="Pinceau ${t.n}"><span style="width:${7 + i * 6}px;height:${7 + i * 6}px"></span></button>`).join("");
    const couleurs = TB_COULEURS.map((col, i) => `<button class="tb-pastille" data-tb="couleur" data-i="${i}" aria-pressed="${tbCouleur === i}" ${i === 0 ? 'aria-label="Encre du thème" title="Encre du thème"' : `aria-label="Couleur ${i}" title="Couleur ${i}"`} style="--p:${i === 0 ? "var(--ink)" : col.startsWith("--") ? `var(${col})` : col}"></button>`).join("");
    const formes = ["auto", "isolee", "debut", "milieu", "fin"].map(f => `<button class="mini txt" data-tb="forme" data-f="${f}" aria-pressed="${tbl.forme === f}" aria-label="${TB_FORMES_AIDE[f]}" title="${TB_FORMES_AIDE[f]}">${TB_FORMES_COURT[f]}</button>`).join("");
    tbl.root.querySelector(".tb-tools").innerHTML = `${outils.join("")}<span class="tb-gr">${mode("pen", "pen", "Pinceau")}${mode("erase", "erase", "Gomme : effacer un trait touché")}${mode("move", "move", "Déplacer le dessin")}</span><span class="tb-gr">${tailles}</span><span class="tb-gr">${couleurs}</span><span class="tb-gr">${formes}</span>`;
  } else {
    tbl.root.querySelector(".tb-tools").innerHTML = outils.join("");
  }
  // Sur ordinateur, le survol affiche la phrase d'aide des boutons qui n'ont pas déjà leur title
  tbl.root.querySelectorAll("button[aria-label]").forEach(b => { if (!b.title) b.title = b.getAttribute("aria-label"); });
}

// --- Bulles d'aide : survol à la souris (title natif) ; sur téléphone, maintenir le bouton appuyé ~0,5 s affiche la même phrase
// et relâcher n'actionne pas le bouton (sinon un appui long pour lire l'aide effacerait le dessin par accident)
let tbBulleT = 0, tbBulleVu = false;
function tbAide(root) {
  const bulle = root.querySelector(".tb-bulle");
  const bouton = e => (e.target && e.target.closest ? e.target.closest("button") : null);
  const montrer = b => { const r = b.getBoundingClientRect();
    bulle.textContent = b.getAttribute("aria-label") || b.getAttribute("title") || ""; bulle.hidden = false;
    bulle.style.left = Math.round(Math.max(110, Math.min(window.innerWidth - 110, r.left + r.width / 2))) + "px";
    // Bouton du haut : pas de place au-dessus → la bulle passe en dessous du bouton
    const bas = r.top < 80; bulle.classList.toggle("tb-bulle-bas", bas);
    bulle.style.top = Math.round(bas ? r.bottom + 8 : r.top - 10) + "px"; };
  const cacher = () => { bulle.hidden = true; };
  root.addEventListener("pointerdown", e => { const b = bouton(e); if (!b) return; tbBulleVu = false; clearTimeout(tbBulleT);
    if (e.pointerType === "mouse") return;
    tbBulleT = setTimeout(() => { tbBulleVu = true; montrer(b); }, 500); }, true);
  ["pointerup", "pointercancel"].forEach(t => root.addEventListener(t, () => { clearTimeout(tbBulleT); setTimeout(cacher, 900); }, true));
  root.addEventListener("click", e => { if (tbBulleVu) { e.preventDefault(); e.stopPropagation(); tbBulleVu = false; } }, true);
}
function tbMsg(html) { tbl.root.querySelector(".tb-msg").innerHTML = html || ""; }

// --- Aide OCR : à la fin de chaque trait, on compare le tracé à la lettre demandée.
// Le modèle (js/ocr-lettres.bin) n'est chargé qu'une fois, à la première ouverture d'une lettre.
// On ne bloque jamais l'élève : on affiche un avis. Sous le seuil de confiance, on montre les 3 premiers choix.
// Seuil 0,6 : mesuré sur les 100 tracés modèles du tableau (11 justes sous le seuil, 1 faux au-dessus ; à 0,5 : 9 justes, 6 faux).
const TB_OCR_SEUIL = 0.6, TB_OCR_URL = "js/ocr-lettres.bin";
let tbOcrModele = null, tbOcrChargement = null, tbOcrMinuteur = 0;
function tbOcrCharger() {
  if (tbOcrModele || tbOcrChargement) return tbOcrChargement;
  if (typeof ocrLire !== "function" || typeof fetch !== "function") return null;
  tbOcrChargement = fetch(TB_OCR_URL).then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
    // Une fois le modèle arrivé (la première fois), on refait l'avis du tracé déjà présent
    .then(b => { tbOcrModele = ocrLire(b); if (tbl) { tbOcrVerifier(); tbOcrLiveLire(); } return tbOcrModele; }).catch(() => null);   // pas de modèle (hors ligne, vieux navigateur) : l'avis reste absent
  return tbOcrChargement;
}
function tbOcrNom(ar) { const l = typeof LETTERS !== "undefined" && LETTERS.find(x => x.ar === ar); return l ? l.name : ar; }
function tbOcrVerifier() {
  if (!tbl || !tbl.ctx.lettre || typeof ocrLettre !== "function") return;
  clearTimeout(tbOcrMinuteur);
  // On attend une courte pause après le lever du doigt, pour ne pas calculer au milieu d'un trait ni à chaque mouvement
  tbOcrMinuteur = setTimeout(() => {
    const t = tbl; if (!t || !t.traits.length) return;
    const modele = tbOcrModele || (tbOcrCharger(), null); if (!modele) return;
    const debut = performance.now(), res = ocrLettre(modele, t.traits, t.forme), ms = performance.now() - debut;
    if (t !== tbl) return;                                     // tableau fermé ou rouvert entre-temps
    if (t.ctx.cache) return;                                   // exercice : pas d'avis pendant l'écriture, le verdict tombe sur « Terminé »
    const attendue = t.ctx.lettre.ar, top = res.lettres.slice(0, 3);
    const g = ar => `<b style="font-size:22px">${ar}</b> ${tbOcrNom(ar)}`;
    let html;
    if (!top.length) html = "Lettre non reconnue : réessayez, ou montrez le modèle.";
    else if (top[0][0] === attendue && top[0][1] >= TB_OCR_SEUIL && res.refus < top[0][1]) html = `C'est bien ${g(attendue)}.`;
    else if (top[0][1] < TB_OCR_SEUIL || res.refus > top[0][1]) html = `Pas sûr de moi. Les 3 premiers choix : ${top.map(x => g(x[0])).join(", ")}.`;
    else html = `On dirait plutôt ${top.map(x => g(x[0])).join(", ")} — attendu : ${g(attendue)}.`;
    tbMsg(html);
    // Durée et justesse parties dans les statistiques, pour mesurer sur téléphone (les traits ne partent pas ici)
    if (typeof noter === "function") noter("ocr_lettre", t.ctx.contexte, { ms: Math.round(ms), juste: top[0][0] === attendue, score: Math.round(top[0][1] * 100) / 100, forme: t.forme });
  }, 350);
}

// --- Lecture en direct (prototype) : pendant que le doigt écrit, on relit le tracé en cours et on affiche
// ce que le modèle reconnaît, avec son score. Ce n'est qu'une indication : l'avis définitif reste dans .tb-msg.
// Pour ne jamais ralentir l'écriture sur un téléphone lent, on attend au moins TB_LIVE_PAUSE entre deux lectures :
// si une lecture a pris plus de 90 ms, la pause suivante vaut le double de sa durée.
const TB_LIVE_PAUSE = 200;
let tbOcrLiveDernier = 0, tbOcrLiveMinuteur = 0, tbOcrLivePause = TB_LIVE_PAUSE;
// Écran de lecture au repos : même structure et même hauteur que pendant une lecture, pour ne rien voir bouger quand on commence à écrire
function tbOcrLiveVide(msg) {
  const attendue = tbl && tbl.ctx.lettre && !tbl.ctx.cache ? tbl.ctx.lettre.ar : null;   // en exercice : ne pas révéler la lettre attendue
  const forme = tbl && tbl.forme === "auto" ? "position automatique" : (TB_FORMES_NOMS[tbl ? tbl.forme : "isolee"] || "lettre isolée");
  const entete = attendue ? "Lecture en direct" : `Lecture en direct · ${forme}`;
  return `<div class="tb-live-tete">${entete}</div><div class="tb-live-corps"><bdi class="tb-live-lu tb-live-fantome">·</bdi><span class="tb-live-pc tb-live-fantome">—</span></div><div class="tb-live-pied"><span class="tb-live-alt">${msg || "écris pour voir la lecture"}</span></div>`;
}
// Petit écran de lecture, au-dessus du tableau : la lettre lue en grand, son score, les autres choix, le refus, la durée
function tbOcrLiveTexte(res, ms, formeLue, auto) {
  const top = res.lettres.slice(0, 3);
  const attendue = tbl && tbl.ctx.lettre && !tbl.ctx.cache ? tbl.ctx.lettre.ar : null;
  const forme = TB_FORMES_NOMS[formeLue || (tbl ? tbl.forme : "isolee")] || "lettre isolée";
  const entete = attendue ? "Lecture en direct" : auto ? `Lecture en direct · auto → ${forme}` : `Lecture en direct · ${forme}`;
  const refus = `<span class="tb-live-alt">refus ${Math.round((res.refus || 0) * 100)} %</span><span class="tb-live-ms">${Math.round(ms)} ms</span>`;
  if (!top.length) return `<div class="tb-live-tete">${entete}</div><div class="tb-live-vide">rien de reconnu</div><div class="tb-live-pied">${refus}</div>`;
  const [ar, sc] = top[0], juste = attendue && ar === attendue && sc >= TB_OCR_SEUIL;
  // <bdi> isole chaque lettre arabe : sans lui, le texte se remet dans l'ordre de droite à gauche et les pourcentages se collent au mauvais endroit
  const note = attendue ? `<span class="tb-live-ok${juste ? " juste" : ""}">${juste ? "✓" : "attendu : " + attendue}</span>` : "";
  const autres = top.slice(1).map(x => `<span class="tb-live-alt"><bdi>${x[0]}</bdi> ${Math.round(x[1] * 100)} %</span>`).join("");
  return `<div class="tb-live-tete">${entete}</div>
    <div class="tb-live-corps"><bdi class="tb-live-lu">${ar}</bdi><span class="tb-live-pc">${Math.round(sc * 100)} %</span>${note}</div>
    <div class="tb-live-pied">${autres}${refus}</div>`;
}
// Relit tout de suite le tracé courant et met à jour la ligne du dessous (aucun calcul si le modèle n'est pas prêt)
function tbOcrLiveLire() {
  if (!tbl || !(tbl.ctx.lettre || tbl.ctx.contexte === "essai-libre")) return;
  const t = tbl, zone = t.root.querySelector(".tb-live"); if (!zone) return;
  const modele = tbOcrModele || (tbOcrCharger(), null);
  if (!modele) { zone.innerHTML = tbOcrLiveVide("Chargement du modèle…"); return; }
  if (!t.traits.length) { zone.innerHTML = tbOcrLiveVide(); return; }   // au repos : le cadre reste en place, rien ne saute
  const debut = performance.now(); let res, formeLue = t.forme, auto = t.forme === "auto";
  try {
    if (auto) {
      // Position automatique : on essaie les quatre positions et on garde celle où le modèle est le plus sûr
      let meilleur = -1;
      ["isolee", "debut", "milieu", "fin"].forEach(f => {
        const r = ocrLettre(modele, t.traits, f), sc = r.lettres.length ? r.lettres[0][1] : 0;
        if (sc > meilleur) { meilleur = sc; res = r; formeLue = f; }
      });
    } else res = ocrLettre(modele, t.traits, t.forme);
  } catch (e) { return; }   // une erreur ne doit jamais gêner l'écriture
  const ms = performance.now() - debut;
  if (t !== tbl) return;                       // tableau fermé ou rouvert pendant le calcul
  t.formeLue = formeLue;                       // position retenue quand on est en « auto » (sert aussi à l'enregistrement)
  tbOcrLiveDernier = performance.now();
  tbOcrLivePause = ms > 90 ? Math.min(800, Math.round(ms * 2)) : TB_LIVE_PAUSE;   // adapte le rythme à la vitesse du téléphone
  zone.innerHTML = tbOcrLiveTexte(res, ms, formeLue, auto);
}
// Appelée à chaque mouvement du doigt : au plus une lecture toutes les « pause » millisecondes,
// et une dernière juste après que le doigt s'est arrêté (sinon la fin du trait ne serait jamais montrée).
function tbOcrLive() {
  if (!tbl || !(tbl.ctx.lettre || tbl.ctx.contexte === "essai-libre")) return;
  const reste = tbOcrLivePause - (performance.now() - tbOcrLiveDernier);
  if (reste <= 0) { clearTimeout(tbOcrLiveMinuteur); tbOcrLiveMinuteur = 0; tbOcrLiveLire(); return; }
  if (tbOcrLiveMinuteur) return;
  tbOcrLiveMinuteur = setTimeout(() => { tbOcrLiveMinuteur = 0; tbOcrLiveLire(); }, reste);
}
// Vide la ligne (nouvelle lettre, « Recommencer ») et relance une lecture si un tracé est déjà là
function tbOcrLiveReset() {
  clearTimeout(tbOcrLiveMinuteur); tbOcrLiveMinuteur = 0; tbOcrLiveDernier = 0; tbOcrLivePause = TB_LIVE_PAUSE;
  if (tbl) tbOcrLiveLire();
}

// --- Le modèle : le texte dans la police de l'application, à une taille qui ne dépend que de la largeur du tableau
function tbGlyph(g, text, w, h) {
  let size = h * 0.62; g.font = `${size}px "Scheherazade New", serif`;
  const mw = g.measureText(text).width; if (mw > w * 0.86) size *= (w * 0.86) / mw;
  g.font = `${size}px "Scheherazade New", serif`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.direction = "rtl";
  g.fillText(text, w / 2, h * 0.66);
}
// Arrondit un trait donné par quelques points de passage en une courbe de nombreux points
function tbSpline(p) {
  if (p.length < 3) return p;
  const q = [p[0], ...p, p[p.length - 1]], out = [];
  for (let i = 1; i < q.length - 2; i++) for (let k = 0; k < 24; k++) {
    const t = k / 24, [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
    out.push([0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)));
  }
  out.push(p[p.length - 1]); return out;
}
// Ajuste un chemin dessiné dans le repère du fichier à la place réelle de la lettre sur le tableau :
// on fait coïncider le cadre du chemin avec le cadre de la lettre (boite = [x0, y0, x1, y1], en millièmes de la largeur).
function tbFit(traits, boite) {
  const pts = traits.flat(), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const a = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  const f = (v, a0, a1, b0, b1) => (a1 - a0 < 1 ? (b0 + b1) / 2 : b0 + (v - a0) / (a1 - a0) * (b1 - b0));
  return traits.map(t => t.map(p => [f(p[0], a[0], a[2], boite[0], boite[2]), f(p[1], a[1], a[3], boite[1], boite[3])]));
}
// Cadre réellement occupé par la lettre dessinée dans sa police (on la dessine à part et on regarde où il y a de l'encre)
function tbGlyphBox(text) {
  const w = Math.round(tbl.w), h = Math.round(tbl.h), c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true }); g.fillStyle = "#000"; tbGlyph(g, text, w, h);
  const px = g.getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return x1 < 0 ? null : [x0, y0, x1, y1].map(v => v / tbl.w * 1000);
}
// Le chemin de la main pour la lettre à l'écran, déjà à sa place sur le tableau (calculé une fois par ouverture ou par taille) :
// celui qu'un contributeur a écrit s'il existe (il a été écrit sur la lettre, donc il est déjà en place), sinon celui du fichier.
function tbPath() {
  if (!tbl.ctx.lettre) return null;
  if (tbl.path) return tbl.path;
  const posed = tbRefs && tbRefs[tbRefKey()];
  // Forme isolée : TB_LETTRES ; forme de début, de milieu ou de fin de mot : TB_FORMES (la fin sert aussi au milieu pour
  // les lettres qui ne s'attachent pas à la suivante)
  const ar = tbl.ctx.lettre.ar, fs = typeof TB_FORMES !== "undefined" && TB_FORMES[ar];
  const base = tbl.forme === "isolee" ? typeof TB_LETTRES !== "undefined" && TB_LETTRES[ar] : fs && (fs[tbl.forme] || (tbl.forme === "milieu" && fs.fin));
  const boite = tbGlyphBox(tbl.ctx.text);
  const traits = posed ? posed.traits.map(t => t.map(p => [p[0], p[1]])) : base && boite ? tbFit(base, boite).map(tbSpline) : null;
  return traits ? (tbl.path = tbMeasure({ traits, boite })) : null;
}
// Longueurs le long du chemin. Un point de lettre compte pour un petit temps de pose, pour qu'on le voie se poser.
function tbMeasure(path) {
  path.cumul = path.traits.map(tr => { let d = 0; return tr.map((p, i) => (d += i ? Math.hypot(p[0] - tr[i - 1][0], p[1] - tr[i - 1][1]) : 0)); });
  path.longueurs = path.cumul.map(c => Math.max(c[c.length - 1], 70));
  path.total = path.longueurs.reduce((a, b) => a + b, 0);
  return path;
}

// --- Carte d'allumage : à chaque pixel de la lettre, l'instant où il s'allume (une distance le long du chemin).
// Le principe : au lieu d'éclairer tout ce qui tombe sous un gros pinceau qui suit le chemin (ce qui allumait des zones
// voisines trop tôt, et les points d'un coup dès que le pinceau passait près d'eux), on calcule une fois pour toutes,
// pour chaque pixel d'encre, à quel moment du chemin la main l'atteint. L'animation n'a plus qu'à allumer, image par
// image, les pixels dont le moment est venu : la lettre s'éclaire en suivant le tracé, au pixel près, sans à-coups.
// - Le corps de la lettre : chaque morceau d'encre prend le moment du passage du chemin le plus proche EN RESTANT DANS
//   L'ENCRE (on se propage à l'intérieur de la lettre, jamais à travers le vide). Une partie voisine mais séparée ne
//   s'allume donc pas en avance ; là où le chemin repasse (boucle de ه, dent de س), c'est le premier passage qui compte.
// - Les points : chaque point de la police (les petites taches détachées du corps) est rattaché à un trait d'un seul point
//   du chemin ; quand deux ou trois points se touchent dans la police, la tache est partagée entre eux. Chaque point
//   s'allume seul, du centre vers le bord, au moment de son trait, et reste allumé.
// Calculée une fois par ouverture ou par taille du tableau (quelques dizaines de millisecondes), puis réutilisée.
const TB_DOUX = 16;   // largeur du bord adouci du front d'allumage, en unités de chemin (un peu moins de deux images)
function tbCarte(path) {
  if (path.carte) return path.carte;
  const w = Math.ceil(tbl.w), h = Math.ceil(tbl.h), k = tbl.w / 1000, d = tbl.d, N = w * h;
  // 1. La lettre en pixels de l'écran (CSS) : opacité de l'encre, et taches d'encre séparées (corps, points)
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true }); g.fillStyle = "#000"; tbGlyph(g, tbl.ctx.text, tbl.w, tbl.h);
  const px = g.getImageData(0, 0, w, h).data, A = new Uint8Array(N);
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let i = 0; i < N; i++) if ((A[i] = px[i * 4 + 3])) { const x = i % w, y = (i / w) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const T = new Float32Array(N).fill(-1);           // moment d'allumage de chaque pixel (-1 : pas encore connu)
  const pris = new Uint8Array(N);                   // pixel réservé à un point de la lettre
  const voisins = (i, f) => { const x = i % w, y = (i / w) | 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    if (!dx && !dy) continue; const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < w && yy < h) f(yy * w + xx, dx && dy ? 1.4142 : 1); } };
  const taches = [], tache = new Int32Array(N).fill(-1);
  for (let i = 0; i < N; i++) if (A[i] > 60 && tache[i] < 0) {
    const id = taches.length, liste = [i], t = { px: liste, x: 0, y: 0 }; tache[i] = id;
    for (let n = 0; n < liste.length; n++) voisins(liste[n], j => { if (A[j] > 60 && tache[j] < 0) { tache[j] = id; liste.push(j); } });
    liste.forEach(j => { t.x += j % w; t.y += (j / w) | 0; }); t.x /= liste.length; t.y /= liste.length; taches.push(t);
  }
  const taille = Math.max(1, x1 - x0, y1 - y0), plusGrande = Math.max(1, ...taches.map(t => t.px.length));
  // Début de chaque trait sur le chemin (en unités de chemin)
  const debut = []; path.longueurs.reduce((s, l, n) => ((debut[n] = s), s + l), 0);
  // 2. Les points de la lettre : traits d'un seul point, rattachés aux petites taches proches
  const pts = path.traits.map((tr, n) => (tr.length === 1 ? { n, x: tr[0][0] * k, y: tr[0][1] * k } : null)).filter(Boolean);
  const centres = {};
  if (pts.length) {
    const petites = taches.filter(t => t.px.length < plusGrande * 0.25 && pts.some(p => Math.hypot(t.x - p.x, t.y - p.y) < taille * 0.35));
    // Combien de points chaque tache peut porter (deux points qui se touchent font une seule tache, deux fois plus grande)
    const unite = petites.reduce((s, t) => s + t.px.length, 0) / pts.length;
    petites.forEach(t => { t.place = Math.max(1, Math.round(t.px.length / Math.max(1, unite))); });
    // On essaie toutes les façons de répartir les points (trois au plus : peu de cas). Le chemin peut être un peu décalé
    // par rapport à la police : on juge surtout la forme de la répartition, un peu la distance.
    let mieux = null, coutMin = Infinity;
    const essai = (j, choix) => {
      if (j === pts.length) {
        const ec = choix.map((t, m) => [t.x - pts[m].x, t.y - pts[m].y]), mx = ec.reduce((s, e) => s + e[0], 0) / ec.length, my = ec.reduce((s, e) => s + e[1], 0) / ec.length;
        const cout = ec.reduce((s, e) => s + (e[0] - mx) ** 2 + (e[1] - my) ** 2, 0) + 0.25 * (mx * mx + my * my) * ec.length;
        if (cout < coutMin) { coutMin = cout; mieux = choix.slice(); } return;
      }
      petites.forEach(t => { if (choix.filter(x => x === t).length < t.place) { choix.push(t); essai(j + 1, choix); choix.pop(); } });
    };
    essai(0, []);
    if (mieux) new Set(mieux).forEach(t => {
      // Les points portés par cette tache, et leur part de la tache : on la partage en autant de morceaux (k-moyennes),
      // en partant de la disposition des points du chemin recentrée sur la tache : chaque morceau garde son point.
      const miens = pts.filter((p, m) => mieux[m] === t), mx = miens.reduce((s, p) => s + p.x, 0) / miens.length, my = miens.reduce((s, p) => s + p.y, 0) / miens.length;
      const cs = miens.map(p => [p.x - mx + t.x, p.y - my + t.y]), part = new Int32Array(t.px.length);
      for (let it = 0; it < 10 && miens.length > 1; it++) {
        const som = cs.map(() => [0, 0, 0]);
        t.px.forEach((i, q) => { const x = i % w, y = (i / w) | 0; let b = 0, bd = Infinity; cs.forEach((cc, m) => { const dd = (x - cc[0]) ** 2 + (y - cc[1]) ** 2; if (dd < bd) { bd = dd; b = m; } }); part[q] = b; som[b][0] += x; som[b][1] += y; som[b][2]++; });
        som.forEach((s, m) => { if (s[2]) cs[m] = [s[0] / s[2], s[1] / s[2]]; });
      }
      miens.forEach((p, m) => {
        const mes = t.px.filter((i, q) => part[q] === m), r = Math.max(1, ...mes.map(i => Math.hypot(i % w - cs[m][0], ((i / w) | 0) - cs[m][1])));
        // Le point s'allume du centre vers le bord, dans le temps de pose de son trait, puis reste allumé
        const L = path.longueurs[p.n], t0 = debut[p.n] + L * 0.15;
        mes.forEach(i => { T[i] = t0 + Math.hypot(i % w - cs[m][0], ((i / w) | 0) - cs[m][1]) / r * L * 0.55; pris[i] = 1; });
        centres[p.n] = cs[m];
      });
    });
    // Le bord adouci des points (pixels à peine teintés autour) suit son point
    for (let passe = 0; passe < 2; passe++) for (let i = 0; i < N; i++) if (A[i] && !pris[i]) voisins(i, j => { if (pris[j] === 1 && !pris[i]) { T[i] = T[j]; pris[i] = 2; } });
    for (let i = 0; i < N; i++) if (pris[i] === 2) pris[i] = 1;
  }
  // 3. Le corps : le chemin (déjà arrondi) est parcouru tous les 1,5 pixel ; chaque position est posée sur l'encre la plus
  // proche (le chemin dessiné peut passer un peu à côté de la lettre), puis le moment se propage dans l'encre.
  const R = Math.max(10, taille * 0.12), file = [];   // file : [distance, moment, pixel], la plus courte d'abord
  const dist = new Float32Array(N).fill(Infinity);
  const pousser = e => { file.push(e); let i = file.length - 1; while (i) { const p = (i - 1) >> 1; if (file[p][0] < e[0] || (file[p][0] === e[0] && file[p][1] <= e[1])) break; file[i] = file[p]; i = p; } file[i] = e; };
  const sortir = () => { const top = file[0], e = file.pop(); if (file.length) { let i = 0; for (;;) { let l = 2 * i + 1, b = i; const r = l + 1;
    const plus = (a, z) => a[0] < z[0] || (a[0] === z[0] && a[1] < z[1]);
    if (l < file.length && plus(file[l], b === i ? e : file[b])) b = l; if (r < file.length && plus(file[r], b === i ? e : file[b])) b = r;
    if (b === i) break; file[i] = file[b]; i = b; } file[i] = e; } return top; };
  // Distance de chaque pixel à l'encre du corps (calcul en deux passes), pour recaler chaque trait sur la lettre
  const loin = new Float32Array(N);
  for (let i = 0; i < N; i++) loin[i] = A[i] > 60 && !pris[i] ? 0 : 1e6;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; let v = loin[i];
    if (x) v = Math.min(v, loin[i - 1] + 1); if (y) { v = Math.min(v, loin[i - w] + 1); if (x) v = Math.min(v, loin[i - w - 1] + 1.4142); if (x < w - 1) v = Math.min(v, loin[i - w + 1] + 1.4142); } loin[i] = v; }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; let v = loin[i];
    if (x < w - 1) v = Math.min(v, loin[i + 1] + 1); if (y < h - 1) { v = Math.min(v, loin[i + w] + 1); if (x < w - 1) v = Math.min(v, loin[i + w + 1] + 1.4142); if (x) v = Math.min(v, loin[i + w - 1] + 1.4142); } loin[i] = v; }
  // Épaisseur du trait de la police : deux fois la distance au bord, prise dans les parties épaisses de la lettre
  const dedans = new Float32Array(N);
  for (let i = 0; i < N; i++) dedans[i] = A[i] > 60 ? 1e6 : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!dedans[i]) continue; let v = dedans[i];
    v = Math.min(v, x ? dedans[i - 1] + 1 : 1, y ? dedans[i - w] + 1 : 1); dedans[i] = v; }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; if (!dedans[i]) continue;
    dedans[i] = Math.min(dedans[i], x < w - 1 ? dedans[i + 1] + 1 : 1, y < h - 1 ? dedans[i + w] + 1 : 1); }
  const prof = []; for (let i = 0; i < N; i++) if (dedans[i]) prof.push(dedans[i]); prof.sort((a, b) => a - b);
  const epais = Math.max(3, 2 * (prof[Math.floor(prof.length * 0.95)] || 2));
  const ecart = (x, y) => { const xx = Math.round(x), yy = Math.round(y); return xx < 0 || yy < 0 || xx >= w || yy >= h ? 30 : Math.min(30, loin[yy * w + xx]); };
  const corps = [];   // positions du chemin du corps, pour les morceaux d'encre que la propagation n'atteint pas
  path.traits.forEach((tr, n) => {
    if (tr.length < 2) return;
    const cu = path.cumul[n];
    // Recalage du trait : le chemin dessiné à la main n'épouse pas exactement la police (le trait vertical de ط passe
    // un peu à côté du sien, par exemple). On cherche le petit décalage qui pose le trait le mieux sur l'encre ; sans lui,
    // ce trait laisserait sa partie de la lettre s'allumer avec le trait d'avant. Le chemin affiché, lui, ne change pas.
    const ech = []; for (let q = 0; q < tr.length; q += 3) ech.push([tr[q][0] * k, tr[q][1] * k]);
    const cout = (dx, dy) => ech.reduce((s, p) => s + ecart(p[0] + dx, p[1] + dy), 0) / ech.length + 0.04 * Math.hypot(dx, dy);
    let tx = 0, ty = 0, cMin = cout(0, 0); const lim = Math.round(taille * 0.2);
    for (let dy = -lim; dy <= lim; dy += 2) for (let dx = -lim; dx <= lim; dx += 2) { const c = cout(dx, dy); if (c < cMin - 1e-6) { cMin = c; tx = dx; ty = dy; } }
    const ici = [];   // positions du trait recalé, tous les 1,5 pixel : [x, y, moment, distance à l'encre]
    for (let q = 1; q < tr.length; q++) {
      const ax = tr[q - 1][0] * k + tx, ay = tr[q - 1][1] * k + ty, bx = tr[q][0] * k + tx, by = tr[q][1] * k + ty, nb = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 1.5));
      for (let u = q === 1 ? 0 : 1; u <= nb; u++) {
        const f = u / nb, x = ax + (bx - ax) * f, y = ay + (by - ay) * f; ici.push([x, y, debut[n] + cu[q - 1] + (cu[q] - cu[q - 1]) * f, ecart(x, y)]);
      }
    }
    // Faux croisements : là où le chemin sort de l'encre, traverse un autre trait de la lettre sur à peine son épaisseur, puis
    // ressort (le corps de ط qui coupe la hampe parce que le chemin n'a pas tout à fait la forme de la police), il ne
    // l'écrit pas : ces positions ne comptent pas, sinon une bande de l'autre trait s'allumerait en avance.
    const ignore = new Uint8Array(ici.length), dehors = q => ici[q][3] > epais * 0.35;
    for (let q = 0; q < ici.length; q++) {
      if (ici[q][3] > 0.5) continue;
      let f = q; while (f + 1 < ici.length && ici[f + 1][3] <= 0.5) f++;
      const lg = (f - q) * 1.5;
      if (lg < epais * 1.8) {
        let a = q - 1; while (a >= 0 && !dehors(a) && (q - a) * 1.5 < epais) a--;
        let b = f + 1; while (b < ici.length && !dehors(b) && (b - f) * 1.5 < epais) b++;
        // Les positions voisines, encore assez près pour être posées sur ce trait-là, sont écartées aussi
        if (a >= 0 && b < ici.length && dehors(a) && dehors(b)) {
          while (a > 0 && ici[a][3] < R && (q - a) * 1.5 < epais * 2.2) a--;
          while (b < ici.length - 1 && ici[b][3] < R && (b - f) * 1.5 < epais * 2.2) b++;
          for (let z = a; z <= b; z++) ignore[z] = 1;
        }
      }
      q = f;
    }
    ici.forEach(([x, y, s], q) => {
      corps.push([x, y, s]);
      if (ignore[q]) return;
      // L'encre la plus proche, dans un rayon R
      let best = -1, bd = R * R; const cx = Math.round(x), cy = Math.round(y), r = Math.ceil(R);
      for (let yy = Math.max(0, cy - r); yy <= Math.min(h - 1, cy + r); yy++) for (let xx = Math.max(0, cx - r); xx <= Math.min(w - 1, cx + r); xx++) {
        const i = yy * w + xx; if (A[i] <= 60 || pris[i]) continue; const dd = (xx - x) ** 2 + (yy - y) ** 2; if (dd < bd) { bd = dd; best = i; } }
      if (best >= 0) pousser([0, s, best]);
    });
  });
  // Propagation dans l'encre, de proche en proche : chaque pixel prend le moment du passage le plus proche par l'intérieur
  // de la lettre ; à égalité, le passage le plus ancien. Un pixel un peu à l'écart du chemin (bord d'un trait épais, bout
  // arrondi d'un trait) s'allume un tout petit peu après : le front a la forme arrondie d'une pointe de pinceau, et le
  // bout d'un trait ne s'allume pas d'un bloc.
  while (file.length) {
    const [dd, s, i] = sortir();
    if (T[i] >= 0) continue; T[i] = s + dd / k * 0.5; dist[i] = dd;
    voisins(i, (j, pas) => { if (A[j] && !pris[j] && T[j] < 0 && dd + pas < dist[j]) { dist[j] = dd + pas; pousser([dd + pas, s, j]); } });
  }
  // Un morceau d'encre que le chemin n'approche pas (rare) : le moment du point du chemin le plus proche à vol d'oiseau
  for (let i = 0; i < N; i++) if (A[i] && T[i] < 0) { const x = i % w, y = (i / w) | 0; let bs = path.total, bd = Infinity; corps.forEach(p => { const dd = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (dd < bd) { bd = dd; bs = p[2]; } }); T[i] = bs; }
  // Lissage de la carte : deux passes de moyenne sur les pixels d'encre voisins. Là où deux passages du chemin se
  // partagent un trait (le retour de ح sous sa barre, par exemple), la frontière entre eux devient une pente douce au lieu
  // d'un escalier de pixels.
  for (let passe = 0; passe < 2; passe++) {
    const L = T.slice();
    for (let i = 0; i < N; i++) {
      if (!A[i]) continue;
      let som = T[i] * 4, poids = 4;
      voisins(i, (j, pas) => { if (A[j] && T[j] >= 0) { const q = pas > 1 ? 1 : 2; som += T[j] * q; poids += q; } });
      L[i] = som / poids;
    }
    T.set(L);
  }
  // 4. La même lettre à la netteté de l'écran (pixels réels). Le moment de chaque pixel réel est interpolé entre les
  // quatre pixels CSS qui l'entourent : pas de blocs de 2×2 ou 3×3 sur un écran à haute densité.
  const bx = Math.max(0, Math.floor(x0 * d) - 2), by = Math.max(0, Math.floor(y0 * d) - 2);
  const bw = Math.min(tbl.guide.width, Math.ceil((x1 + 1) * d) + 2) - bx, bh = Math.min(tbl.guide.height, Math.ceil((y1 + 1) * d) + 2) - by;
  const toile = document.createElement("canvas"); toile.width = Math.max(1, bw); toile.height = Math.max(1, bh);
  const W = toile.width, H = toile.height, tg = toile.getContext("2d", { willReadFrequently: true });
  tg.fillStyle = tbColor("--gold"); tg.fillRect(0, 0, 1, 1); const or = tg.getImageData(0, 0, 1, 1).data; tg.clearRect(0, 0, 1, 1);
  tg.setTransform(d, 0, 0, d, -bx, -by); tg.fillStyle = "#000"; tbGlyph(tg, tbl.ctx.text, tbl.w, tbl.h); tg.setTransform(1, 0, 0, 1, 0, 0);
  const img = tg.getImageData(0, 0, W, H), D = img.data, Td = new Float32Array(W * H).fill(-1);   // la lettre noire sert de patron, puis la toile est vidée
  const lu = (xx, yy) => (xx >= 0 && yy >= 0 && xx < w && yy < h ? T[yy * w + xx] : -1);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const o = y * W + x; if (!D[o * 4 + 3]) continue;
    const fx = (x + bx + 0.5) / d - 0.5, fy = (y + by + 0.5) / d - 0.5, ix = Math.floor(fx), iy = Math.floor(fy), ux = fx - ix, uy = fy - iy;
    let som = 0, poids = 0;
    [[0, 0, (1 - ux) * (1 - uy)], [1, 0, ux * (1 - uy)], [0, 1, (1 - ux) * uy], [1, 1, ux * uy]].forEach(([dx, dy, q]) => { const t = lu(ix + dx, iy + dy); if (t >= 0 && q > 0) { som += t * q; poids += q; } });
    if (!poids) for (let dy = -1; dy <= 2 && !poids; dy++) for (let dx = -1; dx <= 2 && !poids; dx++) { const t = lu(ix + dx, iy + dy); if (t >= 0) { som = t; poids = 1; } }
    Td[o] = poids ? som / poids : path.total;
  }
  // Bord du front, pixel par pixel : sa largeur en temps est au moins TB_DOUX, et au moins ce que le moment change d'un
  // pixel au voisin (là où il change vite, une frontière nette entre deux passages, le pixel est à moitié allumé quand
  // le front passe en son milieu : le bord est lissé comme celui d'une lettre, sans marches).
  const liste = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const o = y * W + x, a = D[o * 4 + 3]; D[o * 4] = or[0]; D[o * 4 + 1] = or[1]; D[o * 4 + 2] = or[2]; D[o * 4 + 3] = 0;
    if (!a) continue;
    const t = Td[o], v = (xx, yy) => (xx >= 0 && yy >= 0 && xx < W && yy < H && Td[yy * W + xx] >= 0 ? Td[yy * W + xx] : t);
    const gx = (v(x + 1, y) - v(x - 1, y)) / 2, gy = (v(x, y + 1) - v(x, y - 1)) / 2;
    const larg = Math.min(TB_DOUX * 6, Math.max(TB_DOUX, Math.hypot(gx, gy)));
    liste.push([t - larg / 2, o, a, larg]);
  }
  tg.putImageData(img, 0, 0);   // toile vide (or, transparent) : rien n'est allumé au départ
  // Rangés par moment de début : à chaque image, on ne touche qu'aux pixels qui s'allument à cet instant
  liste.sort((p, q) => p[0] - q[0]);
  const carte = { bx, by, toile, tg, img, temps: Float32Array.from(liste, p => p[0]), larg: Float32Array.from(liste, p => p[3]), pos: Uint32Array.from(liste, p => p[1]),
    opa: Uint8Array.from(liste, p => p[2]), fait: 0, haut: 0, S: -Infinity, centres, fond: null };
  // Moment où le dernier pixel est tout à fait allumé : la fin de l'animation (un peu après la fin du chemin, à cause des bords)
  carte.fin = liste.reduce((m, p) => Math.max(m, p[0] + p[3]), path.total);
  return (path.carte = carte);
}
// Allume la lettre jusqu'au moment S (en unités de chemin). Ne retouche que les pixels qui changent depuis l'image d'avant.
function tbAllume(carte, S) {
  const D = carte.img.data, W = carte.toile.width, n = carte.temps.length;
  if (S < carte.S) { for (let i = 0; i < carte.haut; i++) D[carte.pos[i] * 4 + 3] = 0; carte.fait = carte.haut = 0; carte.tg.putImageData(carte.img, 0, 0); }   // on rejoue depuis le début
  carte.S = S;
  let x0 = W, y0 = Infinity, x1 = -1, y1 = -1, i = carte.fait;
  for (; i < n && carte.temps[i] <= S; i++) {
    // Bord adouci : un pixel atteint par le front s'allume progressivement (sur sa largeur de bord), pas d'un coup
    const v = (S - carte.temps[i]) / carte.larg[i], p = carte.pos[i];
    D[p * 4 + 3] = v >= 1 ? carte.opa[i] : Math.round(carte.opa[i] * v);
    const x = p % W, y = (p / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  carte.haut = Math.max(carte.haut, i);
  // Les pixels du début de la liste déjà tout allumés ne seront plus retouchés
  while (carte.fait < n && carte.temps[carte.fait] + carte.larg[carte.fait] <= S) carte.fait++;
  if (x1 >= 0) carte.tg.putImageData(carte.img, 0, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1);   // seulement la partie qui a changé
}

// --- Calque du dessous : ligne d'écriture, modèle en filigrane, numéros et flèches du sens d'écriture.
// part (pendant l'animation) : fraction du chemin déjà parcourue, de 0 à 1 ; la lettre s'allume sur cette partie.
function tbFond(g, w, h) {
  g.strokeStyle = tbColor("--line"); g.lineWidth = 2; g.setLineDash([6, 8]);
  g.beginPath(); g.moveTo(12, h * 0.66); g.lineTo(w - 12, h * 0.66); g.stroke(); g.setLineDash([]);
  if (!tbl.ctx.text || !tbl.modele) return;
  g.globalAlpha = 0.22; g.fillStyle = tbColor("--ink"); tbGlyph(g, tbl.ctx.text, w, h); g.globalAlpha = 1;
}
function tbDrawGuide(part) {
  const g = tbl.guide.getContext("2d"), w = tbl.w, h = tbl.h, k = w / 1000, gold = tbColor("--gold");
  const path = tbl.ctx.text && tbl.modele ? tbPath() : null;
  if (part != null && path) {
    // Pendant l'animation : le fond (ligne et filigrane) est dessiné une fois et gardé ; à chaque image, on le recopie
    // et on pose par-dessus la lettre allumée jusqu'où la main est arrivée.
    const carte = tbCarte(path);
    if (!carte.fond) { carte.fond = document.createElement("canvas"); carte.fond.width = tbl.guide.width; carte.fond.height = tbl.guide.height;
      const f = carte.fond.getContext("2d"); f.setTransform(tbl.d, 0, 0, tbl.d, 0, 0); tbFond(f, w, h); }
    tbAllume(carte, Math.min(1, part) * carte.fin);   // à la fin (part = 1), tout est allumé en plein
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, tbl.guide.width, tbl.guide.height);
    g.drawImage(carte.fond, 0, 0); g.drawImage(carte.toile, carte.bx, carte.by); g.restore();
    return;
  }
  g.clearRect(0, 0, w, h); tbFond(g, w, h);
  if (!path || !tbl.fleches) return;
  // Au repos : le chemin en trait fin, le numéro de chaque trait à son départ, et une flèche dans le sens de l'écriture.
  // Le numéro d'un point de la lettre est posé à côté du point tel qu'il est dans la police.
  const centres = tbCarte(path).centres;
  path.traits.forEach((tr, n) => {
    const a = tr[0];
    if (tr.length === 1) { const c = centres[n] || [a[0] * k, a[1] * k]; g.fillStyle = gold; g.font = "600 13px Fredoka, sans-serif"; g.textAlign = "left"; g.textBaseline = "middle"; g.direction = "ltr"; g.fillText(String(n + 1), c[0] + 8, c[1] - 9); return; }
    g.strokeStyle = gold; g.lineWidth = 2; g.lineCap = "round"; g.lineJoin = "round"; g.globalAlpha = 0.6;
    g.beginPath(); tr.forEach((p, i) => (i ? g.lineTo(p[0] * k, p[1] * k) : g.moveTo(p[0] * k, p[1] * k))); g.stroke(); g.globalAlpha = 1;
    const i = Math.min(tr.length - 1, Math.max(1, Math.round(tr.length * 0.3))), b = tr[i], p0 = tr[i - 1], ang = Math.atan2(b[1] - p0[1], b[0] - p0[0]);
    g.fillStyle = gold; g.beginPath(); g.arc(a[0] * k, a[1] * k, 10, 0, 7); g.fill();
    g.fillStyle = tbColor("--paper"); g.font = "600 13px Fredoka, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.direction = "ltr"; g.fillText(String(n + 1), a[0] * k, a[1] * k + 1);
    g.save(); g.translate(b[0] * k, b[1] * k); g.rotate(ang); g.fillStyle = gold; g.beginPath(); g.moveTo(9, 0); g.lineTo(-6, -7); g.lineTo(-6, 7); g.closePath(); g.fill(); g.restore();
  });
}
// Animation : la lettre s'allume le long du chemin à vitesse régulière, image par image, puis reste allumée un instant.
// La carte d'allumage est préparée avant de lancer l'horloge, et l'horloge part de la première image réellement affichée :
// pas de bond au départ.
function tbPlay() {
  const path = tbPath(); if (!path) return;
  cancelAnimationFrame(tbl.anim); clearTimeout(tbl.fin); tbCarte(path);
  const dur = Math.min(5200, Math.max(1800, path.total * 2.4)); let start = 0;
  const step = now => {
    if (!tbl) return;
    if (!start) start = now;
    const f = Math.min(1, (now - start) / dur); tbDrawGuide(f);
    if (f < 1) tbl.anim = requestAnimationFrame(step); else tbl.fin = setTimeout(() => { if (tbl) tbDrawGuide(); }, 1200);
  };
  tbl.anim = requestAnimationFrame(step);
}

// --- Calque du dessus : l'écriture
function tbPoint(e) { const r = tbl.ink.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / tbl.w * 1000), Math.round((e.clientY - r.top) / tbl.w * 1000), Math.round(performance.now() - tbl.t0)]; }
function tbDown(e) {
  e.preventDefault(); try { tbl.ink.setPointerCapture(e.pointerId); } catch (x) {}
  // Gomme : le trait touché disparaît (et lui seul) ; aucun nouveau tracé
  if (tbMode === "erase") { tbl.eraseId = e.pointerId; tbEraseAt(e); return; }
  // Déplacer : tout le dessin suit le doigt ; on garde une copie pour mesurer depuis le point de départ
  if (tbMode === "move") { tbl.pan = { id: e.pointerId, x: e.clientX, y: e.clientY, orig: tbl.traits.map(tr => tr.map(p => p.slice())) }; return; }
  // L'horloge du tracé reprend là où elle s'était arrêtée, même si le tableau a été fermé entre-temps
  if (!tbl.t0) { const last = tbl.traits.length ? tbl.traits[tbl.traits.length - 1] : null; tbl.t0 = performance.now() - (last ? last[last.length - 1][2] + 400 : 0); }
  tbl.appareil = e.pointerType || ""; tbl.curSt = { t: tbTaille, c: tbCouleur }; tbl.cur = [tbPoint(e)]; tbl.traits.push(tbl.cur);
  tbl.styles[tbl.traits.length - 1] = tbl.curSt;   // taille et couleur de ce trait, gardées à côté des points
  const g = tbl.ink.getContext("2d"); tbPen(g, tbl.curSt); tbStroke(g, tbl.cur, 1, tbl.curSt);   // le point de départ apparaît tout de suite
}
function tbMove(e) {
  // Gomme : tant que le doigt glisse, on efface aussi les traits qu'il rencontre
  if (tbMode === "erase" && tbl.eraseId === e.pointerId) { tbEraseAt(e); return; }
  // Déplacer : le dessin entier se décale du mouvement du doigt (coordonnées en millièmes de largeur)
  if (tbl.pan && tbl.pan.id === e.pointerId) {
    const k = 1000 / tbl.w, dx = Math.round((e.clientX - tbl.pan.x) * k), dy = Math.round((e.clientY - tbl.pan.y) * k);
    tbl.traits = tbl.pan.orig.map(tr => tr.map(p => [p[0] + dx, p[1] + dy, p[2]])); tbDrawInk(); return;
  }
  if (!tbl.cur) return;
  // Les navigateurs regroupent parfois plusieurs positions par signal : on les prend toutes, le tracé est plus fidèle
  const lot = e.getCoalescedEvents ? e.getCoalescedEvents() : [], avant = tbl.cur.length;
  (lot.length ? lot : [e]).forEach(ev => { const p = tbPoint(ev), l = tbl.cur[tbl.cur.length - 1]; if (p[0] !== l[0] || p[1] !== l[1]) tbl.cur.push(p); });
  // Pendant qu'on écrit, on n'ajoute que le nouveau morceau : pas de retard, même sur un long tracé
  if (tbl.cur.length > avant) { const g = tbl.ink.getContext("2d"); tbPen(g, tbl.curSt); tbStroke(g, tbl.cur, Math.max(1, avant - 1), tbl.curSt); }
  tbOcrLive();   // lecture en direct : au plus une toutes les 200 ms, pendant que le doigt écrit
}
// Gomme : efface le trait dont un point est à moins d'environ 5 % de la largeur du doigt (rayon de 3 cm sur téléphone)
function tbEraseAt(e) {
  const r = tbl.ink.getBoundingClientRect(), k = 1000 / tbl.w, px = (e.clientX - r.left) * k, py = (e.clientY - r.top) * k, R = 55;
  let efface = false;
  for (let i = tbl.traits.length - 1; i >= 0; i--) if (tbl.traits[i].some(p => Math.hypot(p[0] - px, p[1] - py) < R)) { tbl.traits.splice(i, 1); tbl.styles.splice(i, 1); efface = true; }
  if (efface) { tbDrawInk(); tbChrome(); tbOcrLiveReset(); }
}
function tbUp() {
  if (!tbl) return;
  // Selon le geste qui se termine : un trait (on vérifie et on lit), une gomme (on relit le reste), ou un déplacement (rien à relire)
  const geste = tbl.cur ? "trait" : (tbl.eraseId != null ? "gomme" : (tbl.pan ? "deplace" : null));
  tbl.cur = null; tbl.eraseId = null; tbl.pan = null;
  if (geste === "trait") { tbDrawInk(); tbChrome(); tbOcrVerifier(); tbOcrLive(); }
  else if (geste === "gomme") { tbDrawInk(); tbChrome(); tbOcrLiveReset(); }
  else if (geste === "deplace") tbChrome();
}
// Styles par défaut d'un trait : encre du thème, pinceau moyen (les anciens tracés n'ont pas de style enregistré)
const TB_ST_DEFAUT = { t: 1, c: 0 };
// Règle le stylo pour un trait : couleur et épaisseur selon la taille choisie
function tbPen(g, st) {
  st = st || TB_ST_DEFAUT; const col = TB_COULEURS[st.c] || "--ink";
  g.strokeStyle = g.fillStyle = col.startsWith("--") ? tbColor(col) : col;
  g.lineWidth = Math.max(4, tbl.w / 90) * TB_TAILLES[st.t].k; g.lineCap = "round"; g.lineJoin = "round";
}
// Dessine un trait en courbe douce : chaque point sert de point de contrôle, la ligne passe par les milieux
function tbStroke(g, tr, from) {
  const k = tbl.w / 1000, P = i => [tr[i][0] * k, tr[i][1] * k], mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (tr.length === 1) { g.beginPath(); g.arc(P(0)[0], P(0)[1], g.lineWidth / 2, 0, 7); g.fill(); return; }   // un simple point (les points des lettres)
  g.beginPath();
  for (let i = Math.max(1, from || 1); i < tr.length; i++) {
    const a = i === 1 ? P(0) : mid(P(i - 2), P(i - 1)), b = i === tr.length - 1 && !tbl.cur ? P(i) : mid(P(i - 1), P(i));
    g.moveTo(a[0], a[1]); g.quadraticCurveTo(P(i - 1)[0], P(i - 1)[1], b[0], b[1]);
  }
  g.stroke();
}
function tbDrawInk() {
  const g = tbl.ink.getContext("2d");
  g.clearRect(0, 0, tbl.w, tbl.h);
  // Chaque trait reprend sa propre couleur et sa propre épaisseur (utile si on a changé d'outil entre deux traits)
  tbl.traits.forEach((tr, i) => { tbPen(g, tbl.styles[i]); tbStroke(g, tr, 1); });
}

// --- Garder ce qui est écrit. Les tracés sont envoyés sauf si le réglage « Garder mes tracés » a été désactivé ;
// un modèle de tracé posé par un contributeur est toujours envoyé. On n'envoie que s'il y a du nouveau depuis le dernier envoi.
function tbKeep(commeModele) {
  const n = tbCount(tbl.traits);
  if (!tbl.traits.length || (!commeModele && n === tbl.envoye)) return;
  const rec = tbRecord(tbl.ctx, tbl.forme === "auto" ? (tbl.formeLue || "isolee") : tbl.forme, tbl.traits, tbl.w, tbl.appareil, tbl.modele, commeModele, tbl.envoye > 0);
  if (commeModele || S.traces !== false) { tbSetQueue([...tbQueue(), rec]); tbFlush().then(ok => { if (commeModele) { if (ok) tbLoadRefs(); if (tbl) tbMsg(ok ? "<b>Modèle de tracé enregistré.</b>" : ESSAI ? "Version d'essai : rien n'est envoyé à la base." : "Pas encore envoyé : nouvel essai à la prochaine ouverture."); } }); }
  if (commeModele && tbRefs) { tbRefs[tbRefKey()] = { traits: tbl.traits.map(t => t.slice()) }; tbl.path = null; }   // visible tout de suite sur cet appareil
  tbl.envoye = n;
}
// Ce qui est écrit reste associé à la carte en cours, pour revenir si on rouvre le tableau pendant la même séance
function tbRemember() {
  if (tbl.traits.length) tbMemo.items[tbl.ctx.cle] = { traits: tbl.traits.map(t => t.slice()), envoye: tbl.envoye }; else delete tbMemo.items[tbl.ctx.cle];
}
// Statistiques : comment le tableau a été quitté (Terminé, croix, recommencer), combien de traits, en combien de temps,
// au doigt, au stylet ou à la souris, avec ou sans le modèle affiché. Les traits eux-mêmes ne partent pas ici.
function tbNoterFin(issue, par) {
  if (typeof noter !== "function") return;
  noter("tableau_fin", tbl.ctx.contexte, { issue, par: par || null, traits: tbl.traits.length, ms: Math.min(Date.now() - tbl.ouvert, 3600000),
    pointage: tbl.appareil || null, modele: Boolean(tbl.modele), lettre: Boolean(tbl.ctx.lettre) });
}
function tbClick(e) {
  if (!tbl) return;
  const el = e.target.closest("[data-tb]");
  // Appui au-dessus du tableau (sur le rappel de l'écran ou sur la barre du haut, hors boutons) : on ferme
  if (!el && (e.target.closest(".tb-rappel") || e.target.classList.contains("tb-bar") || e.target === tbl.root && e.clientY < tbl.ink.getBoundingClientRect().top)) { tbQuitter("dehors"); return; }
  if (!el) return;
  switch (el.dataset.tb) {
    case "close": tbQuitter("croix"); return;   // la croix garde le tracé comme « Terminé »
    case "done": {
      // Exercice « écrire la lettre » (contexte avec cache) : on lit le tracé tout de suite et on renvoie le résultat à l'application
      const cache = tbl.ctx.cache; let lu = "", score = 0, refus = 0;
      if (cache) {
        if (!tbl.traits.length) { tbQuitter("termine"); return; }   // rien d'écrit : on ferme sans répondre
        const modele = tbOcrModele || (tbOcrCharger(), null);
        if (!modele || typeof ocrLettre !== "function") { tbMsg("Le modèle de lecture n'est pas encore prêt : réessayez dans un instant."); return; }
        clearTimeout(tbOcrMinuteur);
        const res = ocrLettre(modele, tbl.traits, tbl.forme), top = res.lettres[0];
        lu = top ? top[0] : ""; score = top ? top[1] : 0; refus = res.refus || 0;
      }
      tbNoterFin("termine"); tbKeep(false); tbRemember(); tableauClose();
      if (cache && typeof traceValider === "function") traceValider(lu, score, refus);
      return;
    }
    case "again": tbNoterFin("recommencer"); tbKeep(false); tbl.traits = []; tbl.styles = []; tbl.envoye = 0; tbl.t0 = 0; tbRemember(); tbDrawInk(); tbMsg(""); tbOcrLiveReset(); break;
    // Tout effacer sans toucher au minuteur (barre du haut)
    case "trash": tbl.traits = []; tbl.styles = []; tbl.cur = null; tbRemember(); tbDrawInk(); tbMsg(""); tbOcrLiveReset(); break;
    // Outils d'essai : mode (pinceau, gomme, déplacer), taille du pinceau, couleur ; changer de couleur ou de taille rend le pinceau
    case "mode": tbMode = el.dataset.m; break;
    case "taille": tbTaille = +el.dataset.i; tbMode = "pen"; break;
    case "couleur": tbCouleur = +el.dataset.i; tbMode = "pen"; break;
    // Écran vierge : on choisit la position (isolée, début, milieu, fin de mot) lue par le modèle
    case "forme": if (TB_FORMES_NOMS[el.dataset.f]) { tbl.forme = el.dataset.f; tbChrome(); tbOcrLiveLire(); } break;
    case "undo": tbl.traits.pop(); tbl.styles.pop(); tbDrawInk(); tbOcrVerifier(); tbOcrLiveReset(); break;
    case "modele": tbl.modele = !tbl.modele; cancelAnimationFrame(tbl.anim); clearTimeout(tbl.fin); tbDrawGuide(); break;
    case "fleches": tbl.fleches = !tbl.fleches; cancelAnimationFrame(tbl.anim); clearTimeout(tbl.fin); tbDrawGuide(); break;
    case "play": tbPlay(); return;
    case "ref": tbKeep(true); tbl.traits = []; tbl.styles = []; tbl.envoye = 0; tbDrawInk(); tbDrawGuide(); break;
  }
  if (tbl) tbChrome();
}
