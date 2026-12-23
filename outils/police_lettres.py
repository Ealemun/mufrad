# Fabrique css/polices/amiri-quran-lettres.woff2 : une copie d'Amiri Quran (licence OFL) dont les signes
# (voyelles, madd, petits alifs… : la classe « mark » de la table GDEF) n'ont plus de dessin.
# Les chasses et les règles de mise en forme restent les mêmes : un mot écrit avec cette copie tombe exactement
# sur le même mot écrit avec Amiri Quran, sans ses signes. Sert à colorier les signes à part (grMot, js/lecture/graphies.js).
# Usage : python outils/police_lettres.py   (demande fontTools et brotli : pip install fonttools brotli)
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen

polices = Path(__file__).resolve().parent.parent / "css" / "polices"
f = TTFont(polices / "amiri-quran.woff2")
signes = [g for g, c in f["GDEF"].table.GlyphClassDef.classDefs.items() if c == 3]
for g in signes:
    f["glyf"][g] = TTGlyphPen(None).glyph()
# Version modifiée : un autre nom, comme le demande la licence
noms = {1: "Mufrad Lettres", 3: "Mufrad Lettres", 4: "Mufrad Lettres", 6: "MufradLettres", 16: "Mufrad Lettres"}
for r in f["name"].names:
    if r.nameID in noms:
        r.string = noms[r.nameID]
f.flavor = "woff2"
f.save(polices / "amiri-quran-lettres.woff2")
print(len(signes), "signes vidés")
