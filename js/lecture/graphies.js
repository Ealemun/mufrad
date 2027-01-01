"use strict";
/* Mufrad — Lire l'arabe : les pages du livre (al-Qāʿida an-Nūrāniyya) écrites avec ses couleurs, leçon par leçon.
   Pas de son pour l'instant : on regarde les lettres comme dans le livre, et on touche une case pour la voir en grand.
   Écriture : Amiri Quran (css/lecture.css), Amiri pour ک qu'Amiri Quran n'a pas.
   GRAPHIES[n] : la leçon n, son signe sur la page « Lire l'arabe », puis ses tableaux dans l'ordre du livre.
   Un tableau : sa page, son nombre de colonnes, ses cases ; « legende » ajoute sous lui les trois familles de lettres ;
   « lignes » : une ligne du livre sans traits entre les mots (leçons 11 à 17), un tableau par ligne.
   « colonnes » : des colonnes de largeurs différentes (le tableau de la page 28).
   Classe « libre » : un texte qui passe à la ligne, à taille fixe, qu'on ne touche pas (en-têtes, références de sourates).
   Chaque case : le texte dans l'ordre de lecture, la couleur de chaque lettre (r rouge, g vert, b bleu clair, n bleu foncé,
   o brun, p violet, k noir ; sans couleurs, tout est noir ; les signes
   ne comptent pas), la couleur des signes (voyelles, madd ; « auto » : celle de la famille de la lettre, comme dans le livre ; vide : chaque signe
   prend la couleur de sa lettre),
   puis des classes : « texte » pour écrire la case en Amiri, « l2 » pour une case large de deux colonnes.
   « pile » : la suite s'écrit empilée, comme dans le livre (لح, تم : la première lettre sur la seconde) ; sinon chaque mot est à plat.
   Cinquième place : la couleur du petit alif, du petit wāw, du petit yā' et de la shadda (ٰ ۥ ۦ ّ), quand le livre les colore à
   part (leçons 7 et 12).
   Une case sans lettre (✣) est un ornement du livre, qu'on ne touche pas.
   « ~ » devant : la lettre est attachée à une lettre d'avant qu'on ne voit pas (forme de fin, لا attaché).
   « ~ » derrière : elle est attachée à une lettre d'après (forme de début). */
// Une ligne du livre écrite d'un trait, cases séparées par des espaces : lettres noires, signes de la couleur de leur famille
const grRangee = txt => txt.split(" ").map(t => [t, "k".repeat(grBases(t).length), "auto"]);
const GR_SIGNES = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g, GR_SIGNE = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
const grBases = t => [...t.replace(/~/g, "").replace(GR_SIGNES, "")].filter(l => l !== " ");
const GRAPHIES = {
  2: { signe: "لا", blocs: [
  { page: 7, cols: 6, cases: [
    ["ا","k"],["لا","rk","","la1"],["لا","rk","","la2"],["با","gk","","v1-1 v2-6"],["لا","rk","","la3"],["ل","r"],
    ["~لا","rk","","la4"],["لح","rg","","v1-1 v2-1"],["لا","rk","","la5"],["بلب","grg","","v1-2 v2-2 v3-3"],["ک","r","","texte"],["ك","r"],
    ["كب","rg","","v1-1 v2-4"],["كب","rg","","v1-2 v2-5"],["كا","rk","","v1-3 v2-7"],["كا","rk","","v1-4 v2-8"],["بكت","brb","","v1-6 v2-5 v3-1"],["تكث","brb","","v1-2 v2-6 v3-1"],
    ["ب","g"],["ت","b"],["ث","b"],["ن","r"],["ى","k"],["با","gk","","v1-7 v2-9"],
    ["نا","rk","","v1-1 v2-10"],["تا","bk","","v1-3 v2-11"],["يا","kr","","v1-1 v2-12"],["ثا","bk","","v1-2 v2-13"],["بس","bg","","v1-8 v2-1"],["يس","bg","","v1-2 v2-2"],
    ["نس","rg","","v1-2 v2-3"],["تس","bg","","v1-4 v2-4"],["ثس","bg","","v1-3 v2-5"],["ثج","br","","v1-4 v2-1"],["تح","bg","","v1-5 v2-2"],["نخ","rk","","v1-3 v2-1"],
    ["يح","kg","","v1-3 v2-3"],["بج","gr","","v1-9 v2-2"],["يم","kr","","v1-4 v2-1"],["بم","gr","","v1-10 v2-2"],["نم","gr","","v1-4 v2-3"],["تم","gr","","v1-6 v2-4"],
    ["ثم","br","","v1-5 v2-5"],["بى","rk","","v1-11 v2-1"],["يى","rk","","v1-5 v2-2"],["نى","rk","","v1-5 v2-3"],["تى","bk","","v1-7 v2-4"],["ثى","bk","","v1-6 v2-5"],
    ["نبل","rgr","","v1-6 v2-12 v3-3"],["تنل","kbr","","v1-8 v2-7 v3-4"],["بيل","gkr","","v1-13 v2-6 v3-5"],["يتل","kgr","","v1-7 v2-9 v3-6"],["ثتل","kbr","","v1-7 v2-10 v3-7"],["نبن","rgr","","v1-8 v2-14 v3-9"]] },
  { page: 8, cols: 6, cases: [
    ["بنن","gbr","","v1-15 v2-10 v3-11"],["تين","bkr","","v1-11 v2-8 v3-12"],["يتن","kbr","","v1-9 v2-12 v3-13"],["ثن","br","","v1-8 v2-14"],["ج","r"],["ح","g"],
    ["خ","k"],["حث","gb","","v1-4 v2-9"],["خب","kg","","v1-2 v2-16"],["جت","rb","","v1-3 v2-13"],["تحت","bgb","","v1-14 v2-5 v3-15"],["يجب","brg","","v1-10 v2-4 v3-17"],
    ["بخت","gkb","","v1-18 v2-3 v3-16"],["ة","b"],["ه","r"],["بة","gb","","v1-19 v2-1"],["يه","kr","","v1-11 v2-1"],["ته","br","","v1-17 v2-2"],
    ["نة","rb","","v1-15 v2-2"],["ه~","r"],["يهب","krg","","v1-12 v2-3 v3-20"],["بها","grk","","v1-21 v2-4 v3-14"],["بهم","gbr","","v1-22 v2-5 v3-6"],["د","g"],
    ["ذ","b"],["جد","gr","","v1-5 v2-1"],["خذ","rb","","v1-4 v2-1"],["ر","b"],["ز","g"],["جر","rg","","v1-6 v2-1"],
    ["خز","kg","","v1-5 v2-1"],["~ر","b"],["~ز","g"],["ير","kb","","v1-13 v2-2"],["تز","kg","","v1-18 v2-2"],["س","g"],
    ["ش","b"],["سل","gr","","v1-6 v2-8"],["شل","br","","v1-1 v2-9"],["ص","b"],["ض","g"],["ط","b"],
    ["ظ","g"],["صب","bg","","v1-1 v2-23"],["طب","bg","","v1-1 v2-24"],["ضا","gk","","v1-1 v2-15"],["ظا","gk","","v1-1 v2-16"],["ع","r"],
    ["غ","k"],["ء","k"],["عز","rg","","v1-1 v2-3"],["غر","kb","","v1-1 v2-3"],["صع","br","","v1-2 v2-2"],["ضغ","gk","","v1-2 v2-2"],
    ["بعد","grg","","v1-25 v2-3 v3-2"],["تغذ","bkb","","v1-19 v2-3 v3-2"],["أ","b"],["ؤ","b"],["ئ","b"],["ف","g"]] },
  { page: 9, cols: 5, cases: [
    ["ق","b"],["و","r"],["قو","br","","v1-1 v2-1"],["فو","br","","v1-1 v2-2"],["فقل","kbr","","v1-2 v2-2 v3-10"],
    ["قفل","bgr","","v1-3 v2-3 v3-11"],["يف","kg","","v1-14 v2-4"],["م","r"],["~م","r","","mligne"],["حم","gr","","v1-6 v2-7"]] },
  { page: 9, cols: 3, cases: [["لم","gr","","v1-12 v2-8"],["تم","br","","v1-20 v2-9"],["تمت","grb","","v1-21 v2-10 v3-22"]] }] },
  // Leçon 3 : les lettres détachées du début des sourates, le madd en rouge
  3: { signe: "الٓمٓ", blocs: [
  { page: 9, cols: 4, cases: [
    ["الٓـمٓ","kkkk","r","v1-17 v2-13 v3-1 v4-11"],["الٓمٓصٓ","kkkk","r","v1-18 v2-14 v3-12 v4-3"],["الٓـر","kkkk","r","v1-19 v2-15 v3-2 v4-4"],["الٓمٓر","kkkk","r","v1-20 v2-16 v3-13 v4-5"],
    ["كٓهيعٓصٓ","kkkkk","r","l2 v1-7 v2-6 v3-15 v4-4 v5-4"],["طه","kk","","v1-2 v2-7"],["طسٓمٓ","kkk","r","v1-3 v2-7 v3-14"],
    ["طسٓ","kk","r","v1-4 v2-8"],["يسٓ","kk","r","v1-16 v2-9"],["صٓ","k","r","v1-5"],["حمٓ","kk","r","v1-7 v2-15"],
    ["حمٓ عٓسٓقٓ","kkkkk","r","l2 v1-8 v2-16 v4-5 v5-10 v6-4"],["قٓ","k","r","v1-5"],["نٓ","k","r","v1-16"]] }] },
  // Leçon 4 : les trois voyelles brèves sur chaque lettre
  4: { signe: "بَ", blocs: [
  { page: 10, cols: 8, cases: grRangee("أَ إِ أُ هَ هِ هُ عَ عِ عُ حَ حِ حُ غَ غِ غُ خَ خِ خُ قَ قِ قُ كَ كِ كُ جَ جِ جُ شَ شِ شُ ىَ ىِ ىُ ضَ ضِ ضُ لَ لِ لُ نَ نِ نُ رَ رِ رُ طَ طِ طُ دَ دِ دُ تَ تِ تُ صَ صِ صُ سَ سِ سُ زَ زِ زُ ظَ ظِ ظُ ذَ ذِ ذُ ثَ ثِ ثُ") },
  { page: 11, cols: 8, cases: grRangee("فَ فِ فُ وَ وِ وُ بَ بِ بُ مَ مِ مُ") }] },
  // Leçon 5 : le tanwīn
  5: { signe: "بًا", blocs: [
  { page: 11, cols: 8, cases: grRangee("مًا مٍ مٌ بًا بٍ بٌ وًا وٍ وٌ فًا فٍ فٌ ثًا ثٍ ثٌ ذًى ذٍ ذٌ ظًا ظٍ ظٌ زًا زٍ زٌ سًا سٍ سٌ صًا صٍ صٌ ةً تٍ ةٌ دًى دٍ دٌ طًا طٍ طٌ رًا رٍ رٌ نًا نٍ نٌ لًا لٍ لٌ ضًا ضٍ ضٌ يًا ىٍ ىٌ شًا شٍ شٌ جًا جٍ جٌ كًا كٍ كٌ قًا") },
  { page: 12, cols: 8, legende: true, cases: grRangee("قٍ قٌ خًا خٍ خٌ غًا غٍ غٌ حًا حٍ حٌ عًا عٍ عٌ هًا هٍ هٌ ءً ءٍ ءٌ") }] },
  6: { signe: "أَحَدُ", blocs: [
  { page: 12, cols: 6, cases: [
    ["أَبَدًا","kkkk",""],["أَحَدُ","nnn",""],["أَخَذَ","kkk",""],["أَذِنَ","nnn",""],["أَمَرَ","kkk",""],["أَنَا۟","nnn",""],
    ["بَخِلَ","kkk",""],["بَرَرَةٍ","nnnn",""],["جَعَلَ","kkk",""],["جَمَعَ","nnn",""],["حَسَدَ","kkk",""],["حَشَرَ","nnn",""],
    ["خَشِيَ","kkk",""],["خَلَقَ","nnn",""],["خُلِقَ","kkk",""],["ذَكَرَ","nnn",""],["رَفَعَ","kkk",""],["رَقَبَةٍ","nnnn",""],
    ["سُرُرٌ","kkk",""],["سَفَرَةٍ","nnnn",""],["صُحُفًا","kkkk",""],["وَسَطًا","nnnn",""],["طَبَقٍ","kkk",""],["طَبَقًا","nnnn",""],
    ["طُوًى","kkk",""],["عَبَسَ","nnn",""],["عَدَلَ","kkk",""],["عَلَقٍ","nnn",""],["عَمَدٍ","kkk",""],["عِنَبًا","nnnn",""],
    ["غَبَرَةٌ","kkkk",""],["فَعَلَ","nnn",""],["قَتَرَةٌ","kkkk",""],["قُتِلَ","nnn",""],["قَدَرَ","kkk",""],["قُرِئَ","nnn",""]] },
  { page: 13, cols: 6, cases: [
    ["قَسَمٌ","kkk",""],["كَبَدٍ","nnn",""],["كُتُبٌ","kkk",""],["كَسَبَ","nnn",""],["كَفَرَ","kkk",""],["كُفُوًا","nnnn",""],
    ["لُبَدًا","kkkk",""],["لُمَزَةٍ","nnnn",""],["لَهَبٍ","kkk",""],["مَسَدٍ","nnn",""],["نَخِرَةً","kkkk",""],["وَجَدَ","nnn",""],
    ["وَسَقَ","kkk",""],["وَقَبَ","nnn",""],["وَلَدَ","kkk",""],["وَهَبَ","nnn",""],["هُمَزَةٍ","kkkk",""],["هُدًى","nnn",""]] }] },
  7: { signe: "بَٰ", blocs: [
  { page: 13, cols: 7, cases: [
    ["بَٰ","k","k","","p"],["ىَٰ","k","k","","b"],["رَٰ","k","k","","b"],["مَٰ","k","k","","b"],["لَٰ","k","k","","b"],["وَٰ","k","k","","b"],["نَٰ","k","k","","b"],
    ["ءَٰ","k","k","","p"],["هَٰ","k","k","","p"],["عَٰ","k","k","","p"],["حَٰ","k","k","","p"],["غَٰ","k","k","","p"],["خَٰ","k","k","","p"],["تَٰ","k","k","","o"],
    ["ثَٰ","k","k","","o"],["جَٰ","k","k","","o"],["دَٰ","k","k","","o"],["ذَٰ","k","k","","o"],["زَٰ","k","k","","o"],["سَٰ","k","k","","o"],["شَٰ","k","k","","o"],
    ["صَٰ","k","k","","o"],["ضَٰ","k","k","","o"],["طَٰ","k","k","","o"],["ظَٰ","k","k","","o"],["فَٰ","k","k","","o"],["قَٰ","k","k","","o"],["كَٰ","k","k","","o"],
    ["✣"],["إِۦ","k","k","","p"],["هِۦ","k","k","","p"],["وُۥ","k","k","","b"],["هُۥ","k","k","","p"],["ءُۥ","k","k","","p"],["✣"]] }] },
  8: { signe: "بَا", blocs: [
  { page: 14, cols: 7, cases: [
    ["بَا","kp",""],["بُوا","kpp",""],["بِى","kp",""],["تَا","kp",""],["تُوا","kpp",""],["تِى","kp",""],["ثَا","kp",""],
    ["ثُوا","kpp",""],["ثِى","kp",""],["حَا","kp",""],["حُوا","kpp",""],["حِى","kp",""],["خَا","kp",""],["خُوا","kpp",""],
    ["خِى","kp",""],["رَا","kp",""],["رُوا","kpp",""],["رِى","kp",""],["زَا","kp",""],["زُوا","kpp",""],["زِى","kp",""],
    ["طَا","kp",""],["طُوا","kpp",""],["طِى","kp",""],["ظَا","kp",""],["ظُوا","kpp",""],["ظِى","kp",""],["فَا","kp",""],
    ["فُوا","kpp",""],["فِى","kp",""],["هَا","kp",""],["هُوا","kpp",""],["هِى","kp",""],["يَا","kp",""],["يُوا","kpp",""],
    ["يِى","kp",""],["ءَا","kp",""],["أُوا","kpp",""],["إِى","kp",""],["جَا","kp",""],["جُوا","kpp",""],["جِى","kp",""],
    ["دَا","kp",""],["دُوا","kpp",""],["دِى","kp",""],["ذَا","kp",""],["ذُوا","kpp",""],["ذِى","kp",""],["سَا","kp",""],
    ["سُوا","kpp",""],["سِى","kp",""],["شَا","kp",""],["شُوا","kpp",""],["شِى","kp",""],["صَا","kp",""],["صُوا","kpp",""],
    ["صِى","kp",""],["ضَا","kp",""],["ضُوا","kpp",""],["ضِى","kp",""],["عَا","kp",""],["عُوا","kpp",""],["عِى","kp",""]] },
  { page: 15, cols: 7, cases: [
    ["غَا","kp",""],["غُوا","kpp",""],["غِى","kp",""],["قَا","kp",""],["قُوا","kpp",""],["قِى","kp",""],["كَا","kp",""],
    ["كُوا","kpp",""],["كِى","kp",""],["لَا","kp",""],["لُوا","kpp",""],["لِى","kp",""],["مَا","kp",""],["مُوا","kpp",""],
    ["مِى","kp",""],["نَا","kp",""],["نُوا","kpp",""],["نِى","kp",""],["وَا","kp",""],["وُوا","kpp",""],["وِى","kp",""],
    ["تَوْ","kb",""],["تَىْ","kb",""],["ثَوْ","kb",""],["ثَىْ","kb",""],["دَوْ","kb",""],["دَىْ","kb",""],["ذَوْ","kb",""],
    ["ذَىْ","kb",""],["رَوْ","kb",""],["رَىْ","kb",""],["زَوْ","kb",""],["زَىْ","kb",""],["سَوْ","kb",""],["سَىْ","kb",""],
    ["شَوْ","kb",""],["شَىْ","kb",""],["صَوْ","kb",""],["صَىْ","kb",""],["ضَوْ","kb",""],["ضَىْ","kb",""],["طَوْ","kb",""],
    ["طَىْ","kb",""],["ظَوْ","kb",""],["ظَىْ","kb",""],["لَوْ","kb",""],["لَىْ","kb",""],["نَوْ","kb",""],["نَىْ","kb",""],
    ["أَوْ","kb",""],["أَىْ","kb",""],["بَوْ","kb",""],["بَىْ","kb",""],["جَوْ","kb",""],["جَىْ","kb",""],["حَوْ","kb",""],
    ["حَىْ","kb",""],["خَوْ","kb",""],["خَىْ","kb",""],["عَوْ","kb",""],["عَىْ","kb",""],["غَوْ","kb",""],["غَىْ","kb",""],
    ["فَوْ","kb",""],["فَىْ","kb",""],["قَوْ","kb",""],["قَىْ","kb",""],["كَوْ","kb",""],["كَىْ","kb",""],["مَوْ","kb",""]] },
  { page: 16, cols: 7, cases: [
    ["مَىْ","kb",""],["وَوْ","kb",""],["وَىْ","kb",""],["هَوْ","kb",""],["هَىْ","kb",""],["يَوْ","kb",""],["يَىْ","kb",""]] }] },
  9: { signe: "قَوْلٌ", blocs: [
  { page: 16, cols: 6, cases: [
    ["ءَامَنَ","kkkk",""],["ءَاوَىٰ","nnnn",""],["ءَانِيَةٍ","kkkkk",""],["إِۦلَٰفِ","nnn",""],["أَيْنَ","kkk",""],["بِهِۦ","nn",""],
    ["جَآءَ","krk",""],["جِا۟ىٓءَ","nnrn",""],["جُوعٍ","kkk",""],["خَوْفٍ","nnn",""],["خَيْرٌ","kkk",""],["دَاوُۥدُ","nnnn",""],
    ["ذَٰلِكَ","kkk",""],["رَضُوا۟","nnnn",""],["شَآءَ","krk",""],["مَٰلِكِ","nnn",""],["شَىْءٍ","kkk",""],["طَغَىٰ","nnn",""],
    ["طَغَوْا","kkkk",""],["طَيْرًا","nnnn",""],["عَادٍ","kkk",""],["عَلَىٰ","nnn",""],["عَيْنٌ","kkk",""],["فِيهِ","nnn",""],
    ["قَالَ","kkk",""],["قَوْلٌ","nnn",""],["كَانَ","kkk",""],["كَيْدًا","nnnn",""],["كَيْفَ","kkk",""],["لَوْحٍ","nnn",""],
    ["لَيْسَ","kkk",""],["مَالًا","nnnn",""],["نَارًا","kkkk",""],["مَآءٍ","nrn",""],["وَيْلٌ","kkk",""],["يَوْمٍ","nnn",""],
    ["يَرَهُۥ","kkk",""],["حَاسِدٍ","nnnn",""],["حَافِظٌ","kkkk",""],["دَافِقٍ","nnnn",""],["شَاهِدٍ","kkkk",""],["عَابِدٌ","nnnn",""]] },
  { page: 17, cols: 6, cases: [
    ["عَآئِلًا","krkkk",""],["غَاسِقٍ","nnnn",""],["نَاصِرٍ","kkkk",""],["وَالِدٍ","nnnn",""],["أَعُوذُ","kkkk",""],["أَكِيدُ","nnnn",""],
    ["يَخَافُ","kkkk",""],["يَدَاهُ","nnnn",""],["يُقَالُ","kkkk",""],["تُرَابًا","nnnnn",""],["حِسَابًا","kkkkk",""],["سُبَاتًا","nnnnn",""],
    ["سِرَاجًا","kkkkk",""],["سَلَٰمٌ","nnn",""],["شِدَادًا","kkkkk",""],["شَرَابًا","nnnnn",""],["صَوَابًا","kkkkk",""],["طَعَامٍ","nnnn",""],
    ["عَذَابُ","kkkk",""],["عَطَآءً","nnrn",""],["غُثَآءً","kkrk",""],["كِتَابًا","nnnnn",""],["كِرَامًا","kkkkk",""],["لِبَاسًا","nnnnn",""],
    ["لِسَانًا","kkkkk",""],["مَـَٔابًا","nnnnn",""],["مَتَٰعًا","kkkk",""],["مُطَاعٍ","nnnn",""],["مَعَاشًا","kkkkk",""],["مَفَازًا","nnnnn",""],
    ["مِهَٰدًا","kkkk",""],["نَبَاتًا","nnnnn",""],["وِفَاقًا","kkkkk",""],["ثُبُورًا","nnnnn",""],["رَسُولٍ","kkkk",""],["شُهُودٌ","nnnn",""],
    ["قُعُودٌ","kkkk",""],["وُجُوهٌ","nnnn",""],["أَثِيمٍ","kkkk",""],["أَلِيمٍ","nnnn",""],["بَصِيرًا","kkkkk",""],["خَبِيرًا","nnnnn",""],
    ["رَحِيقٍ","kkkk",""],["شَهِيدٌ","nnnn",""],["عَظِيمٍ","kkkk",""],["قَرِيبًا","nnnnn",""],["كَرِيمٍ","kkkk",""],["مَجِيدٌ","nnnn",""],
    ["مُحِيطٌ","kkkk",""],["نَعِيمٍ","nnnn",""],["يَتِيمًا","kkkkk",""],["يَسِيرًا","nnnnn",""],["رُوَيْدًا","kkkkk",""],["قُرَيْشٍ","nnnn",""],
    ["عِيشَةٍ","kkkk","","l2"],["ٱلْمَوْءُۥدَةُ","nnnnnnn","","l2"],["مَوْضُوعَةٌ","kkkkkk","","l2"]] },
  { page: 18, cols: 2, cases: [
    ["مَوَٰزِينُهُۥ","kkkkkk",""],["يَوْمَئِذٍ","nnnnn",""]] }] },
  10: { signe: "أَبْ", blocs: [
  { page: 18, cols: 6, cases: [
    ["أَبْ","kg",""],["إِبْ","kg",""],["أُبْ","kg",""],["أَتْ","ko",""],["إِتْ","ko",""],["أُتْ","ko",""],
    ["أَثْ","kn",""],["إِثْ","kn",""],["أُثْ","kn",""],["أَجْ","kg",""],["إِجْ","kg",""],["أُجْ","kg",""],
    ["أَحْ","kn",""],["إِحْ","kn",""],["أُحْ","kn",""],["أَخْ","kn",""],["إِخْ","kn",""],["أُخْ","kn",""],
    ["أَدْ","kg",""],["إِدْ","kg",""],["أُدْ","kg",""],["أَذْ","kn",""],["إِذْ","kn",""],["أُذْ","kn",""],
    ["أَرْ","kp",""],["إِرْ","kp",""],["أُرْ","kp",""],["أَزْ","kn",""],["إِزْ","kn",""],["أُزْ","kn",""],
    ["أَسْ","kn",""],["إِسْ","kn",""],["أُسْ","kn",""],["أَشْ","kn",""],["إِشْ","kn",""],["أُشْ","kn",""],
    ["أَصْ","kn",""],["إِصْ","kn",""],["أُصْ","kn",""],["أَضْ","kn",""],["إِضْ","kn",""],["أُضْ","kn",""],
    ["أَطْ","kg",""],["إِطْ","kg",""],["أُطْ","kg",""],["أَظْ","kn",""],["إِظْ","kn",""],["أُظْ","kn",""]] }] },
  11: { signe: "أَنْتَ", blocs: [
  { page: 19, cols: 6, lignes: true, cases: [["أَنْتَ","krk",""],["إِهْدِ","nnn",""],["بَعْدُ","kkk",""],["بَطْشَ","ngn",""],["سَعْىَ","kkk",""],["كُنْتُ","nrn",""]] },
  { page: 19, cols: 6, lignes: true, cases: [["لَسْتَ","kkk",""],["أَمْرٍ","nnn",""],["بَرْدًا","kkkk",""],["جَمْعًا","nnnn",""],["حَبْلُ","kgk",""],["خُسْرٍ","nnn",""]] },
  { page: 19, cols: 6, lignes: true, cases: [["خَلْقًا","kkkk",""],["سَبْحًا","ngnn",""],["سَبْقًا","kgkk",""],["شَأْنُ","nnn",""],["صُبْحًا","kgkk",""],["ضَبْحًا","ngnn",""]] },
  { page: 19, cols: 5, lignes: true, cases: [["عَبْدًا","kgkk",""],["عَدْنٍ","ngn",""],["عَشْرٍ","kkk",""],["عَصْفٍ","nnn",""],["غَرْقًا","kkkk",""]] },
  { page: 19, cols: 6, lignes: true, cases: [["غُلْبًا","kkkk",""],["فَصْلُ","nnn",""],["قَدْحًا","kgkk",""],["قَضْبًا","nnnn",""],["كَأْسًا","kkkk",""],["كَدْحًا","ngnn",""]] },
  { page: 19, cols: 6, lignes: true, cases: [["لَغْوًا","kkkk",""],["مِسْكٌ","nnn",""],["نَخْلًا","kkkk",""],["نَشْطًا","nnnn",""],["نَفْسٍ","kkk",""],["نَقْعًا","ngnn",""]] },
  { page: 19, cols: 6, lignes: true, cases: [["يُسْرًا","kkkk",""],["أَبْقَىٰ","ngnn",""],["تَرْضَىٰ","kkkk",""],["تَنْسَىٰ","nrnn",""],["يَخْشَىٰ","kkkk",""],["يَسْعَىٰ","nnnn",""]] },
  { page: 19, cols: 5, lignes: true, cases: [["يَتْلُوا۟","kkkkk",""],["يَدْعُوا۟","ngnnn",""],["تَجْرِى","kgkk",""],["يَهْدِى","nnnn",""],["يُغْنِى","kkkk",""]] },
  { page: 19, cols: 5, lignes: true, cases: [["أَلْقَتْ","kkkk",""],["أَمْهِلْ","nnnn",""],["إِقْرَأْ","kgkk",""],["فَٱرْغَبْ","nnnng",""],["فَٱنْصَبْ","kkrkg",""]] },
  { page: 20, cols: 5, lignes: true, cases: [["وَٱنْحَرْ","kkkkk",""],["أَخْرَجَ","nnnn",""],["أَرْسَلَ","kkkk",""],["أَغْطَشَ","nnnn",""],["أَفْلَحَ","kkkk",""]] },
  { page: 20, cols: 5, lignes: true, cases: [["أَكْرَمَ","kkkk",""],["أَلْهَمَ","nnnn",""],["أَنْشَرَ","krkk",""],["أَنْقَضَ","nrnn",""],["دَمْدَمَ","kkkk",""]] },
  { page: 20, cols: 5, lignes: true, cases: [["عَسْعَسَ","kkkk",""],["أَعْبُدُ","nnnn",""],["نَعْبُدُ","kkkk",""],["يَخْرُجُ","nnnn",""],["يَحْسَبُ","kkkk",""]] },
  { page: 20, cols: 5, lignes: true, cases: [["يَشْرَبُ","kkkk",""],["يَشْهَدُ","nnnn",""],["تَرْهَقُ","kkkk",""],["تَعْرِفُ","nnnn",""],["أُقْسِمُ","kgkk",""]] },
  { page: 20, cols: 5, lignes: true, cases: [["يُبْدِئُ","kgkk",""],["يُنْفَخُ","nrnn",""],["يَنْقَلِبُ","krkkk",""],["يُوَسْوِسُ","nnnnn",""],["ثَقُلَتْ","kkkk",""]] },
  { page: 20, cols: 4, lignes: true, cases: [["حُشِرَتْ","kkkk",""],["سُطِحَتْ","nnnn",""],["كُشِطَتْ","kkkk",""],["نُشِرَتْ","nnnn",""]] },
  { page: 20, cols: 5, lignes: true, cases: [["نُصِبَتْ","kkkk",""],["أَثَرْنَ","nnnn",""],["وَسَطْنَ","kkgk",""],["فَرَغْتَ","nnnn",""],["تَأْتُونَ","kkkkk",""]] },
  { page: 20, cols: 4, lignes: true, cases: [["يُسْقَوْنَ","kkkkk",""],["يَفْعَلُونَ","nnnnnn",""],["يَعْمَلُونَ","kkkkkk",""],["يَعْلَمُونَ","nnnnnn",""]] },
  { page: 20, cols: 4, lignes: true, cases: [["يَضْحَكُونَ","kkkkkk",""],["يَكْسِبُونَ","nnnnnn",""],["يَدْخُلُونَ","kgkkkk",""],["يَنْظُرُونَ","nrnnnn",""]] },
  { page: 20, cols: 5, lignes: true, cases: [["تَعْبُدُونَ","kkkkkk",""],["أَنْعَمْتَ","nnnnn",""],["أَنْذَرْنَا","krkkkk",""],["أَنْزَلْنَا","nrnnnn",""],["خَلَقْنَا","kkgkk",""]] },
  { page: 21, cols: 5, lignes: true, cases: [["رَفَعْنَا","kkkkk",""],["وَضَعْنَا","nnnnn",""],["نُطْفَةٍ","kgkk",""],["عِبْرَةٌ","ngnn",""],["زَجْرَةٌ","kgkk",""]] },
  { page: 21, cols: 4, lignes: true, cases: [["تَذْكِرَةٌ","kkkkk",""],["مُسْفِرَةٌ","nnnnn",""],["مُؤْصَدَةٌ","kkkkk",""],["مَسْغَبَةٍ","nnnnn",""]] },
  { page: 21, cols: 5, lignes: true, cases: [["مَقْرَبَةٍ","kgkkk",""],["مَتْرَبَةٍ","nnnnn",""],["تَضْلِيلٍ","kkkkk",""],["تَقْوِيمٍ","ngnnn",""],["تَكْذِيبٍ","kkkkk",""]] },
  { page: 21, cols: 4, lignes: true, cases: [["تَسْنِيمٍ","kkkkk",""],["مِسْكِينًا","nnnnnn",""],["مَمْنُونٍ","kkkkk",""],["مَحْفُوظٍ","nnnnn",""]] },
  { page: 21, cols: 4, lignes: true, cases: [["مَخْتُومٍ","kkkkk",""],["مَسْرُورًا","nnnnnn",""],["مَشْهُودٍ","kkkkk",""],["أَبْوَابًا","ngnnnn",""]] },
  { page: 21, cols: 5, lignes: true, cases: [["مَصْفُوفَةٍ","kkkkkk",""],["أَزْوَٰجًا","nnnnn",""],["أَشْتَاتًا","kkkkkk",""],["إِطْعَٰمٌ","ngnn",""],["أَعْنَٰبًا","kkkkk",""]] },
  { page: 21, cols: 5, lignes: true, cases: [["أَفْوَاجًا","kkkkkk",""],["أَلْفَافًا","nnnnnn",""],["قُرْءَانٌ","kkkkk",""],["ٱلْحَمْدُ","nnnnn",""],["وَٱلْفَجْرِ","kkkkgk",""]] },
  { page: 21, cols: 3, lignes: true, cases: [["وَٱلْفَتْحُ","kkkkkk",""],["وَٱلْعَصْرِ","nnnnnn",""],["مِنَ ٱلْمُعْصِرَٰتِ","kkkkkkkkk",""]] },
  { page: 21, cols: 3, lignes: true, cases: [["مَعَ ٱلْعُسْرِ","kkkkkkk",""],["مَا ٱلْقَارِعَةُ","nnnnnnnnn",""],["وَإِذَا ٱلْمَوْءُۥدَةُ","kkkkkkkkkkk",""]] },
  { page: 21, cols: 2, lignes: true, cases: [["يَنْظُرُ ٱلْمَرْءُ","krkkkkkkk",""],["كَٱلْفَرَاشِ ٱلْمَبْثُوثِ","nnnnnnnnnngnnn",""]] },
  { page: 22, cols: 2, lignes: true, cases: [["كَٱلْعِهْنِ ٱلْمَنْفُوشِ","kkkkkkkkkrkkk",""],["لَيْلَةُ ٱلْقَدْرِ","nnnnnnngn",""]] },
  { page: 22, cols: 2, lignes: true, cases: [["أَخْرَجَتِ ٱلْأَرْضُ","kkkkkkkkkk",""],["مِنْ أَهْلِ ٱلْكِتَٰبِ","nnnnnnnnnn",""]] },
  { page: 22, cols: 2, lignes: true, cases: [["عِنْدَ ذِى ٱلْعَرْشِ","krkkkkkkkk",""],["يَمْنَعُونَ ٱلْمَاعُونَ","nnnnnnnnnnnnn",""]] },
  { page: 22, cols: 1, lignes: true, cases: [["وَهُوَ ٱلْغَفُورُ ٱلْوَدُودُ ذُو ٱلْعَرْشِ ٱلْمَجِيدُ","kkkkkkkkkkkkkkkkkkkkkkkkkkkk",""]] },
  { page: 22, cols: 1, lignes: true, cases: [["لَقَدْ خَلَقْنَا ٱلْإِنْسَٰنَ فِىٓ أَحْسَنِ تَقْوِيمٍ","nngnngnnnnnrnnnrnnnnngnnn",""]] },
  { page: 22, cols: 2, lignes: true, cases: [["أَعْطَيْنَٰكَ ٱلْكَوْثَرَ","kkkkkkkkkkkk",""],["ءَآلْـَٰٔنَ","nrnnn",""]] }] },
  12: { signe: "بَّ", blocs: [
  { page: 22, cols: 7, cases: [
    ["أَبَّ","kk","k","","b"],["أَبِّ","kk","k","","b"],["أَبُّ","kk","k","","b"],["إِبَّ","kk","k","","b"],["إِبِّ","kk","k","","b"],["إِبُّ","kk","k","","b"],["أُبَّ","kk","k","","b"],
    ["أُبِّ","kk","k","","b"],["أُبُّ","kk","k","","b"],["أَبًّا","kkk","k","","b"],["أَبٍّ","kk","k","","b"],["أَبٌّ","kk","k","","b"],["إِبًّا","kkk","k","","b"],["إِبٍّ","kk","k","","b"],
    ["إِبٌّ","kk","k","","b"],["أُبًّا","kkk","k","","b"],["أُبٍّ","kk","k","","b"],["أُبٌّ","kk","k","","b"],["أَتَّ","kk","k","","b"],["أَتِّ","kk","k","","b"],["أَتُّ","kk","k","","b"]] },
  { page: 23, cols: 7, cases: [
    ["إِتَّ","kk","k","","b"],["إِتِّ","kk","k","","b"],["إِتُّ","kk","k","","b"],["أُتَّ","kk","k","","b"],["أُتِّ","kk","k","","b"],["أُتُّ","kk","k","","b"],["أَتًّا","kkk","k","","b"],
    ["أَتٍّ","kk","k","","b"],["أَتٌّ","kk","k","","b"],["إِتًّا","kkk","k","","b"],["إِتٍّ","kk","k","","b"],["إِتٌّ","kk","k","","b"],["أُتًّا","kkk","k","","b"],["أُتٍّ","kk","k","","b"],
    ["أُتٌّ","kk","k","","b"],["أَثَّ","kk","k","","b"],["أَثِّ","kk","k","","b"],["أَثُّ","kk","k","","b"],["إِثَّ","kk","k","","b"],["إِثِّ","kk","k","","b"],["إِثُّ","kk","k","","b"],
    ["أُثَّ","kk","k","","b"],["أُثِّ","kk","k","","b"],["أُثُّ","kk","k","","b"],["أَثًّا","kkk","k","","b"],["أَثٍّ","kk","k","","b"],["أَثٌّ","kk","k","","b"],["إِثًّا","kkk","k","","b"],
    ["إِثٍّ","kk","k","","b"],["إِثٌّ","kk","k","","b"],["أُثًّا","kkk","k","","b"],["أُثٍّ","kk","k","","b"],["أُثٌّ","kk","k","","b"],["أَجَّ","kk","k","","b"],["أَجِّ","kk","k","","b"],
    ["أَجُّ","kk","k","","b"],["إِجَّ","kk","k","","b"],["إِجِّ","kk","k","","b"],["إِجُّ","kk","k","","b"],["أُجَّ","kk","k","","b"],["أُجِّ","kk","k","","b"],["أُجُّ","kk","k","","b"],
    ["أَجًّا","kkk","k","","b"],["أَجٍّ","kk","k","","b"],["أَجٌّ","kk","k","","b"],["إِجًّا","kkk","k","","b"],["إِجٍّ","kk","k","","b"],["إِجٌّ","kk","k","","b"],["✣"]] }] },
  13: { signe: "عَدَّدَ", blocs: [
  { page: 23, cols: 5, lignes: true, cases: [["بُرِّزَ","kkk",""],["حُصِّلَ","nnn",""],["صَدَّقَ","kkk",""],["عَدَّدَ","nnn",""],["قَدَّرَ","kkk",""]] },
  { page: 23, cols: 6, lignes: true, cases: [["كَذَّبَ","kkk",""],["نَعَّمَ","nnn",""],["يَظُنُّ","kkr",""],["يَحُضُّ","nnn",""],["جَنَّةٍ","krk",""],["ذَرَّةٍ","nnn",""]] },
  { page: 24, cols: 5, lignes: true, cases: [["قُوَّةٍ","kkk",""],["كَرَّةٌ","nnn",""],["سُعِّرَتۡ","kkkk",""],["قَدَّمَتۡ","nnnn",""],["كَذَّبَتۡ","kkkk",""]] },
  { page: 24, cols: 5, lignes: true, cases: [["زُوِّجَتۡ","kkkk",""],["سُجِّرَتۡ","nnnn",""],["فُجِّرَتۡ","kkkk",""],["سُيِّرَتۡ","nnnn",""],["عُطِّلَتۡ","kkkk",""]] },
  { page: 24, cols: 5, lignes: true, cases: [["كُوِّرَتۡ","kkkk",""],["تَطَّلِعُ","nnnn",""],["تُحَدِّثُ","kkkk",""],["نُيَسِّرُ","nnnn",""],["هُمُ ٱلبَيِّنَةُ","kkkkkkkk",""]] },
  { page: 24, cols: 5, lignes: true, cases: [["قَيِّمَةٌ","nnnn",""],["عَشِيَّةً","kkkk",""],["مُذَكِّرٌ","nnnn",""],["أَيَّانَ","kkkk",""],["إِيَّاكَ","nnnn",""]] },
  { page: 24, cols: 6, lignes: true, cases: [["لِلّٰهِ","kkk",""],["تَجَلَّىٰ","nnnn",""],["تَصَدَّىٰ","kkkk",""],["تَزَكَّىٰ","nnnn",""],["تَوَلَّىٰ","kkkk",""],["تَوَّابًا","nnnnn",""]] },
  { page: 24, cols: 5, lignes: true, cases: [["ثَجَّاجًا","kkkkk",""],["غَسَّاقًا","nnnnn",""],["فَعَّالٌ","kkkk",""],["كِذَّابًا","nnnnn",""],["وَهَّاجًا","kkkkk",""]] },
  { page: 24, cols: 4, lignes: true, cases: [["مُمَدَّدَةٍ","kkkkk",""],["مُكَرَّمَةٍ","nnnnn",""],["مُطَهَّرَةٍ","kkkkk",""],["وَٱلسَّمَآءِ","nnnnnrn",""]] },
  { page: 24, cols: 3, lignes: true, cases: [["وَٱلتَّرَآئِبِ","kkkkkrkk",""],["وَٱلنَّٰشِطَٰتِ","nnnrnnn",""],["وَٱلنَّٰزِعَٰتِ","kkkrkkk",""]] },
  { page: 24, cols: 3, lignes: true, cases: [["وَٱلسَّٰبِحَٰتِ","kkkkkkk",""],["فَٱلسَّابِقَٰتِ","nnnnnnnn",""],["فَٱلمُدَبِّرَٰتِ","kkkkkkkk",""]] },
  { page: 24, cols: 3, lignes: true, cases: [["تُبۡلَى ٱلسَّرَآئِرُ","kgkkkkkkrkk",""],["فَمَهِّلِ ٱلكَٰفِرِينَ","nnnnnnnnnnn",""],["بِٱلخُنَّسِ","kkkkrk",""]] },
  { page: 25, cols: 2, lignes: true, cases: [["ٱلجَوَارِ ٱلكُنَّسِ","kkkkkkkkkrk",""],["ٱهۡدِنَا ٱلصِّرَٰطَ ٱلمُسۡتَقِيمَ","nnnnnnnnnnnnnnnnnn",""]] }] },
  14: { signe: "تَبَّتۡ", blocs: [
  { page: 25, cols: 6, lignes: true, cases: [["مُرُّوا","kkkk",""],["رَبِّى","nnn",""],["مُدَّتۡ","kkk",""],["حُقَّتۡ","nnn",""],["خَفَّتۡ","kkk",""],["تَبَّتۡ","nnn",""]] },
  { page: 25, cols: 4, lignes: true, cases: [["تَخَلَّتۡ","kkkk",""],["قَدَّمَتۡ","nnnn",""],["وَٱلصُّبۡحِ","kkkkgk",""],["وَٱلشَّمۡسِ","nnnnnn",""]] },
  { page: 25, cols: 4, lignes: true, cases: [["وَٱلشَّفۡعِ","kkkkkk",""],["بِٱلصَّبۡرِ","nnnngn",""],["وَٱلصَّيۡفِ","kkkkkk",""],["وَٱلَّيۡلِ","nnnnn",""]] },
  { page: 25, cols: 4, lignes: true, cases: [["وَٱلتِّينِ","kkkkkk",""],["وَٱلزَّيۡتُونِ","kkkkkkkk",""],["سِجِّيلٍ","nnnn",""],["سِجِّينٌ","kkkk",""]] },
  { page: 25, cols: 3, lignes: true, cases: [["مُنۡفَكِّينَ","krkkkk",""],["فَإِنَّ ٱلجَنَّةَ","nnrnnnrn",""],["لِحُبِّ ٱلخَيۡرِ","kkkkkkkk",""]] },
  { page: 25, cols: 2, lignes: true, cases: [["إِذَا ٱلسَّمَآءُ ٱنۡشَقَّتۡ","kkkkkkkrkkrkkk",""],["مَا ٱلطَّارِقُ ٱلنَّجۡمُ","nnnnnnnnnnrgn",""]] },
  { page: 25, cols: 2, lignes: true, cases: [["ٱلثَّاقِبُ","nnnnnn",""],["مِنۡ شَرِّ ٱلوَسۡوَاسِ ٱلخَنَّاسِ","krkkkkkkkkkkkkrkk",""]] }] },
  15: { signe: "يَذَّكَّرُ", blocs: [
  { page: 25, cols: 2, lignes: true, cases: [["يَزَّكَّىٰ","nnnn",""],["يَذَّكَّرُ","kkkk",""]] },
  { page: 26, cols: 4, lignes: true, cases: [["ٱلمُدَّثِّرُ","nnnnnn",""],["ٱلمُزَّمِّلُ","kkkkrk",""],["عِلِّيِّينَ","nnnnn",""],["عِلِّيُّونَ","kkkkk",""]] },
  { page: 26, cols: 3, lignes: true, cases: [["إِنَّ ٱلَّذِينَ","nrnnnnn",""],["إِلَّا ٱلَّذِينَ","kkkkkkkk",""],["مِنۡ","nr",""]] },
  { page: 26, cols: 2, lignes: true, cases: [["شَرِّ ٱلنَّفَّٰثَٰتِ","nnnnrnnn",""],["فَعَّالٌ لِّمَا يُرِيدُ","kkkkkkkkkkk",""]] }] },
  16: { signe: "دَآبَّةٍ", blocs: [
  { page: 26, cols: 4, lignes: true, cases: [["ضَآلًّا","krkk",""],["دَآبَّةٍ","nrnn",""],["حَآجَّكَ","krkk",""],["حَآجُّوكَ","nrnnn",""]] },
  { page: 26, cols: 3, lignes: true, cases: [["لَضَآلُّونَ","kkrkkk",""],["وَلَا ٱلضَّآلِّينَ","nnnnnnrnnn",""],["أَتُحَآجُّوٓنِّى","kkkrkrrk",""]] },
  { page: 26, cols: 3, lignes: true, cases: [["وَلَا تَحَٰٓضُّونَ","nnnnnnnn",""],["وَٱلصَّٰٓفَّٰتِ","kkkkkk",""],["جَآءَتِ","nrnn",""]] },
  { page: 26, cols: 2, lignes: true, cases: [["ٱلصَّآخَّةُ","nnnrnn",""],["فَإِذَا جَآءَتِ ٱلطَّآمَّةُ ٱلكُبۡرَىٰ","kkkkkrkkkkkrrkkkkgkk",""]] }] },
  17: { signe: "إِنَّآ", blocs: [
  { page: 26, cols: 4, lignes: true, cases: [["جَزَآءً","nnrn",""],["ٱلمَلَٰٓئِكَةُ","kkkkkkk",""],["إِنَّآ أَعۡطَيۡنَٰكَ","nrrnnnnnn",""],["إِلَيۡنَآ","kkkkr",""]] },
  { page: 27, cols: 7, lignes: true, cases: [["إِيَابَهُمۡ","kkkkkk",""],["○","o",""],["خَيۡرًا يَرَهُۥ","nnnnnnn",""],["○","o",""],["شَرًّا يَرَهُۥ","kkkkkk",""],["○","o",""],["مِيقَٰتًا","nnnnn",""]] },
  { page: 27, cols: 3, lignes: true, cases: [["يَوۡمَ","nnn",""],["فَمَن يَعۡمَلۡ","kkrkkkk",""],["يَوۡمَئِذٍ يَصۡدُرُ","nnnnnnnnn",""]] },
  { page: 27, cols: 3, lignes: true, cases: [["ٱلنَّاسُ","nnrnn",""],["مِن رَّبِّكَ","kkkkk",""],["رَسُولٌ مِّنَ ٱللّٰهِ","nnnnnnnnnn",""]] },
  { page: 27, cols: 2, lignes: true, cases: [["صُحُفًا مُّطَهَّرَةً","kkkkkkkkk",""],["صَفًّا لَّا يَتَكَلَّمُونَ","nnnnnnnnnnnn",""]] },
  { page: 27, cols: 2, lignes: true, cases: [["قُلُوبٌ يَوۡمَئِذٍ وَاجِفَةٌ أَبۡصَٰرُهَا","kkkkkkkkkkkkkkkgkkkk",""],["سِرَاجًا","nnnnn",""]] },
  { page: 27, cols: 6, lignes: true, cases: [["وَهَّاجًا","nnnnn",""],["○","o",""],["وَأَنزَلۡنَا","kkrkkkk",""],["أَكۡلًا لَّمًّا","nnnnnrn",""],["○","o",""],["وَتُحِبُّونَ","nnnnnn",""]] },
  { page: 27, cols: 5, lignes: true, cases: [["ٱلمَالَ حُبًّا جَمًّا","nnnnnnnnnrn",""],["○","o",""],["غُثَآءً أَحۡوَىٰ","kkrkkkkk",""],["○","o",""],["مُعۡتَدٍ","nnnn",""]] },
  { page: 27, cols: 3, lignes: true, cases: [["أَثِيمٍ","nnnn",""],["إِذَا تُتۡلَىٰ","nnnnnnn",""],["نَارًا حَامِيَةً تُسۡقَىٰ مِنۡ","kkkkkkkkkkkkkkk",""]] },
  { page: 27, cols: 4, lignes: true, cases: [["عَيۡنٍ ءَانِيَةٍ","kkkkkkkk",""],["○","o",""],["مَنۢ بَخِلَ","nrnnn",""],["لَيُنۢبَذَنَّ","kkrkkr",""]] },
  { page: 27, cols: 3, lignes: true, cases: [["مِنۢ بَعۡدِ","nrnnn",""],["مِنۢ بَيۡنِ ٱلصُّلۡبِ","krkkkkkkkk",""],["لَنَسۡفَعَۢا","nnnnnn",""]] },
  { page: 28, cols: 3, lignes: true, cases: [["بِٱلنَّاصِيَةِ","nnnrnnnn",""],["بِذَنۢبِهِمۡ","kkrkkk",""],["مُطَهَّرَةِۭ بِأَيۡدِى","nnnnnnnnnn",""]] },
  { page: 28, cols: 4, lignes: true, cases: [["سَفَرَةٍ كِرَامِۭ بَرَرَةٍ","nnnnnnnnnnnn",""],["○","o",""],["هُمۡ فِيهَا","kkkkkk",""],["لَكُمۡ دِينُكُمۡ","nnnnnnnn",""]] },
  { page: 28, cols: 3, lignes: true, cases: [["وَلِيَ دِينِ","nnnnnn",""],["إِنَّ رَبَّهُم بِهِمۡ","krkkkrkkk",""],["تَرۡمِيهِم","nnnnnr",""]] },
  { page: 28, cols: 4, lignes: true, cases: [["بِحِجَارَةٍ","nnnnnn",""],["لَهُم مَّا يَشَآءُونَ","kkrkkkkrkkk",""],["مِمَّ","nr",""],["ٱللّٰهُمَّ","kkkkr",""]] },
  { page: 28, cols: 4, colonnes: "minmax(0, .5fr) minmax(0, 1.1fr) minmax(0, 1.1fr) minmax(0, 1.5fr)", cases: [
    ["رقم","nnn","","libre"],["طريقة الكتابة","rrrrrrrrrrrr","","libre"],["طريقة القراءة","gggggggggggg","","libre"],["رقم السورة ورقم الآية","rrrrrrrrnnnnnnnnnn","","libre"],["١","k","","libre"],["أَنَا۟","rrr","",""],["أَنَ","gg","",""],["في أي موضع","rrrrrrrr","","libre"],["٢","k","","libre"],["يَبۡصُۜطُ","rrrr","",""],["يَبۡسُطُ","gggg","",""],["٢ ، ٢٤٥","kkkkk","","libre"],["٣","k","","libre"],["أَفَإِي۟ن","rrrrr","",""],["أَفَئِن","gggg","",""],["٣ ، ١٤٤ / ٢١ ، ٣٤","kkkkkkkkkkk","","libre"],["٤","k","","libre"],["بَصۜۡطَةً","rrrr","",""],["بَسۡطَةً","gggg","",""],["٧ ، ٦٩","kkkk","","libre"],["٥","k","","libre"],["مَلَإِي۟هِ","rrrrr","",""],["مَلَئِهِ","gggg","",""],["في أي موضع","rrrrrrrr","","libre"],["٦","k","","libre"],["ثَمُودَا۟","rrrrr","",""],["ثَمُودَ","gggg","",""],["١١ ، ٦٨ / ٢٥ ، ٣٨ / ٢٩ ، ٣٨ / ٥٣ ، ٥١","kkkkkkkkkkkkkkkkkkkkkkk","","libre"],["٧","k","","libre"],["لِتَتۡلُوَا۟","rrrrrr","",""],["لِتَتۡلُوَ","ggggg","",""],["١٣ ، ٣٠","kkkkk","","libre"],["٨","k","","libre"],["لَن نَّدۡعُوَا۟","rrrrrrr","",""],["لَن نَّدۡعُوَ","gggggg","",""],["١٨ ، ١٤","kkkkk","","libre"],["٩","k","","libre"],["لِشَا۟يۡءٍ","rrrrr","",""],["لِشَيۡءٍ","gggg","",""],["١٨ ، ٢٣","kkkkk","","libre"],["١٠","kk","","libre"],["لَّٰكِنَّا۟","rrrr","",""],["لَٰكِنَّ","ggg","",""],["١٨ ، ٣٨","kkkkk","","libre"],["١١","kk","","libre"],["لَأَا۟ذۡبَحَنَّهُۥ","rrrrrrrr","",""],["لَأَذۡبَحَنَّهُۥ","ggggggg","",""],["٢٧ ، ٢١","kkkkk","","libre"],["١٢","kk","","libre"],["سَلَٰسِلَا۟","rrrrr","",""],["سَلَاسِلَ","ggggg","",""],["٧٦ ، ٤","kkkk","","libre"],["١٣","kk","","libre"],["قَوَارِيرَا۟","rrrrrrr","",""],["قَوَارِيرَ","gggggg","",""],["٧٦ ، ١٦","kkkkk","","libre"],["١٤","kk","","libre"],["وَمَلَإِي۟هِمۡ","rrrrrrr","",""],["وَمَلَئِهِمۡ","gggggg","",""],["١٠ ، ٨٣","kkkkk","","libre"],["١٥","kk","","libre"],["لِيَبۡلُوَا۟","rrrrrr","",""],["لِيَبۡلُوَ","ggggg","",""],["٤٧ ، ٤","kkkk","","libre"],["١٦","kk","","libre"],["لِيَرۡبُوَا۟","rrrrrr","",""],["لِيَرۡبُوَ","ggggg","",""],["٣٠ ، ٣٩","kkkkk","","libre"]] }] }
};
// Les trois familles de lettres du livre, d'où viennent les couleurs des voyelles : gorge (or), lèvres (bleu), langue (violet)
const GR_FAMILLES = [["o", "الحُروفُ الحَلْقِيَّة", "أ ه ع ح غ خ"], ["b", "الحُروفُ الشَّفَوِيَّة", "ف و ب م"],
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
// alors que les polices empilent parfois certaines suites (بهم, تحت, يجب) : un liant invisible (ZWJ) après chaque lettre garde la liaison
// et empêche ces empilements. Seul لا garde sa ligature, obligatoire ; une case « pile » garde l'empilement, comme dans le livre.
// Les navigateurs donnent à un signe (voyelle, madd) la couleur de sa lettre, même dans son propre <span> : le mot s'écrit donc
// deux fois, l'un sur l'autre. Dessous, le mot entier dans la couleur des signes ; dessus, le même mot dans la couleur de chaque
// lettre, écrit avec une copie de la police dont les signes sont vides (css/polices/mufrad-lettres.woff2). Avec ses signes,
// la police allonge parfois une lettre (sous un madd) : la couche du dessus garde donc les signes pour tomber exactement sur l'autre.
function grMot([t, c, v, cl, a]) {
  c = c || "k".repeat(grBases(t).length);
  const avant = t.startsWith("~") ? ZWJ : "", apres = t.endsWith("~") ? ZWJ : "";
  const groupes = [];   // chaque lettre suivie de ses signes
  for (const ch of t.replace(/~/g, "")) { if (groupes.length && GR_SIGNE.test(ch)) groupes[groupes.length - 1].s += ch; else groupes.push({ l: ch, s: "" }); }
  // Le livre dessine لا de plusieurs façons : la case « laN » prend le dessin N, demandé à la police par un sélecteur de
  // variante invisible (U+FE00 + N) après l'alif (outils/police_lettres.py)
  const va = /(?:^|\s)la(\d)(?:\s|$)/.exec(cl || "");
  if (va) groupes.forEach((g, i) => { if (i && groupes[i - 1].l === "ل" && "اأإآ".includes(g.l)) g.x = String.fromCharCode(0xFE00 + +va[1]); });
  // Le livre dessine aussi d'autres lettres autrement dans certaines suites (le kaf long ou court de كا, le لح empilé) : la case
  // « vI-N » donne le dessin N à sa I-e lettre, par le même sélecteur, juste après la lettre (avant ses voyelles)
  // (sélecteurs U+FE00 à U+FE0F pour N de 0 à 15, puis U+E0100 et suivants)
  for (const [, i, n] of (cl || "").matchAll(/(?:^|\s)v(\d+)-(\d+)(?=\s|$)/g)) if (groupes[i - 1]) groupes[i - 1].x = String.fromCodePoint(+n < 16 ? 0xFE00 + +n : 0xE00F0 + +n);
  const lie = !t.includes("لا") && !(cl || "").includes("pile");
  // Un lam suivi d'un alif, même avec une voyelle entre les deux (لَا, لًا) : jamais de liant, il casserait la ligature et
  // collerait l'alif au lam (ـلـا), alors que le livre dessine toujours لا
  const lamAlif = i => groupes[i].l === "ل" && "اأإآ".includes(groupes[i + 1].l);
  const lien = i => lie && i < groupes.length - 1 && !GR_SANS_LIEN.includes(groupes[i].l) && groupes[i + 1].l !== " " && !lamAlif(i) ? ZWJ : "";
  let k = 0;   // couleur de chaque lettre (les espaces n'en ont pas)
  const coul = groupes.map(g => g.l === " " ? "" : c[k++]);
  const ecrire = cs => groupes.map((g, i) => g.l === " " ? " " : `<span class="gr-${cs[i]}">${g.l}${g.x || ""}${g.s}${lien(i)}</span>`).join("");
  const lettres = ecrire(coul);
  // لا s'écrit d'un seul glyphe, coloré comme le lam. Le livre montre l'alif d'une autre couleur : une couche par-dessus,
  // écrite avec une copie qui n'a que l'alif de لا (css/polices/mufrad-alif.woff2), où le lam prend la couleur de son alif
  const alifs = coul.map((x, i) => groupes[i].l === "ل" && "اأإآ".includes((groupes[i + 1] || {}).l) ? coul[i + 1] : x);
  const alif = !(cl || "").includes("texte") && alifs.some((x, i) => x !== coul[i])
    ? `<span class="gr-la">${avant}${ecrire(alifs)}${apres}</span>` : "";
  const plein = avant + groupes.map((g, i) => g.l + (g.x || "") + g.s + lien(i)).join("") + apres;
  const signes = groupes.some(g => g.s);
  const couleur = v === "auto" ? grFamille(groupes[0].l) : v || "k";
  // Petit alif, petit wāw, petit yā', shadda d'une autre couleur (leçons 7 et 12) : une couche de plus entre les deux, écrite
  // avec une copie qui ne garde que ces signes-là (css/polices/mufrad-petits.woff2)
  const petits = a ? `<span class="gr-a gr-${a}">${plein}</span>` : "";
  return `<span class="gr-mot" lang="ar" dir="rtl" data-t="${plein}">${signes && v
    ? `<span class="gr-v gr-${couleur}">${plein}</span>${petits}<span class="gr-l">${avant}${lettres}${apres}</span>` : avant + lettres + apres}${alif}</span>`;
}
// Une case de texte qui passe à la ligne (en-têtes et références du tableau de la page 28) : chaque mot dans la couleur de sa
// première lettre
function grLibre([t, c]) {
  let k = 0;
  return t.split(" ").map(m => { const n = grBases(m).length, cl = (c || "k")[k] || "k"; k += n; return `<span class="gr-${cl}">${m}</span>`; }).join(" ");
}
// Les familles de lettres, chacune sur sa ligne : son nom, puis ses lettres dans sa couleur
const grFamilles = fs => fs.map(([cl, nom, ls]) => `<p lang="ar">${nom} : <span class="gr-${cl}">${ls}</span></p>`).join("");
// Comme dans le livre (page 12), les cases vides de la dernière rangée portent les familles de la gorge et des lèvres ; celle
// de la langue, plus longue, passe sous le tableau
function grLegende(bl) {
  const vides = bl.legende ? (bl.cols - bl.cases.length % bl.cols) % bl.cols : 0;
  return vides ? `<div class="gr-legende-case" style="grid-column: span ${vides}">${grFamilles(GR_FAMILLES.slice(0, 2))}</div>` : "";
}
// Numéro de la leçon d'après l'adresse : #graphies pour la leçon 2 (première ouverte), #graphies-3 pour la leçon 3…
const grNumero = () => { const r = route(); return r === "graphies" ? 2 : +r.split("-")[1]; };
// Une case d'une page : texte libre, ornement, ou mot qu'on touche pour le voir en grand (act : le geste envoyé)
function grCase(c, id, choisi, act = "g-pl-gr") {
  if ((c[3] || "").includes("libre")) return `<div class="gr-case libre" lang="ar" dir="rtl"><span>${grLibre(c)}</span></div>`;
  if (!grBases(c[0]).some(l => /[\u0600-\u06FF]/.test(l))) return `<div class="gr-case gr-orne gr-${c[1] || "k"}" aria-hidden="true">${c[0]}</div>`;
  return `<button class="gr-case ${c[3] || ""} ${choisi === id ? "on" : ""}" data-act="${act}" data-id="${id}" aria-label="${esc(c[0].replace(/~/g, ""))}">${grMot(c)}</button>`;
}
function viewGraphies() {
  const n = grNumero(), g = GRAPHIES[n], lecon = LECONS_LIVRE.find(l => l.n === n);
  if (!g || !lecon) { location.hash = "#lire"; return ""; }
  if (grLeconVue !== n) { grLeconVue = n; grChoisi = null; }
  const morceaux = g.blocs.map((bl, b) => ({ lignes: bl.lignes, html: `<div class="gr-page${bl.lignes ? " gr-lignes" : ""}" dir="rtl" style="grid-template-columns: ${bl.colonnes || `repeat(${bl.cols}, minmax(0, 1fr))`}">${bl.cases.map((c, i) => grCase(c, b + "-" + i, grChoisi)).join("")}${grLegende(bl)}</div>
    ${bl.legende ? `<div class="gr-legende" dir="rtl">${grFamilles(GR_FAMILLES.slice(bl.cases.length % bl.cols ? 2 : 0))}</div>` : ""}`,
    num: (g.blocs[b + 1] || {}).page !== bl.page ? `<p class="gr-num">${AR(chiffresAr(bl.page))}</p>` : "" }));
  // Les lignes sans traits d'une même page se suivent sur une seule feuille, sans espace entre elles
  let tableaux = "", feuille = "";
  const fermer = () => { if (feuille) tableaux += `<div class="gr-feuille">${feuille}</div>`; feuille = ""; };
  morceaux.forEach(m => { if (m.lignes) feuille += m.html; else { fermer(); tableaux += m.html; } if (m.num) { fermer(); tableaux += m.num; } });
  fermer();
  const [b, i] = (grChoisi || "").split("-"), choix = grChoisi && g.blocs[+b].cases[+i];
  return `<div class="row between"><h2>${AR(lecon.ar)}</h2><a class="btn small ghost" href="#lire">‹ Leçons</a></div>
    <p class="muted">${esc(lecon.fr)}</p>${tableaux}
    ${choix ? `<div class="pl-bas gr-bas"><div class="gr-case gr-grand ${choix[3] || ""}">${grMot(choix)}</div></div>` : ""}`;
}
// Taille et place de chaque mot d'après son encre, mesurée sur un canevas avec la même police. Comme dans le livre, les mots d'un
// tableau ont tous la même taille et la même ligne de base : la taille fait tenir dans 80 % de la hauteur des cases l'encre au-dessus
// et au-dessous de la ligne pour presque tous les mots (on laisse de côté les 15 % les plus hauts ou les plus bas), et cette encre
// est centrée dans la hauteur. Un mot trop large, trop haut ou trop bas pour sa case rapetisse juste ce qu'il faut, sur la même ligne.
// Chaque mot est centré dans la largeur de sa case.
// Avec line-height 0, la ligne de base est à (A - D) / 2 sous le haut du mot (A, D : hauteurs de la police).
let grCtx = null;
function grMesure(el, taille) {
  grCtx.font = taille + "px " + getComputedStyle(el).fontFamily; grCtx.direction = "rtl"; grCtx.textAlign = "center";
  // Le canevas ne connaît pas le réglage du mim posé sur la ligne (.mligne) : la police donne la même forme au mim de fin
  // suivi d'un anti-liant
  const t = el.firstElementChild.dataset.t;
  return grCtx.measureText(el.closest(".mligne") ? t.replace(/م([\u064B-\u0652\u0670]*)(?=\s|$)/g, "م$1\u200C") : t);
}
// La valeur sous laquelle tombent 85 % des nombres de la liste
const grQuantile = l => [...l].sort((x, y) => x - y)[Math.min(l.length - 1, Math.floor(l.length * 0.85))];
function grPlacerTableau(cases, marge = 0.88) {
  const H = cases[0].clientHeight;
  if (!H) return;
  const e = cases.map(el => grMesure(el, 100));
  const A = grQuantile(e.map(m => m.actualBoundingBoxAscent)), D = grQuantile(e.map(m => m.actualBoundingBoxDescent));
  const k = H * 0.8 / (A + D), base = (H - k * (A + D)) / 2 + k * A;   // taille (pour 100 px) et ligne de base du tableau
  cases.forEach((el, i) => {
    const m = e[i], W = el.clientWidth, mot = el.firstElementChild;
    const kk = Math.min(k, W * marge / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight),
      // un mot tout entier au-dessus (ou au-dessous) de la ligne, comme certains mots empilés du livre, n'a pas de limite de ce côté
      m.actualBoundingBoxAscent > 0 ? (base - H * 0.07) / m.actualBoundingBoxAscent : Infinity,
      m.actualBoundingBoxDescent > 0 ? (H * 0.95 - base) / m.actualBoundingBoxDescent : Infinity);
    mot.style.fontSize = 100 * kk + "px";
    mot.style.top = base - kk * (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + "px";
    mot.style.transform = `translate(calc(-50% + ${kk * (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2}px), 0)`;
  });
}
// Les cases sont à peu près carrées, comme dans le livre : leur hauteur suit la largeur des colonnes, entre 56 et 112 px
// Une ligne sans traits : comme dans le livre, chaque mot prend la place de sa largeur, avec le même blanc autour de chacun
function grColonnes(page) {
  const larg = [...page.children].map(el => el.classList.contains("gr-orne") ? 40
    : (m => m.actualBoundingBoxLeft + m.actualBoundingBoxRight)(grMesure(el, 100)));
  page.style.gridTemplateColumns = larg.map(w => `minmax(0, ${Math.round(w + 80)}fr)`).join(" ");
}
function grPlacerTout() {
  document.querySelectorAll(".gr-page").forEach(page => {
    if (page.classList.contains("gr-lignes")) grColonnes(page);
    const cols = getComputedStyle(page).gridTemplateColumns.split(" ").length;
    // Les lignes sans traits gardent toutes la même hauteur, quel que soit leur nombre de mots
    const large = page.classList.contains("gr-lignes") ? page.clientWidth / 5 : page.clientWidth / cols * 1.05;
    // Dans un pas de lecture (js/lecture/pas.js), les cases restent plus basses : l'écran tient sans défiler
    const haut = page.closest(".lp") ? 76 : page.classList.contains("gr-lignes") ? 96 : 112;
    // La rangée « Vous pouvez déjà déchiffrer » (page « Lire l'arabe ») garde la hauteur que lui donne la feuille de style
    if (page.clientWidth && !page.classList.contains("lire-mots")) page.style.gridAutoRows = Math.round(Math.max(page.closest(".lp") ? 50 : 56, Math.min(haut, large))) + "px";
    // En ligne, les mots ne sont séparés que par le blanc de leur case : on en laisse davantage
    grPlacerTableau([...page.querySelectorAll(".gr-case:not(.gr-orne):not(.libre)")], page.classList.contains("gr-lignes") ? 0.74 : 0.88);
  });
  // La grande case du bas s'élargit pour un mot long, jusqu'à toute la largeur de l'écran : le mot garde la taille que lui donne
  // la hauteur de la case au lieu de rapetisser au milieu de blancs inutiles
  document.querySelectorAll(".gr-grand").forEach(el => {
    el.style.width = "";
    const H = el.clientHeight, bas = el.parentElement, m = grMesure(el, 100);
    if (!H || !bas) return;
    const k = H * 0.8 / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
    const dispo = bas.clientWidth - parseFloat(getComputedStyle(bas).paddingLeft) - parseFloat(getComputedStyle(bas).paddingRight);
    el.style.width = Math.round(Math.max(el.offsetWidth, Math.min(dispo, k * (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 0.8))) + "px";
    grPlacerTableau([el]);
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
  const placer = () => Promise.all(['"Mufrad Livre"', '"Mufrad Lettres"', '"Mufrad Petits"', '"Amiri Texte"'].map(p => document.fonts.load("10px " + p)))
    .then(grPlacerTout);
  placer();
  if (document.readyState !== "complete") addEventListener("load", placer, { once: true });
  if (!grEcoute) { grEcoute = true; addEventListener("resize", () => { if (document.querySelector(".gr-case")) graphiesPlacer(); }); }
}
