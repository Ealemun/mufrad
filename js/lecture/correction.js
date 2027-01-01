"use strict";
/* Mufrad — Lire l'arabe : la correction d'une lecture à voix haute.
   C'est le seul endroit du code où un enregistrement de l'élève est jugé. Tout exercice de lecture passe par
   lectureCorriger(enregistrement, attendu) et sait se passer d'elle : tant qu'elle répond « non disponible »,
   l'élève écoute la voix enregistrée, lit, et dit lui-même s'il a bien lu.

   Le jour où le modèle de reconnaissance des phonèmes sera prêt, il se branche ici et nulle part ailleurs :
   - donner son nom à LEC_MODELE ;
   - dans lectureCorriger, convertir l'enregistrement (mono, 16 kHz), l'envoyer au modèle et renvoyer
       { dispo: true, modele, entendu, confiance, phonemes: [{ p, note, juste }] }
     avec un résultat par phonème attendu, dans l'ordre de attendu.phonemes.
   Les écrans des pas (js/lecture/pas.js) affichent alors ce résultat et l'enregistrent à côté de l'avis de l'élève. */

// Nom du modèle en service ; null tant qu'il n'y en a pas
const LEC_MODELE = null;

// Ce qu'on attend d'une syllabe de planche, phonème par phonème.
// « sy-l7-a » : la lettre puis sa voyelle ; « sk-l7-a » : la hamza, sa voyelle, puis la lettre au repos.
function lecAttendu(id) {
  const el = BY_ID[id], m = /^(sy|sk)-(.+)-([aiu])$/.exec(id);
  if (!el || !m) return { id, ar: el ? el.ar : "", phonemes: [] };
  const l = LETTERS.find(x => x.id === m[2]), lettre = l ? l.ar : "";
  return { id, ar: el.ar, phonemes: m[1] === "sk" ? ["ء", m[3], lettre, "sukun"] : [lettre === "ا" ? "ء" : lettre, m[3]] };
}

// enregistrement : le Blob rendu par le micro ; attendu : { id, ar, phonemes } (voir lecAttendu).
// Répond toujours, sans jamais lever d'erreur : { dispo: false } quand aucun modèle ne peut juger.
async function lectureCorriger(enregistrement, attendu) {
  if (!LEC_MODELE || !enregistrement || !attendu || !attendu.phonemes.length) return { dispo: false };
  return { dispo: false };
}
