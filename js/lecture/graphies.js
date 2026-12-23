"use strict";
/* Mufrad — Lire l'arabe : les pages du livre (al-Qāʿida an-Nūrāniyya) écrites avec ses couleurs, leçon par leçon.
   Pas de son pour l'instant : on regarde les lettres comme dans le livre, et on touche une case pour la voir en grand.
   Écriture : Amiri Quran (css/lecture.css), Amiri pour ک qu'Amiri Quran n'a pas.
   GRAPHIES[n] : la leçon n, son signe sur la page « Lire l'arabe », puis ses tableaux dans l'ordre du livre.
   Un tableau : sa page, son nombre de colonnes, ses cases ; « legende » ajoute sous lui les trois familles de lettres.
   Chaque case : le texte dans l'ordre de lecture, la couleur de chaque lettre (r rouge, g vert, b bleu, k noir ; les signes
   ne comptent pas), la couleur des signes (voyelles, madd ; « auto » : celle de la famille de la lettre, comme dans le livre),
   puis des classes : « texte » pour écrire la case en Amiri, « l2 » pour une case large de deux colonnes.
   « ~ » devant : la lettre est attachée à une lettre d'avant qu'on ne voit pas (forme de fin, لا attaché).
   « ~ » derrière : elle est attachée à une lettre d'après (forme de début). */
// Une ligne du livre écrite d'un trait, cases séparées par des espaces : lettres noires, signes de la couleur de leur famille
const grRangee = txt => txt.split(" ").map(t => [t, "k".repeat(grBases(t).length), "auto"]);
const GR_SIGNES = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g, GR_SIGNE = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
const grBases = t => [...t.replace(/~/g, "").replace(GR_SIGNES, "")].filter(l => l !== " ");
const GRAPHIES = {
  2: { signe: "لا", blocs: [
  { page: 7, cols: 6, cases: [
    ["ا","k"],["~لا","rk"],["لا","rk"],["با","gk"],["لا","rk"],["ل","r"],
    ["~لا","rk"],["لح","rg"],["لا","rk"],["بلب","grg"],["ک","r","","texte"],["ك","r"],
    ["كب","rg"],["كب","rg"],["كا","rk"],["كا","rk"],["بكت","brb"],["تكث","brb"],
    ["ب","g"],["ت","b"],["ث","b"],["ن","r"],["ى","k"],["با","gk"],
    ["نا","rk"],["تا","bk"],["يا","kr"],["ثا","bk"],["بس","bg"],["يس","bg"],
    ["نس","rg"],["تس","bg"],["ثس","bg"],["ثج","br"],["تح","bg"],["نخ","rk"],
    ["يح","kg"],["بج","gr"],["يم","kr"],["بم","gr"],["نم","gr"],["تم","gr"],
    ["ثم","br"],["بى","rk"],["يى","rk"],["نى","rk"],["تى","bk"],["ثى","bk"],
    ["نبل","rgr"],["تنل","kbr"],["بيل","gkr"],["يتل","kgr"],["ثتل","kbr"],["نبن","rgr"]] },
  { page: 8, cols: 6, cases: [
    ["بنن","gbr"],["تين","bkr"],["يتن","kbr"],["ثن","br"],["ج","r"],["ح","g"],
    ["خ","k"],["حث","gb"],["خب","kg"],["جت","rb"],["تحت","bgb"],["يجب","brg"],
    ["بخت","gkb"],["ة","b"],["ه","r"],["بة","gb"],["يه","kr"],["ته","br"],
    ["نة","rb"],["ه~","r"],["يهب","krg"],["بها","grk"],["بهم","gbr"],["د","g"],
    ["ذ","b"],["جد","gr"],["خذ","rb"],["ر","b"],["ز","g"],["جر","rg"],
    ["خز","kg"],["~ر","b"],["~ز","g"],["ير","kb"],["تز","kg"],["س","g"],
    ["ش","b"],["سل","gr"],["شل","br"],["ص","b"],["ض","g"],["ط","b"],
    ["ظ","g"],["صب","bg"],["طب","bg"],["ضا","gk"],["ظا","gk"],["ع","r"],
    ["غ","k"],["ء","k"],["عز","rg"],["غر","kb"],["صع","br"],["ضغ","gk"],
    ["بعد","grg"],["تغذ","bkb"],["أ","b"],["ؤ","b"],["ئ","b"],["ف","g"]] },
  { page: 9, cols: 5, cases: [
    ["ق","b"],["و","r"],["قو","br"],["فو","br"],["فقل","kbr"],
    ["قفل","bgr"],["يف","kg"],["م","r"],["~م","r"],["حم","gr"]] },
  { page: 9, cols: 3, cases: [["لم","gr"],["تم","br"],["تمت","grb"]] }] },
  // Leçon 3 : les lettres détachées du début des sourates, le madd en rouge
  3: { signe: "الٓمٓ", blocs: [
  { page: 9, cols: 4, cases: [
    ["الٓمٓ","kkk","r"],["الٓمٓصٓ","kkkk","r"],["الٓر","kkk","r"],["الٓمٓر","kkkk","r"],
    ["كٓهيعٓصٓ","kkkkk","r","l2"],["طه","kk"],["طسٓمٓ","kkk","r"],
    ["طسٓ","kk","r"],["يسٓ","kk","r"],["صٓ","k","r"],["حمٓ","kk","r"],
    ["حمٓ عٓسٓقٓ","kkkkk","r","l2"],["قٓ","k","r"],["نٓ","k","r"]] }] },
  // Leçon 4 : les trois voyelles brèves sur chaque lettre
  4: { signe: "بَ", blocs: [
  { page: 10, cols: 8, cases: grRangee("أَ إِ أُ هَ هِ هُ عَ عِ عُ حَ حِ حُ غَ غِ غُ خَ خِ خُ قَ قِ قُ كَ كِ كُ جَ جِ جُ شَ شِ شُ ىَ ىِ ىُ ضَ ضِ ضُ لَ لِ لُ نَ نِ نُ رَ رِ رُ طَ طِ طُ دَ دِ دُ تَ تِ تُ صَ صِ صُ سَ سِ سُ زَ زِ زُ ظَ ظِ ظُ ذَ ذِ ذُ ثَ ثِ ثُ") },
  { page: 11, cols: 8, cases: grRangee("فَ فِ فُ وَ وِ وُ بَ بِ بُ مَ مِ مُ") }] },
  // Leçon 5 : le tanwīn
  5: { signe: "بًا", blocs: [
  { page: 11, cols: 8, cases: grRangee("مًا مٍ مٌ بًا بٍ بٌ وًا وٍ وٌ فًا فٍ فٌ ثًا ثٍ ثٌ ذًى ذٍ ذٌ ظًا ظٍ ظٌ زًا زٍ زٌ سًا سٍ سٌ صًا صٍ صٌ ةً تٍ ةٌ دًى دٍ دٌ طًا طٍ طٌ رًا رٍ رٌ نًا نٍ نٌ لًا لٍ لٌ ضًا ضٍ ضٌ يًا ىٍ ىٌ شًا شٍ شٌ جًا جٍ جٌ كًا كٍ كٌ قًا") },
  { page: 12, cols: 8, legende: true, cases: grRangee("قٍ قٌ خًا خٍ خٌ غًا غٍ غٌ حًا حٍ حٌ عًا عٍ عٌ هًا هٍ هٌ ءً ءٍ ءٌ") }] }
};
// Les trois familles de lettres du livre, d'où viennent les couleurs des voyelles : gorge (or), lèvres (bleu), langue (violet)
const GR_FAMILLES = [["o", "الحُروفُ الحَلْقِيَّة", "ء ه ع ح غ خ"], ["b", "الحُروفُ الشَّفَوِيَّة", "ف و ب م"],
  ["p", "الحُروفُ اللِّسانِيَّة", "ق ك ج ش ى ض ل ن ر ط د ت ص س ز ظ ذ ث"]];
// Livre ouvert : le lien vers les pages d'une leçon qui a aussi sa planche (page « Lire l'arabe »)
const ICON_LIVRE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/></svg>';
const grFamille = l => "ءأإآؤئاهعحغخ".includes(l) ? "o" : "فوبم".includes(l) ? "b" : "p";
let grChoisi = null;   // case touchée : « tableau-numéro », montrée en grand en bas de l'écran
let grLeconVue = 0;    // leçon affichée : en changer referme la case en grand
const ZWJ = "\u200D";
// Lettres qui ne s'attachent jamais à la suivante : pas de liant après elles, sinon la lettre d'après prendrait une forme attachée
const GR_SANS_LIEN = "اأإآٱدذرزوؤةء ";
// Le mot d'une case, une lettre par <span> pour sa couleur. Le livre écrit chaque mot à plat, une lettre après l'autre,
// alors qu'Amiri Quran empile certaines suites (بهم, تحت, يجب) : un liant invisible (ZWJ) après chaque lettre garde la liaison
// et empêche ces empilements. Seul لا garde sa ligature, obligatoire.
// Les navigateurs donnent à un signe (voyelle, madd) la couleur de sa lettre, même dans son propre <span> : le mot s'écrit donc
// deux fois, l'un sur l'autre. Dessous, le mot entier dans la couleur des signes ; dessus, le même mot dans la couleur de chaque
// lettre, écrit avec une copie d'Amiri Quran dont les signes sont vides (css/polices/amiri-quran-lettres.woff2). Avec ses signes,
// Amiri Quran allonge parfois une lettre (sous un madd) : la couche du dessus garde donc les signes pour tomber exactement sur l'autre.
function grMot([t, c, v]) {
  const avant = t.startsWith("~") ? ZWJ : "", apres = t.endsWith("~") ? ZWJ : "";
  const groupes = [];   // chaque lettre suivie de ses signes
  for (const ch of t.replace(/~/g, "")) { if (groupes.length && GR_SIGNE.test(ch)) groupes[groupes.length - 1].s += ch; else groupes.push({ l: ch, s: "" }); }
  const lie = !t.includes("لا");
  const lien = i => lie && i < groupes.length - 1 && !GR_SANS_LIEN.includes(groupes[i].l) && groupes[i + 1].l !== " " ? ZWJ : "";
  let k = 0;   // rang de la lettre (les espaces n'ont pas de couleur)
  const lettres = groupes.map((g, i) => g.l === " " ? " " : `<span class="gr-${c[k++]}">${g.l}${g.s}${lien(i)}</span>`).join("");
  const plein = avant + groupes.map((g, i) => g.l + g.s + lien(i)).join("") + apres;
  const signes = groupes.some(g => g.s);
  const couleur = v === "auto" ? grFamille(groupes[0].l) : v || "k";
  return `<span class="gr-mot" lang="ar" dir="rtl" data-t="${plein}">${signes
    ? `<span class="gr-v gr-${couleur}">${plein}</span><span class="gr-l">${avant}${lettres}${apres}</span>` : avant + lettres + apres}</span>`;
}
// Numéro de la leçon d'après l'adresse : #graphies pour la leçon 2 (première ouverte), #graphies-3 pour la leçon 3…
const grNumero = () => { const r = route(); return r === "graphies" ? 2 : +r.split("-")[1]; };
function viewGraphies() {
  const n = grNumero(), g = GRAPHIES[n], lecon = LECONS_LIVRE.find(l => l.n === n);
  if (!g || !lecon) { location.hash = "#lire"; return ""; }
  if (grLeconVue !== n) { grLeconVue = n; grChoisi = null; }
  const tableaux = g.blocs.map((bl, b) => `<div class="gr-page ${n >= 3 ? "uni" : ""}" dir="rtl" style="grid-template-columns: repeat(${bl.cols}, minmax(0, 1fr))">${bl.cases.map((c, i) => { const id = b + "-" + i;
      return `<button class="gr-case ${c[3] || ""} ${grChoisi === id ? "on" : ""}" data-act="g-pl-gr" data-id="${id}" aria-label="${esc(c[0].replace(/~/g, ""))}">${grMot(c)}</button>`; }).join("")}</div>
    ${bl.legende ? `<div class="gr-legende" dir="rtl">${GR_FAMILLES.map(([cl, nom, ls]) => `<p class="gr-${cl}" lang="ar">${nom}<span>${ls}</span></p>`).join("")}</div>` : ""}
    ${(g.blocs[b + 1] || {}).page !== bl.page ? `<p class="gr-num">${AR(chiffresAr(bl.page))}</p>` : ""}`).join("");
  const [b, i] = (grChoisi || "").split("-"), choix = grChoisi && g.blocs[+b].cases[+i];
  return `<div class="row between"><h2>${AR(lecon.ar)}</h2><a class="btn small ghost" href="#lire">‹ Leçons</a></div>
    <p class="muted">${esc(lecon.fr)}</p>${tableaux}
    ${choix ? `<div class="pl-bas gr-bas"><div class="gr-case gr-grand ${choix[3] || ""}">${grMot(choix)}</div></div>` : ""}`;
}
// Taille et place de chaque mot d'après son encre, mesurée sur un canevas avec la même police : l'encre prend au plus 72 % de la
// hauteur et 80 % de la largeur de la case, la police au plus 66 % de sa hauteur (sinon une lettre seule déborderait sur téléphone),
// et le centre de l'encre tombe au centre de la case, comme dans le livre.
// Dans un tableau « uni » (leçons 3 et suivantes), les lettres ont toutes la même taille, comme dans le livre : celle que permet
// la hauteur de la case la plus chargée ; seule une lettre trop large pour sa case rapetisse.
// Avec line-height 0, la ligne de base est à (A - D) / 2 sous le haut du mot (A, D : hauteurs de la police).
let grCtx = null;
function grMesure(el, taille) {
  grCtx.font = taille + "px " + getComputedStyle(el).fontFamily; grCtx.direction = "rtl"; grCtx.textAlign = "center";
  return grCtx.measureText(el.firstElementChild.dataset.t);
}
// Tailles de police (pour 100 px) qui font tenir le mot dans sa case, en hauteur et en largeur ; null si la case n'a pas encore de taille
function grEchelle(el) {
  const H = el.clientHeight, W = el.clientWidth;
  if (!H || !W) return null;
  const m = grMesure(el, 100);
  return { h: Math.min(H * 0.72 / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent), H * 0.0066),
           w: W * 0.8 / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) };
}
function grPlacer(el, k) {
  if (!k) return;
  const mot = el.firstElementChild, taille = 100 * k, m = grMesure(el, taille);
  const dx = (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
  const dy = ((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) - (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent)) / 2;
  mot.style.fontSize = taille + "px";
  mot.style.transform = `translate(calc(-50% + ${dx}px), ${dy}px)`;
}
function grPlacerTout() {
  document.querySelectorAll(".gr-case").forEach(el => {
    const uni = el.parentElement.classList.contains("uni") && !el.classList.contains("gr-grand");
    const e = !uni && grEchelle(el);
    if (e) grPlacer(el, Math.min(e.h, e.w));
  });
  document.querySelectorAll(".gr-page.uni").forEach(page => {
    const cases = [...page.children], e = cases.map(grEchelle), h = Math.min(...e.filter(Boolean).map(x => x.h));
    if (isFinite(h)) cases.forEach((el, i) => e[i] && grPlacer(el, Math.min(h, e[i].w)));
  });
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
    .then(grPlacerTout);
  placer();
  if (document.readyState !== "complete") addEventListener("load", placer, { once: true });
  if (!grEcoute) { grEcoute = true; addEventListener("resize", () => { if (document.querySelector(".gr-case")) graphiesPlacer(); }); }
}
