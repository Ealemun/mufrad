# Leçons à compléter — parcours guidé de lecture (al-Qāʿida an-Nūrāniyya)

**Mufrad.** Ce document liste les leçons du livre *al-Qāʿida an-Nūrāniyya* (17 leçons, `js/lecture/livre.js`) que le **parcours guidé de lecture** ne peut pas encore traiter, avec pour chacune ce qui existe déjà et ce qu'il manque exactement pour en faire un exercice guidé.

Tous les comptes viennent des fichiers réels du dépôt (branche `lecture-zero`, basée sur `main` 43d4a46) : les pages du livre ont été lues et comptées par un script sur `js/lecture/graphies.js`, en ignorant les ornements (✣, ○) et les cases « libre » (textes non tactiles : en-têtes, références de sourates). Aucun contenu arabe n'a été inventé : les exemples cités existent déjà dans les fichiers du dépôt.

## 1. Ce que le parcours guidé sait faire aujourd'hui

Le parcours guidé (« Lire l'arabe ») repose sur des **planches** : un tableau de syllabes qu'on touche, qu'on écoute (voix enregistrée), qu'on répète, puis un petit exercice d'oreille. **Seules les leçons qui ont une planche** peuvent être traitées ainsi. Deux planches existent :

| Planche | Fichier | Leçon du livre | Syllabes | Identifiants |
|---|---|---|---|---|
| pl1 | `js/lecture/planche-01.js` | leçon 4 — les trois voyelles brèves | 84 (28 lettres × 3 voyelles) | `sy-<lettre>-<a\|i\|u>` |
| pl2 | `js/lecture/planche-02.js` | leçon 10 — la lettre sans voyelle | 48 (16 lettres × 3, après une hamza) | `sk-<lettre>-<a\|i\|u>` |

Une leçon sans planche : le parcours guidé ne peut pas la traiter. Ses pages du livre existent-elles ? Presque toujours (voir `js/lecture/graphies.js`) : on peut les regarder, et toucher une case pour la voir en grand — **mais sans son**. L'en-tête de `graphies.js` le dit : « Pas de son pour l'instant : on regarde les lettres comme dans le livre, et on touche une case pour la voir en grand. » Ces pages restent consultables depuis l'écran « Lire » : le lien discret « Voir le programme » déplie une ligne par leçon, avec une petite icône de livre vers les pages ; elles fonctionnent, en muet.

## 2. Comment fonctiontent les voix (important pour la suite)

- Une table `AUDIO` (`js/app.js`, section 6 « Audio ») contient, pour chaque élément, l'adresse de la voix à écouter.
- Deux sources la remplissent :
  1. **les enregistrements locaux** — faits dans l'app (onglet « Voix »), gardés dans le navigateur (IndexedDB) ;
  2. **les enregistrements partagés** — déposés par des lecteurs, validés, publiés dans la base (« voix », état « publié »), chargés au démarrage.
- **Le dépôt git ne contient aucun fichier audio.** « Fournir les voix » veut donc dire : enregistrer dans l'app (et éventuellement partager), jamais ajouter des fichiers au dépôt.
- Pour une **syllabe** de planche, la voix de synthèse de l'appareil n'est jamais utilisée : sans enregistrement, la syllabe reste muette (« Cette syllabe n'a pas encore de voix »). C'est voulu : « une planche de lecture ne doit jamais faire entendre un son faux » (`js/lecture.js`).
- L'app fournit déjà de quoi enregistrer : bouton « À moi » sur chaque syllabe, bouton « Enregistrer les syllabes · N » pour celles qui n'ont pas de voix, et un compteur par planche dans l'onglet « Voix ».

## 3. Tableau récapitulatif des 17 leçons

« Pages » = pages du livre couvertes par `graphies.js`. « Cases » = cases tactiles (ornements ✣ ○ et cases « libre » retirés). « Mots » : dans la plupart des leçons une case = un mot ; dans les leçons 3, 11 et 13 à 17, certaines cases contiennent plusieurs mots (groupes, versets), d'où un nombre de mots supérieur.

| N | Titre français | Pages | Cases | Mots | Statut |
|---|---|---|---|---|---|
| 1 | Les lettres seules | — | — | — | ✅ couverte par le module alphabet |
| 2 | Les lettres attachées entre elles | 7-9 | 127 | 127 | ⚠️ à compléter |
| 3 | Les lettres lues une à une, au début de certaines sourates | 9 | 14 | 15 | ⚠️ à compléter |
| 4 | Les trois voyelles brèves | 10-11 | 84 | 84 | ✅ couverte (planche pl1) |
| 5 | Les voyelles doublées en fin de mot | 11-12 | 84 | 84 | ⚠️ à compléter |
| 6 | Lecture : voyelles et voyelles doublées | 12-13 | 54 | 54 | ⚠️ à compléter |
| 7 | Les petites lettres qui allongent le son | 13 | 33 | 33 | ⚠️ à compléter |
| 8 | Les voyelles longues | 14-16 | 140 | 140 | ⚠️ à compléter |
| 9 | Lecture : voyelles doublées et voyelles longues | 16-18 | 101 | 101 | ⚠️ à compléter |
| 10 | La lettre sans voyelle | 18 | 48 | 48 | ✅ couverte (planche pl2) |
| 11 | Lecture : lettres sans voyelle | 19-22 | 148 | 173 | ⚠️ à compléter |
| 12 | La lettre doublée | 22-23 | 69 | 69 | ⚠️ à compléter |
| 13 | Lecture : lettres doublées | 23-25 | 57 | 63 | ⚠️ à compléter |
| 14 | Lecture : lettres doublées et sans voyelle | 25 | 25 | 34 | ⚠️ à compléter |
| 15 | Lecture : deux lettres doublées dans un mot | 25-26 | 11 | 16 | ⚠️ à compléter |
| 16 | Lecture : lettres doublées, sans voyelle et voyelles longues | 26 | 12 | 17 | ⚠️ à compléter |
| 17 | Lecture : tout ce qui précède | 26-28 | 79 | 118 | ⚠️ à compléter |

## 4. Les leçons déjà couvertes (rien à fournir)

### Leçon 1 — Les lettres seules
Couverte par le **module alphabet existant** : les 28 lettres seules (`js/contenu.js`), avec leurs exercices et leurs voix comme les mots du vocabulaire. La ligne de la leçon 1, dans le programme replié de l'écran « Lire », mène au panneau de l'alphabet. Cette leçon n'a pas de pages dans `graphies.js` : l'alphabet les remplace. **Rien à fournir.**

### Leçon 4 — Les trois voyelles brèves
Couverte par la **planche pl1** : 84 syllabes (28 lettres × 3 voyelles), avec écrans d'explication (fatḥa, kasra, ḍamma), exercice d'oreille et enregistrement guidé. Les pages du livre existent aussi (84 cases, pages 10-11) : l'icône de livre du programme y mène. **Rien à fournir dans le dépôt**, sauf si certaines syllabes n'ont pas encore de voix — voir §6.

### Leçon 10 — La lettre sans voyelle
Couverte par la **planche pl2** : 48 syllabes (16 lettres × 3 voyelles, chacune lue après une hamza : أَبْ إِبْ أُبْ…). Pages du livre : 48 cases (page 18). **Rien à fournir dans le dépôt**, sauf si certaines syllabes n'ont pas encore de voix — voir §6.

## 5. Les 14 leçons à compléter

Pour **toutes** les leçons sans planche, le manque a trois volets :

1. **Pas de planche.** Pas de fichier `js/lecture/planche-NN.js`, donc aucun identifiant stable pour les jetons de la leçon : rien à enregistrer, à partager, ni à interroger. Le parcours guidé ne peut pas s'y brancher.
2. **Pas de son.** Les pages du livre (`graphies.js`) sont visuelles : toucher une case l'agrandit, sans audio. Et il n'existe aucun enregistrement pour ces jetons (le dépôt ne contient pas d'audio ; les voix viennent des enregistrements partagés ou locaux, §2).
3. **Jetons à valider.** Les pages contiennent N cases ; il faut décider **lesquelles** entrent dans l'exercice guidé (toutes ? un sous-ensemble ?), **dans quel ordre**, et **sous quels identifiants**.

Ensuite, leçon par leçon. « Ce qui existe » = les pages du livre déjà écrites dans `graphies.js`, avec les couleurs du livre.

### Leçon 2 — Les lettres attachées entre elles
- **Existe :** pages 7-9, **127 cases** (une case = un groupe de lettres : لا avec ses 5 variantes de dessin, با, لح, تم, كب, بكت…). Les lettres sont attachées entre elles, sans voyelles.
- **Manque :** aucune planche. Il faut valider la liste des 127 groupes à retenir (c'est beaucoup : peut-être n'en retenir qu'une partie, par famille), créer la planche avec des identifiants stables, et fournir les voix — ou faire un exercice purement visuel (reconnaître la forme attachée). Sans voix, pas d'exercice d'oreille possible.

### Leçon 3 — Les lettres lues une à une, au début de certaines sourates
- **Existe :** page 9, **14 cases / 15 mots** (une case « حمٓ عٓسٓقٓ » contient deux mots) : les lettres détachées qui ouvrent certaines sourates (الٓمٓ, طه, يسٓ, حمٓ…).
- **Manque :** aucune planche, aucune voix. Cas particulier : ce sont des formules de récitation ; un exercice guidé suppose des voix validées (récitation lente, lettre à lettre). À arbitrer avec le responsable : exercice sonore, ou simplement une page à regarder ?

### Leçon 5 — Les voyelles doublées en fin de mot (tanwīn)
- **Existe :** pages 11-12, **84 cases** : chaque lettre avec ses formes de tanwīn (—ًا —ٍ —ٌ), par exemple مًا مٍ مٌ, بًا بٍ بٌ…. (Le bloc de la page 12 affiche aussi une « légende » — les familles de lettres — mais ce sont des cases vides de la grille, pas des cas à compter.)
- **Manque :** aucune planche. C'est le pendant, pour le tanwīn, de ce que font les planches de voyelles : cela pourrait devenir une planche « lettre + tanwīn » (comme pl1 pour les trois voyelles). Il faut valider la liste (84 cases), créer la planche, fournir les voix.

### Leçon 6 — Lecture : voyelles et voyelles doublées
- **Existe :** pages 12-13, **54 mots réels** (أَبَدًا, أَحَدُ, صُحُفًا, طَبَقٍ…) : des mots entiers, avec voyelles et tanwīn — ce ne sont plus des syllabes mais des mots à lire.
- **Manque :** aucune planche, aucune voix. Pour un exercice guidé sur des mots : valider la liste des 54 mots, les inscrire comme éléments (identifiants stables), enregistrer les voix (mots entiers, comme le vocabulaire), ou faire lire sans son. Décider aussi de l'ordre (mots courts d'abord ?).

### Leçon 7 — Les petites lettres qui allongent le son
- **Existe :** page 13, **33 cases** (2 ornements ✣ ignorés) : chaque lettre avec son petit alif (بَٰ, تَٰ…), et cinq cas avec petit yāʾ ou petit wāw (إِۦ, هِۦ, وُۥ, هُۥ, ءُۥ).
- **Manque :** aucune planche, aucune voix. Les « petites lettres » sont un signe subtil (petit alif / wāw / yāʾ au-dessus ou sous la lettre) : un exercice guidé demande des voix qui les prononcent correctement — à valider avec le responsable. Liste à valider : 33 cases.

### Leçon 8 — Les voyelles longues
- **Existe :** pages 14-16, **140 cases** — la plus grande leçon : les voyelles longues (بَا, بُوا, بِى…) et les formes de lenition (تَوْ, تَىْ, ثَوْ…).
- **Manque :** aucune planche, aucune voix. 140 cases : il faut arbitrer la liste (tout ? par famille ?). La structure est proche des planches existantes (lettre + signe) : une planche « lettre + voyelle longue » est envisageable. Voix à fournir.

### Leçon 9 — Lecture : voyelles doublées et voyelles longues
- **Existe :** pages 16-18, **101 mots réels** (قَوْلٌ, طَغَوْا, يَوْمٍ…), dont 3 cases larges (classe « l2 ») en page 17 et 2 cases en page 18.
- **Manque :** aucune planche, aucune voix. Comme la leçon 6 : des mots entiers à lire. Valider la liste (101 mots), identifiants, voix — ou exercice visuel.

### Leçon 11 — Lecture : lettres sans voyelle
- **Existe :** pages 19-22, **148 cases / 173 mots** (35 blocs, présentés en « lignes » du livre, sans traits entre les mots) : des mots avec sukūn, et la leçon se termine par des **versets entiers** (des cases contenant un verset complet).
- **Manque :** aucune planche, aucune voix. Deux enjeux : (1) valider la liste — 148 cases, dont des versets entiers à la fin ; (2) les versets : les enregistrer veut dire les réciter — prévoir des voix adaptées, ou laisser ces cases en lecture seule. Les premiers blocs (mots courts à sukūn) sont les plus naturels pour un exercice guidé.

### Leçon 12 — La lettre doublée (shadda)
- **Existe :** pages 22-23, **69 cases** (1 ornement ✣ ignoré) : chaque lettre avec sa shadda et ses trois voyelles (أَبَّ, أَبِّ, أَبُّ, أَتَّ…), comme pl1/pl2 mais avec la shadda.
- **Manque :** aucune planche, aucune voix. Candidat naturel à une planche « lettre + shadda » (même structure que pl1). Valider la liste (69 cases), créer la planche, fournir les voix.

### Leçon 13 — Lecture : lettres doublées
- **Existe :** pages 23-25, **57 cases / 63 mots** : mots réels avec shadda (بُرِّزَ, كَذَّبَ, عَدَّدَ…), se terminant par des groupes et un verset (ٱهۡدِنَا ٱلصِّرَٰطَ ٱلمُسۡتَقِيمَ…).
- **Manque :** aucune planche, aucune voix. Valider la liste (57 cases), identifiants, voix ; arbitrer les versets et groupes finaux (récitation ou lecture seule).

### Leçon 14 — Lecture : lettres doublées et sans voyelle
- **Existe :** page 25, **25 cases / 34 mots** : mélange shadda + sukūn (مُرُّوا, تَبَّتۡ, وَٱلصُّبۡحِ…), avec des versets en fin de leçon.
- **Manque :** aucune planche, aucune voix. Valider la liste (25 cases), voix ; les versets : récitation ou lecture seule.

### Leçon 15 — Lecture : deux lettres doublées dans un mot
- **Existe :** pages 25-26, **11 cases / 16 mots** : mots avec deux shadda (يَذَّكَّرُ, ٱلمُدَّثِّرُ, إِنَّ ٱلَّذِينَ…).
- **Manque :** aucune planche, aucune voix. Petite leçon (11 cases) : liste facile à valider ; il faut des voix qui distinguent bien les deux shadda.

### Leçon 16 — Lecture : lettres doublées, sans voyelle et voyelles longues
- **Existe :** page 26, **12 cases / 17 mots** : mélange des trois notions (ضَآلًّا, دَآبَّةٍ, وَلَا ٱلضَّآلِّينَ, فَإِذَا جَآءَتِ ٱلطَّآمَّةُ ٱلكُبۡرَىٰ…).
- **Manque :** aucune planche, aucune voix. Valider la liste (12 cases), voix.

### Leçon 17 — Lecture : tout ce qui précède
- **Existe :** pages 26-28, **79 cases / 118 mots** (36 cases « libre » et 9 ornements ○ ignorés) : la révision finale, sur des textes réels (versets). La page 28 contient un **tableau de référence** (méthode d'écriture / méthode de lecture / numéro de sourate et de verset) : 32 cases d'exemple y sont tactiles, le reste est du texte « libre » (en-têtes, numéros, références) qu'on ne compte pas.
- **Manque :** aucune planche, aucune voix. C'est la leçon « tout se revoit » : l'exercice guidé naturel serait une lecture accompagnée de versets entiers — ce qui suppose des voix de récitation validées. À arbitrer avec le responsable. Le tableau de la page 28 est plutôt une fiche de référence : à garder en consultation, peut-être pas à transformer en exercice.

## 6. Leçons 4 et 10 : les voix des planches, à vérifier dans l'app

Pour les deux planches existantes, tout est en place côté code (84 + 48 = 132 syllabes, inscrites parmi les éléments connus des voix, exercice d'oreille, enregistrement guidé). Le seul point à vérifier : **est-ce que chacune de ces 132 syllabes a déjà une voix ?**

- Les voix viennent des enregistrements **partagés** (base « voix », chargés au démarrage) ou **locaux** (IndexedDB). Rien dans le dépôt ne dit quelles syllabes sont déjà enregistrées.
- Ce point n'a pas pu être vérifié depuis la machine de rédaction : la clé de la base (dans `js/app.js`) renvoie « Invalid API key » (401) — elle a probablement été renouvelée ou restreinte.
- **À faire dans l'app :** ouvrir l'onglet « Voix », regarder les pastilles des planches (« … · n/84 » et « … · n/48 »), et enregistrer les syllabes manquantes (bouton « Enregistrer les syllabes · N » depuis la planche). Ces enregistrements iront dans la base (partagés) ou sur l'appareil (locaux), pas dans le dépôt.

## 7. Résumé : ce qu'il faut fournir

- [ ] **Valider les listes de jetons** des 14 leçons à compléter (depuis les pages déjà écrites dans `graphies.js` ; les comptes sont au §3).
- [ ] **Créer les planches** correspondantes (un fichier `js/lecture/planche-NN.js` par leçon, avec identifiants stables) — ou décider que certaines leçons restent de simples pages à regarder.
- [ ] **Fournir les voix** : enregistrer dans l'app (onglet « Voix »), partager ou garder en local. Jamais de fichier audio dans le dépôt.
- [ ] **Arbitrer les cas particuliers** : lettres détachées (leçon 3), versets entiers (leçons 11, 13, 14, 17), tableau de référence (page 28, leçon 17).
- [ ] **Vérifier les 132 syllabes** des planches pl1/pl2 dans l'app (§6) et enregistrer celles qui n'ont pas de voix.

---

*Comptes vérifiés le 31 décembre 2026 par parsing de `js/lecture/graphies.js` (branche `lecture-zero`, base `main` 43d4a46). Ornements (✣, ○) et cases « libre » exclus des comptes. Aucun contenu arabe inventé : tous les exemples cités existent déjà dans les fichiers du dépôt.*
