"use strict";
/* Mufrad — « Lire depuis zéro » : le parcours guidé de lecture, une étape par écran.
   L'application sait où en est l'élève et propose la suite : pas de liste de leçons à choisir.
   Une leçon = la planche d'une leçon du livre (js/lecture/planche-NN.js), dans l'ordre du livre :
     - « lire »   : la syllabe en grand, le modèle si elle a une voix, « Je l'ai lue ✓ » pour la valider ;
     - « choix »  : tous les 6 syllabes validées, reconnaître la syllabe entendue (ou relue, sans voix)
       parmi trois — une seule chose à faire à l'écran ;
     - « revue »  : à la fin, trois syllabes déjà vues, à relire d'un appui ;
     - « fin »    : un seul bouton, « Leçon suivante › ».
   La progression est gardée dans le navigateur : S.plLu (syllabes validées), S.lu (planches terminées,
   clé déjà réservée dans blankState, js/app.js), S.lz (planche et étape en cours). À la réouverture,
   on reprend exactement où l'élève s'est arrêté.
   Règle absolue reprise de js/lecture.js : une syllabe sans enregistrement reste MUETTE — jamais un son
   faux. Sans voix, l'exercice de choix demande de reconnaître la syllabe RELUE (visuel), et l'élève lit
   à voix haute puis s'auto-évalue : rien n'est enregistré ni envoyé. */

// Le programme « Voir le programme » est-il déplié ? (un coup d'œil rapide, pas besoin de le garder)
let lzProg = false;

// Syllabes validées dans le guidé : S.plLu (identifiant -> 1) ; planches terminées : S.lu (identifiant -> true)
const plLues = p => plSyllabes(p).filter(id => S.plLu && S.plLu[id]).length;
const plFinie = p => plLues(p) >= plSyllabes(p).length;
// La planche écrite suivante dans l'ordre du livre, s'il en reste une
const plSuivante = p => PLANCHES.find(x => x.lecon > p.lecon) || null;
// La planche à ouvrir : la première non terminée ; si tout est fait, la dernière (pour « Revoir la lecture »)
const lzCourante = () => PLANCHES.find(x => !plFinie(x)) || PLANCHES[PLANCHES.length - 1] || null;

// La liste des étapes d'une planche : déterministe, elle ne dépend que de la planche — la position gardée
// dans S.lz reste donc valable d'une ouverture à l'autre. Les étapes « choix » tombent tous les 6 syllabes
// validées, une « revue » clôt la leçon, puis « fin ».
function lzEtapes(p) {
  const ids = plSyllabes(p), et = [];
  ids.forEach((id, k) => {
    et.push({ t: "lire", id });
    const c = k + 1;
    if (c < ids.length && c % 6 === 0) et.push({ t: "choix", pool: ids.slice(c - 3, c), c });
  });
  if (ids.length >= 3) et.push({ t: "revue", pool: ids.slice(-3) });
  et.push({ t: "fin" });
  return et;
}

// L'étape « choix » : la syllabe cible est celle de la planche qui tourne (pool[(o-1) % 3], o = rang de
// l'exercice) ; en mode auditif il faut sa voix, sinon on demande de reconnaître la syllabe lue à voix haute.
function lzChoix(p, e) {
  const o = e.c / 6, voix = e.pool.filter(id => AUDIO[id]);
  const cible = voix.includes(e.pool[(o - 1) % 3]) ? e.pool[(o - 1) % 3] : voix[0] || e.pool[(o - 1) % 3];
  return { cible, auditif: voix.length > 0 };
}

// Place la planche ouverte sur son étape en cours : la syllabe courante, sa voix si elle existe, et un
// réponse vierge. Appelé à l'ouverture et à chaque étape suivante.
function lzPoser() {
  const p = PLANCHES.find(x => x.id === pl.id), e = lzEtapes(p)[pl.z.i];
  pl.z.rep = null; pl.z.vus = {};
  pl.choisi = e.t === "lire" ? e.id : e.t === "choix" ? lzChoix(p, e).cible : null;
  // Le bandeau de phase du parcours (js/app.js) : « Je m'exerce » pendant les exercices, « Je découvre » sinon
  pl.quiz = (e.t === "choix" || e.t === "revue") ? {} : null;
  if (pl.choisi && AUDIO[pl.choisi]) speak(pl.choisi, "planche");   // le modèle s'entend tout seul, s'il existe
}
// Garde la position (planche + étape) dans l'état du navigateur, puis enregistre
function lzGarder() { S.lz = { p: pl.id, i: pl.z.i }; saveState(); }
// Avance d'une étape et pose la suivante
function lzSuite() { pl.z.i++; lzPoser(); lzGarder(); }

// Gestes du parcours guidé (appelés par plClick, js/lecture.js, pour les actions « g-pl-z-… »)
function lzClick(act, el) {
  switch (act) {
    // Ouvrir la leçon en cours (ou celle demandée) : reprise exacte de la position gardée, sinon la
    // première syllabe non validée ; une planche terminée repart de zéro (« Revoir la lecture »).
    case "g-pl-z-open": {
      const p = PLANCHES.find(x => x.id === el.dataset.id) || lzCourante();
      if (!p) break;
      const et = lzEtapes(p);
      let i = 0;
      if (S.lz && S.lz.p === p.id && !plFinie(p)) i = S.lz.i || 0;                       // on reprend où on s'est arrêté
      else if (!plFinie(p)) { while (i < et.length && et[i].t === "lire" && S.plLu && S.plLu[et[i].id]) i++; }
      i = Math.min(i, et.length - 1);   // une position gardée d'une ancienne version ne peut pas dépasser la liste
      pl = { id: p.id, guide: true, z: { i, rep: null, vus: {} }, choisi: null, moi: {}, rec: null, msg: "" };
      lzPoser(); lzGarder();
      location.hash = "#planche";
      break;
    }
    // « Voir le programme » : replie ou déplie la liste compacte des leçons (écran « Lire »)
    case "g-pl-z-prog": lzProg = !lzProg; break;
    // « Je l'ai lue ✓ » : la syllabe de l'étape courante est validée ; la dernière validée termine la planche
    case "g-pl-z-lu": {
      const p = PLANCHES.find(x => x.id === pl.id), e = lzEtapes(p)[pl.z.i];
      if (e.t !== "lire") break;
      S.plLu = S.plLu || {}; S.plLu[e.id] = 1;
      S.plVu = S.plVu || {}; S.plVu[e.id] = 1;    // la grille libre compte aussi celles-là comme écoutées
      if (plLues(p) >= plSyllabes(p).length) { S.lu = S.lu || {}; S.lu[p.id] = true; }
      lzSuite(); sfx("ok");
      break;
    }
    // « À revoir » : on reste sur la même syllabe, le modèle est rejoué (ou consigné si elle n'a pas de voix)
    case "g-pl-z-rev": {
      const p = PLANCHES.find(x => x.id === pl.id), e = lzEtapes(p)[pl.z.i];
      pl.msg = e.t === "lire"
        ? (AUDIO[e.id] ? "Écoute le modèle, puis relis-la à voix haute." : "Relis-la à voix haute, puis valide.")
        : "";
      if (pl.choisi && AUDIO[pl.choisi]) speak(pl.choisi, "planche");
      break;
    }
    // Réécouter le modèle de l'étape courante (gros bouton d'écoute de l'exercice « choix »)
    case "g-pl-z-ecoute": if (pl.choisi && AUDIO[pl.choisi]) speak(pl.choisi, "planche"); break;
    // Touche d'une carte de revue : on l'entend (si elle a une voix) et elle reste marquée comme relue
    case "g-pl-z-tap": {
      const id = el.dataset.id;
      pl.z.vus = pl.z.vus || {}; pl.z.vus[id] = 1;
      if (AUDIO[id]) speak(id, "planche");
      break;
    }
    // Réponse à l'exercice « choix » : la première réponse compte, les suivantes sont ignorées
    case "g-pl-z-choix": {
      if (pl.z.rep) break;
      const p = PLANCHES.find(x => x.id === pl.id), e = lzEtapes(p)[pl.z.i];
      if (e.t !== "choix") break;
      pl.z.rep = el.dataset.id;
      if (pl.z.rep === lzChoix(p, e).cible) sfx("ok"); else sfx("ko");
      break;
    }
    // « Continuer › » : passe l'exercice ou la revue
    case "g-pl-z-suite": lzSuite(); break;
    // Écran de fin sans leçon suivante : retour à l'écran « Lire »
    case "g-pl-z-fin": location.hash = "#lire"; break;
  }
  return true;   // l'écran est redessiné après chaque geste
}

// L'écran du parcours guidé (une étape, un seul élément principal ; rien ne défile dans un téléphone vertical)
function viewZero() {
  const p = PLANCHES.find(x => x.id === pl.id);
  if (!p || !pl.guide) return `<p><a class="btn" href="#lire">Retour à « Lire »</a></p>`;
  const et = lzEtapes(p), e = et[pl.z.i], ids = plSyllabes(p), lues = plLues(p);
  if (!e) return `<p><a class="btn" href="#lire">Retour à « Lire »</a></p>`;   // position gardée trop loin : on repart du menu
  const l = LECONS_LIVRE.find(x => x.n === p.lecon) || { n: p.lecon, fr: "" };
  // En haut : retour discret, où en est l'élève (compréhensible en 10 secondes par le professeur), numéro de la leçon
  const compte = e.t === "fin" ? "✓" : e.t === "lire" ? `${lues} / ${ids.length} lues` : "Révision";
  const haut = `<div class="lz-haut"><a class="btn small ghost" href="#lire" aria-label="Retour à « Lire »">‹</a>
    <span class="lz-compte">${compte}</span><span class="lz-num">${AR(chiffresAr(l.n))}</span></div>`;
  if (e.t === "fin") {
    const suiv = plSuivante(p);
    return `${haut}<div class="lz-ecran lz-fin">
      <p class="lz-coche" aria-hidden="true">✓</p>
      <p><b>Leçon terminée</b></p>
      <p class="muted">${ids.length} syllabes · ${esc(l.fr)}</p>
      <div class="lz-actions">${suiv
        ? `<button class="btn gold" data-act="g-pl-z-open" data-id="${suiv.id}">Leçon suivante ›</button>`
        : `<button class="btn gold" data-act="g-pl-z-fin">Terminé · retour</button>`}</div>
      <button class="linkbtn lz-lien" data-act="g-pl-open" data-id="${p.id}">Voir la planche entière</button>
    </div>`;
  }
  if (e.t === "lire") {
    const b = BY_ID[e.id], voix = Boolean(AUDIO[e.id]);
    return `${haut}<div class="lz-ecran">
      <p class="lz-grand">${AR(b.ar)}</p>
      <p class="muted lz-nom">${esc(b.fr)}</p>
      ${voix ? "" : `<p class="muted lz-nom">Pas de voix : lis-la à voix haute.</p>`}
      <div class="lz-actions">
        ${voix ? `<button class="btn ghost" data-act="g-pl-modele" aria-label="Écouter le modèle">${ICON_SPEAK} Modèle</button>` : ""}
        <button class="btn gold" data-act="g-pl-z-lu">Je l'ai lue ✓</button>
      </div>
      ${pl.msg ? `<p role="status" class="lz-msg"><b>${esc(pl.msg)}</b></p>` : ""}
      <button class="linkbtn lz-lien" data-act="g-pl-z-rev">À revoir</button>
      <button class="linkbtn lz-lien" data-act="g-pl-open" data-id="${p.id}">Voir la planche entière</button>
    </div>`;
  }
  if (e.t === "choix") {
    const { cible, auditif } = lzChoix(p, e), rep = pl.z.rep;
    const choix = e.pool.map(id => {
      const etat = rep ? (id === cible ? "bon" : id === rep ? "faux" : "") : "";
      return `<button class="pl-case ${etat}" data-act="g-pl-z-choix" data-id="${id}" ${rep ? "disabled" : ""}
        aria-label="${esc(BY_ID[id].fr)}">${AR(BY_ID[id].ar)}</button>`;
    }).join("");
    return `${haut}<div class="lz-ecran">
      ${auditif
        ? `<p class="lz-titre">Écoute, puis touche</p>
           <button class="btn pl-ecoute" data-act="g-pl-z-ecoute" aria-label="Réécouter">${ICON_SPEAK}</button>`
        : `<p class="lz-titre">Relis, puis touche la même</p>
           <p class="lz-grand lz-moyen">${AR(BY_ID[cible].ar)}</p>`}
      <div class="pl-grille pl-choix" dir="rtl">${choix}</div>
      ${rep ? `<div class="lz-actions"><button class="btn gold" data-act="g-pl-z-suite">Continuer ›</button></div>` : ""}
    </div>`;
  }
  // Revue : trois syllabes déjà vues ; un appui les fait entendre (si elles ont une voix), puis « Continuer »
  const vus = pl.z.vus || {};
  const cartes = e.pool.map(id => `<button class="pl-case ${vus[id] ? "on" : ""} ${AUDIO[id] ? "" : "muette"}"
    data-act="g-pl-z-tap" data-id="${id}" aria-label="${esc(BY_ID[id].fr)}">${AR(BY_ID[id].ar)}</button>`).join("");
  return `${haut}<div class="lz-ecran">
    <p class="lz-titre">Relis ces trois syllabes</p>
    <div class="pl-grille pl-choix" dir="rtl">${cartes}</div>
    <div class="lz-actions"><button class="btn gold" data-act="g-pl-z-suite">Continuer ›</button></div>
  </div>`;
}
