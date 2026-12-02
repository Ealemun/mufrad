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
      ${cartes}${passer}<p class="muted">Contenu à relire par un enseignant.</p></section>`;
}
// « Je sais déjà lire » : toutes les leçons sont notées faites, leurs termes tenus pour connus
function lectureToutLu() {
  S.lu = S.lu || {}; S.connus = S.connus || {};
  LECTURE.forEach(l => { S.lu[l.id] = true; (l.termes || []).forEach(id => { S.connus[id] = true; }); });
  saveState();
}
