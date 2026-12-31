# Après les 17 leçons : ce qui sert à lire un mot vocalisé

Document de travail (proposition, rien n'est fusionné sur main).
Le manuel suivi s'arrête à la leçon 17, la shadda et ses exercices (`js/lecture/livre.js`, pages imprimées 6 à 26). Ce document liste ce qui peut venir après, point par point, avec une source vérifiée pour chacun, la distinction entre ce qui est nécessaire pour lire et ce qui relève de la récitation (tajwīd), et le format proposé dans l'application : planche, page de règle, ou rien.

## 1. Point de départ

Le texte d'al-Qāʿida an-Nūrāniyya de Muḥammad Nūr Ḥaqqānī (mort en 1343 h.) s'arrête à la leçon 17. Il n'existe pas d'édition canonique qui numérote une leçon 18.

Le PDF du manuel fourni pour le projet (`D:/Documents/Mufrad/download-noorani-qaida.pdf`) a été feuilleté page par page. Après la leçon 17 (page imprimée 17) viennent des exercices (page 18), puis, page 19, un tableau de mots à orthographe coranique particulière (écrit non lu, lu non écrit), puis des notes pour l'enseignant (pages 20 à 22), puis des attestations et une notice biographique. Aucune leçon sur la lām, la tāʾ marbūṭa, le waqf ou le tajwīd. Le tableau de la page 19 n'a pas pu être lu en détail (échec de lecture d'image à trois reprises), son contenu exact reste à extraire.

Deux prolongements éditoriaux existent pourtant dans la tradition :

- «القاعدة النورانية في ثوبها الجديد» de د. سعاد عبد الحميد (https://archive.org/details/a1109n). Elle place après la shadda : حكم التقاء الساكنين (p. 128), أحوال اللام (p. 133), اللام الشمسية واللام القمرية (p. 134) et son exercice (p. 135), تطبيقات تهجي فاتحة الكتاب (p. 136). Elle ne traite ni la tāʾ marbūṭa ni l'alif maqṣūra.
- «القاعدة المكية» de حسان بن سالم بن محمد بن عيد, éd. 1421/2000, 112 p. (https://archive.org/download/qqmkqqmk/qqmkw.pdf, PDF sans couche texte, sommaire lu à l'image). C'est le modèle le plus proche de la question posée : 20 leçons, et après الشدة (leçon 12, p. 70) elle enchaîne exactement : 13 اللام القمرية والشمسية (p. 73), 14 لفظ الجلالة (p. 85), 15 همزة الوصل (p. 87), 16 تاء التأنيث المربوطة والمبسوطة (p. 91), 17 التخلص من التقاء الساكنين (p. 95), 18 الوقف على أواخر الكلم (p. 97), 19 تدريبات عامة (p. 99), 20 سورة الفاتحة (p. 105).

L'ordre proposé plus bas s'appuie sur celui de la Makkiyya, complété par les points que la Makkiyya ne traite pas (alif maqṣūra, graphies de la hamza, lettres écrites non prononcées) et par le bloc de récitation, tenu séparé.

## 2. La ligne de partage

Trois niveaux, pas deux, parce qu'un point peut manquer au déchiffrage et rester nécessaire pour bien prononcer.

1. **Pour lire** : sans le point, on lit le mot faux ou on bute. C'est ce que l'application doit enseigner dans le parcours de lecture.
2. **Pour prononcer** : la lecture reste possible, mais on confond deux lettres à l'oreille (ط/ت، س/ص...). Cela relève de planches d'écoute, pas d'explications.
3. **Récitation (tajwīd)** : normes de la récitation du Coran (nūn sākin, qalqala, madd...). Valables pour le muṣḥaf lu à haute voix, pas pour lire un mot vocalisé ordinaire.

## 3. Tableau de synthèse

| # | Point | Pour lire | Récitation seule | Format dans Mufrad |
|---|---|---|---|---|
| A1 | اللام الشمسية واللام القمرية | oui | non | planche + page de règle |
| A2 | التاء المربوطة والتاء المفتوحة | oui | non | page de règle |
| A3 | الألف المقصورة ى | oui | non | planche courte + page de règle |
| A4 | graphies de la hamza (أ إ ؤ ئ ء) | oui, pour reconnaître | non | planche + page de règle courte |
| A5 | همزة الوصل وهمزة القطع, voyelle d'appui | oui | partiel | page de règle + planche de paires |
| A6 | lettres écrites non prononcées (مائة، قالوا، عمرو) | oui | non | page de règle |
| A7 | التشديد مع التنوين | oui | non | page de règle + planche de paires |
| A8 | التقاء الساكنين (forme pratique) | oui | partiel | page de règle + 4 cas |
| A9 | الوقف : sukūn final, tanwin, ة, هاء الضمير | oui | non | page de règle + planche d'écoute |
| B1 | الصفات : les 4 couples opposés | non | prononciation | page de règle |
| B2 | paires minimales à écouter | non | prononciation | planche de paires |
| C1 | أحكام النون الساكنة والتنوين | non | oui | page de règle + planche |
| C2 | أحكام الميم الساكنة | non | oui | page de règle + planche |
| C3 | الغنة في النون والميم المشددتين | non | oui | page de règle + planche |
| C4 | القلقلة | non | oui | page de règle + planche |
| C5 | الراء, تفخيم وترقيق | non | oui | page de règle + planche |
| C6 | المدود | non | oui | page de règle + planches |
| C7 | المد العارض للسكون | non | oui | page de règle |
| C8 | الروم والإشمام | non | oui | rien |
| C9 | أنواع الوقف, تام/كاف/حسن/قبيح | non | oui | rien |
| C10 | علامات الوقف du muṣḥaf | non | oui | annexe, rien à exercer |
| C11 | التفخيم والترقيق (général) | non | oui | page de règle |
| C12 | petites lettres du muṣḥaf (ا و ي صغار) | non | oui | planche, mention « Coran seulement » |
| D | points écartés (voir section 6) | non | non | rien |

## 4. Les points, un par un

### A1. Lām solaire et lām lunaire (اللام الشمسية واللام القمرية)

Devant `ال`, la lām ne se prononce pas si la lettre suivante est solaire (الرَّجُل = ar-rajul, avec shadda sur la lettre) ; elle se prononce avec sukūn si elle est lunaire (الْقَمَر = al-qamar). Les 14 lettres lunaires se retiennent par la formule « ابغ حجك وخف عقيمه ».

Source : فريال زكريا العبد, «الميزان في أحكام تجويد القرآن», دار الإيمان, القاهرة, p. 152 (https://shamela.ws/book/38104/143) : «إذا وقعت قبل أربعة عشر حرفا فتظهر لفظا وخطا وتسمى حينئذ اللام القمرية» ; même page : «تدغم اللام وجوبا في الحرف التالي لها إذا جاء بعدها أحد الحروف المتبقية». Source pédagogique directe : د. سعاد عبد الحميد, «القاعدة النورانية في ثوبها الجديد», p. 134 (PDF : https://archive.org/download/a1109n/a1109n_text.pdf, page imprimée = page PDF − 1), «إما أن تدغم في الحرف بعدها ... وتسمى لاما شمسية ويسمى إدغامًا شمسيًا» ; exercices p. 135.

Pour lire : oui, dès le premier mot avec `ال`. Récitation seule : non, la règle vaut pour tout texte arabe.
Format : **planche** (deux colonnes solaire/lunaire, ال + les 28 lettres) + **page de règle** courte.

### A2. Tāʾ marbūṭa et tāʾ maftūḥa (التاء المربوطة والتاء المفتوحة)

`ة` se lit t en continu (مَدْرَسَةٌ = madrasatun) et h à l'arrêt (madrasah) ; `ت` se lit toujours t, même à l'arrêt (بِنْتٌ = bint). Pour déchiffrer, il suffit de savoir que `ة` = t + marque du féminin ; le passage à h appartient à A9 (waqf).

Source : عبد السلام محمد هارون, «قواعد الإملاء», مكتبة الأنجلو المصرية, القاهرة, 1993, p. 62 («فصل في هاء التأنيث»), p. 63 («ومن علاماتها أن تبدل في الوقف هاءً» ; «وأمّا تاء التأنيث فعلامتها أن يوقف عليها بلفظها ولا تبدل هاءً»), p. 64 («تلحق الاسم نحو بنت وأخت») : https://shamela.ws/book/38212/p.63. Nūrāniyya en 17 leçons : absente ; قواعد الإملاء est la source.

Pour lire : oui. Récitation seule : non.
Format : **page de règle** avec une paire minimale (بِنْتٌ / بِنْتَ), pas de planche.

### A3. Alif maqṣūra (الألف اللينة المقصورة) ى

`ى` finale se lit toujours ā (فَتَى = fatā, صُغْرَى = ṣughrā), comme `ا` finale (عَصَا = ʿaṣā) : rien ne distingue les deux à l'oral. Le lecteur doit savoir que `ى` = ā et non y.

Source : هارون, «قواعد الإملاء», p. 75-76, chapitre «الألف اللينة» : p. 75 «كل ألف ليِّنةٍ متوسِّطةٍ ترسم ألفًا» ; p. 76 «الفتى ... رسمت ياءً لأنها في اسم ثلاثي ألفه منقلبة عن ياء» et «الرِّضا ... رسمت ألفًا لأنها في اسم ثلاثي ألفُه منقلبة عن واو» : https://shamela.ws/book/38212/p.76.

Pour lire : oui (reconnaître `ى` = ā). La justification par l'étymologie n'est pas nécessaire pour lire.
Format : **planche de syllabes** très courte + **page de règle** limitée à « ى = ā » avec une dizaine de mots à lire. L'explication par l'origine (ي ou و) est renvoyée à l'écriture.

### A4. La hamza et ses cinq graphies (الهمزة وأشكالها)

La hamza est une lettre qui change de forme : أَ، إِ، ؤ، ئ، ء (أَخٌ، سَأَلَ، مُؤْمِنٌ، سُئِلَ، شَيْءٌ). Sans cela, on lit `ؤ` comme un wāw et `ئ` comme un yā. Les cinq cas d'écriture détaillés (règle de la voyelle dominante) sont du niveau écriture et ne sont pas à enseigner ici.

Sources : هارون, «قواعد الإملاء», p. 9-14 (الهمزة أول الكلمة p. 9-10, وسط الكلمة p. 13-14, آخر الكلمة p. 12), ex. p. 12 : «فتكتب همزة مفردة، نحو: جزء، برء، ملء ... ونحوه: جاء، شاء ... ونحوه: وضوء، قروء» : https://shamela.ws/book/38212/9 ; p. 13 : «للهمزة في وسط الكلمة خمس حالات ... ترسم ألفًا ... نحو: يأمر، آخر ... ترسم واواً ... نحو: أرؤس، التفاؤل، جزؤه» https://shamela.ws/book/38212/10 ; p. 14 : «ترسم ياءً...» https://shamela.ws/book/38212/11. Makhraj (indice, pas règle de lecture) : ابن الجزري, «المقدمة الجزرية», باب مخارج الحروف : «ثم لأقصى الحلق همز هاء» (https://surahquran.com/Tajweed/aljazariah.html ; numérotation variable selon l'édition, citer le chapitre).

Pour lire : oui, pour le décodage des cinq signes (une seule lettre). Récitation seule : non.
Format : **planche** (les cinq formes à écouter avec exemples vocalisés) + **page de règle** courte : « cinq formes, une lettre ».

### A5. Hamzat al-waṣl et hamzat al-qaṭʿ, voyelle d'appui (همزة الوصل والقطع)

Au début d'un mot, همزة الوصل se prononce et prend une voyelle d'appui (اِسْمٌ، اِنْطَلَقَ، الْقَلَمُ) ; en liaison elle tombe (وَالْقَلَمُ، فَاسْتَخْرَجَ). همزة القطع se prononce toujours (أَخٌ، إِيمَانٌ). C'est la règle qui explique pourquoi on ne commence pas par un sākin.

Sources :
- هارون, «قواعد الإملاء», p. 8-10 : «وهمزة الوصل هي التي تثبت نطقًا في الابتداء وتسقط في الدرج» (p. 8) ; «وهمزة القطع هي التي تثبت في الابتداء والوصل» (p. 9) ; lieux de waṣl : «العبّاس، الضارب ... ٣ - أمر الفعل الثلاثي، نحو: اكتب، افهم. ٤ - ماضي الخماسي والسداسي ... انطلق ... استخرج» ; https://shamela.ws/book/38212/p.8, /p.9, /p.10.
- ابن عقيل, «شرح ابن عقيل على ألفية ابن مالك», تح. محمد محيي الدين عبد الحميد, ج4 p. 207-209 (https://shamela.ws/book/9904/1214) : «لا يبتدأ بساكن كما لا يوقف على متحرك ... وتسمى هذه الهمزة همزة وصل وشأنها أنها تثبت في الابتداء وتسقط في الدرج» ; les 10 noms (اسم، است، ابن، ابنة، اثنتان...) p. 208 ; «ولم تحفظ في الحروف إلا في أل» p. 209.
- ابن الجزري, «المقدمة الجزرية», vers 101-103 (num. almohtady/matn) : «وابدأ بهمز الوصل من فعل بضم ... واكسره حال الكسر والفتح ... ابن، مع ابنت، امرئ، واثنين ... وامرأة، واسم، مع اثنتين» (https://darammar.org/qr/02-2/).
- Nūrāniyya étendue (سعاد عبد الحميد), p. 22 «همزة الوصل والقطع», p. 134 : «كلتا الحالتين تسقط همزة الوصل في وصل الكلام وتثبت عند الابتداء».

Pour lire : oui. Le حكم (voyelle d'appui) sert pour les 10 noms et les verbes ; le reste se lit en suivant la voyelle écrite.
Récitation seule : partiel (la voyelle d'appui, surtout). Format : **page de règle** + **planche de paires** (اِنْطَلَقَ / أَنْتَ، اِسْمٌ / أَخٌ) avec deux sons distincts.

### A6. Lettres écrites qui ne se prononcent pas (الحروف التي تُكتب ولا تُنطق)

Trois mots à connaître : l'alif de مِائَة (neutre), l'alif après واو الجماعة dans قَالُوا، ذَهَبُوا (on ne l'allonge pas), le wāw de عَمْرٌو (muet, pour distinguer de عُمَر).

Source : هارون, «قواعد الإملاء», باب «الحروف التي تزاد» p. 35 : «تزاد الألف (وسطًا) في كلمة (مائة) ... وتزاد (طرفًا) في موضعين: ١ - بعد واو الجماعة» (https://shamela.ws/book/38212/p.35) ; p. 38 : «كلمة (عمرو) بشرط أن يكون علمًا غير مضاف لضمير» (https://shamela.ws/book/38212/p.38) ; p. 72 : «وإنما زيدت الألف في مائةٍ منعًا لالتباسها بلفظ (منه)» (https://shamela.ws/book/38212/p.72).

Pour lire : oui pour ces trois mots. Les autres lettres ajoutées (alif d'élocution, واو أولو، ميم الجمع) : non. Récitation seule : non.
Format : **page de règle** avec trois mini-tableaux ; ces mots peuvent être ajoutés aux listes de mots de la planche, sans planche dédiée.

### A7. Shadda et tanwin (التشديد مع التنوين)

La shadda = deux lettres : la première sākin, la seconde portant la voyelle. Donc حَقٌّ = ḥaq-qun, جَنَّةٌ = jan-na-tun, مُعَلِّمٌ = mu-ʿal-li-mun. Le tanwin ne porte que sur la seconde moitié.

Sources : فريال زكريا العبد, «الميزان», p. 127 (https://shamela.ws/book/38104/119) : «الحرف المشدد في حقيقته حرفان غير مشددين: أولهما ساكن وثانيهما متحرك أدغما فصارا حرفًا واحدًا مشددًا» ; مسعد محمد زياد, «قاموس الإملاء», p. 27 (https://shamela.ws/book/2112/27) : «الحرف المشدد عبارة عن حرفين من جنس واحد ... تكون حركة الحرف الأول السكون دائمًا» (numérotation Shamela automatique, pas garantie être la page imprimée).

Pour lire : oui, c'est ce qui fait lire جَنَّةٌ en deux n. Récitation seule : non.
Format : **page de règle** (shadda = 2 lettres ; voyelle ou tanwin sur la 2e) + **planche** de paires (حَقٌّ / حَاقَ، جَنَّةٌ / جَانَةٌ).

### A8. Rencontre de deux sākin (التقاء الساكنين), forme pratique

L'arabe ne tolère pas deux sākin de suite. Trois cas se rencontrent en lecture : tanwin suivi d'un mot à hamzat waṣl (كِتَابٌ الْأَمِيرُ → kitābun-il-amīr) ; sākin final suivi d'une hamzat waṣl (قُلِ ادْعُوا، مِنَ الْبَيْتِ، أَنِ اقْتُلُوا) ; voyelle de madd qui tombe. Pour un texte vocalisé ordinaire, cela se réduit à quelques mots-pivots : مِنْ → مِنَ، أَنْ → أَنِ، أَوْ → أَوِ، قَدْ → قَدِ، et le tanwin qui se prononce -ni- devant `ال` ou `اِ`.

Sources : عطية قابل نصر, «غاية المريد في علم التجويد», ط. 7, p. 190-193 (https://shamela.ws/book/7311/243) : p. 190 «حكم التقاء الساكنين: الساكنان: إما أن يلتقيا في كلمة واحدة أو في كلمتين» ; p. 192 «الساكن الأول هو أحد حروف مد ولين والتنوين» ; p. 193 «وأما التحريك بالفتح فيأتي في ثلاث صور ... في (من) الجارة ... حرك بالفتح لما في الانتقال من الكسر إلى الفتح من الثقل» (pagination Shamela indiquée conforme à l'imprimé par le relevé). Complément : «القاعدة النورانية في ثوبها الجديد» p. 128-129 «حكم التقاء الساكنين» et le cas du tanwin («أما إذا كان الساكن الأول تنوينًا: فإن التنوين عبارة عن حرف متحرك + نون ساكنة», à recouper sur l'image, OCR bruité).

Pour lire : oui, à partir de la liaison de mots. Récitation seule : partiel (le principe est de langue, les variantes de lecture des قراءات sont coraniques).
Format : **page de règle** + **planche de quatre cas** (مِنْ / مِنَ + ال، قُلْ / قُلِ + ادْعُوا...), renvoi interne au tanwin.

### A9. Le waqf sur la fin des mots (الوقف على أواخر الكلم)

Cinq mécanismes valables hors Coran, tous de langue, pas de tajwīd :

1. On s'arrête avec sukūn : مُعَلِّمٌ → مُعَلِّمْ (on ne s'arrête jamais sur une voyelle brève).
2. Le tanwin -an se lit avec un alif : كِتَابًا → كِتَابَا ; le tanwin -un/-in tombe (مُعَلِّمٌ → مُعَلِّمْ). Pour un nom en ة avec tanwin -an (مَدْرَسَةً) on s'arrête sur h (madrasah), pas sur -ā.
3. `ة` finale devient h à l'arrêt : مَدِينَةٌ → مَدِينَةْ [madīnah].
4. La hāʾ du pronom se lit sākin : كِتَابُهُ → كِتَابُهْ، بِهِ → بِهْ.
5. Quand on commence sur un mot à hamzat waṣl, on attaque avec la voyelle d'appui (voir A5).

Sources : ابن الأنباري, «إيضاح الوقف والابتداء», تح. محيي الدين عبد الرحمن رمضان, مجمع اللغة العربية بدمشق, ج1 p. 357 : «اعلم أن المنصوب المنون يوقف عليه بالألف ... الوقف عليه بالألف» (https://shamela.ws/book/14255/357) ; p. 281 : «كل هاء دخلت للتأنيث فالوقف عليها بالهاء» (https://shamela.ws/book/14255/281). محمود سيبويه البدوي, «الوجيز في علم التجويد», p. 38 : «لأن العرب لا يبتدئون بساكن، ولا يقفون على متحرك بالحركة، وإنما كان السكون أصلا في الوقف» (https://shamela.ws/book/5464/38) ; p. 41 : «ولا خلاف بين القراء في إسكان الهاء وقفا» (https://shamela.ws/book/5464/41) ; p. 41 définition du وقف : «قطع الصوت على الكلمة زمنا يتنفس فيه عادة بنية استئناف القراءة» (pagination Shamela automatique, non garantie être la page imprimée). Voir aussi هارون p. 63 (voir A2).

Pour lire : oui, les cinq. Récitation seule : non, sauf la variante coranique des mots écrits `ت` dans le muṣḥaf (رحمت، نعمت), qui est du dessin du muṣḥaf.
Format : **page de règle** unique (sukūn final + tanwin) + **planche d'écoute** des finales (-un / -an / -in / ة / ه) et des attaques (اَلْ / اِسْ / اِبْ).

### B1. Les صفات : quatre couples opposés

Le manuel de tajwīd de référence ne retient que quatre oppositions et écarte les deux autres : «١- الجهر والهمس. ٢- الشِّدَّةُ والرَّخاوةُ والبَيْنِيَّةُ. ٣- الإستِعْلاءُ والإستِفالُ. ٤- الإطْباقُ والإنتِفاحُ. أما صفتا الإذْلاقِ والإصْماتِ فهما من علم الصرفِ وليس لهما أَثَرٌ في النطقِ» (د. أيمن رشدي سويد, «التجويد المصور», p. 128 ; URL : https://archive.org/details/malek_reddragon_yahoo_1, page imprimée = page PDF − 2 ; titre imprimé p. 3, ISBN 978-9933-9091-1-6 ; année et éditeur non visibles sur le scan). Définitions : الهمس p. 131, الجهر p. 132 (souffle et vibration des cordes vocales), الشدة p. 135 («انحباس جريان الصوت عند النطق بالحرف الشديد نتيجة غلق المخرج»), الرخاوة p. 139, الاستعلاء p. 153, الإطباق p. 177. Inventaire des sourdes « سكت فحثه شخص », des sonores « باقي الحروف », des dures « أجد قط بكت », des intermédiaires « لن عمر » (p. 130, 134, 135).

Pour lire : non. Pour prononcer : oui. Récitation : oui, c'est le vocabulaire du tajwīd.
Format : **page de règle** unique portant les quatre couples. Ne rien enregistrer sur الإذلاق والإصمات, l'auteur les exclut explicitement.

### B2. Les paires de lettres proches à écouter (الحروف المتقاربة)

Le manuel de سويد traite les confusions comme des fautes de prononciation, avec exemples : p. 211 (الهمزة تفخيمها ; الهاء si elle voisine un ha ou elle-même : ﴿جِبَاهُهُمْ﴾, ﴿وَسَبِّحْهُ﴾ ; donc ه/ح) ; p. 223 (الطاء همسها, الدال mélangée à la ت, التاء مبالغة في همسها ; donc ت/ط/د) ; p. 224 (ترقيق الصاد, تفخيم السين, خلط السين بالزاي ; donc س/ص/ز) ; p. 225 (إبدال الظاء صادًا مضمومة زايًا, إبدال الذال زايًا, إبدال الثاء سينًا أو تاءً ; donc ظ/ذ/ث).

Pour lire : non, ces paires ne bloquent pas le déchiffrage (on lit ط et ت sans les nommer). Pour prononcer : oui, c'est l'exercice utile, tiré des pages 223-225.
Format : **planche de paires** avec audio, items repris de ces pages, dans cet ordre de priorité : ت/ط, د/ت, س/ص, س/ز, ذ/ظ, ذ/ز, ذ/ث, ه/ح, ه/ء. Les paires خ/غ، ق/ك، ج/ش، ب/م ne sont pas encore vérifiées dans les pages lues de ce livre (pages imprimées 214-222 et 226-237 non dépouillées) : ne pas les publier avant lecture.

### C. Le tajwīd de base (récitation seulement)

Toutes ces règles sont de récitation coranique. Elles ne servent pas à lire un mot vocalisé ordinaire et ne sont pas nécessaires pour lire un menu, un journal ou un dictionnaire. Elles viennent après le waqf, dans un bloc séparé de l'application.

- **C1. أحكام النون الساكنة والتنوين** : إظهار (حروف الحلق : ء ه ع ح غ خ, الغنة الكاملة), إدغام بغنة (ينمو), إدغام بغير غنة (ل ر), إقلاب (ب), إخفاء (15 حرفًا, « صف ذا ثنا كم جاد شخص قد سما دم طيبًا زد في تقى ضع ظالمًا »). Source : عطية قابل نصر, «غاية المريد», p. 54 (إظهار), 57-59 (إدغام), 63 (إقلاب), 66 (إخفاء), https://shamela.ws/book/7311 ; الجمزوري, «تحفة الأطفال» v. 6-16 et ابن الجزري, «المقدمة الجزرية» v. 65-68. Format : **page de règle + planche** par règle.
- **C2. أحكام الميم الساكنة** : إخفاء شفوي (ب), إدغام متماثلين صغير (م), إظهار شفوي (26 حرفًا). Source : غاية المريد p. 74, 76, 77 ; تحفة الأطفال v. 18-22 ; جزرية v. 63-64. Format : **page de règle + planche**.
- **C3. الغنة dans la nūn et la mīm avec shadda** : durée de deux حركة. Source : غاية المريد p. 71-72 : «فإذا وقعت النون والميم مشددتين، وجب إظهار الغنة فيهما» ; تحفة v. 17 ; جزرية v. 62. Format : **page de règle + planche** (إِنَّ، ثُمَّ), lien direct avec la leçon shadda.
- **C4. القلقلة** : cinq lettres ق ط ب ج د, quand elles sont sākin : «اضطراب الصوت عند النطق بالحرف حتى يسمع له نبرة قوية», «قطب جد» ; trois degrés (dans un mot lisible, à l'arrêt). Source : غاية المريد p. 145 ; جزرية v. 24, 39-40. Format : **page de règle + planche audio**.
- **C5. الراء, تفخيم وترقيق** : «الأصل في الراء التفخيم» ; ترقيق si ر est مكسورة, ou ر ساكنة précédée d'un kasra hors lettre d'استعلاء. Source : غاية المريد p. 160-168 (p. 168 «الأصل في الراء التفخيم») ; جزرية v. 41-43. Format : **page de règle + deux planches** (ر مفخمة / ر مرققة).
- **C6. المدود** : المد الأصلي (ou طبيعي, deux حركة) p. 93 ; المتصل p. 96 ; المنفصل p. 98 ; اللازم p. 106 (six حركة) ; البدل p. 101-102. Source : غاية المريد p. 93-106 ; تحفة v. 35-54 ; جزرية v. 69-72. Format : **page de règle + une planche par type**. Note : la voyelle longue en elle-même se lit dès la Qāʿida ; c'est la mesure en حركات qui est de récitation.
- **C7. المد العارض للسكون** : à l'arrêt, deux, quatre ou six حركة (نَسْتَعِينْ, الْعَالَمِينَ). Source : غاية المريد p. 103 : «أن يقع بعد حرف المد أو حرف اللِّين ساكن عارض لأجل الوقف ... القصر حركتان، والتوسط أربع حركات والإشباع ست» ; جزرية v. 72 ; تحفة v. 45. Format : **page de règle**, à rattacher à A9.
- **C8. الروم والإشمام** : prononcer une partie de la voyelle finale, ou arrondir les lèvres sans son. Source : «الوجيز» p. 38 («الروم: وهو الإتيان ببعض الحركة حتى يذهب معظم صوتها ... الإشمام: وهو ضم الشفتين بعيد سكون الحرف») ; جزرية v. 104-105. Format : **rien**.
- **C9. أنواع الوقف** : تام، كافٍ، حسن، قبيح. Source : جزرية v. 73-78 ; «الوجيز» p. 41-42. Format : **rien** dans le parcours.
- **C10. علامات الوقف** : م (لازم), لا (ممنوع), ج (جائز), قلى, صلى, ∴ (تعانق), س (سكتة). Source : رمضان إبراهيم عبد الكريم موسى, «علامات الوقف في المصاحف المطبوعة», p. 1619-1620 (https://files.quranpedia.net/attachments/documents/BOOK_17982_1.pdf) ; السجاوندي, «علل الوقوف», تح. محمد بن عبد الله العيدي, مكتبة الرشد, ط1 1415 هـ, ج1 p. 169 (https://shamela.ws/book/30007/68). Format : **annexe** « si tu lis un muṣḥaf », six signes expliqués, sans exercice.
- **C11. التفخيم والترقيق (général)** : sept lettres épaisses (خ ص ض غ ط ق ظ), les autres fines ; l'alif suit son contexte ; لفظ الجلالة (voir aussi Makkiyya leçon 14, p. 85). Source : غاية المريد p. 160 ; جزرية v. 34-35, 45. Format : **page de règle**.
- **C12. Petites lettres du muṣḥaf** (ألف صغيرة، واو صغيرة، ياء صغيرة, signes de suppression) : servent à noter une lettre écrite dans le dessin du muṣḥaf mais non prononcée telle quelle, ex. ﴿مَالِكِ يَوْمِ الدِّين﴾. Sources : فهد بن عبد الرحمن الرومي, «دراسات في علوم القرآن الكريم», ط. 12, 2003, p. 366 (https://shamela.ws/book/12011/535) ; مساعد بن سليمان الطيار, «المحرر في علوم القرآن», ط. 2, 1429 هـ, p. 293-294 (https://shamela.ws/book/13896/278). Format : **planche** avec la mention « dans le Coran seulement », aucune règle à écrire.

## 5. Parcours proposé après la leçon 17

Sept unités de lecture, puis un bloc de récitation séparé.

| Unité | Contenu | Sources | Contenu à créer |
|---|---|---|---|
| L18 | la lām solaire et lunaire (A1) | الميزان p. 152 ; ثوبها الجديد p. 134-135 | planche + règle |
| L19 | tāʾ marbūṭa et maftūḥa, alif maqṣūra (A2, A3) | قواعد الإملاء p. 62-64, 75-76 | règle + mini-planche |
| L20 | hamza : graphies, waṣl/qaṭʿ, voyelle d'appui (A4, A5) | قواعد الإملاء p. 8-14 ; شرح ابن عقيل ج4 p. 207-209 | planche + règle |
| L21 | lettres muettes, shadda et tanwin (A6, A7) | قواعد الإملاء p. 35, 38, 72 ; الميزان p. 127 | règle + paires |
| L22 | liaison : tanwin + ال, التقاء الساكنين (A8) | غاية المريد p. 190-193 ; ثوبها الجديد p. 128-129 | règle + 4 cas |
| L23 | waqf : sukūn final, tanwin, ة, هاء الضمير (A9) | ابن الأنباري p. 281, 357 ; الوجيز p. 38-41 | règle + planche d'écoute |
| L24 | prononciation : quatre couples, paires minimales (B1, B2) | التجويد المصور p. 128, 211, 223-225 | règle + paires |
| Bloc tajwīd | C1 à C12, hors parcours de lecture | غاية المريد ; تحفة الأطفال ; الجزرية | pages de règle, planches |

Estimation pour la partie lecture seule (L18 à L24) : planches et règles, 2 à 3 séances de rédaction et d'enregistrement, plus une séance de relecture par un enseignant. Le bloc tajwīd est un chantier à part, plus long (12 pages de règle, une dizaine de planches).

## 6. Points écartés, et pourquoi

- **Lettres écrites en moins (الله، الرحمن، لكن، أولئك, هارون p. 43)** : la lecture vocalisée ne change pas, on prononce la voyelle qu'on voit. À renvoyer au module d'écriture. (Le cas de «هذا» n'a pas été trouvé avec une page précise : non sourcié, ne pas citer.)
- **الإذلاق والإصمات** : l'auteur les exclut (« من علم الصرف وليس لهما أثر في النطق », التجويد المصور p. 128). Rien à l'oral.
- **الإدغام (المتجانسان والمتقاربان, التجويد المصور p. 238-243)** : tajwīd pur, suppose qu'on lit déjà. Rien dans le parcours.
- **الهمزتان من كلمة / من كلمتين** : aucune des sources retenues ne le traite avec une page vérifiée. Hors périmètre pour l'instant.
- **«القراءة الرشيدة»** : manuel de lecture gradué, pas une progression « après la shadda ». Écartée comme référence.
- **مد البدل, الإدغام الكبير** : récitation, mention en glossaire seulement.
- **Signes et voyelles du muṣḥaf (petites lettres)** : Coran seulement, planche sans règle.

## 7. Ce qui reste à vérifier avant de publier

- Le tableau de la page imprimée 19 du manuel fourni (mots écrits non lus, lus non écrits) : lecture d'image en échec, contenu exact inconnu.
- La page de «هذا» (الحروف التي تنطق ولا تكتب) : non trouvée dans هارون p. 43.
- Les paires خ/غ، ق/ك، ج/ش، ب/م dans التجويد المصور : pages 214-222 et 226-237 non dépouillées.
- Les numéros de vers de la جزرية et de تحفة الأطفال varient selon l'édition : les citations renvoient au chapitre ou au vers tel qu'affiché sur les sites indiqués.
- Les pages de «الوجيز» et de «قاموس الإملاء» sont la numérotation automatique de la bibliothèque Shamela, pas la page imprimée : à signaler dans toute reprise du document.
- Dans «التجويد المصور», la page de titre numérisée ne porte ni l'année ni l'éditeur.

## 8. Sources

| Sigle | Auteur, ouvrage | Édition, pagination | URL |
|---|---|---|---|
| [H] | عبد السلام محمد هارون, «قواعد الإملاء» | مكتبة الأنجلو المصرية, القاهرة, 1993, 80 p. | https://shamela.ws/book/38212 |
| [N] | د. سعاد عبد الحميد, «القاعدة النورانية في ثوبها الجديد» | 156 p., page imprimée = page PDF − 1 | https://archive.org/details/a1109n |
| [M] | فريال زكريا العبد, «الميزان في أحكام تجويد القرآن» | دار الإيمان, القاهرة, 268 p. | https://shamela.ws/book/38104 |
| [S] | د. أيمن رشدي سويد, «التجويد المصور» | ISBN 978-9933-9091-1-6, page imprimée = page PDF − 2 | https://archive.org/details/malek_reddragon_yahoo_1 |
| [G] | عطية قابل نصر, «غاية المريد في علم التجويد» | ط. 7, 304 p. | https://shamela.ws/book/7311 |
| [W] | محمود سيبويه البدوي, «الوجيز في علم التجويد» | pagination Shamela automatique | https://shamela.ws/book/5464 |
| [I] | أبو بكر ابن الأنباري, «إيضاح الوقف والابتداء» | تح. محيي الدين عبد الرحمن رمضان, مجمع اللغة العربية بدمشق | https://shamela.ws/book/14255 |
| [K] | حسان بن سالم بن محمد بن عيد, «القاعدة المكية» | éd. 1421/2000, 112 p., PDF sans texte | https://archive.org/download/qqmkqqmk/qqmkw.pdf |
| — | ابن الجزري, «المقدمة الجزرية» | vers cités selon l'affichage du site | https://darammar.org/qr/02-2/ |
| — | الجمزوري, «تحفة الأطفال» | vers cités selon l'affichage du site | https://darammar.org/qr/6-2/ |
| — | ابن عقيل, «شرح ابن عقيل على ألفية ابن مالك» | تح. محمد محيي الدين عبد الحميد, ج4 | https://shamela.ws/book/9904/1214 |
| — | السجاوندي, «علل الوقوف» | تح. محمد بن عبد الله العيدي, ط1, 1415 هـ, ج1 | https://shamela.ws/book/30007/68 |
| — | فهد بن عبد الرحمن الرومي, «دراسات في علوم القرآن الكريم» | ط. 12, 2003 | https://shamela.ws/book/12011/535 |
| — | مساعد بن سليمان الطيار, «المحرر في علوم القرآن» | ط. 2, 1429 هـ | https://shamela.ws/book/13896/278 |
| — | رمضان إبراهيم عبد الكريم موسى, «علامات الوقف في المصاحف المطبوعة» | p. 1605-1666 | https://files.quranpedia.net/attachments/documents/BOOK_17982_1.pdf |
| — | مسعد محمد زياد, «قاموس الإملاء» | pagination Shamela automatique | https://shamela.ws/book/2112/27 |
