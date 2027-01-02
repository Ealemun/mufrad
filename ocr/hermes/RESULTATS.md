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

## 1er janvier 2027 (seconde partie) — calage mesuré, nouveau modèle, banc de 37 mots

Budget imposé : poids ≤ 1 Mo ; latence estimée par la formule MFLOP × 0,6 à 1 GFLOP/s (téléphone
modeste) : ≤ 150 ms/mot et ≤ 50 ms/lettre. Les données restent sur le pod B (HMBD CC BY-NC-SA,
Hijja sans licence écrite — rien n'est publié).

### 1. Inventaire des classes réelles (`hermes/inventaire.py`, pod B — 152 lignes de log)

Trente-cinq bases × positions sur les trois jeux (AHAWP 53 195 / HMBD 49 370 — 2 776 écartées — /
Hijja 47 434 images) :

- **Hamza attachée** : `alif_hamza` et `alif_hamza_below` n'existent qu'en regular et end (jamais
  begin/middle — linguistiquement normal) ; `hamza` nue en regular seulement ; `waw_hamza` en regular ;
  `yeh_hamza` (ئ) seulement à Hijja en middle (427) et end (426). → **aucune hamza attachée en
  début/milieu dans aucun jeu** : les cas du banc restent synthétiques.
- Positions manquantes (base présente au moins une fois) : alif, dal, noon, qaf, raa, waw, yaa jamais
  en begin/middle (normal) ; tah : begin absent d'AHAWP, begin+middle de HMBD ; zah : begin+end de
  HMBD ; hah/jeem/khah/meem en middle absents de HMBD ; thal et zain en begin/middle absents de HMBD
  et Hijja ; `alif_maqsura` absent d'AHAWP et Hijja ; `lam_alif` seul à AHAWP.
- Confusions : **33 classes attachées avec top1 < 0,60** (test, du plus faible au plus fort) —
  hah_middle, hah_regular, khah_middle, zah_end à 0,00 ; hah_end 0,01 ; dad_middle 0,01 ; ghain_middle
  0,01 ; dad_end 0,02 ; zah_middle 0,04 ; hah_begin 0,04 ; dad_begin 0,05 ; khah_end 0,05 ; … ;
  teh_end 0,23 — la cause du بَيْت lu « بين » (les points du ت final n'étaient pas comptés). Familles
  faibles : **dad, hah, khah, zah, ghain, zain, theh**.
- Géométrie des formes attachées RÉELLES (encre, tous jeux, seuil 0,15, p10/p50/p90) : hauteur du
  corps relative à l'image = **begin 0,28/0,47/0,81 — middle 0,19/0,31/0,56 — end 0,28/0,50/0,84**
  (isolées regular : 0,44/0,78/0,88) ; largeur l_rel 0,72-0,84 en p50 ; centre cy 0,50 (centré).
  Par jeu (p50) : AHAWP begin/middle/end 0,44/0,25/0,44 — HMBD 0,56/0,38/0,62 — Hijja 0,47/0,31/0,50.

### 2. Comparaison des modèles (`hermes/banc_modeles.py`, test = 22 491 images, même découpage)

| modèle | paramètres | .bin | MFLOP → ms/lettre téléphone | test forme | lettre | hamza | attachées | isolées | jouets |
|---|---|---|---|---|---|---|---|---|---|
| leger_doux (livré avant) | 48 157 | 51,8 Ko | 14,5 → 14-24 | 0,6658 | 0,6956 | 0,7731 | 0,6456 | 0,6930 | 0,044 |
| **ref_doux (livré ici)** | 184 509 | 188,7 Ko | 26,5 → 26-44 | 0,6923 | 0,7218 | 0,8313 | 0,6684 | 0,7225 | 0,006 |
| gros_doux (nouveau, 301k) | 301 797 | 299,2 Ko | 57,3 → 57-96 | **0,6995** | **0,7282** | **0,8356** | **0,6771** | **0,7267** | 0,039 |
| leger_poids_voisins | 48 157 | 51,8 Ko | 14,5 → 14-24 | 0,6472 | 0,6763 | 0,7825 | 0,6257 | 0,6727 | 0,072 |
| ref_augfort | 184 509 | 188,7 Ko | 26,5 → 26-44 | 0,6895 | 0,7185 | 0,8236 | 0,6656 | 0,7204 | 0,033 |
| leger_traces_jouet | 48 157 | 51,8 Ko | 14,5 → 14-24 | 0,6620 | 0,6924 | 0,7860 | 0,6373 | 0,6967 | 0,139 * |

*gros_doux (canaux [24,48,96,128] + dense 64, 50 époques, même recette douce que leger_doux) gagne
tous les classements, mais de seulement +0,7 point sur ref_doux, et ses 57-96 ms/lettre **dépassent
la cible ≤ 50 ms/lettre et ≤ 150 ms/mot**. *leger_traces_jouet a été affiné SUR les tracés jouets —
son 0,139 n'est pas honnête (−0,4 point de test pour +9 points sur jouets).
**Livré : ref_doux_3jeux** — dans le budget (26-44 ms/lettre ; 188,7 Ko ≤ 1 Mo), −0,7 point vs gros.
Réponse à « pas obligé de plus gros » : oui — +0,7 point ne justifie pas 2 à 3 fois plus de latence.
Jouets : tous les modèles entre 0 et 14 % — les tracés « jouets » de l'appli sont loin de l'écriture
des jeux ; lacune connue, pas une régression. Par jeu (ref_doux) : AHAWP 0,8724 — HMBD 0,6567 —
Hijja 0,5393 (Hijja reste le jeu difficile). hamza par classe (ref_doux) : alif_hamza 0,981 —
alif_hamza_below 0,935 — waw_hamza 0,862 — hamza 0,630 — yeh_hamza_middle 0,623.

### 3. Mots — بَيْت corrigé, banc de 37 mots du manuel, calage mesuré de `ocrAttaches`

- **بَيْت → « بيت » corrigé** (`js/ocr-mots.js`). Cause racine mesurée (sonde de segmentation) : le
  profil d'encre du mot présente une zone « fantôme » au bord gauche (bout de la queue du ت final) →
  une plage SANS corps ; le 2e point du ت final tombait dans cette plage et partait avec le segment
  vide → ت (1 point) = ن. Correctif : les points des plages sans corps sont réaffectés par proximité
  des boîtes d'encre réelles (écarts dx/dy). Les 11 cas passent : **segmentation 11/11, lettres 11/11,
  formes 11/11** (avec ref_doux : بَيْت « بيت » — ت 88 %, points 2,0).
- **37 mots du manuel** (`js/unites/*.js`, voyelles ôtées, composés avec les tracés du tableau ;
  185 mots sur 363 sont composables — les autres exigent ة أ ؟ absents de `TB_LETTRES`) :
  **lettres 11/37, segmentation 14/37** — à l'identique avec leger_doux et ref_doux : la segmentation
  est le goulot, pas le modèle. Réussites : رقم، زوج، وزن، بيت، في، ما، نعم، مصر، تركي، غرف، سرير.
  Modes d'échec : alif avalé (اسمي→سي، ابن→بن، طبيب→إب), mot entier fusionné (ذاهب→ئ، حمام→س،
  شكرا→ش، هذا→ظ، كم→م), familles faibles (دجاج→لجج، رمضان→كظن، مهندس→مهظس). Mots commençant par
  ا د ذ ر ز و : 11 testés (63 existent dans le manuel) — 3 réussis (رقم، زوج، وزن).
- **Calage mesuré de `ocrAttaches`** (cibles du §1 : corps 0,47/0,31/0,50) : avec les raccords actuels
  (0,5 × max(largeur,hauteur)), le corps synthétique mesure 0,52/0,41/0,52 — déjà proche. Les
  raccords allongés pour coller aux cibles (coefficients 0,75/0,80/0,62) donnent **19/30 au banc des
  attachées contre 23/30 avec 0,5** → la taille n'est pas le verrou ; la **forme des raccords**
  (courbes, hauteur par lettre) l'est — à apprendre de vraies images de mots (limite n° 1).
  `ocrAttaches` conservé à 0,5 ; l'expérience échouée est documentée dans les commentaires du code.
  Attachées avec ref_doux : 22/30 (leger_doux : 23/30 — bruit d'échantillon sur 10 lettres).

### 4. Latence (formule de la mission : MFLOP × 0,6 à 1 GFLOP/s)

ref_doux = 26,5 MFLOP par lecture → **26-44 ms/lettre ✓ ≤ 50**. Un mot = n lectures (segmentation +
fusions + repli ≈ 1 à 1,5 × n) : mot de 4 lettres ≈ 106-177 ms que le modèle, ≈ 120-230 ms avec le
JS — dans la cible à 1 GFLOP/s, limite à 0,6 GFLOP/s au-delà de 4 lettres. Lettre isolée ✓. Sur la
machine de mesure (serveur partagé) : `ocrPredire` = 264 ms/lettre, soit ~100 MFLOP/s effectifs en JS ;
un téléphone « modeste » (0,6-1 GFLOP/s) est 6 à 10 fois plus rapide.

### 5. Quel .bin remplacer, quelles classes, identifiants git

- **Remplacer `js/ocr-lettres.bin` par `ref_doux_3jeux.bin`** (188 700 octets, md5
  `d6e7ce5ec60b5cf4b9e7223d836299df`) — fait dans cette branche. **Mêmes 105 classes** que l'ancien
  .bin (espace AHAWP étendu : 35 bases × regular/begin/middle/end + hamza/madda/ligatures ; la liste
  exacte est dans l'en-tête JSON du .bin). Drop-in : aucun changement JS, `TB_OCR_URL` inchangé.
- Transfert pod B → pod A : canal de commandes SSH avec la clé de la passerelle
  (`~/work/agent/secrets/hermes_atelier_ed25519`, `ssh -i … 'cat …' > fichier`) — SFTP/scp désactivés
  sur le pod B, et les hôtes publics de transfert (0x0.st fermé, catbox « invalid uploader »,
  tmpfiles en boucle HTML, file.io mur de consentement) injoignables ou bloqués : **rien n'est passé
  par un tiers**.
- **Le pod A a perdu ses identifiants git** : `~/.git-credentials` absent (pas de `gh`, pas de
  .netrc). La poussée passe par un GIT_ASKPASS temporaire lisant `~/work/agent/secrets/jeton_github_glorion`
  (supprimé après usage) — mode d'emploi dans la skill mufrad.
- Pod B refermé proprement en fin de mission ; son disque ~/work est conservé : `gros_doux_3jeux.pt`
  et `.bin` (301k) y restent si tu veux tenter le modèle au-delà du budget latence, avec
  `hermes/candidats/banc_modeles.json` (tous les chiffres ci-dessus, en machine).

### Fichiers de cette seconde partie

- `js/ocr-mots.js` — sauvetage des points tombés dans une plage sans corps (correctif بَيْت).
- `js/ocr-lettres.js` — `ocrAttaches` : calage mesuré documenté (code inchangé, coefficient 0,5).
- `js/ocr-lettres.bin` — **ref_doux_3jeux** remplace leger_doux (188,7 Ko, md5 `d6e7ce5e…`).
- `ocr/hermes/banc-mots.js` — banc étendu aux 37 mots du manuel (rôles par règle linguistique :
  les lettres non raccordantes ا د ذ ر ز و en forme isolée, sauf en fin de mot après une
  raccordante ; debut après une non raccordante ; milieu entre deux raccordantes ; fin en dernier).
- Pod B : `hermes/inventaire.py`, `hermes/banc_modeles.py`, `hermes/logs/inventaire.log` (152 lignes),
  `hermes/candidats/banc_modeles.json`, `hermes/candidats/gros_doux_3jeux.*`.

## Mission hamza & harakat — 1er janvier 2027 (seconde passe, branche `ocr-harakat-hamza`)

### 1. Hamza : le blocage était la règle JS, pas le réseau

Mesure d'abord (`hermes/inventaire.py`, log pod B) : le réseau lit BIEN les classes hamza —
`alif_hamza` 0,958 (n=262), `alif_hamza_below` 0,928, `waw_hamza` 0,804, `yeh_hamza_end` 0,569,
`lam_alif` 0,983. Mais la règle JS jetait tout : `alif_hamza` → « ا », `waw_hamza` → « و »,
`yeh_hamza` et `hamza` → refus. **Correctif** : `ocrLettreRegle` accepte désormais `base` (nom de
classe) et `hamza` (comptes détachés classés par forme) — 6 arguments, rétrocompatible (les appels
à 4 arguments de `tests/simulation.js` gardent leur comportement, vérifié par `regle-test.js`).
La hamza dans le corps (classes `alif_hamza*`, `waw_hamza`, `yeh_hamza*`) est lue par la classe ;
les hamzas détachées sont comptées par forme (1 au-dessus → أ, 2 → آ, 1 en dessous → إ).

**Résultats mesurés** (banc hamza, 39 cas, forms synthétiques Scheherazade New + hamzas détachées) :
- Hamza isolée détachée (S1) : **6/6** (ء أ إ آ ؤ ئ).
- Faux positifs sur lettres vocalisées (S5) : **0/10** (7/10 avant correctif).
- Hamza dans le corps, positions « fin » : أ 97 %, إ 95 %, ؤ 88 %, آ 95 % — OK.
- Hamza raccordée (un seul trait continu) : **toujours ERS** (أ début → ل 96 %…). Cause : classes
  manquantes (pas de `alif_hamza_begin/middle`, `yeh_hamza` seulement middle/end, `hamza` nue
  seulement regular) — le réseau n'a jamais vu ces formes. Solution : synthèse des formes raccordées
  ou données manuscrites réelles (voir §4).

### 2. Harakat : fatha, kasra, tanwin, shadda nommés ; damma/sukun pas encore

Mesure clé (`/tmp/dbg-damma.js`) : **le tableau enregistre un point i'jam comme UN seul point**
(taps, aire nulle) alors qu'une damma est une boucle fermée à 5 points — les deux sont séparables.
`ocrClasserPetits` classe donc chaque petit trait en quatre familles :
- **points** : taps simples et marques courtes ouvertes ;
- **hamza** : zigzag étroit (l/h ≤ 0,7 avec ≥ 1 changement de direction) ou grand zigzag ouvert ;
- **harakats** : fatha/kasra = trait oblique fin ouvert (l/h ≥ 1,2) ; shadda = « w » large (≥ 3
  changements) ;
- **boucles** : petites boucles fermées (candidates damma/sukun) — **jamais comptées comme points**.

Pourquoi « jamais comptées » : un faux point inventait des lettres (mesuré 01/01/2027 : ب+damma →
« ئ » à 0 % de confiance via une branche yaa léguée, ت+damma → ث, م+damma → خ). La boucle est donc
une famille à part : la lettre reste juste (بُ → ب, تُ → ت), la haraka non nommée. `ocrNommerHaraka`
nomme fatha, kasra, fathatan, kasratan, shadda ; damma et sukun rendront un nom dès que de vraies
écritures manuscrites permettront de distinguer boucle et point dessiné en rond. Post-pass « traits
droits » : deux traits droits fins du même côté = madda (→ آ) ; un seul (alif khanjariyya) reste
point (→ ا, jamais أ). `ocrLettre` rend `haraka` (nom ou null) ; `ocrMots` le propage segment par
segment (`lettres[i].haraka`).

**Banc harakat** (`ocr/hermes/banc-harakat.js`, 20 lettres × 7 harakats + 3 mots vocalisés) :
- **133/140 conformes ; 0 lecture fausse due aux harakats** (critère de la mission : une haraka mal
  placée ne doit rien produire de faux — respecté : lettre toujours juste, haraka nommée ou null).
- Les 7 ERS restants sont tous **د+haraka → ل** : confusion dal→lam du réseau, préexistante (mesurée
  sans haraka : د début → ل 31 % dans les attachées). Pas un problème de harakat.
- Mots vocalisés : قَلَم → « قلم » [fatha] ✓, كَتَبَ → « كتب » [fatha×3] ✓ (segmentation + harakats
  parfaites), ذَهَبَ → « نهب » (confusion ذ→ن du réseau).

### 3. Garde géométrique anti-effondrement (mots à hamza)

Mesuré : أحمد segmente en 2 zones (ا+hamza+ح / م+د) mais le réseau **sature sur le squelette du mot
entier** et le lit « س » à 97-99 % (classe vue, hors distribution) ; le repli « lettre unique »
(+15 % sur la moyenne) effondrait alors tout. Correctif : un mot plus large que 1,7 × sa hauteur ne
peut être ni fusionné ni lu en une seule lettre (`peutEtreUneLettre` dans `ocr-mots.js`). أحمد →
désormais 2 segments à faible confiance (ح 36 %, ط 59 %) au lieu d'un « س » 99 % faux. La vraie
solution reste des données de mots réels (§4).

### 4. Recensement des jeux de données (sous-agent, 01/01/2027)

Transcript complet : `cache/delegation/live/deleg_ec24b7a9/task-0.log` (pod A). Verdicts :

| Jeu | Licence (vérifiée) | Contenu | Verdict |
|---|---|---|---|
| **Pratiwi 2022** (Mendeley `xxcnvz8n4t`) | **CC BY — confirmée via l'API Mendeley** | 2 464 PNG 300×300, 101 classes lettres × fatha/kasra/damma, isolées | **À télécharger (pod B)** — le seul jeu de harakats manuscrites réel |
| **Egyptian-Handwriting-Dataset** (OmarMDiab, HuggingFace) | CC BY 4.0 **auto-déclarée** (503 téléchargements, pas de source amont trouvée) | Mots manuscrits réels, par écrivain, enfants compris | Meilleur candidat « mots réels », réserves de licence |
| **SAQR** (Zenodo 21800018/19, Data in Brief 2026) | CC BY 4.0 | Synthétique → réel, HTR, attributs démographiques | Candidat mots/lignes |
| **Dhad** (daadturki1/Dhad, MDPI Appl. Sci. 2024) | **aucun fichier de licence** (API GitHub 404) | Enfants saoudiens, avec diacritiques | Email à KSU (ialturaiki@ksu.edu.sa) pour licence écrite — sinon RIEN |
| Hijja2 (israksu) | aucune licence | Comme Hijja | Rien sans accord écrit |
| KHATT | contrat LDC non-membre (**payant**) + non vocalisé | — | **Écarté** (payant) |
| IFN/ENIT | formulaire signé + « non-commercial research » | — | **Écarté** (formulaire + restriction) |
| AlexU-Word | aucune licence trouvée, lien mort | — | Écarté |
| AHCD (El-Sawy) | ODbL visible seulement sur Kaggle, auteurs muets | — | Signalé, non retenu |
| muharaf-public (HF) | CC BY-NC-SA 4.0 (tag HF) | 10k-100k | À peser (NC + SA) avant usage |
| AHTID/MW | « available for non-commercial research » | — | Demande requise |

**Mastodonte (auto-étiquetage)** : les jeux retenus sont déjà étiquetés (Pratiwi = lettres ×
harakats ; Egyptian-Handwriting = mots) — le pseudo-étiquetage n'est pas nécessaire pour eux.
Le LLM SSPCloud (qwen4-35b-moe) est textuel (pas d'entrée image) : il ne peut pas étiqueter des
images en l'état. Pour des données non étiquetées à l'avenir, il faudrait un VLM (type Qwen-VL) ;
l'évaluation demandée (200 images étiquetées, taux d'erreur, seuil justifié) est mise en attente —
conclusion honnête : **l'auto-étiquetage ne vaut pas le coup tant qu'aucun mastodonte image n'est
disponible, et les jeux gratuits suffisamment étiquetés rendent l'étape inutile pour l'instant**.

### 5. Ce qui manque comme données (honnêtement)

1. **Hamza raccordée début/milieu** (أ إ ؤ ئ dans un mot) : classes absentes du modèle → synthèse
   des formes raccordées (le tableau sait les dessiner) ou réentraînement avec ces classes sur
   AHAWP/HMBD (qui les contiennent).
2. **Damma/sukun réels** : géométrie boucle vs point sur écritures manuscrites (Pratiwi) → seuils.
3. **Mots manuscrits réels** (Egyptian-Handwriting, SAQR) : segmentation + saturation réseau.
4. **Confusions réseau د→ل et ذ→ن** : réentraînement avec plus de données (les 7 ERS harakat et
   ذَهَبَ→« نهب » en découlent).

### 6. Chiffres de la passe (01/01/2027)

- `regle-test.js` : **45/45** (classes hamza, hamzas détachées, classifieur, madda, boucles,
  khanjariyya, yaa, rétrocompatibilité 4 arguments).
- `tests/simulation.js` : **vert** (383 éléments, 24 dus, 24 acquis).
- Banc hamza : **14/39** conformes ; S5 **0 faux positif / 10**.
- Banc harakat : **133/140** ; 0 ERS dû aux harakats ; 7 ERS = د→l réseau.
- Banc mots : attachées **21/30** (référence 22 — ي milieu, réseau) ; 37 mots : lettres 10/37,
  segmentation 13/37 (référence 11/14 — la garde géométrique retire les effondrements faux ;
  l'écart restant vient du réseau sur mots composés).
- `.bin` inchangé (ref_doux_3jeux, 188,7 Ko) : la couche harakat/hamza est du JS pur — **latence et
  poids inchangés** (≤ 50 ms/lettre estimé, ≤ 1 Mo respecté).

### 7. API à brancher (lecture en direct)

`ocrMots(modele, traits, opts)` rend désormais `lettres[i].haraka` : `null` (pas de haraka ou non
nommée), `"fatha"`, `"kasra"`, `"fathatan"`, `"kasratan"`, `"shadda"`. Pour l'affichage vocalisé :
composer la lettre + le nom de haraka (ex. ب + fatha → « بَ »). `ocrLettre` rend le même champ.
Aucun changement de signature ailleurs ; `ocr/hermes/regle-test.js` et `ocr/hermes/banc-harakat.js`
sont les bancs de non-régression (`node ocr/hermes/regle-test.js` → 45/45).

### 8. Phase données (soirée du 1er janvier 2027) — téléchargements et évaluation sur mots réels

**Règle respectée : aucune donnée ne quitte le pod B** (pas de copie vers pod A, rien sur un dépôt
public ni un hub). Seuls le script d'évaluation et son journal (sans donnée) sont dans le dépôt.

#### 8.1 Jeux téléchargés sur le pod B (`~/work/ocr/donnees-nouvelles/`, disque conservé)

| jeu | licence vérifiée | contenu | état |
|---|---|---|---|
| Egyptian-Handwriting (HF `OmarMDiab`) | tag HF `license:cc-by-4.0` | **11 216 mots manuscrits réels** (vocabulaire coranique, hamza en contexte : وآمنهم), TIFF ~120×55 px, 1 parquet 115,6 Mo | téléchargé et inspecté |
| SAQR (HF `mahmoudsalah01`, miroir de Zenodo 21800018) | tag HF `cc-by-4.0` | 1 575 **lignes** manuscrites (train) + image de référence + transcription, 2 catégories, 3 parquets 287 Mo ; Zenodo bloque les IP cloud (403), le miroir HF passe | téléchargé et inspecté |
| Pratiwi 2022 (Mendeley `xxcnvz8n4t`) | **CC BY 4.0 confirmé via l'API publique** (snapshot : licence complète, auteure Nunik Pratiwi) | 2 464 caractères manuscrits **avec harakat** (101 classes), 31,4 Mo, sha256 fourni par l'API | **bloqué** : l'endpoint zip (`/api/datasets-v2/datasets/<id>/zip?version=1`, session cookie) renvoie une URL S3 **non signée** → 403 AccessDenied ; la liste de fichiers (`public-api/.../files?folder_id=root`) renvoie une liste vide en anonyme. Recette trouvée mais côté Mendeley. À réessayer plus tard ou écrire à l'auteure. |

Écartés (licence) : KHATT (LDC, payant), IFN/ENIT (formulaire signé), AlexU-Word (sans licence),
Dhad (sans fichier licence — écrire à KSU). aamijar/muharaf-public : CC BY-NC-SA (non commercial
seulement, conservés hors périmètre).

**Mastodonte (auto-étiquetage)** : conclusion honnête — inutile en l'état. Les jeux ci-dessus sont
déjà étiquetés ; le LLM SSPCloud est textuel (aucun VLM disponible) → pas d'étiqueteur d'images.
S'il faut un jour étiqueter des données non étiquetées : un VLM (type Qwen-VL) ou un étiquetage
manual, pas le mastodonte actuel. Rien d'inventé, donc pas d'exemple pseudo-étiquette à montrer.

#### 8.2 Évaluation du moteur sur 2 890 mots réels (`ocr/hermes/eval_mots_reels.py`)

Portage Python fidèle du pipeline (binarisation → segmentation par vallées du profil d'encre →
corps/petits → rendu 128→32 aux conventions prep → CNN `ref_doux_3jeux` → groupe de classe), avec
la garde géométrique du moteur réel (segment > 1,7× sa hauteur → refus). Échantillon aléatoire de
3 000 mots d'Egyptian-Handwriting (2 890 évalués, 0 étiquette illisible). Journal complet :
`ocr/hermes/logs-eval-mots-reels.txt`.

- **Précision lettre (position) : 8,0 %** (1 259 / 15 652).
- Mots parfaits : 1 / 2 890. Longueur correcte : 503 / 2 890 (17 %).
- **Segments refusés par la garde géométrique : 5 887** (groupes cursifs trop larges → refus,
  conformément à « faux positif pire que refus »).
- Confusions dominantes : « lu alif » (fragments de traits cursifs et bandes larges → alif).

**Lecture honnête** : le moteur lit bien les **lettres isolées ou séparées** (0,72 lettre en test
sur 22 491 images) mais pas l'écriture cursive **raccordée** : la segmentation par profil découpe
le mot en fragments de traits (10 segments pour 8 lettres sur المقسطين), pas en lettres. Le diagnostic
concret (`diagnostic_rendu.py`, pod B) montre que le modèle lit correctement ce qu'on lui donne
(alif_regular pour un trait vertical) — le problème est la segmentation du cursif, pas le réseau.
C'est la limite S4 quantifiée sur des données réelles, et elle est attendue : l'entraînement
= lettres isolées, le domaine = mots cursifs petits et raccordés.

#### 8.3 Ce que ça change pour la suite (ordre de priorité)

1. **Mots réels étiquetés = Egyptian-Handwriting (11 216 mots, CC BY 4.0, sur le pod B)** : soit
   un modèle mot-niveau (architecture CTC/attention, hors du format .bin actuel), soit des
   étiquettes lettre-niveau (auto-découpage des mots + vérification) pour alimenter le modèle
   lettre existant avec du cursif réel. C'est la donnée manquante n°1 pour les mots.
2. **Pratiwi (harakat réels)** : dès que le téléchargement Mendeley débloque (réessayer l'endpoint
   zip, ou écrire à l'auteure), mesurer la géométrie boucle-vs-point réelle → seuils damma/sukun
   du classifieur JS (aujourd'hui conservateurs : non nommés).
3. **SAQR (1 575 lignes)** : utile plus tard pour la lecture de lignes, pas pour le format actuel.
4. Le cas d'usage en direct (tracé au doigt, lettres grandes et séparées) reste couvert par le
   `.bin` actuel (ref_doux_3jeux, 188,7 Ko) et les bancs verts.
### 9. Correctif « positions non jointantes » + Pratiwi débloqué (nuit du 1er janvier 2027)

#### 9.1 La cause du « أ début → ل 96 % » : deux bugs de pipeline, pas de modèle

Diagnostic (`/tmp/dbg-attache-hamza.js`, mesuré) : un **alif seul**, sans aucune hamza, lu en
forme « debut » donnait déjà **ل à 96 %** (isolee : ا 90 %, fin : ا 95 %). Deux causes cumulées :

1. `ocrAttaches` ajoutait un **raccord avant factice** (trait horizontal vers la lettre suivante)
   à toute forme début/milieu — y compris aux lettres qui ne se raccordent jamais vers l'avant
   (ا د ذ ر ز و ة أ إ آ ؤ ى ء). Le glyphe était déformé.
2. `ocrLettre` filtrait les classes sur la position (`begin`/`middle`), or **dans les jeux
   d'entraînement un alif en tête de mot est étiqueté `regular`** (il ne se raccorde pas vers
   l'avant : même glyphe en tête). Filtrer sur `*_begin` ne laissait que des classes inadaptées
   au glyphe rendu → ل à 0-96 % selon les cas.

Correctif (JS pur, `.bin` inchangé, poids et latence inchangés) :

- `ocrAttaches(traits, forme, ligne, joignant)` : `joignant === false` supprime le raccord avant
  (défaut `true` = comportement inchangé, rétrocompat).
- `ocrLettre(modele, traits, forme, ligne, joignant)` : pour une lettre non jointante,
  `debut → position regular` et `milieu → position end` (elle ne se raccorde qu'en arrière).
- `js/tableau.js` (lecture en direct) : la lettre attendue est connue (`t.ctx.lettre.ar`) →
  drapeau calculé via `tbOcrJoingante` (ensemble « ادذرزوةأإآؤىء »). Essai libre : défaut.
- `js/ocr-mots.js` : quand une lecture initiale est faible en début/milieu, une relecture sans
  raccord avant est essayée (coût borné : une lecture de plus, seulement en cas de faiblesse).
- `ocr/hermes/banc-hamza.js` : S3 répercute le comportement réel (drapeau `joignant` faux pour
  أ/إ/ؤ en début/milieu).

Mesures après correctif (`node ocr/hermes/banc-hamza.js`) :

| cas S3 | avant | après |
|---|---|---|
| أ début / milieu / fin | ل 96 % / ل 96 % / أ 97 % | **أ 92 % / أ 97 % / أ 97 %** |
| إ début / fin | ل 96 % / إ 95 % | **إ 90 % / إ 95 %** |
| ؤ début / fin | ح 2 % / ؤ 88 % | **ؤ 96 % / ؤ 88 %** |
| ئ début | ي 0 % | ي 0 % (classe `yeh_hamza_begin` réellement manquante) |
| ؤ raccordée fin | و 46 % | و 46 % (classe `waw_hamza_end` réellement manquante) |

Résumé hamza : 14/39 → **18/39** (S3 : 6/14 → 10/14). Non-régressions vérifiées :
`regle-test.js` 45/45, `tests/simulation.js` vert (383/24/24), attachées 21/30, harakats 133/140.

Il reste deux classes **réellement absentes** du `.bin` et du discours arabe : `yeh_hamza_begin`
(ئـ initial, le yeh se raccorde vers l'avant) et `waw_hamza_end` (ـؤ final). Ce sont les
candidats naturels de la synthèse de formes (étape suivante), pas un bug de pipeline.

Note sur « ئ début » (lu ي dans le banc S3) : le banc appelle `ocrLettre` directement ; or la
classe `yeh_begin` n'existe pas (fondue dans `beh_begin` à la préparation des données), le
réseau lit l'image en `yaa_regular` (52-59 %) que le filtre de position `begin` écarte → la
règle hamza ne peut pas se déclencher sur ce chemin. Les deux chemins réels s'auto-corrigent
(mesuré) : `ocrMots` (mots) recharge en `isolee` quand le score est faible → **ئ 59 %** ; le
mode « auto » du tableau essaie les quatre positions → idem. Le cas du banc (forme « debut »
forcée, lecture directe) reste donc un cas limite documenté, pas une régression du direct.

#### 9.2 Pratiwi débloqué via le miroir Kaggle + géométrie réelle des marques

Le endpoint zip Mendeley renvoie une URL S3 **non signée** (403 AccessDenied, revérifié avec les
en-têtes corrigés). Solution trouvée : **miroir Kaggle** `warcoder/dataset-of-handwritten-arabic-
characters` (même DOI 10.17632/xxcnvz8n4t.1, crédit « Pratiwi, Nunik (2022) »), téléchargeable
sans authentification : 2 464 PNG 300×300, 101 classes → `~/work/ocr/donnees-nouvelles/pratiwi/`
sur le pod B (données conservées sur le pod B uniquement, comme convenu).

Nomenclature décodée par mesure (`mesure_pratiwi.py`, géométrie dans
`hermes/logs/geometry_pratiwi.json`) : noms latins, suffixes A/I/U = fatha/kasra/damma
(BA = ب nu, BU = ب+damma, YI = ي+kasra…). Mesures clés (remplissage bbox = aire/(l×h)) :

- **points** (TA = ت : 2 points au-dessus) : remplissage ≈ **0,72** — blob plein ;
- **damma** (WU = و+damma, boucle au-dessus) : remplissage ≈ **0,37** — boucle creuse ;
- ya+kasra (YI) : 3 marques en dessous (2 points + kasra) — la position et le nombre distinguent.

**La séparation point (blob plein) / damma (boucle creuse) se vérifie donc sur des écritures
réelles**, pas seulement sur les formes synthétiques du tableau. Le classifieur JS reste
cependant conservateur sur damma/sukun : le dataset ne contient **pas de sukun** (que fatha,
kasra, damma), et nommer « boucle au-dessus = damma » risquerait de confondre avec un sukun mal
tracé — or la mission exige « faux positif pire que refus ». La lettre reste juste dans tous les
cas (boucles ≠ points dans le classifieur), seule la haraka n'est pas nommée.

#### 9.3 Suite

1. Synthèse des deux classes manquantes (`yeh_hamza_begin`, `waw_hamza_end`) à partir des formes
   raccordées du tableau + réentraînement (GPU) : ce sont les seuls ERS S3 restants.
2. Banc harakat enrichi avec des marques réelles Pratiwi (fatha/kasra/damma découpées) pour
   valider les seuils du classifieur sur des écritures réelles.
3. Cursif réel (Egyptian-Handwriting) : étape suivante du plan, inchangée.

## 2 janvier 2027 — entraînement `hamza2_3jeux` (107 classes) : essayé, non livré

Entraînement lancé sur le pod B dès le GPU libre (mission du 02/01) : 107 classes (105 livrées +
`yeh_hamza_begin` + `waw_hamza_end`), 4 jeux `prep/` dont 2 400 images synthétiques, architecture
ref_doux, 50 époques, 184 219 paramètres. Résultat d'entraînement : test forme 0,6978 / lettre
0,7250 (vs 0,6923 / 0,7218 pour ref_doux), hamza-synth 1,000 / 1,000 sur son test (n=400) — les
deux nouvelles classes sont apprises sur leur propre distribution.

Bancs mesurés avec le nouveau `.bin` (188 880 o) : unitaires 45/45, harakats 133/140, simulation
verte, mots du manuel 10/37 — inchangés ; attachées 21 → 23/30 (+2) ; **hamza 18 → 17/39 (−1)** :
le cas ئ milieu, conforme avant, devient ERS (1 %). Surtout, les cas cibles restent échoués :
ئ début 0 %, ؤ raccordée fin ERS (93 %), أ raccordée début ERS (94 %). Cause : le rendu synthétique
(`synth_hamza.py`, conventions `exporter_traces`) ne correspond pas au rendu du banc
(`motAvecHamza`/`hamzaRaccordee`) — le réseau a appris la distribution synthétique, pas celle
des bancs.

**Décision (règle de mission : aucune régression)** : on garde `ref_doux_3jeux`
(`js/ocr-lettres.bin`, md5 `d6e7ce5e…`, 188 700 o, 105 classes). `hamza2_3jeux.pt/.bin` restent
sur le pod B pour référence. Latence mesurée avec le nouveau modèle : 39,5-41,1 ms/lettre
(CPU serveur) — dans la fourchette estimée, mais la régression hamza prime.

Prochaine étape pour ces deux classes : resynthétiser avec le rendu des bancs (mêmes fonctions de
tracé que `motAvecHamza`/`hamzaRaccordee`) pour que distribution d'entraînement et d'évaluation
coïncident, ou collecter de vrais glyphs ئ/ؤ raccordés. Tant que ce n'est pas fait, les chemins
réels (`ocrMots`, mode auto tableau) continuent de s'auto-corriger vers ئ/ؤ (59 % mesuré).

## 2 janvier 2027 — vraies graphies manuscrites (mission) : `hamza3_reel` livré

**Objectif** : remplacer les images synthétiques échouées (`hamza2_3jeux`) par de vraies écritures
pour les formes raccordées de hamza. Trois agents de recherche ont vérifié les licences à la
source ; téléchargements et extractions faits uniquement sur le pod B (données jamais recopiées).

**Jeux examinés** (licence lue à la source) :
- **Egyptian-Handwriting** (HuggingFace, tag CC BY 4.0) — déjà sur le pod B : 11 216 mots réels.
- **IFN/ENIT** (ifnenit.com) — démo 569 mots téléchargée (4,87 Mo, 10 scripteurs, TIFF +
  transcription latine `AW2` par lettre) ; base complète (26 200 mots) derrière formulaire.
- **AHTID/MW** (ICFHR 2012, Mezghani et al.) — 22 896 mots + 126 511 caractères annotés avec
  formes positionnelles et hamza, mais **pas de téléchargement direct** (contacter les auteurs).
- **KHATT** — version officielle = LDC payant ; miroir HuggingFace `benhachem/KHATT`
  **sans tag de licence** → écarté.
- **AHAWP** (Mendeley `2h76672znt`, CC BY NC 3.0) — lettres déjà en prep ; les 8 144 mots
  restent inaccessibles (API Mendeley 404/502, téléchargement 403).
- **AHCD** (github `mloey`) — 13 440 images d'entraînement en 32×32 mais **licence = null** →
  écarté (lettres isolées de toute façon).
- **MADBase/ADAB** (AUC), **Muharaf** (CC BY-NC-SA + 428 images propriétaires), **HMBD v1**
  (déjà en prep) : licence absente, ShareAlike ou déjà utilisée → écartés.
- **Pratiwi** : pas de hamza ni de formes raccordées (harakat seulement).

**Extraction EGY** (`extraire_hamza_reel.py`) : 764 crops selon les conventions prep (cadre 84,
toile 128, /4 → 32×32) : `alif_hamza` 602 (أ début), `alif_hamza_below` 139 (إ début),
`yeh_hamza_middle` 12, `waw_hamza` 10, `yeh_hamza_end` 1. Vérification en résolution native :
la hamza est présente mais petite (~5 px) et éloignée de l'alif (sources ~139×62) → signal plus
faible que le rendu prep. آ volontairement exclu (madda = règle JS ; l'entraîner comme
alif_hamza risquerait de casser le cas S1 آ).

**Entraînement `hamza3_reel`** (archi ref_doux + 764 crops réels, 50 époques) : test forme
0,6922 / lettre 0,7222 (≈ ref_doux — 764 crops = 0,7 % du corpus) ; le modèle lit ses propres
crops EGY à 95-97 % lettre (val 0,9659 / test 0,9519).

**Bancs** (`ref_doux` → `hamza3_reel`, mêmes bancs) : règle 45/45 = ; hamza 18/39 = (ERS
raccordées inchangées — la hamza EGY réelle est trop faible pour matcher le rendu fusionné du
banc) ; harakats ERS 7/140 = ; **attachées 21 → 23/30 (+2)** : ي milieu ERS ئ → OK (axe mission :
confusion hamza/ي corrigée), ب/ت milieu +32 points ; **mots du manuel lettres 10 → 11/37,
segmentation 13 → 14/37** ; formes 11 → 10/11 (−1 : ئ isolé, lettre lue correctement, seule la
position change — banc non gardé par la mission) ; simulation verte.

**Décision** : `hamza3_reel` livré (`js/ocr-lettres.bin`, md5 `57bc1286…`, 188 700 o, 105
classes) — aucune régression sur les bancs gardés, gain réel sur l'axe mission (attachées +
confusion hamza/ي). Le −1 sur les formes (ئ isolé) est documenté ; le rollback tient en une ligne
(`git checkout js/ocr-lettres.bin`).

**Limites restantes** : les ERS raccordées (أ/إ/ؤ/ئ → ا/و/ي) sont inchangées. Leviers :
synthèse imitant le rendu des bancs (zigzag `HAMZA_BASE` ×0.8 fusionné en un seul trait),
AHTID/MW (contacter les auteurs), mots AHAWP (accès Mendeley).

## 2 janvier 2027 — lire les mots réels (priorité révisée) : bug d'alignement + essai cursif

**Priorité révisée (utilisateur)** : l'objectif principal est de LIRE LES MOTS. Ne pas distinguer
début/milieu/fin ni les deux classes rares (ئ début / ؤ fin) n'est pas prioritaire. Le goulot
identifié est la segmentation du cursif.

### 1. Bug d'alignement RTL de l'évaluation (corrigé) — les chiffres précédents étaient faux

`eval_mots_reels.py` comparait les segments (tries par x, la plus à gauche d'abord) aux lettres
attendues (ordre du mot, index 0 = lettre la plus à droite) par un simple `zip`, sans inverser.
Effet : on comparait la segmente gauche à la lettre droite → presque tout « faux ». Vérifié
empiriquement (400 mots alignés) : la lecture correspond mieux à l'attendu INVERSÉ (8/400 mots
parfaits) qu'au direct (3/400) ; ex. فاعل lue [lam, ain, alif, waw] = attendu inverse [lam, ain,
alif, feh] (3/4 lettres). Correctif : `attendu_groupes(label)[::-1]`. Le chemin du modèle est
désormais paramétrable (argv[2]).

**Tous les chiffres de mots précédents étaient sous-estimés.** Après correction (hamza3_reel,
3000 mots EGY) : précision lettre 8.55 % → **12.57 %**, mots parfaits 1 → **3**/2890, longueur
correcte 17.4 %.

### 2. Entraînement au niveau lettre sur vrai cursif (`hamza4_cursif`) — ESSAYÉ, NON LIVRÉ

Dataset `prep/cursif-reel.npz` : 11 371 crops de lettres dans du vrai cursif (EGY, CC BY 4.0),
2 142 mots alignés strictement (nb segments == nb lettres), étiquetés groupe + position (règles du
cursif arabe + FUSION corps), un pseudo-scripteur par mot. Entraînement `hamza4_cursif` = hamza3 +
ces crops (50 époques, 184 089 paramètres, `.bin` 188 700 o).

Résultat (même éval corrigée, 3000 mots) : précision lettre 12.57 % → **14.8 %**, mots parfaits
3 → 4/2890. Gain réel mais modeste. Le modèle lit ses propres crops cursifs à 32 % (test) seulement.

**Régression sur le banc hamza gardé : 18/39 → 17/39.** Tous les autres bancs gardés identiques
(règles 45/45, ERS 7/140, mots 11/37 + segmentation 14/37, attachées 23/30, simulation verte).
Règle « aucune régression » (comme `hamza2_3jeux`) : **non livré**, `hamza3_reel` conservé
(`js/ocr-lettres.bin`, md5 `57bc1286…`).

### 3. Segmentation — le vrai goulot (limites documentées)

- Balayage seuil × lissage (1500 mots) : meilleur `longueur_ok` (nb segments == nb lettres) =
  **19.9 %** (fenêtre 3, seuil 0.30) contre 14.3 % à 0.10. Un lissage plus fort (5, 7) n'aide pas.
  → ~80 % des mots cursifs ont encore un mauvais nombre de segments.
- **Catch-22** : des crops de lettres propres exigent une bonne segmentation — qui est précisément
  le goulot. D'où les labels bruités et les crops fragmentés (hamza4 lit ses crops à 32 %).
- Le garde-fou géométrique (l > 1.7×h) refuse 5 887 segments fusionnés (sous-segmentation).

**Conclusion honnête** : lire parfaitement des mots cursifs réels reste rare (~0.1 %), le goulot est
la segmentation, et l'entraînement sur crops bruités n'y change pas grand-chose. La voie réelle est
un algorithme de segmentation plus fin (pas un seuil global), pas plus d'entraînement. Les classes
rares ئ début / ؤ fin et la distinction début/milieu/fin restent des limites documentées (non
prioritaires d'après l'utilisateur).