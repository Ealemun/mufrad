# Fabrique les trois copies de Scheherazade New Bold (SIL, licence OFL : outils/sources/OFL-Scheherazade.txt) qui écrivent
# les pages du livre (js/lecture/graphies.js). Son dessin est bien plus proche de celui du livre qu'Amiri Quran : trait épais,
# voyelles posées près des lettres, kasra sous la shadda, soukoun en tête de خ. Seul le madd (ٓ) est allongé, comme dans le livre.
# - css/polices/mufrad-livre.woff2 (« Mufrad Livre ») : la police, réduite aux lettres arabes, sous un autre nom
#   (la licence réserve le nom « Scheherazade » à la version d'origine) ;
# - css/polices/mufrad-lettres.woff2 (« Mufrad Lettres ») : la même, dont les signes (voyelles, madd, petits alifs… :
#   la classe « mark » de la table GDEF) n'ont plus de dessin, sauf la hamza qui fait partie de la lettre (أ إ ؤ ئ).
#   Chasses et règles de mise en forme identiques : un mot écrit avec cette copie tombe exactement sur le même mot écrit
#   avec « Mufrad Livre », sans ses signes. Sert à colorier les signes à part (grMot). Les petits wāw et yā' (ۥ ۦ) sont vidés aussi ;
# - css/polices/mufrad-petits.woff2 (« Mufrad Petits ») : la même, qui garde le petit alif, le petit wāw et le petit yā',
#   et la shadda, pour les colorier autrement que la lettre et sa voyelle (leçons 7 et 12).
# Les signes doubles de la police (shadda + fatha, hamza + damma…) sont faits de deux morceaux : vider un signe vide aussi
# ce morceau-là dans les signes doubles, l'autre morceau reste.
# Usage : python outils/police_lettres.py   (demande fontTools et brotli : pip install fonttools brotli)
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools import subset

racine = Path(__file__).resolve().parent.parent
polices = racine / "css" / "polices"
source = racine / "outils" / "sources" / "ScheherazadeNew-Bold.ttf"


def renommer(f, nom):
    # Version modifiée : un autre nom, comme le demande la licence (famille, nom complet, nom PostScript)
    t = f["name"]
    for i in (16, 17):
        t.removeNames(nameID=i)
    for r in t.names:
        if r.nameID in (1, 3, 4):
            r.string = nom
        elif r.nameID == 6:
            r.string = nom.replace(" ", "")
        elif r.nameID == 2:
            r.string = "Regular"


def reduire(chemin):
    # Seulement l'arabe (et l'espace, les liants invisibles, le rond pointillé) : la police d'origine couvre bien d'autres
    # écritures. Toutes les règles de mise en forme sont gardées, et les noms des glyphes pour la suite.
    o = subset.Options()
    o.layout_features = ["*"]
    o.glyph_names = True
    o.name_IDs = ["*"]
    o.name_languages = ["*"]
    o.notdef_outline = True
    o.hinting = False
    f = TTFont(chemin)
    s = subset.Subsetter(o)
    s.populate(unicodes=[0x20, 0xA0, 0x25CC, *range(0x200C, 0x2010), *range(0x600, 0x700), *range(0x750, 0x780),
                         *range(0x8A0, 0x900), *range(0xFB50, 0xFE00), *range(0xFE70, 0xFF00)])
    s.subset(f)
    return f


def bords(f):
    glyf = f["glyf"]
    res = {}
    for n in f.getGlyphOrder():
        g = glyf[n]
        g.recalcBounds(glyf)
        res[n] = getattr(g, "xMin", None)
    return res


def caler(f, avant, sauf=()):
    # Un glyphe composé qui perd un morceau change de bord gauche. Les navigateurs placent le dessin d'après ce bord
    # et l'approche gauche (hmtx) : on décale l'approche d'autant, sinon le reste du glyphe se déplacerait.
    glyf, hmtx = f["glyf"], f["hmtx"]
    for n in f.getGlyphOrder():
        if n in sauf:
            continue
        g = glyf[n]
        g.recalcBounds(glyf)
        x = getattr(g, "xMin", None)
        if x is not None and avant[n] is not None and x != avant[n]:
            largeur, approche = hmtx[n]
            hmtx[n] = (largeur, approche + x - avant[n])


def madd_long(f, facteur=1.5):
    # Le madd (ٓ) du livre est une longue barre au-dessus de l'alif, qui s'étend vers la gauche, vers la lettre suivante.
    # Celui de la police est court : on étire son dessin (« _madda », que reprennent ٓ et آ) vers la gauche, bord droit fixe.
    glyf = f["glyf"]
    avant = bords(f)
    g = glyf["_madda"]
    g.recalcBounds(glyf)
    droite = g.xMax
    g.coordinates.scale((facteur, 1))
    g.coordinates.translate((droite - droite * facteur, 0))
    g.recalcBounds(glyf)
    caler(f, avant)


f = reduire(source)
madd_long(f)
renommer(f, "Mufrad Livre")
f.flavor = "woff2"
f.save(polices / "mufrad-livre.woff2")


def vider(nom, garder=(), en_plus=()):
    # Copie de « Mufrad Livre » dont les signes (classe 3 de GDEF) n'ont plus de dessin, sauf ceux de « garder »,
    # plus les glyphes de « en_plus ». Chasses et règles inchangées : le mot tombe exactement sur celui de « Mufrad Livre ».
    f = TTFont(polices / "mufrad-livre.woff2")
    glyf = f["glyf"]
    signes = [g for g, c in f["GDEF"].table.GlyphClassDef.classDefs.items() if c == 3 and g in glyf and g not in garder] + list(en_plus)
    avant = bords(f)
    for n in signes:
        glyf[n] = TTGlyphPen(None).glyph()
    caler(f, avant, signes)
    renommer(f, nom)
    return f, len(signes)


ordre = TTFont(polices / "mufrad-livre.woff2").getGlyphOrder()
# La hamza fait partie de la lettre (أ إ ؤ ئ) : elle garde toujours son dessin, même collée à une voyelle (son morceau « _hamza »)
hamzas = {n for n in ordre if n.startswith(("uni0654", "uni0655"))}
# Petits alif (ٰ), wāw (ۥ) et yā' (ۦ), shadda (ّ), seuls ou collés à une voyelle : les leçons 7 et 12 les colorent à part,
# dans « Mufrad Petits » ; « Mufrad Lettres » les vide
petits = {n for n in ordre if n.startswith(("uni0651", "uni0670"))}
petites_lettres = [n for n in ordre if n.startswith(("uni06E5", "uni06E6"))]

f, n = vider("Mufrad Lettres", hamzas, petites_lettres)
f.save(polices / "mufrad-lettres.woff2")
print(n, "signes vidés")
f, n = vider("Mufrad Petits", hamzas | petits)
f.save(polices / "mufrad-petits.woff2")
print(n, "signes vidés (petits gardés)")
