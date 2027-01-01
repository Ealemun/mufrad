"use strict";
// Audit automatique du lexique, sans base de données ni accès au réseau : relit les fichiers js/unites/*.js
// et signale ce qu'un relecteur doit regarder.
// Lancement : node outils/audit-lexique.js        (rapport complet)
//             node outils/audit-lexique.js --json (même chose, en JSON)
// Deux niveaux :
//   - erreurs : ce qui casse l'application ou la progression (identifiant en double, champ vide, leçon inconnue,
//     même mot arabe écrit deux fois avec la même traduction). Le test tests/simulation.js exige qu'il n'y en ait aucune.
//   - à relire : ce qui demande un œil humain (mot sans voyelles, shadda présente dans un mot et absente de son
//     jumeau ou après l'article devant une lettre solaire, deux mots arabes pour un même sens). Rien n'y est corrigé
//     automatiquement : la liste sert à la relecture.
const fs = require("fs"), path = require("path"), vm = require("vm");
const racine = path.join(__dirname, "..");
const lire = f => fs.readFileSync(path.join(racine, f), "utf8");

// Charge les unités telles que la page les charge : chaque fichier fait UNITES.push({...})
function chargerUnites() {
  const ctx = { UNITES: [] };
  vm.createContext(ctx);
  fs.readdirSync(path.join(racine, "js", "unites")).filter(f => f.endsWith(".js")).sort()
    .forEach(f => vm.runInContext(lire("js/unites/" + f), ctx, { filename: f }));
  return ctx.UNITES.sort((a, b) => a.n - b.n);
}

// Mêmes règles que l'application (js/grammaire.js et js/app.js), recopiées ici pour que l'audit reste indépendant
const VOYELLES = /[\u064B-\u0650]/;                       // tanwīn, fatḥa, ḍamma, kasra
const gBare = t => String(t).replace(/[\u064B-\u0652\u0670\u0640«»،؛:.!؟\s]/g, "");
const gNorm = t => gBare(t).replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي");
const sansShadda = t => String(t).replace(/\u0651/g, "");
const frSens = fr => new Set(fr.toLowerCase().replace(/\(.*?\)/g, "").split(/[,;/]| ou /)
  .map(x => x.trim().replace(/^(le |la |les |l'|un |une |des )/, "")).filter(Boolean));
// Lettres arabes d'un mot (sans voyelles, sans espaces ni chiffres)
const lettres = t => gBare(t).replace(/[^\u0621-\u064A]/g, "");

function auditer(unites) {
  const mots = unites.flatMap(u => u.mots.map(m => ({ ...m, u: u.n, lecons: new Set(u.lecons.map(l => l[0])) })));
  const erreurs = [], relire = { sansVoyelles: [], shadda: [], memeSens: [], formes: [] };
  const nom = m => `${m.id} ${m.ar} « ${m.fr} »`;

  // Identifiants, champs, leçons
  const vus = new Map();
  mots.forEach(m => {
    if (vus.has(m.id)) erreurs.push(`identifiant en double : ${m.id} (unités ${vus.get(m.id)} et ${m.u})`);
    vus.set(m.id, m.u);
    ["id", "ar", "fr"].forEach(c => { if (!String(m[c] || "").trim()) erreurs.push(`${m.id || "?"} : champ « ${c} » vide`); });
    if (!m.lecons.has(m.l)) erreurs.push(`${nom(m)} : leçon ${m.l} absente de la liste des leçons de l'unité ${m.u}`);
  });
  // Même mot (lettres et voyelles) écrit deux fois avec la même traduction : une ligne de trop
  for (let i = 0; i < mots.length; i++) for (let j = i + 1; j < mots.length; j++) {
    const a = mots[i], b = mots[j];
    if (a.ar.trim() === b.ar.trim() && a.fr.trim().toLowerCase() === b.fr.trim().toLowerCase())
      erreurs.push(`mot écrit deux fois : ${nom(a)} et ${b.id}`);
  }

  // Mots sans aucune voyelle brève (au moins deux lettres) : souvent la page du livre, parfois un oubli.
  // Un mot dont la note explique l'absence de voyelles est compté à part.
  mots.forEach(m => {
    if (lettres(m.ar).length >= 2 && !VOYELLES.test(m.ar))
      relire.sansVoyelles.push({ mot: nom(m), explique: /voyelle|vocalis|harak/i.test(m.note || "") });
  });

  // Shadda : deux mots aux mêmes lettres, l'un avec shadda et l'autre sans. Si leurs sens diffèrent, ce sont
  // de vrais jumeaux (دَرَسَ / دَرَّسَ) à garder ; s'ils se ressemblent, la shadda s'est peut-être perdue.
  for (let i = 0; i < mots.length; i++) for (let j = i + 1; j < mots.length; j++) {
    const a = mots[i], b = mots[j];
    if (gNorm(a.ar) !== gNorm(b.ar) || a.ar.includes("\u0651") === b.ar.includes("\u0651")) continue;
    const sa = frSens(a.fr), commun = [...frSens(b.fr)].some(x => sa.has(x));
    relire.shadda.push({ mots: [nom(a), nom(b)], suspect: commun || sansShadda(a.ar) === sansShadda(b.ar) });
  }

  // Article devant une lettre solaire : الشَّمْس s'écrit avec une shadda sur la lettre qui suit ال. Sans elle,
  // la shadda s'est sans doute perdue à la saisie (le livre la met toujours).
  mots.forEach(m => {
    if (/(^|[\s/])[اٱ]ل[تثدذرزسشصضطظلن](?![\u064B-\u0650]?\u0651)/.test(m.ar)) relire.shadda.push({ mots: [nom(m)], suspect: true, article: true });
  });

  // Deux mots arabes différents qui partagent un sens en français. L'application ne les met jamais dans la même
  // question (memeSens), donc rien ne casse ; le relecteur décide s'il faut les garder tous les deux.
  // On sépare les formes d'un même mot (masculin / féminin, singulier / pluriel), attendues, des mots vraiment différents
  // (مُعَلِّمَة / مُدَرِّسَة), qui sont les vrais doublons à trancher.
  const tronc = t => lettres(t).replace(/^ال/, "").replace(/ات$|ة$/, "").replace(/[اأإآ]/g, "");
  const memeFamille = (a, b) => { const x = tronc(a), y = tronc(b); return x.length >= 2 && y.length >= 2 && (x.startsWith(y) || y.startsWith(x)); };
  for (let i = 0; i < mots.length; i++) for (let j = i + 1; j < mots.length; j++) {
    const a = mots[i], b = mots[j];
    if (gNorm(a.ar) === gNorm(b.ar)) continue;
    const sa = frSens(a.fr), communs = [...frSens(b.fr)].filter(x => sa.has(x));
    if (!communs.length) continue;
    const entree = { mots: [nom(a), nom(b)], sens: communs, ecart: Math.abs(a.l - b.l) };
    (memeFamille(a.ar, b.ar) ? relire.formes : relire.memeSens).push(entree);
  }
  return { total: mots.length, unites: unites.length, erreurs, relire };
}

module.exports = { chargerUnites, auditer };

if (require.main === module) {
  const r = auditer(chargerUnites());
  if (process.argv.includes("--json")) { console.log(JSON.stringify(r, null, 2)); process.exit(r.erreurs.length ? 1 : 0); }
  const p = console.log;
  p(`Audit du lexique : ${r.total} mots, ${r.unites} unités.\n`);
  p(`Erreurs (${r.erreurs.length})`); r.erreurs.forEach(e => p("  " + e)); p("");
  const sv = r.relire.sansVoyelles;
  p(`Mots sans voyelles brèves (${sv.length}, dont ${sv.filter(x => x.explique).length} expliqués dans la note)`);
  sv.forEach(x => p(`  ${x.mot}${x.explique ? "  (note)" : ""}`)); p("");
  p(`Shadda à vérifier (${r.relire.shadda.length})`);
  r.relire.shadda.forEach(x => p(`  ${x.article ? "après l'article" : x.suspect ? "À VÉRIFIER     " : "jumeaux        "}  ${x.mots.join("  |  ")}`)); p("");
  p(`Deux mots différents pour un même sens (${r.relire.memeSens.length})`);
  r.relire.memeSens.sort((a, b) => b.ecart - a.ecart).forEach(x => p(`  « ${x.sens.join(", ")} » : ${x.mots.join("  |  ")}  (${x.ecart} leçons d'écart)`)); p("");
  p(`Formes d'un même mot (féminin, pluriel…), attendues (${r.relire.formes.length})`);
  r.relire.formes.forEach(x => p(`  « ${x.sens.join(", ")} » : ${x.mots.join("  |  ")}`));
  process.exit(r.erreurs.length ? 1 : 0);
}
