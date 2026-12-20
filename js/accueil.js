// Accueil guidé : au tout premier lancement, une carte puis des bulles qui éclairent les vrais éléments du parcours.
//   étape 0 : carte au milieu de l'écran, ce qu'est Mufrad ;
//   étapes 1 à 4 : un spot sur un élément (le reste de l'écran est assombri) et une bulle à côté ;
//   dernière étape : le spot est sur le premier rond, et c'est l'appui de l'élève sur ce rond qui termine l'accueil
//   (le panneau de la leçon s'ouvre comme d'habitude).
// « Passer » est toujours là. On le revoit depuis les Réglages (« Revoir l'accueil »). Vu : S.accueilVu.
// Les boutons portent des actions « ac-… », traitées ici par accueilClick (appelé par js/app.js).
// Le calque est un élément à part, posé sur la page (#accueil-calque) : il est replacé après chaque affichage du parcours,
// au défilement et au changement de taille de la fenêtre, pour suivre l'élément éclairé.

// Les étapes. cible : l'élément éclairé (sélecteur, ou fonction qui le renvoie) ; null pour la carte du milieu.
// fin : l'étape se termine par un appui sur l'élément éclairé, sans bouton « Suivant ».
const ACCUEIL = [
  { titre: "Bienvenue dans Mufrad", cible: null,
    texte: `Ici, on apprend du vocabulaire arabe, puis on le révise pour ne pas l'oublier. Le nom vient de
      <span class="ar" lang="ar">مُفْرَد</span>, qui veut dire singulier. Son pluriel, <span class="ar" lang="ar">مُفْرَدات</span>,
      désigne les mots de vocabulaire.` },
  { cible: "main section.card",
    texte: "Cette barre se remplit à mesure que vous apprenez. Dès demain, un bouton Révision du jour apparaîtra ici avec les mots à revoir. Ceux que vous ratez reviennent vite, ceux que vous savez reviennent de plus en plus tard." },
  { cible: ".top .stat.flame",
    texte: "La flamme compte vos jours de suite. Une révision dans la journée suffit pour la garder." },
  { cible: '.tabs a[href="#voix"]',
    texte: "Les mots sont lus par des personnes, quand un enregistrement est disponible. S'il manque une voix sur un mot, vous pouvez l'enregistrer dans cet onglet." },
  { cible: () => document.querySelector(`[data-act="known-unit"][data-u="${accueilUnite()}"]`),
    // Revu plus tard depuis les Réglages, l'élève peut en être à une autre unité : le texte suit
    texte: () => accueilUnite() === 0 ? "Vous connaissez déjà l'alphabet ? Ce lien le fait passer directement en révision, sans refaire les leçons."
      : "Vous connaissez déjà cette unité ? Ce lien la fait passer directement en révision, sans refaire les leçons." },
  { cible: () => document.querySelector(`.node[data-l="${nextLesson()}"]`), fin: true,
    texte: () => accueilUnite() === 0 ? "On commence par l'alphabet. Touchez le premier rond." : "Votre prochaine leçon est ici. Touchez son rond." },
];
// Unité de la leçon en cours (celle dont le lien « Je connais déjà » est montré)
const accueilUnite = () => { const l = nextLesson(), u = UNITS.find(x => x.lessons.some(([k]) => k === l)); return u ? u.n : 0; };

let accueilEnCours = null;   // accueil guidé ouvert : { i : étape affichée }, ou null

// Au tout premier lancement (aucune progression sur l'appareil, accueil jamais vu), sur le parcours, hors séance
function accueilSiPremier() {
  if (!accueilEnCours && !S.accueilVu && !Object.keys(S.cards).length && route() === "accueil" && !sess) accueilOuvrir();
}
// Ouvre l'accueil à sa première étape. L'unité de la leçon en cours est dépliée dans le parcours : sinon son rond
// et son lien « Je connais déjà » ne seraient pas à l'écran, et les dernières bulles n'auraient rien à montrer.
function accueilOuvrir() {
  accueilEnCours = { i: 0 };
  S.fold = S.fold || {}; S.fold[accueilUnite()] = false;
}
// Fin de l'accueil (dernière étape ou « Passer ») : noté comme vu, il ne revient plus de lui-même
function accueilFermer() {
  if (!accueilEnCours) return;
  accueilEnCours = null; S.accueilVu = true; saveState();
}

// L'élément éclairé de l'étape en cours, s'il est à l'écran (null pour la carte du milieu, ou s'il manque)
function accueilCible() {
  const c = accueilEnCours && ACCUEIL[accueilEnCours.i].cible;
  if (!c || typeof document.querySelector !== "function") return null;
  return typeof c === "function" ? c() : document.querySelector(c);
}

// Contenu de la bulle (ou de la carte du milieu)
function accueilBulle() {
  const e = ACCUEIL[accueilEnCours.i], dernier = accueilEnCours.i === ACCUEIL.length - 1;
  const points = ACCUEIL.map((_, k) => `<i class="${k === accueilEnCours.i ? "on" : ""}"></i>`).join("");
  const texte = typeof e.texte === "function" ? e.texte() : e.texte;
  return `<p class="tag">Découvrir Mufrad</p>${e.titre ? `<h2 id="ac-titre">${e.titre}</h2>` : ""}<p>${texte}</p>
    <div class="ac-points" aria-label="Étape ${accueilEnCours.i + 1} sur ${ACCUEIL.length}">${points}</div>
    <div class="row between ac-nav"><button class="linkbtn" data-act="ac-passer">Passer</button>
      <span class="row">${accueilEnCours.i > 0 ? `<button class="btn small ghost" data-act="ac-precedent">Précédent</button>` : ""}
      ${dernier ? "" : `<button class="btn small" data-act="ac-suivant">Suivant</button>`}</span></div>`;
}

// Dessine ou replace le calque : fond qui bloque les appuis, spot autour de la cible, bulle à côté.
// Appelé à la fin de chaque affichage (render), au défilement et au changement de taille.
function accueilPlacer() {
  if (typeof document === "undefined" || !document.body || typeof document.querySelector !== "function") return;   // test sans navigateur
  let calque = document.getElementById("accueil-calque");
  const visible = accueilEnCours && route() === "accueil" && !sess && !sheet;
  if (!visible) { if (calque) calque.remove(); return; }
  if (!calque) { calque = document.createElement("div"); calque.id = "accueil-calque"; document.body.appendChild(calque); }
  const cible = accueilCible(), r = cible ? cible.getBoundingClientRect() : null;
  // Spot : un cadre un peu plus grand que la cible ; son ombre immense assombrit tout le reste de l'écran
  const m = 6, spot = r ? `<div class="ac-spot" style="left:${r.left - m}px;top:${r.top - m}px;width:${r.width + 2 * m}px;height:${r.height + 2 * m}px"></div>` : "";
  // Bulle : sous la cible s'il y a la place, sinon au-dessus ; centrée sur elle sans sortir de l'écran
  const W = window.innerWidth, H = window.innerHeight, larg = Math.min(360, W - 24);
  let pos = "";
  if (r) {
    const gauche = Math.max(12, Math.min(W - larg - 12, r.left + r.width / 2 - larg / 2));
    pos = r.bottom + 220 < H || r.top < H / 2 ? `left:${gauche}px;top:${r.bottom + m + 12}px` : `left:${gauche}px;bottom:${H - r.top + m + 12}px`;
  }
  calque.innerHTML = `<div class="ac-fond ${r ? "" : "plein"}" data-act="ac-fond"></div>${spot}
    <div class="ac-bulle ${r ? "" : "milieu"}" role="dialog" aria-modal="true" ${ACCUEIL[accueilEnCours.i].titre ? 'aria-labelledby="ac-titre"' : 'aria-label="Accueil"'} style="width:${larg}px;${pos}">${accueilBulle()}</div>`;
}

// Amène la cible de l'étape à l'écran (le lien « Je connais déjà » peut être plus bas dans le parcours), puis replace le calque
function accueilMontrer() {
  const c = accueilCible();
  if (c && c.scrollIntoView) c.scrollIntoView({ block: "center" });
  accueilPlacer();
}

// Appuis sur le calque. ac-fond : un appui dans le spot de la dernière étape vaut un appui sur le premier rond.
function accueilClick(act, el, e) {
  if (act === "ac-suivant" && accueilEnCours) {
    accueilEnCours.i = Math.min(accueilEnCours.i + 1, ACCUEIL.length - 1);
    // Élément absent de l'écran (ex. « Je connais déjà » quand toute l'unité est vue) : on passe à l'étape suivante
    if (typeof document.querySelector === "function" && ACCUEIL[accueilEnCours.i].cible && !accueilCible() && accueilEnCours.i < ACCUEIL.length - 1) accueilEnCours.i++;
    render(); accueilMontrer(); return;
  }
  if (act === "ac-precedent" && accueilEnCours && accueilEnCours.i > 0) {
    accueilEnCours.i--;
    // Même règle qu'en avançant : une étape dont l'élément n'est pas à l'écran est sautée
    if (typeof document.querySelector === "function" && ACCUEIL[accueilEnCours.i].cible && !accueilCible() && accueilEnCours.i > 0) accueilEnCours.i--;
    render(); accueilMontrer(); return;
  }
  if (act === "ac-passer") { accueilFermer(); render(); return; }
  if (act === "ac-revoir") { accueilOuvrir(); sheet = null; location.hash = "#accueil"; render(); return; }   // depuis les Réglages
  if (act === "ac-fond" && accueilEnCours && ACCUEIL[accueilEnCours.i].fin) {
    const c = accueilCible(), r = c && c.getBoundingClientRect();
    if (r && e && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { accueilFermer(); c.click(); }
  }
}
// Le premier rond touché (même sans passer par le calque, au clavier par exemple) termine l'accueil
function accueilNoeud() { if (accueilEnCours && ACCUEIL[accueilEnCours.i].fin) accueilFermer(); }

if (typeof window !== "undefined" && window.addEventListener) {
  window.addEventListener("resize", () => { if (accueilEnCours) accueilPlacer(); });
  // Le parcours défile dans la zone centrale : le spot doit suivre (écouteur posé une fois la page prête)
  window.addEventListener("load", () => { const v = document.getElementById("view"); if (v && v.addEventListener) v.addEventListener("scroll", () => { if (accueilEnCours) accueilPlacer(); }, { passive: true }); });
  // Échap : passer l'accueil
  document.addEventListener("keydown", ev => { if (accueilEnCours && ev.key === "Escape") { accueilFermer(); render(); } });
}
