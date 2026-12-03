"use strict";
/* Mufrad — « Lire l'arabe » : les signes de lecture, pour un vrai débutant qui vient d'apprendre l'alphabet
   (voyelles brèves, sukūn, voyelles longues, tanwīn, shadda, hamza, article…).
   Les leçons ont exactement le format de celles de la grammaire (voir l'en-tête de js/grammaire/chapitre-01.js)
   et passent par le même moteur : des pages de cours, puis des questions. Trois différences :
   - elles se lancent depuis le parcours, sous l'alphabet, et s'affichent dans l'onglet Parcours ;
   - leurs questions ne vont pas dans la révision de grammaire : elles servent à vérifier qu'on sait lire ;
   - une leçon faite est notée dans S.lu, et « Je sais déjà lire » les note toutes d'un coup, pour qui sait déjà lire.
   Un identifiant de leçon ou de question ne change jamais et n'est jamais réutilisé. Contenu à relire par un enseignant. */
const LECTURE = [];          // leçons, inscrites dans l'ordre par js/lecture/lecon-NN.js
let luDemande = false;       // vrai pendant la confirmation de « Je sais déjà lire »
const luFaite = l => Boolean(S.lu && S.lu[l.id]);
const estLecture = id => LECTURE.some(l => l.id === id);

// Bloc du parcours, juste sous l'alphabet : la liste des leçons de lecture et le moyen de tout passer
function lectureParcours() {
  if (!LECTURE.length) return "";
  gSeen = {};
  const faites = LECTURE.filter(luFaite).length, suivante = LECTURE.find(l => !luFaite(l));
  const cartes = LECTURE.map(l => `<button class="glesson ${luFaite(l) ? "done" : ""}" data-act="g-lire" data-id="${l.id}"><span><b>${gText(l.titre, true)}</b><small>${gText(l.resume, true)}</small></span>
      <span class="pill ${luFaite(l) ? "known" : suivante === l ? "learn" : ""}">${luFaite(l) ? "faite" : suivante === l ? "à faire" : "à venir"}</span></button>`).join("");
  // Passer toute la partie d'un coup, avec une confirmation pour éviter le geste involontaire
  const passer = !suivante ? "" : luDemande
    ? `<div class="row center"><button class="btn small" data-act="g-lu-oui">Oui, je sais déjà lire</button><button class="btn small ghost" data-act="g-lu-non">Annuler</button></div>`
    : `<button class="linkbtn" data-act="g-lu">Je sais déjà lire : passer cette partie</button>`;
  return `<section class="panel lecture"><h3>Lire l'arabe · ${faites} / ${LECTURE.length}</h3>
      <p class="muted">Après les lettres, les petits signes qui permettent de lire un mot sans hésiter. Chaque leçon se refait quand on veut.</p>
      ${planchesParcours()}${cartes}${passer}<p class="muted">Contenu à relire par un enseignant.</p></section>`;
}
// « Je sais déjà lire » : toutes les leçons sont notées faites, leurs termes tenus pour connus
function lectureToutLu() {
  S.lu = S.lu || {}; S.connus = S.connus || {};
  LECTURE.forEach(l => { S.lu[l.id] = true; (l.termes || []).forEach(id => { S.connus[id] = true; }); });
  saveState();
}

/* --- Planches de lecture (#planche) : la manière des méthodes classiques, comme al-Qāʿida an-Nūrāniyya.
   Pas de cours à lire : un tableau de syllabes. On touche une case, on entend la voix enregistrée, on répète.
   Sous le tableau, on peut s'enregistrer et se réécouter à côté du modèle (rien n'est gardé ni envoyé : l'essai reste en mémoire).
   Chaque syllabe est un élément à part entière pour les voix (identifiant « sy-<lettre>-<signe> », par exemple sy-l2-a) :
   elle s'enregistre et se partage comme un mot, par l'enregistrement guidé. Elle n'entre ni dans la révision ni dans le glossaire.
   Une syllabe sans enregistrement reste muette : la voix de l'appareil lit mal une syllabe isolée, et une planche de lecture
   ne doit jamais faire entendre un son faux. */
const PLANCHES = [];
const SIGNES = { a: ["َ", "fatḥa"], i: ["ِ", "kasra"], u: ["ُ", "ḍamma"] };
const HAMZA = { a: "أَ", i: "إِ", u: "أُ" };   // l'alif porte la hamza, comme sur la première ligne du livre
let pl = null;   // planche ouverte : { id, choisi : syllabe touchée, moi : { syllabe -> mon essai }, rec : enregistrement en cours }
// Les syllabes d'une planche, dans l'ordre de lecture
// Deux formes de planche : la lettre porte la voyelle (بَ, identifiants « sy-… »), ou bien, avec forme : "sakin",
// la lettre porte un sukūn après une hamza vocalisée (أَبْ, identifiants « sk-… »).
const plId = (p, l, s) => (p.forme === "sakin" ? "sk-" : "sy-") + l.id + "-" + s;
function plSyllabes(p) {
  return p.lettres.flatMap(c => { const l = LETTERS.find(x => x.ar === c); return p.signes.map(s => plId(p, l, s)); });
}
// Inscrit les syllabes parmi les éléments connus des voix (BY_ID), sans les ajouter aux éléments à apprendre (ITEMS)
function planchesInscrire() {
  PLANCHES.forEach(p => p.lettres.forEach(c => {
    const l = LETTERS.find(x => x.ar === c);
    p.signes.forEach(s => {
      const id = plId(p, l, s), sakin = p.forme === "sakin";
      if (!BY_ID[id]) BY_ID[id] = { id, type: "syllabe", planche: p.id,
        ar: sakin ? HAMZA[s] + c + "ْ" : c === "ا" ? HAMZA[s] : c + SIGNES[s][0],
        fr: l.name + (sakin ? " · sukūn après " : " · ") + SIGNES[s][1] };
    });
  }));
}
const plVues = p => plSyllabes(p).filter(id => S.plVu && S.plVu[id]).length;
// Cartes des planches dans le bloc « Lire l'arabe » du parcours
function planchesParcours() {
  return PLANCHES.map(p => { const n = plSyllabes(p).length, v = plVues(p);
    return `<button class="glesson ${v >= n ? "done" : ""}" data-act="g-pl-open" data-id="${p.id}"><span><b>${AR(p.ar)}</b><small>${esc(p.fr)}</small></span>
      <span class="pill ${v >= n ? "known" : v ? "learn" : ""}">${v} / ${n}</span></button>`; }).join("");
}
function viewPlanche() {
  const p = pl && PLANCHES.find(x => x.id === pl.id);
  if (!p) return `<p><a class="btn" href="#accueil">Retour au parcours</a></p>`;
  const ids = plSyllabes(p), sansVoix = ids.filter(id => !voicesFor(id).length), miennes = ids.filter(id => CLIPS[id]);
  const cases = ids.map(id => `<button class="pl-case ${pl.choisi === id ? "on" : ""} ${AUDIO[id] ? "" : "muette"}" data-act="g-pl-case" data-id="${id}" aria-label="${esc(BY_ID[id].fr)}">${AR(BY_ID[id].ar)}</button>`).join("");
  const id = pl.choisi, enCours = pl.rec && pl.rec.id === id;
  // Le pied : la syllabe touchée en grand, le modèle, puis mon essai
  const pied = !id ? `<p class="muted">Touchez une syllabe pour l'entendre, puis répétez-la.</p>`
    : `<div class="pl-pied"><span class="pl-grand">${AR(BY_ID[id].ar)}</span>
        <button class="btn small ghost" data-act="g-pl-modele" ${AUDIO[id] ? "" : "disabled"} aria-label="Écouter le modèle">${ICON_SPEAK} Modèle</button>
        ${canRecord() ? `<button class="btn small ${enCours ? "bad" : ""}" data-act="g-pl-rec" aria-label="${enCours ? "Arrêter" : "M'enregistrer"}">${enCours ? "■ Arrêter" : ICON_MIC + " À moi"}</button>` : ""}
        ${pl.moi[id] && !enCours ? `<button class="btn small ghost" data-act="g-pl-moi" aria-label="Réécouter mon essai">${ICON_SPEAK} Ma voix</button>` : ""}</div>
       ${AUDIO[id] ? "" : `<p class="muted">Cette syllabe n'a pas encore de voix.</p>`}
       ${CLIPS[id] && !enCours ? `<div class="pl-mienne"><span class="muted">Le modèle est ma voix</span>
          <button class="btn small ghost" data-act="g-pl-refaire" aria-label="Refaire mon enregistrement">↺ Refaire</button>
          <button class="btn small ghost" data-act="g-pl-suppr" aria-label="Supprimer mon enregistrement">Supprimer</button></div>` : ""}`;
  return `<div class="row between"><h2>${AR(p.ar)}</h2><a class="btn small ghost" href="#accueil">‹ Parcours</a></div>
    <p class="muted">${esc(p.fr)} · ${plVues(p)} / ${ids.length} écoutées</p>
    <div class="pl-grille ${p.forme || ""}" dir="rtl">${cases}</div>
    <div class="pl-bas">${pied}${pl.msg ? `<p role="status"><b>${esc(pl.msg)}</b></p>` : ""}</div>
    <div class="pl-actions">
    ${sansVoix.length && canRecord() ? `<button class="btn small ghost" data-act="g-pl-guide">${ICON_MIC} Enregistrer les syllabes · ${sansVoix.length}</button>` : ""}
    ${miennes.length ? `<button class="btn small ghost" data-act="g-pl-export">Télécharger mes enregistrements · ${miennes.length}</button>` : ""}
    </div>
    <p class="muted">${esc(p.source || "")}</p>`;
}
// S'enregistrer sur la syllabe choisie : un appui démarre, le suivant arrête. L'essai reste en mémoire, il n'est ni gardé ni envoyé.
async function plEnregistrer() {
  if (pl.rec) { pl.rec.recorder.stop(); return; }
  const id = pl.choisi;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream), morceaux = [];
    recorder.ondataavailable = e => morceaux.push(e.data);
    recorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop());   // on libère le micro
      if (pl) { pl.moi[id] = URL.createObjectURL(new Blob(morceaux, { type: recorder.mimeType || "audio/webm" })); pl.rec = null; }
      render();
    };
    pl.rec = { id, recorder }; pl.msg = ""; recorder.start(); render();
  } catch (e) { pl.rec = null; pl.msg = "Micro refusé ou indisponible."; render(); }
}
// --- Téléchargement de mes enregistrements d'une planche : une archive .zip fabriquée ici, sans bibliothèque.
// Elle sert à essayer des modèles de reconnaissance sur de vraies voix. Les fichiers ne sont pas compressés (ils le sont déjà).
// Somme de contrôle exigée par le format zip
function plCrc(o) {
  let c = ~0;
  for (let i = 0; i < o.length; i++) { c ^= o[i]; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); }
  return ~c >>> 0;
}
// fichiers : [{ nom, octets (Uint8Array) }] → Blob d'une archive zip
function plZip(fichiers) {
  const enc = new TextEncoder(), morceaux = [], centre = [];
  let pos = 0;
  const entete = (sig, taille) => { const v = new DataView(new ArrayBuffer(taille)); v.setUint32(0, sig, true); return v; };
  fichiers.forEach(f => {
    const nom = enc.encode(f.nom), crc = plCrc(f.octets), n = f.octets.length;
    // En-tête placé devant le fichier (0x0800 : nom en UTF-8)
    const l = entete(0x04034b50, 30);
    l.setUint16(4, 20, true); l.setUint16(6, 0x0800, true); l.setUint32(14, crc, true); l.setUint32(18, n, true); l.setUint32(22, n, true); l.setUint16(26, nom.length, true);
    // La même description, reprise dans le sommaire en fin d'archive
    const c = entete(0x02014b50, 46);
    c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint32(16, crc, true); c.setUint32(20, n, true); c.setUint32(24, n, true); c.setUint16(28, nom.length, true); c.setUint32(42, pos, true);
    morceaux.push(l, nom, f.octets); centre.push(c, nom);
    pos += 30 + nom.length + n;
  });
  const tailleCentre = centre.reduce((t, x) => t + x.byteLength, 0), fin = entete(0x06054b50, 22);
  fin.setUint16(8, fichiers.length, true); fin.setUint16(10, fichiers.length, true); fin.setUint32(12, tailleCentre, true); fin.setUint32(16, pos, true);
  return new Blob([...morceaux, ...centre, fin], { type: "application/zip" });
}
// Rassemble mes enregistrements de la planche (ceux déposés sur cet appareil) et une liste qui dit ce que chacun contient
async function plExporter(p) {
  const ids = plSyllabes(p).filter(id => CLIPS[id]), fichiers = [], lignes = ["fichier;identifiant;syllabe;description;origine;debut;fin"];
  const ext = b => EXT[(b.type || "audio/webm").split(";")[0]] || "webm";
  for (const id of ids) {
    const c = CLIPS[id], b = c.cut, nom = id + "." + ext(b);
    fichiers.push({ nom, octets: new Uint8Array(await b.arrayBuffer()) });
    // L'enregistrement d'origine (avant rognage et conversion) part aussi, dans origine/ : c'est lui qui permet de vérifier
    // qu'aucune étape de l'application n'abîme le son, et de refaire le passage gardé (debut et fin, en secondes).
    let origine = "";
    if (c.orig && c.orig !== b) { origine = "origine/" + id + "." + ext(c.orig); fichiers.push({ nom: origine, octets: new Uint8Array(await c.orig.arrayBuffer()) }); }
    lignes.push([nom, id, BY_ID[id].ar, BY_ID[id].fr, origine, c.a != null ? c.a : "", c.b != null ? c.b : ""].join(";"));
  }
  fichiers.push({ nom: "liste.csv", octets: new TextEncoder().encode("\ufeff" + lignes.join("\n") + "\n") });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(plZip(fichiers)); a.download = "mufrad-" + p.id + "-voix.zip";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const plJouer = url => { try { new Audio(url).play().catch(() => {}); } catch (e) {} };
// Gestes de la planche (appelés par gramClick, js/grammaire.js)
function plClick(act, el) {
  switch (act) {
    case "g-pl-open": pl = { id: el.dataset.id, choisi: null, moi: {}, rec: null, msg: "" }; location.hash = "#planche"; break;
    case "g-pl-case":
      if (pl.rec) break;                              // pas de changement de case pendant qu'on s'enregistre
      pl.choisi = el.dataset.id; pl.msg = "";
      if (AUDIO[pl.choisi]) { speak(pl.choisi, "planche"); S.plVu = S.plVu || {}; S.plVu[pl.choisi] = 1; saveState(); }
      break;
    case "g-pl-modele": if (AUDIO[pl.choisi]) speak(pl.choisi, "planche"); break;
    case "g-pl-rec": plEnregistrer(); return false;   // l'écran est redessiné quand le micro a répondu
    case "g-pl-moi": plJouer(pl.moi[pl.choisi]); break;
    // Mon enregistrement de la syllabe choisie : le refaire (écran guidé, sur cette seule syllabe) ou l'enlever de l'appareil
    case "g-pl-refaire": startGuide([pl.choisi], "#planche"); return false;
    case "g-pl-suppr": deleteClip(pl.choisi); break;
    case "g-pl-export": plExporter(PLANCHES.find(x => x.id === pl.id)); return false;
    case "g-pl-guide": { const p = PLANCHES.find(x => x.id === pl.id); startGuide(plSyllabes(p).filter(id => !voicesFor(id).length), "#planche"); return false; }
  }
  return true;
}
