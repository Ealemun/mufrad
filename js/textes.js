// Textes (#texte) : lire un court texte fait de mots déjà appris, puis s'exercer dessus.
//   1. lire : chaque mot se touche pour revoir son sens ; la traduction d'une ligne ne s'affiche qu'à la demande ;
//   2. questions : du vocabulaire du texte, de la compréhension, et des questions de règle sur les mots du texte.
//      Une question de règle n'est posée que si la leçon de grammaire qu'elle suppose a été étudiée (champ « lecon ») ;
//   3. bilan.
// Un texte entre dans la séance du jour quand presque tous ses mots sont vus (SEUIL_TEXTE), puis revient en révision.
// Un texte n'est fait que de mots du cours, écrits comme dans le cours : chaque segment renvoie à un mot (son identifiant),
// l'arabe affiché est celui du mot. Pas de son : aucune voix n'a été enregistrée pour ces phrases, et la voix de l'appareil
// ne doit pas les lire. « relu : false » : texte d'essai, à faire relire avant d'être proposé à tout le monde.
// Les réponses données ici ne changent pas encore le calendrier de révision des mots.
// Les boutons portent des actions « tx-… », traitées ici par texteClick (appelé par js/seance.js).

const SEUIL_TEXTE = 0.95;      // part des mots du texte à avoir vus pour qu'il entre dans la séance du jour
const RELIRE_APRES = 7;        // jours avant qu'un texte lu revienne en révision

// Une ligne : qui parle, ses mots (identifiants, ou ponctuation entre guillemets simples), sa traduction
const TEXTES = [
  { id: "tx-01", titre: "Une rencontre", niveau: "Débutant", relu: false,
    lignes: [
      { qui: "أ", mots: ["w01"], fr: "Que la paix soit sur vous." },
      { qui: "ب", mots: ["w02"], fr: "Et sur vous la paix." },
      { qui: "أ", mots: ["w06"], fr: "Comment vas-tu ?" },
      { qui: "ب", mots: ["w08", "،", "w09"], fr: "Bien, louange à Allah." },
      { qui: "أ", mots: ["w15"], fr: "D'où es-tu ?" },
      { qui: "ب", mots: ["w12", "w13", "w24"], fr: "Je suis d'Égypte." },
      { qui: "أ", mots: ["w16", "w10", "w25", "؟"], fr: "Est-ce que tu es égyptien ?" },
      { qui: "ب", mots: ["w17", "،", "w12", "w25"], fr: "Oui, je suis égyptien." },
      { qui: "أ", mots: ["w19"], fr: "Bienvenue." },
      { qui: "ب", mots: ["w39"], fr: "Au revoir." },
    ],
    comprendre: [
      { q: "D'où vient la personne qui répond ?", choix: ["D'Égypte", "De Syrie", "De Turquie"], bon: 0 },
      { q: "Comment va-t-elle ?", choix: ["Elle va bien", "Elle est fatiguée", "Le texte ne le dit pas"], bon: 0 },
    ],
    regles: [
      { lecon: "g1a", q: "Dans [[أَنا مِنْ مِصْر]], quelle est la nature de [[مِنْ]] ?", nature: "harf" },
      { lecon: "g1a", q: "Dans [[هَلْ أَنْتَ مِصْرِيّ؟]], quelle est la nature de [[هَلْ]] ?", nature: "harf" },
    ] },
];

let tx = null;   // texte ouvert : { id, jour, temps : "lire" | "q" | "bilan", mot, trad : {ligne -> vrai}, qs, i, pick, vu, juste }

const txMots = t => [...new Set(t.lignes.flatMap(l => l.mots).filter(m => BY_ID[m]))];
const txManque = t => txMots(t).filter(id => !isSeen(BY_ID[id]));
const txPret = t => txManque(t).length <= Math.floor(txMots(t).length * (1 - SEUIL_TEXTE));
// Le texte à proposer aujourd'hui : un texte prêt jamais lu, sinon un texte lu il y a assez longtemps
function texteDuJour() {
  const lus = S.textes || {}, prets = TEXTES.filter(txPret);
  return prets.find(t => !lus[t.id]) || prets.find(t => lus[t.id].d <= addDays(today(), -RELIRE_APRES)) || null;
}

const txEtudiee = id => typeof gLessons === "function" && gLessons().some(l => l.id === id && gDone(l));
// Mots du texte sur lesquels porte une question de règle déjà étudiée : le dernier mot cité entre crochets
const txCibles = t => t.regles.filter(r => txEtudiee(r.lecon)).map(r => plain((r.q.match(/\[\[([^\]]+)\]\]/g) || []).pop() || "").replace(/[\[\]]/g, ""));
// Les trois temps d'un texte, en barres : fait, en cours, à venir
const TX_TEMPS = [["lire", "Lire"], ["q", "Questions"], ["bilan", "Bilan"]];
function txTemps() {
  const ici = TX_TEMPS.findIndex(x => x[0] === tx.temps);
  return `<ol class="tx-temps">${TX_TEMPS.map(([, nom], i) => `<li class="${i < ici ? "fait" : i === ici ? "ici" : ""}">${i + 1}. ${nom}</li>`).join("")}</ol>`;
}
// Questions d'un texte : trois mots du texte, la compréhension, puis les règles déjà étudiées
function txQuestions(t) {
  const ids = txMots(t), sens = id => BY_ID[id].fr;
  const voc = shuffle(ids.slice()).slice(0, 3).map(id => {
    const autres = shuffle(ids.filter(x => x !== id && sens(x) !== sens(id))).slice(0, 3);
    const choix = shuffle([id, ...autres]);
    return { type: "Vocabulaire du texte", q: "Que veut dire ce mot du texte ?", ar: BY_ID[id].ar, choix: choix.map(sens), bon: choix.indexOf(id) };
  });
  const comp = t.comprendre.map(c => ({ type: "Compréhension", q: c.q, choix: c.choix, bon: c.bon }));
  const regles = t.regles.filter(r => txEtudiee(r.lecon)).map(r => ({ type: "Règle", regle: true, q: r.q,
    choix: NATURES.map(n => `{{${n[0]}}}`), bon: NATURES.findIndex(n => n[0] === r.nature) }));
  return [...voc, ...comp, ...regles];
}

function texteOuvrir(id, jour) {
  const t = TEXTES.find(x => x.id === id); if (!t) return;
  tx = { id, jour: Boolean(jour), temps: "lire", mot: null, trad: {}, qs: [], i: 0, pick: null, vu: false, juste: 0 };
  location.hash = "#texte";
}

function viewTexte() {
  if (!tx) return viewTextes();
  const t = TEXTES.find(x => x.id === tx.id);
  if (tx.temps === "lire") return viewTexteLire(t);
  if (tx.temps === "q") return viewTexteQuestion(t);
  return `${txTemps()}<p class="ask"><small>${esc(t.titre)}</small>Texte lu</p>
    <div class="tiles"><div><b>${tx.juste} / ${tx.qs.length}</b>bonnes réponses</div><div><b>${txMots(t).length}</b>mots revus en lisant</div></div>
    <p class="muted">Ce texte reviendra dans quelques jours, pour le relire plus vite.</p>
    <button class="btn" data-act="tx-fin">Continuer</button>`;
}
// Liste des textes
function viewTextes() {
  const lus = S.textes || {};
  const cartes = TEXTES.map(t => { const manque = txManque(t).length, lu = lus[t.id];
    return `<button class="glesson ${lu ? "done" : ""}" data-act="tx-ouvrir" data-id="${t.id}"><span><b>${esc(t.titre)}</b>
        <small>${esc(t.niveau)} · ${t.lignes.length} lignes${manque ? ` · il vous manque ${plural(manque, "mot")}` : ""}</small></span>
      <span class="pill ${lu ? "known" : manque ? "" : "learn"}">${lu ? "Lu" : manque ? "Bientôt" : "Prêt"} ›</span></button>`; }).join("");
  return `<div class="row between"><h2>Textes</h2><a class="btn small ghost" href="#aller">‹ Aller à…</a></div>
    <p class="muted">De courts textes faits des mots que vous apprenez. On lit, puis on répond à quelques questions sur les mots, le sens et les règles déjà étudiées.</p>
    <div class="lire-liste">${cartes}</div>`;
}
function viewTexteLire(t) {
  const manque = txManque(t).length, it = tx.mot && BY_ID[tx.mot], cibles = txCibles(t);
  const lignes = t.lignes.map((l, i) => `<div class="tx-ligne"><span class="tx-qui" aria-hidden="true">${AR(l.qui)}</span>
      <p class="tx-ar" lang="ar" dir="rtl">${l.mots.map(m => BY_ID[m]
        ? `<button class="tx-mot ${tx.mot === m ? "sel" : ""} ${isSeen(BY_ID[m]) ? "" : "neuf"} ${cibles.includes(plain(BY_ID[m].ar)) ? "regle" : ""}" data-act="tx-mot" data-id="${m}">${AR(BY_ID[m].ar)}</button>` : `<span class="tx-ponct">${AR(m)}</span>`).join(" ")}</p>
      <button class="tx-fr-btn" data-act="tx-trad" data-i="${i}" aria-expanded="${Boolean(tx.trad[i])}" aria-label="Traduction de la ligne">fr</button>
      ${tx.trad[i] ? `<p class="tx-fr">${esc(l.fr)}</p>` : ""}</div>`).join("");
  return `<div class="row between"><div><h3 class="tx-sur">Texte · ${esc(t.niveau)}</h3><h2>${esc(t.titre)}</h2></div><button class="btn small ghost" data-act="tx-quitter">✕ Quitter</button></div>
    ${txTemps()}
    <p class="muted">Lisez à voix haute. Touchez un mot pour revoir son sens${manque ? ` : ${plural(manque, "mot")} de ce texte ${manque > 1 ? "vous sont encore inconnus" : "vous est encore inconnu"}, en pointillé` : ""}.</p>
    ${t.relu ? "" : `<p class="tx-essai">Texte d'essai, pas encore relu par un arabophone.</p>`}
    <section class="card tx-texte">${lignes}</section>
    ${cibles.length ? `<p class="tx-clef"><b>En bleu souligné</b> : les mots sur lesquels portera une question de règle.</p>` : ""}
    <div class="tx-sens" role="status">${it ? `${AR(it.ar)}<span>${esc(it.fr)}${S.translit && it.tr ? ` <i>${esc(it.tr)}</i>` : ""}</span>` : `<span class="muted">Le sens du mot touché s'affiche ici.</span>`}</div>
    <button class="btn" data-act="tx-questions">J'ai lu : passer aux questions</button>`;
}
function viewTexteQuestion() {
  const q = tx.qs[tx.i], txt = s => (q.regle ? gText(s, true) : esc(s));
  const choix = q.choix.map((c, k) => `<button class="opt ${tx.vu ? (k === q.bon ? "right" : k === tx.pick ? "wrong" : "") : tx.pick === k ? "sel" : ""}" data-act="tx-choix" data-k="${k}" ${tx.vu ? "disabled" : ""}>${txt(c)}</button>`).join("");
  return `${txTemps()}<div class="row between"><h3>Question ${tx.i + 1} sur ${tx.qs.length}</h3><button class="btn small ghost" data-act="tx-relire">‹ Relire le texte</button></div>
    <p class="ask"><small>${q.type}</small>${txt(q.q)}</p>${q.ar ? `<p class="tx-cible">${AR(q.ar)}</p>` : ""}
    <div class="opts">${choix}</div>
    ${tx.vu ? `<p class="tx-verdict ${tx.pick === q.bon ? "ok" : "non"}" role="status">${tx.pick === q.bon ? "C'est juste." : "La bonne réponse est en vert."}</p>` : ""}
    <button class="btn" data-act="${tx.vu ? "tx-suite" : "tx-verifier"}" ${tx.pick === null ? "disabled" : ""}>${tx.vu ? "Continuer" : "Vérifier"}</button>`;
}

function texteClick(act, el) {
  const t = tx && TEXTES.find(x => x.id === tx.id);
  switch (act) {
    case "tx-ouvrir": texteOuvrir(el.dataset.id, false); break;
    case "tx-mot": tx.mot = tx.mot === el.dataset.id ? null : el.dataset.id; break;
    case "tx-trad": { const i = Number(el.dataset.i); tx.trad[i] = !tx.trad[i]; break; }
    case "tx-questions": if (!tx.qs.length) tx.qs = txQuestions(t); tx.temps = "q"; break;
    case "tx-relire": tx.temps = "lire"; break;
    case "tx-choix": if (!tx.vu) { tx.pick = Number(el.dataset.k); sfx("tap"); } break;
    case "tx-verifier": if (tx.pick !== null) { tx.vu = true; const ok = tx.pick === tx.qs[tx.i].bon; if (ok) tx.juste++; sfx(ok ? "ok" : "bad"); } break;
    case "tx-suite":
      if (tx.i < tx.qs.length - 1) { tx.i++; tx.pick = null; tx.vu = false; break; }
      // Dernière question : le texte est compté comme lu, et l'étape « lecture » du jour est faite
      tx.temps = "bilan"; S.textes = S.textes || {};
      S.textes[tx.id] = { n: ((S.textes[tx.id] || {}).n || 0) + 1, d: today() };
      dayRec(today()).done = true; noter("texte_lu", tx.id, { justes: tx.juste, total: tx.qs.length });
      if (tx.jour) jourFait("lire"); else saveState();
      sfx("done"); break;
    case "tx-fin": { const jour = tx.jour; tx = null; if (jour) location.hash = "#accueil"; break; }
    case "tx-quitter": tx = null; break;
  }
  render();
}
