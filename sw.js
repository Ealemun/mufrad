// Service worker de Mufrad : permet d'ouvrir l'application sans réseau et de l'installer sur l'écran d'accueil.
// Stratégie « réseau d'abord, mais pas trop longtemps » : en ligne, on sert la dernière version et on en garde une copie ;
// sans réseau, on sert la copie tout de suite ; si le réseau ne répond pas dans les ATTENTE millisecondes
// (connexion très faible, Wi-Fi sans Internet), on sert aussi la copie, et la réponse du réseau, si elle finit par
// arriver, met la copie à jour pour la fois suivante.
// Une version d'essai (…/essai/<branche>/) a son propre service worker et sa propre copie hors ligne :
// le nom de la copie porte celui de la branche, pour que les versions ne s'effacent pas l'une l'autre.
const ESSAI = (self.location.pathname.match(/\/essai\/([^/]+)\//) || [])[1] || "";
const PREFIXE = "mufrad-" + (ESSAI ? "essai-" + ESSAI + "-" : "") + "v";
const CACHE = PREFIXE + "209";
const ATTENTE = 3000;
// Tout ce que charge index.html, pour que l'application s'ouvre hors ligne dès la première visite
// (le test vérifie que rien n'y manque).
const BASE = ["./", "index.html", "manifest.webmanifest",
  "css/app.css", "css/grammaire.css", "css/lecture.css", "css/seance.css", "css/makharij.css", "css/tableau.css",
  "css/polices/amiri-quran.woff2", "css/polices/mufrad-livre.woff2", "css/polices/mufrad-lettres.woff2", "css/polices/mufrad-petits.woff2", "css/polices/mufrad-alif.woff2", "css/polices/amiri.woff2",
  "css/polices/fredoka-latin.woff2", "css/polices/fredoka-latin-ext.woff2", "css/polices/scheherazade-arabe.woff2", "css/polices/scheherazade-latin.woff2", "css/polices/scheherazade-latin-ext.woff2",
  "css/polices/scheherazade-gras-arabe.woff2", "css/polices/scheherazade-gras-latin.woff2", "css/polices/scheherazade-gras-latin-ext.woff2",
  "icons/favicon-32.png", "icons/favicon.svg", "icons/icone-apple-180.png", "icons/icone-192.png", "icons/icone-512.png",
  "js/contenu.js", "js/unites/unite-01.js", "js/unites/unite-02.js", "js/unites/unite-03.js", "js/unites/unite-04.js",
  "js/unites/unite-05.js", "js/unites/unite-06.js", "js/unites/unite-07.js", "js/unites/unite-08.js",
  "js/assemblage.js", "js/lexique.js", "js/suites.js", "js/app.js", "js/clavier.js", "js/accueil.js", "js/textes.js", "js/seance.js", "js/statistiques.js", "js/makharij.js",
  "js/grammaire.js", "js/grammaire/glossaire.js", "js/grammaire/nazm.js", "js/grammaire/sources.js", "js/grammaire/natures.js",
  "js/grammaire/chapitre-01.js", "js/grammaire/sarf-01.js", "js/grammaire/sarf-02.js", "js/grammaire/sarf-03.js", "js/grammaire/sarf-04.js",
  "js/lecture.js", "js/lecture/livre.js", "js/lecture/graphies.js", "js/lecture/planche-01.js", "js/lecture/planche-02.js", "js/lecture/regles.js", "js/lecture/correction.js", "js/lecture/pas.js",
  "js/tableau-lettres.js", "js/tableau.js"];
// Bibliothèque de la base de données, chargée depuis un autre site. Son adresse porte son numéro de version,
// elle ne change donc jamais : on la sert depuis la copie sans attendre le réseau, pour que la page ne reste pas bloquée.
const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";

self.addEventListener("install", e => {
  // Copie des fichiers un par un : un fichier qui échoue ne fait pas perdre les autres
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([
    ...BASE.map(u => c.add(new Request(u, { cache: "no-cache" })).catch(() => {})),
    c.add(new Request(LIB, { mode: "cors" })).catch(() => {})
  ])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  // Avant d'effacer les copies précédentes (de cette version-ci seulement : principale, ou cette branche d'essai),
  // on reprend ce qui manquerait à la nouvelle, pour ne jamais perdre l'ouverture hors ligne lors d'une mise à jour
  // faite avec un réseau faible.
  e.waitUntil((async () => {
    const neuve = await caches.open(CACHE);
    const vieilles = (await caches.keys()).filter(k => k !== CACHE && k.startsWith(PREFIXE) && /^\d+$/.test(k.slice(PREFIXE.length)));
    for (const k of vieilles) {
      const vieille = await caches.open(k);
      for (const req of await vieille.keys()) {
        if (!(await neuve.match(req))) { const r = await vieille.match(req); if (r) await neuve.put(req, r); }
      }
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (req.url === LIB) {
    e.respondWith(caches.open(CACHE).then(c => c.match(LIB).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(LIB, res.clone());
      return res;
    }))));
    return;
  }
  // On ne s'occupe que de nos propres fichiers ; le reste (base de données, sons des voix) passe sans nous
  if (new URL(req.url).origin !== self.location.origin) return;
  const page = req.mode === "navigate";
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    // « no-cache » : le navigateur redemande toujours au serveur si le fichier a changé, pour que les mises à jour arrivent tout de suite
    const reseau = fetch(req.url, { cache: "no-cache" }).then(res => {
      // Adresse d'une page écrite sans sa barre finale (…/essai/ma-branche) : le serveur redirige, et le navigateur
      // refuse qu'on lui rende une réponse déjà redirigée pour une page. On lui demande donc d'aller à la bonne adresse.
      if (res.redirected && page) return Response.redirect(res.url, 302);
      if (res.ok) { const copie = res.clone(); c.put(req, copie); }
      return res;
    });
    // La copie de ce fichier ; pour une page sans copie, celle de l'application
    const copie = () => c.match(req, { ignoreSearch: true }).then(hit => hit || (page ? c.match("index.html") : null));
    const jamais = new Promise(() => {});
    return Promise.race([
      reseau.catch(() => jamais),                                                   // le réseau répond : sa réponse
      reseau.then(() => jamais, () => copie().then(x => x || Response.error())),     // le réseau échoue (hors ligne) : la copie tout de suite
      new Promise(t => setTimeout(t, ATTENTE)).then(copie).then(x => x || jamais)   // le réseau tarde : la copie, s'il y en a une
    ]);
  })());
});
