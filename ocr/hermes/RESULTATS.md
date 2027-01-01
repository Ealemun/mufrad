# Mufrad OCR — résultats

## 1er janvier 2027 — toutes les positions, hamza, mots (mission A/B/C/D)

Branche `ocr-tableau-suite` (dérivée de `origin/staging`). Modèle livré inchangé : `js/ocr-lettres.bin`
(= `leger_doux_3jeux.bin`, 105 classes, 51 764 o, val 0,6277 / test 0,6658 / test-lettre 0,6956).
Rien n'a été réentraîné : les chiffres de A viennent du pod B (`ocr/hermes/bilan_a.py`, `bilan_a2.py`,
copiés ici), sur les mêmes .npz et le même découpage par scripteur qu'`entrainer3.py` (val 15 827 /
test 22 491, hmbd32 2 776 écartées). Les .npz et les images restent sur le pod B ; HMBD = CC BY-NC-SA
(usage non commercial) ; Hijja sans licence écrite = rien ne sera publié.

### A. Bilan chiffré du modèle livré (test, n = 22 491, 105 classes)

Par jeu (top-1 / top-3) :

| jeu | hamza | attachées | isolées |
|---|---|---|---|
| ahawp32 | n=120 — 0,975 / 1,000 | n=5 400 — 0,848 / 0,947 | n=2 280 — 0,881 / 0,962 |
| hmbd32 | n=440 — 0,884 / 0,975 | n=4 731 — 0,600 / 0,896 | n=2 154 — 0,611 / 0,929 |
| hijja32 | n=540 — 0,700 / 0,835 | n=5 266 — 0,483 / 0,760 | n=1 983 — 0,566 / 0,842 |

Attachées par position (test) : begin 0,685 / 0,890 (n=4 445) — middle 0,597 / 0,825 (n=4 496) —
end 0,656 / 0,881 (n=6 456).

**Le modèle connaît déjà les formes attachées** : les trois jeux en contiennent (~36 815 images
attachées pour AHAWP seul, 30 733 HMBD, 33 303 Hijja). Le rappel « le modèle n'a jamais vu que des
lettres isolées » est faux pour `leger_doux_3jeux`. Le vrai problème : les attaches synthétiques du JS
(`ocrAttaches`, traits droits) ne ressemblent pas aux raccords des images d'entraînement — les images
attachées du prep occupent 42-56 % de la hauteur du cadre, les isolées 68-77 % (`bilan_a2`). D'où des
attachées lues à 0,48-0,85 selon le jeu alors que les isolées AHAWP montent à 0,88.

Hamza (test, par classe, top-1) : alif_hamza 0,958 (n=262) — alif_hamza_below 0,928 (n=139) —
alif_hamza_below_end 0,907 (n=140) — alif_hamza_end 0,803 (n=142) — waw_hamza 0,804 (n=138) —
hamza 0,536 (n=138) — yeh_hamza_end 0,569 (n=72) — yeh_hamza_middle 0,536 (n=69).
**Le réseau lit bien la hamza ; c'est la règle JS qui la refusait** (retour "" pour hamza/lam_alif/
alif_maqsura dans `ocrLettreRegle`).

15 plus faibles (top-1, n≥30) : hah_middle 0,00 (n=68), hah_regular 0,00 (n=142), khah_middle 0,00
(n=66), zah_end 0,00 (n=65), hah_end 0,007 (n=142), dad_middle 0,008 (n=132), ghain_middle 0,014
(n=140), dad_end 0,021 (n=142), zah_middle 0,040 (n=152), hah_begin 0,043 (n=139), alif_maqsura_regular
0,044 (n=68), dad_begin 0,046 (n=131), khah_end 0,051 (n=138), zah_regular 0,061 (n=147), ghain_end
0,069 (n=145). 5 meilleurs : lam_alif 0,983, meem_regular 0,966, alif_hamza 0,958, meem_end 0,940,
heh_end 0,939.

Refus simulés (règles JS portées en Python, points depuis `petits` — ne couvre que ~78 % des images) :
ahawp32 attendu 79,2 % juste 96,1 % — hmbd32 77,2 % / 95,0 % — hijja32 78,7 % / 84,6 %. Causes des
refus « prévus » (31 490 images à points, règles anciennes) : autre_avec_points 86,2 %, hamza 7,5 %,
alif_maqsura 2,9 %, lam_alif 2,6 %, alif_avec_points 0,8 %.

**Mots : aucun jeu de mots manuscrits n'existe** (recherche *mot*/*word* sur les deux machines : rien
pour AHAWP ou autre). La lecture de mots ne peut être mesurée que sur des mots composés avec les
tracés de la police du tableau (banc C ci-dessous). C'est la donnée manquante n° 1.

### B. Ce qui a été changé (sans réentraînement)

1. `js/ocr-lettres.js` — règle hamza corrigée : ء, أ, إ, ؤ, ئ sortent maintenant de `ocrLettreRegle`
   au lieu de "" (le réseau les lisait déjà : alif_hamza top-1 0,958). lam_alif (لا) et alif_maqsura
   (ى) restent refusés — pas des lettres des 28. Règle yaa indulgente : hamza au-dessus du yeh → ئ,
   même avec les points du yeh dessous (un enfant qui écrit les points du ي + la hamza obtient ئ).
2. Rien d'autre dans le moteur. `ocrAttaches` n'est PAS modifié : c'est la cause n° 1 des attachées
   mal lues, mais le correctif (raccords courbes à la ligne, proportions du prep) demande des mots
   réels pour être validé — pas de modification à l'aveugle.

Attachées mesurées sur le pipeline exact de la lecture en direct (tracé isolé + attaches
synthétiques, 10 lettres × 3 positions — `ocr/hermes/banc-mots.js`) : **23/30 — début 7/10,
milieu 7/10, fin 9/10**. Souvent correctes mais avec une confiance minuscule (ب début 3 %, ي 0-15 %) ;
échecs : م→ه (début, milieu), ك→ه/ص, د→ل (les trois positions).

Vitesse : `ocrPredire` ≈ 7,25 M MAC ≈ 14,5 MFLOP par lecture (archi 16-24-48-32 + dense 32). Mesuré
118-240 ms sur la machine de mesure, calibrée à 30-80 MFLOP/s (machine partagée saturée) ; sur un
téléphone typique (500-2 000 MFLOP/s) : ~10-30 ms par lecture — la cible ≤ 50 ms est tenue. Le .bin
fait 51 764 o (cible ≤ 300 Ko, marge ×5,8). Un mot coûte quelques lectures (segmentation + fusion +
repli), soit ~2-4× le temps d'une lettre.

### C. Mots — `js/ocr-mots.js` (nouveau module, sans bibliothèque)

API : `ocrMots(modele, traits, opts)` → `{ lettres: [{ lettre, score, forme, refus, points }, …]
dans l'ordre de lecture (droite → gauche), texte: "بواب", refus, n, ms, segments (si opts.debug) }`.
opts : `ligne` (hauteur de la ligne d'écriture, défaut OCR_LIGNE = 379), `forme` (position imposée
quand il n'y qu'une lettre), `coupe` (seuil de vallée sur le profil, défaut 0,25), `minSeg` (largeur
minimale d'une zone, défaut 0,04), `seuil` (sous ce score on essaie les autres positions, défaut 0,30),
`bande` (épaisseur de la ligne d'écriture, défaut 0,10), `debug`. `ocrSegmenter(traits, opts)` et
`OCR_NON_JOIGNANT_GAUCHE` sont exportés séparément. Même `.bin` que les lettres — pas de modèle en plus.

Méthode (v2) : profil d'occupation binaire 256×64 (hauteur d'encre par colonne) ; zones au-dessus de
0,25 × max (ou pic ≥ 0,35 × max — alif étroite, bateaux de ب/ت) ; coupes aux milieux des vallées ;
tous les traits et points affectés aux plages (les fonds de « bateau » ne sont pas perdus) ; passe
« fusionner si c'est mieux » (deux moitiés d'une même lettre se lisent moins bien que réunies) ;
repli « lettre unique » si tout le tracé se lit mieux que la moyenne des segments ; positions déduites
du raccord (encre qui se chevauche, ou trait à la ligne d'écriture) et des six lettres qui ne se
raccordent pas à la suivante (ا د ذ ر ز و).

Banc (`node ocr/hermes/banc-mots.js [chemin du .bin]`, mots composés avec les tracés Scheherazade New
de `js/tableau-lettres.js`, hamza synthétique signalée comme telle) : **segmentation 11/11, lettres
10/11, formes 10/11**.

| mot | lu | verdict |
|---|---|---|
| كِتَاب (ك debut, ت milieu, ا fin) | كتا | ✓ (ك 99 %, ت 87 %, ا 99 %) |
| بَيْت (ب debut, ي milieu, ت fin) | بين | ✗ forme : 2e point du ت final affecté au segment voisin → ن 46 % |
| كَلْب (ك debut, ل milieu, ب fin) | كلب | ✓ (ك 99 %, ل 92 %, ب 87 %) |
| قَلَم (ق debut, ل milieu, م fin) | قلم | ✓ (ق 69 %, ل 92 %, م 99 %) |
| بَاب (ب debut, ا fin, ب isolée) | باب | ✓ (ب 28 %, ا 99 %, ب 90 %) |
| ب isolée | ب | ✓ 90 % |
| ء / أ / إ / ؤ / ئ (hamza) | ء 71 %, أ 99 %, إ 99 %, ؤ 95 %, ئ 50 % | ✓ 5/5 |

Limites connues du banc : les mots sont composés avec la police (pas d'écriture au doigt) ; les
« bateaux » de ب/ت/ي ont un profil d'encre (2-4 lignes) identique aux raccords — la segmentation s'en
sort avec les passes fusion/repli, mais c'est le point fragile ; un point isolé peut être volé au
voisin (cas بَيْت).

### D. Brancher dans la lecture en direct

- `index.html` : ajouter `<script src="js/ocr-mots.js"></script>` après `js/ocr-lettres.js`, et
  déclarer `js/ocr-mots.js` dans `BASE` de `sw.js` (sinon `tests/simulation.js` échoue — il vérifie
  que tout fichier chargé est déclaré).
- Écran vierge, tracé multi-lettres : appeler `ocrMots(modele, t.traits, { ligne: 379 })` au lieu de
  `ocrLettre` ; afficher `r.texte` + lettre par lettre (`r.lettres`, chaque `forme` déduite). Le seuil
  `TB_OCR_SEUIL = 0,6` s'applique alors au `score` de chaque lettre, pas au mot entier.
- Lettre seule : inchangé (`ocrLettre`) — le correctif hamza s'applique déjà, rien à faire.
- `js/tableau.js` n'est pas modifié ici (le branchement est à toi) ; `node tests/simulation.js` →
  « Simulation réussie » avec l'état de la branche.

### Limites et données manquantes

1. **Mots manuscrits réels au doigt** (écran vierge, quelques dizaines de mots) : IL LE FAUT pour
   caler la segmentation et valider `ocrAttaches` sur des raccords vrais. Les .npz actuels n'en ont pas.
2. **Hamza dans les positions attachées** (أ إ ؤ ئ آ en début/milieu/fin) : aucune classe dans les
   trois jeux — le hamza attaché reste à inventer (classes ou variantes).
3. **Licence écrite Hijja** ; HMBD = CC BY-NC-SA (non commercial). Rien au-delà du dépôt privé.
4. Attachées 23/30 avec confiance faible : correctif = `ocrAttaches` calé sur les raccords du prep
   (hauteur relative 0,42-0,56) — à valider sur des mots réels avant de livrer.
5. `bilan_a.py` : copie vérifiée identique à l'original du pod B (md5 `c53a1a1c…`). `bilan_a2.py` :
   recopié, même logique (enroulements de lignes différents ; groupe dad→sad et « couverture petits »
   vérifiés identiques à l'exécuté). Les JSON de sortie (`candidats/bilan_a*.json`) restent sur le pod B.

### Fichiers de cette mission

- `js/ocr-lettres.js` — règle hamza + yaa indulgente (modifié).
- `js/ocr-mots.js` — module mots (créé), `js/ocr-lettres.bin` — modèle livré (copié de `ocr-live`).
- `ocr/hermes/banc-mots.js` — banc d'essai mots + attachées + vitesse (créé).
- `ocr/hermes/bilan_a.py`, `bilan_a2.py` — scripts du bilan A (reproduisibles sur un pod équivalent).
- Pod B (éphémère) : `~/work/ocr/hermes/candidats/bilan_a*.json`, `RESULTATS-etape3.md`,
  `RESULTATS-nuit.md`, `entrainer3*.py`, candidats d'entraînement.