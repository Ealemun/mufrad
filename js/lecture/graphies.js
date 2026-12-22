"use strict";
/* Mufrad — Lire l'arabe, leçon 2 (حُروفُ الهِجاءِ المُرَكَّبَة) : les formes des lettres attachées, pages 7 et 8 du livre.
   Pas de son pour l'instant : on regarde les lettres écrites comme dans le livre, avec ses couleurs, et on touche une case
   pour la voir en grand. Écriture : Amiri Quran (css/lecture.css), Amiri pour ک qu'Amiri Quran n'a pas.
   Chaque case : lettres dans l'ordre de lecture, puis la couleur de chaque lettre (r rouge, g vert, b bleu, k noir),
   et « texte » pour écrire la case en Amiri.
   « ~ » devant : la lettre est attachée à une lettre d'avant qu'on ne voit pas (forme de fin, لا attaché).
   « ~ » derrière : elle est attachée à une lettre d'après (forme de début). */
const GRAPHIES = [
  { page: 7, cases: [
    ["ا","k"],["~لا","rk"],["لا","rk"],["با","gk"],["لا","rk"],["ل","r"],
    ["~لا","rk"],["لح","rg"],["لا","rk"],["بلب","grg"],["ک","r","texte"],["ك","r"],
    ["كب","rg"],["كب","rg"],["كا","rk"],["كا","rk"],["بكت","brb"],["تكث","brb"],
    ["ب","g"],["ت","b"],["ث","b"],["ن","r"],["ى","k"],["با","gk"],
    ["نا","rk"],["تا","bk"],["يا","kr"],["ثا","bk"],["بس","bg"],["يس","bg"],
    ["نس","rg"],["تس","bg"],["ثس","bg"],["ثج","br"],["تح","bg"],["نخ","rk"],
    ["يح","kg"],["بج","gr"],["يم","kr"],["بم","gr"],["نم","gr"],["تم","gr"],
    ["ثم","br"],["بى","rk"],["يى","rk"],["نى","rk"],["تى","bk"],["ثى","bk"],
    ["نبل","rgr"],["تنل","kbr"],["بيل","gkr"],["يتل","kgr"],["ثتل","kbr"],["نبن","rgr"]] },
  { page: 8, cases: [
    ["بنن","gbr"],["تين","bkr"],["يتن","kbr"],["ثن","br"],["ج","r"],["ح","g"],
    ["خ","k"],["حث","gb"],["خب","kg"],["جت","rb"],["تحت","bgb"],["يجب","brg"],
    ["بخت","gkb"],["ة","b"],["ه","r"],["بة","gb"],["يه","kr"],["ته","br"],
    ["نة","rb"],["ه~","r"],["يهب","krg"],["بها","grk"],["بهم","gbr"],["د","g"],
    ["ذ","b"],["جد","gr"],["خذ","rb"],["ر","b"],["ز","g"],["جر","rg"],
    ["خز","kg"],["~ر","b"],["~ز","g"],["ير","kb"],["تز","kg"],["س","g"],
    ["ش","b"],["سل","gr"],["شل","br"],["ص","b"],["ض","g"],["ط","b"],
    ["ظ","g"],["صب","bg"],["طب","bg"],["ضا","gk"],["ظا","gk"],["ع","r"],
    ["غ","k"],["ء","k"],["عز","rg"],["غر","kb"],["صع","br"],["ضغ","gk"],
    ["بعد","grg"],["تغذ","bkb"],["أ","b"],["ؤ","b"],["ئ","b"],["ف","g"]] }
];
let grChoisi = null;   // case touchée : « page-numéro », montrée en grand en bas de l'écran
const ZWJ = "\u200D";
// Le mot d'une case, une lettre par <span> pour sa couleur. Le livre écrit chaque mot à plat, une lettre après l'autre,
// alors qu'Amiri Quran empile certaines suites (بهم, تحت, يجب) : un liant invisible (ZWJ) après chaque lettre garde la liaison
// et empêche ces empilements. Seul لا garde sa ligature, obligatoire.
function grMot([t, c]) {
  const avant = t.startsWith("~") ? ZWJ : "", apres = t.endsWith("~") ? ZWJ : "";
  const lettres = [...t.replace(/~/g, "")], lien = t.includes("لا") ? "" : ZWJ;
  return `<span class="gr-mot" lang="ar" dir="rtl">${avant}${lettres.map((l, i) => `<span class="gr-${c[i]}">${l}${i < lettres.length - 1 ? lien : ""}</span>`).join("")}${apres}</span>`;
}
function viewGraphies() {
  const lecon = LECONS_LIVRE.find(l => l.n === 2);
  const pages = GRAPHIES.map(p => `<div class="gr-page" dir="rtl">${p.cases.map((c, i) => { const id = p.page + "-" + i;
      return `<button class="gr-case ${c[2] || ""} ${grChoisi === id ? "on" : ""}" data-act="g-pl-gr" data-id="${id}" aria-label="${esc(c[0].replace(/~/g, ""))}">${grMot(c)}</button>`; }).join("")}</div>
    <p class="gr-num">${AR(chiffresAr(p.page))}</p>`).join("");
  const [pg, i] = (grChoisi || "").split("-"), choix = grChoisi && GRAPHIES.find(p => p.page === +pg).cases[+i];
  return `<div class="row between"><h2>${AR(lecon.ar)}</h2><a class="btn small ghost" href="#lire">‹ Leçons</a></div>
    <p class="muted">${esc(lecon.fr)}</p>${pages}
    ${choix ? `<div class="pl-bas gr-bas"><div class="gr-case gr-grand ${choix[2] || ""}">${grMot(choix)}</div></div>` : ""}`;
}
// Taille et place de chaque mot d'après son encre, mesurée sur un canevas avec la même police : l'encre prend au plus 72 % de la
// hauteur et 80 % de la largeur de la case, la police au plus 66 % de sa hauteur (sinon une lettre seule déborderait sur téléphone),
// et le centre de l'encre tombe au centre de la case, comme dans le livre.
// Avec line-height 0, la ligne de base est à (A - D) / 2 sous le haut du mot (A, D : hauteurs de la police).
let grCtx = null;
function grPlacer(el) {
  const mot = el.firstElementChild, texte = mot.textContent, famille = getComputedStyle(el).fontFamily;
  const H = el.clientHeight, W = el.clientWidth;
  if (!H || !W) return;
  const mesure = taille => { grCtx.font = taille + "px " + famille; grCtx.direction = "rtl"; grCtx.textAlign = "center"; return grCtx.measureText(texte); };
  let m = mesure(100);
  const k = Math.min(H * 0.72 / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent),
                     W * 0.8 / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight), H * 0.0066);
  const taille = 100 * k; m = mesure(taille);
  const dx = (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
  const dy = ((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) - (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent)) / 2;
  mot.style.fontSize = taille + "px";
  mot.style.transform = `translate(calc(-50% + ${dx}px), ${dy}px)`;
}
// Appelé après chaque affichage de l'écran (js/app.js), une fois les deux polices chargées.
// À la première ouverture de l'appli sur cette page, la feuille de style n'est pas encore lue : les polices ne sont pas connues
// et les cases n'ont pas leur taille. On recommence donc quand la page a fini de charger, et quand l'écran change de taille.
let grEcoute = false;
function graphiesPlacer() {
  if (typeof document === "undefined" || !document.fonts || !document.querySelectorAll) return;
  grCtx = grCtx || document.createElement("canvas").getContext("2d");
  if (!grCtx || !grCtx.measureText) return;
  const placer = () => document.fonts.load('10px "Amiri Quran"').then(() => document.fonts.load('10px "Amiri Texte"'))
    .then(() => document.querySelectorAll(".gr-case").forEach(grPlacer));
  placer();
  if (document.readyState !== "complete") addEventListener("load", placer, { once: true });
  if (!grEcoute) { grEcoute = true; addEventListener("resize", () => { if (document.querySelector(".gr-case")) graphiesPlacer(); }); }
}
