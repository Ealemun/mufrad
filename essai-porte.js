// Porte des versions d'essai (…/essai/<branche>/) : réservées aux contributeurs et administrateurs.
// Ce fichier n'est pas chargé par l'application : .github/workflows/site.yml le publie en essai/porte.js et l'ajoute
// en tête de chaque page d'essai, toutes branches comprises, même celles qui ne le connaissent pas.
// - Par défaut, la page reste cachée tant qu'on n'a pas vérifié dans la base que la personne connectée en a le droit.
// - Une fois admis, un bouton « Voir déconnecté » montre la page comme à un visiteur sans compte : la connexion est
//   seulement masquée dans cet onglet, jamais effacée (l'application principale reste connectée).
// - Passe d'équipe pour les agents (Claude, Hermes) qui travaillent sans compte : ouvrir une fois une page d'essai
//   avec ?equipe=1 dans l'adresse pose une marque dans ce navigateur, qui ouvre ensuite toutes les versions d'essai ;
//   ?equipe=0 la retire. Le dépôt étant public, cette marque n'a rien de secret : c'est une commodité.
// Limite : c'est une porte d'affichage. Les fichiers restent lisibles à leur adresse, comme le code du dépôt public ;
// les écritures dans la base, elles, sont déjà refusées par les versions d'essai (lectureSeule dans js/app.js).
(function () {
  "use strict";
  var SB_URL = "https://zhbomrkicxhifbnimvat.supabase.co";
  var SB_KEY = "sb_publishable_9_sMwX5_kGMS0OuyRbK7HQ_SVGUWisj";
  // Clé où la bibliothèque de la base garde la connexion dans ce navigateur (partagée avec l'application principale)
  var CLE_SESSION = "sb-zhbomrkicxhifbnimvat-auth-token";
  var CLE_VISITEUR = "mufrad-essai-visiteur";   // dans sessionStorage : propre à cet onglet
  var NIVEAUX = ["contributeur", "administrateur"];
  var CLE_EQUIPE = "mufrad-essai-equipe";      // dans localStorage : passe d'équipe de ce navigateur
  var racine = location.pathname.replace(/\/essai\/.*$/, "/");   // adresse de l'application principale

  var lire = Storage.prototype.getItem;
  var visiteur = false;
  try { visiteur = sessionStorage.getItem(CLE_VISITEUR) === "1"; } catch (e) {}

  // Mode visiteur : l'application de cette page ne voit pas la connexion et ne peut ni la remplacer ni l'effacer
  if (visiteur) {
    var ecrire = Storage.prototype.setItem, effacer = Storage.prototype.removeItem;
    var cachee = function (s, k) { return s === window.localStorage && k === CLE_SESSION; };
    Storage.prototype.getItem = function (k) { return cachee(this, k) ? null : lire.call(this, k); };
    Storage.prototype.setItem = function (k, v) { if (!cachee(this, k)) ecrire.call(this, k, v); };
    Storage.prototype.removeItem = function (k) { if (!cachee(this, k)) effacer.call(this, k); };
  }

  // Page cachée jusqu'à la décision
  var style = document.createElement("style");
  style.textContent =
    "html.essai-ferme body > *:not(#essai-porte) { display: none !important; }" +
    "#essai-porte { font-family: system-ui, sans-serif; max-width: 30em; margin: 18vh auto 0; padding: 0 20px; line-height: 1.6; text-align: center; color: #e8e6df; }" +
    "#essai-porte h1 { font-size: 21px; margin: 0 0 10px; }" +
    "#essai-porte a { display: inline-block; margin-top: 14px; padding: 10px 18px; border-radius: 12px; background: #f0c24b; color: #141d45; font-weight: 600; text-decoration: none; }" +
    "html.essai-ferme { background: #0b1230; }" +
    "#essai-bascule { position: fixed; left: 8px; bottom: calc(76px + env(safe-area-inset-bottom)); z-index: 99999; font: 12px system-ui, sans-serif; padding: 6px 10px; border-radius: 999px; border: 1px dashed #8a90b0; background: rgba(11,18,48,.88); color: #e8e6df; cursor: pointer; }";
  document.documentElement.appendChild(style);
  document.documentElement.classList.add("essai-ferme");

  var quandPret = function (f) { if (document.body) f(); else document.addEventListener("DOMContentLoaded", f); };

  function fermer(texte) {
    quandPret(function () {
      if (document.getElementById("essai-porte")) return;
      var d = document.createElement("div");
      d.id = "essai-porte";
      d.innerHTML = "<h1>Version d'essai réservée à l'équipe</h1><p>" + texte + "</p><a href=\"" + racine + "\">Ouvrir l'application</a>";
      document.body.insertBefore(d, document.body.firstChild);
    });
  }

  function ouvrir() {
    document.documentElement.classList.remove("essai-ferme");
    quandPret(function () {
      var b = document.createElement("button");
      b.id = "essai-bascule";
      b.type = "button";
      b.textContent = visiteur ? "Revenir connecté" : "Voir déconnecté";
      b.title = visiteur ? "Retrouver votre compte sur cette page" : "Voir cette page comme un visiteur sans compte (votre connexion est gardée)";
      b.addEventListener("click", function () {
        try { if (visiteur) sessionStorage.removeItem(CLE_VISITEUR); else sessionStorage.setItem(CLE_VISITEUR, "1"); } catch (e) {}
        location.reload();
      });
      document.body.appendChild(b);
    });
  }

  // Connexion gardée par la bibliothèque de la base (lue directement, même en mode visiteur)
  function session() {
    try { var s = JSON.parse(lire.call(window.localStorage, CLE_SESSION) || "null"); return s && s.access_token && s.user ? s : null; }
    catch (e) { return null; }
  }

  // Une connexion expirée est renouvelée par l'application elle-même, qui tourne sous la porte : on lui laisse
  // quelques secondes avant de conclure (la porte ne renouvelle rien, pour ne jamais gêner l'application principale)
  var essais = 0;
  function verifier() {
    var s = session();
    if (!s) { fermer("Connectez-vous sur l'application avec un compte contributeur, puis revenez sur cette page."); return; }
    if (s.expires_at && s.expires_at * 1000 < Date.now() + 5000) {
      if (++essais <= 10) { setTimeout(verifier, 1000); return; }
      fermer("Votre connexion a expiré : ouvrez l'application une fois pour la renouveler, puis revenez ici.");
      return;
    }
    fetch(SB_URL + "/rest/v1/profils?select=niveau&id=eq." + encodeURIComponent(s.user.id), {
      headers: { apikey: SB_KEY, Authorization: "Bearer " + s.access_token }
    }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rangs) {
      var niveau = rangs && rangs[0] && rangs[0].niveau;
      if (NIVEAUX.indexOf(niveau) >= 0) ouvrir();
      else fermer("Votre compte n'a pas accès aux versions d'essai. Elles sont réservées aux contributeurs.");
    }).catch(function () {
      fermer("Impossible de vérifier votre compte pour le moment (pas de réseau ?). Réessayez dans un instant.");
    });
  }
  // Passe d'équipe : posée ou retirée par l'adresse, puis gardée dans ce navigateur
  var equipe = false;
  try {
    var demande = new URLSearchParams(location.search).get("equipe");
    if (demande === "1") localStorage.setItem(CLE_EQUIPE, "1");
    if (demande === "0") localStorage.removeItem(CLE_EQUIPE);
    equipe = lire.call(window.localStorage, CLE_EQUIPE) === "1";
  } catch (e) {}
  if (equipe) ouvrir(); else verifier();
})();
