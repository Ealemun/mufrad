// Accueil guidé : au tout premier lancement, une carte puis des bulles qui éclairent les vrais éléments du parcours.
//   étape 0 : carte au milieu de l'écran, ce qu'est Mufrad ;
//   étapes 1 à 4 : un spot sur un élément (le reste de l'écran est assombri) et une bulle à côté ;
//   dernière étape : le spot est sur le premier rond, et c'est l'appui de l'élève sur ce rond qui termine l'accueil
//   (le panneau de la leçon s'ouvre comme d'habitude).
// Juste après la bienvenue, si l'élève n'a pas de compte, une carte l'invite à s'inscrire tout de suite : un champ pour
// son adresse apparaît, avec en petit « M'inscrire plus tard » pour continuer sans compte. Une fois le lien envoyé,
// une enveloppe animée l'invite à ouvrir ses courriels ; la visite continue en attendant. S'il se connecte pendant la
// visite (le lien ouvert dans un autre onglet), la carte le dit et Suivant revient. L'étape atteinte est gardée
// (S.accueilEtape) : l'onglet ouvert par le lien reprend la visite là où elle en était.
// Version d'essai : la carte reste visible même connecté, avec « Simuler l'envoi », pour tester chaque étape.
// « Passer » est toujours là. On le revoit depuis les Réglages (« Revoir l'accueil »). Vu : S.accueilVu.
// Les boutons portent des actions « ac-… », traitées ici par accueilClick (appelé par js/app.js).
// Le calque est un élément à part, posé sur la page (#accueil-calque) : il est replacé après chaque affichage du parcours,
// au défilement et au changement de taille de la fenêtre, pour suivre l'élément éclairé.

// Les étapes. cible : l'élément éclairé (sélecteur, ou fonction qui le renvoie) ; null pour la carte du milieu.
// fin : l'étape se termine par un appui sur l'élément éclairé, sans bouton « Suivant ».
// saute : fonction qui renvoie vrai quand l'étape n'a pas lieu d'être (elle est alors sautée).
const ACCUEIL = [
  // Version Beta (accueilEnCours.beta) : la même visite, pour qui a déjà une progression ; seule la première carte change
  { titre: () => accueilEnCours && accueilEnCours.beta ? "Mufrad passe en Beta" : "Bienvenue dans Mufrad", cible: null,
    texte: () => accueilEnCours && accueilEnCours.beta
      ? "L'écran d'ouverture a changé : au lieu de la liste des leçons, vous trouvez votre séance du jour, déjà préparée. Votre progression est intacte, et tout ce que vous connaissiez est toujours là. Voici où."
      : `Ici, on apprend du vocabulaire arabe, puis on le révise pour ne pas l'oublier. Le nom vient de
      <span class="ar" lang="ar">مُفْرَد</span>, qui veut dire singulier. Son pluriel, <span class="ar" lang="ar">مُفْرَدات</span>,
      désigne les mots de vocabulaire.` },
  // Compte : seulement si la base est joignable et que l'élève n'est pas déjà connecté (toujours montrée en version d'essai)
  { titre: "Gardez votre progression", cible: null, compte: true,
    saute: () => typeof sb === "undefined" || !sb || (Boolean(me) && !ESSAI) || Boolean(accueilEnCours && accueilEnCours.beta),
    texte: "Avec un compte, vous retrouvez votre progression sur vos autres appareils. Pas de mot de passe : vous recevez un lien de connexion par courriel." },
  { cible: "#jour-carte",
    texte: "Chaque jour, Mufrad prépare votre séance : les mots à revoir, quelques nouveautés, puis une règle et un peu de lecture quand vous y serez. Rien à choisir. Ce que vous ratez revient vite, ce que vous savez revient de plus en plus tard." },
  { cible: ".top .stat.flame",
    texte: "La flamme compte vos jours de suite. Une séance dans la journée suffit pour la garder." },
  { cible: '.tabs a[href="#aller"]',
    texte: "Tout le reste est ici : le manuel leçon par leçon, le glossaire, la grammaire, la lecture, les textes et les voix. Un champ de recherche retrouve une leçon ou un mot précis." },
  // Le lien n'est à l'écran que tant que l'alphabet n'est pas vu : sinon l'étape est sautée (accueilAbsente)
  { cible: '[data-act="j-sait"]',
    texte: "Vous lisez déjà l'arabe ? Ce lien fait passer l'alphabet directement en révision, sans refaire les leçons." },
  { cible: '[data-act="j-go"]', fin: true,
    texte: () => LETTERS.some(l => !isSeen(l)) ? "On commence par l'alphabet. Touchez Commencer." : "Votre séance est prête. Touchez le bouton pour la lancer." },
];
// Unité de la leçon en cours (celle dont le lien « Je connais déjà » est montré)
const accueilUnite = () => { const l = nextLesson(), u = UNITS.find(x => x.lessons.some(([k]) => k === l)); return u ? u.n : 0; };

let accueilEnCours = null;   // accueil guidé ouvert : { i : étape affichée }, ou null
// Carte du compte : message sous le champ, lien déjà envoyé, champ déjà apparu (son animation ne se rejoue pas)
let accueilMsg = "", accueilEnvoye = false, accueilSurgi = false;
const accueilSaute = i => Boolean(ACCUEIL[i].saute && ACCUEIL[i].saute());
// Une étape n'est pas montrée si elle est sans objet, ou si l'élément qu'elle éclaire n'est pas à l'écran
const accueilAbsente = i => accueilSaute(i) || Boolean(ACCUEIL[i].cible && typeof document.querySelector === "function" && !accueilCible(i));

// Au tout premier lancement (aucune progression sur l'appareil, accueil jamais vu), sur le parcours, hors séance
// Une visite commencée puis interrompue (lien de connexion ouvert dans un nouvel onglet) reprend à l'étape atteinte.
// Qui a déjà une progression et n'a pas encore vu la version Beta reçoit la même visite, avec une première carte qui dit ce qui change.
function accueilSiPremier() {
  if (accueilEnCours || route() !== "accueil" || sess) return;
  const commence = Object.keys(S.cards).length > 0;
  if (commence ? S.betaVu : S.accueilVu) return;
  accueilOuvrir();
  if (commence) { accueilEnCours.beta = true; return; }
  const i = S.accueilEtape;
  if (Number.isInteger(i) && i > 0 && i < ACCUEIL.length) accueilEnCours.i = i;
}
// Garde l'étape atteinte (sans écrire si rien n'a changé)
function accueilNoter() {
  if (accueilEnCours && S.accueilEtape !== accueilEnCours.i) { S.accueilEtape = accueilEnCours.i; saveState(); }
}
// Ouvre l'accueil à sa première étape. L'unité de la leçon en cours est dépliée dans le parcours : sinon son rond
// et son lien « Je connais déjà » ne seraient pas à l'écran, et les dernières bulles n'auraient rien à montrer.
function accueilOuvrir() {
  accueilEnCours = { i: 0 }; accueilMsg = ""; accueilEnvoye = false; accueilSurgi = false;
  S.fold = S.fold || {}; S.fold[accueilUnite()] = false;
}
// Fin de l'accueil (dernière étape ou « Passer ») : noté comme vu, il ne revient plus de lui-même
function accueilFermer() {
  if (!accueilEnCours) return;
  accueilEnCours = null; S.accueilVu = true; S.betaVu = true; delete S.accueilEtape; saveState();
}

// L'élément éclairé de l'étape en cours, s'il est à l'écran (null pour la carte du milieu, ou s'il manque)
function accueilCible(i) {
  const c = accueilEnCours && ACCUEIL[i === undefined ? accueilEnCours.i : i].cible;
  if (!c || typeof document.querySelector !== "function") return null;
  return typeof c === "function" ? c() : document.querySelector(c);
}

// Contenu de la bulle (ou de la carte du milieu)
function accueilBulle() {
  const e = ACCUEIL[accueilEnCours.i], dernier = accueilEnCours.i === ACCUEIL.length - 1;
  // Les points ne comptent que les étapes montrées (la carte du compte disparaît pour un élève connecté),
  // plus l'étape affichée : connecté pendant la visite, on reste sur la carte du compte, qui annonce la connexion
  const montrees = ACCUEIL.map((_, k) => k).filter(k => k === accueilEnCours.i || !accueilSaute(k));
  const points = montrees.map(k => `<i class="${k === accueilEnCours.i ? "on" : ""}"></i>`).join("");
  const texte = typeof e.texte === "function" ? e.texte() : e.texte, titre = typeof e.titre === "function" ? e.titre() : e.titre;
  // Dernière étape sans bouton à éclairer (séance du jour déjà faite) : un bouton ferme la visite
  const sansCible = dernier && typeof document.querySelector === "function" && !accueilCible();
  // Carte du compte : tant que le lien n'est pas parti, « M'inscrire plus tard » tient lieu de « Suivant »
  const compte = e.compte ? accueilCompte() : "", suivant = !dernier && !(e.compte && !accueilEnvoye && !accueilConnecte());
  return `<p class="tag">${accueilEnCours.beta ? "Nouveautés" : "Découvrir Mufrad"}</p>${titre ? `<h2 id="ac-titre">${titre}</h2>` : ""}<p>${sansCible ? "Votre séance d'aujourd'hui est déjà faite. Vous retrouverez la suivante demain, sur cet écran." : texte}</p>${compte}
    <div class="ac-points" aria-label="Étape ${montrees.indexOf(accueilEnCours.i) + 1} sur ${montrees.length}">${points}</div>
    <div class="row between ac-nav"><button class="linkbtn" data-act="ac-passer">Passer</button>
      <span class="row">${accueilEnCours.i > 0 ? `<button class="btn small ghost" data-act="ac-precedent">Précédent</button>` : ""}
      ${suivant ? `<button class="btn small" data-act="ac-suivant">Suivant</button>` : sansCible ? `<button class="btn small" data-act="ac-passer">C'est parti</button>` : ""}</span></div>`;
}

// Connecté pour de bon (en version d'essai, la carte reste un formulaire à tester même connecté)
const accueilConnecte = () => typeof me !== "undefined" && Boolean(me) && !ESSAI;
// Champ de l'adresse, bouton d'envoi et, en petit, le lien pour continuer sans compte
function accueilCompte() {
  if (accueilConnecte()) return `<p class="ac-msg" role="status">Vous êtes connecté${me.email ? " avec " + esc(me.email) : ""}. Votre progression est gardée sur votre compte.</p>`;
  if (accueilEnvoye) return `<div class="ac-courrier" aria-hidden="true"><svg viewBox="0 0 64 48" width="72" height="54">
      <rect x="3" y="7" width="58" height="38" rx="6" fill="var(--surface)" stroke="var(--gold)" stroke-width="3"/>
      <path d="M5 11 L32 30 L59 11" fill="none" stroke="var(--gold)" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="56" cy="8" r="7" fill="var(--gold)"/></svg></div>
    <p class="ac-msg" role="status">Lien envoyé ! Ouvrez vos courriels sur cet appareil et touchez le lien pour vous connecter.</p>
    <p class="muted">Vous pouvez continuer la visite en attendant.</p>`;
  const msg = accueilMsg ? `<p class="ac-msg" role="status">${esc(accueilMsg)}</p>` : "";
  const champ = `<div class="ac-compte ${accueilSurgi ? "" : "surgit"}">
      <label for="ac-email" class="ac-label">Votre adresse électronique</label>
      <input type="email" id="ac-email" class="field" autocomplete="email" inputmode="email" placeholder="nom@exemple.org">
      <button class="btn" data-act="ac-inscrire">Recevoir mon lien</button>
      <p class="ac-cgu">En créant un compte, vous acceptez les <a href="confidentialite.html">conditions d'utilisation</a>.</p></div>`;
  accueilSurgi = true;
  // Version d'essai : montrer l'écran « lien envoyé » sans envoyer de courriel
  const essai = ESSAI ? `<p class="ac-essai">Essai${me ? " : vous êtes déjà connecté, la carte reste là pour être testée" : ""}.
      <button class="linkbtn" data-act="ac-simuler">Simuler l'envoi</button></p>` : "";
  return champ + msg + `<button class="linkbtn ac-plus-tard" data-act="ac-suivant">M'inscrire plus tard</button>` + essai;
}

// Envoi du lien depuis la carte du compte (même connexion que dans les Réglages : signIn, js/app.js)
async function accueilInscrire() {
  const f = document.getElementById("ac-email"), v = String((f && f.value) || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { accueilMsg = "Écrivez une adresse complète, par exemple nom@exemple.org."; accueilPlacer(); return; }
  accueilMsg = "Envoi en cours…"; accueilPlacer();
  await signIn(v);
  accueilEnvoye = /^Lien envoyé/.test(sbMsg); accueilMsg = sbMsg; accueilPlacer();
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
  // Bulle : centrée sur la cible sans sortir de l'écran ; d'abord dessous, la hauteur est réglée une fois dessinée (plus bas)
  const W = window.innerWidth, H = window.innerHeight, larg = Math.min(360, W - 24);
  const pos = r ? `left:${Math.max(12, Math.min(W - larg - 12, r.left + r.width / 2 - larg / 2))}px;top:${r.bottom + m + 12}px` : "";
  // Rien n'a bougé (défilement, clavier du téléphone qui s'ouvre sur la carte du milieu) : on ne redessine pas,
  // sinon l'adresse en cours de frappe et le curseur seraient perdus
  const sig = [accueilEnCours.i, accueilMsg, accueilEnvoye, typeof me !== "undefined" && Boolean(me), W, r ? [r.left, r.top, r.width, r.height, H].map(Math.round).join(",") : ""].join("|");
  if (calque.dataset.sig === sig && calque.firstChild) return;
  calque.dataset.sig = sig;
  const champ = document.getElementById("ac-email"), tape = champ ? champ.value : "", focus = champ && document.activeElement === champ;
  calque.innerHTML = `<div class="ac-fond ${r ? "" : "plein"}" data-act="ac-fond"></div>${spot}
    <div class="ac-bulle ${r ? "" : "milieu"}" role="dialog" aria-modal="true" ${ACCUEIL[accueilEnCours.i].titre ? 'aria-labelledby="ac-titre"' : 'aria-label="Accueil"'} style="width:${larg}px;${pos}">${accueilBulle()}</div>`;
  const nouveau = document.getElementById("ac-email");
  if (nouveau && tape) nouveau.value = tape;
  if (nouveau && focus) nouveau.focus();
  // Hauteur réelle de la bulle : dessous si elle y tient, sinon au-dessus, sinon collée en bas de l'écran
  // par-dessus la cible (cible très haute, comme la carte du haut une fois connecté)
  const bulle = calque.querySelector(".ac-bulle");
  if (r && bulle) {
    const h = bulle.offsetHeight, bas = r.bottom + m + 12, haut = r.top - m - 12;
    if (bas + h > H - 12) {
      bulle.style.top = "";
      bulle.style.bottom = (haut - h >= 12 ? H - haut : 12) + "px";
    }
  }
}

// Amène la cible de l'étape à l'écran (le lien « Je connais déjà » peut être plus bas dans le parcours), puis replace le calque
function accueilMontrer() {
  const c = accueilCible();
  // Cible plus haute que la moitié de l'écran : en haut, pour laisser la place à la bulle dessous
  if (c && c.scrollIntoView) c.scrollIntoView({ block: c.getBoundingClientRect().height > window.innerHeight / 2 ? "start" : "center" });
  accueilPlacer();
}

// Appuis sur le calque. ac-fond : un appui dans le spot de la dernière étape vaut un appui sur le premier rond.
function accueilClick(act, el, e) {
  if (act === "ac-suivant" && accueilEnCours) {
    accueilEnCours.i = Math.min(accueilEnCours.i + 1, ACCUEIL.length - 1);
    // Étape sans objet (compte déjà ouvert) ou élément absent de l'écran (ex. « Je connais déjà » quand toute l'unité est vue) :
    // on passe à la suivante
    while (accueilEnCours.i < ACCUEIL.length - 1 && accueilAbsente(accueilEnCours.i)) accueilEnCours.i++;
    accueilNoter(); render(); accueilMontrer(); return;
  }
  if (act === "ac-precedent" && accueilEnCours && accueilEnCours.i > 0) {
    accueilEnCours.i--;
    // Même règle qu'en avançant
    while (accueilEnCours.i > 0 && accueilAbsente(accueilEnCours.i)) accueilEnCours.i--;
    accueilNoter(); render(); accueilMontrer(); return;
  }
  if (act === "ac-inscrire") { accueilInscrire(); return; }
  if (act === "ac-simuler" && ESSAI) { accueilEnvoye = true; accueilMsg = ""; accueilPlacer(); return; }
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
  document.addEventListener("keydown", ev => {
    if (accueilEnCours && ev.key === "Escape") { accueilFermer(); render(); }
    // Entrée dans le champ de l'adresse : envoie le lien
    else if (accueilEnCours && ev.key === "Enter" && ev.target && ev.target.id === "ac-email") { ev.preventDefault(); accueilInscrire(); }
  });
}
