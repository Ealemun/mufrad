#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Découpe un long enregistrement en un fichier audio par élément, en coupant sur les silences.

Deux usages :

1. Une planche de « Lire l'arabe » (al-Qāʿida an-Nūrāniyya) : quelqu'un lit la page du livre d'une traite,
   et chaque morceau reçoit l'identifiant de sa syllabe (sy-l7-a.wav, sk-l7-a.wav…), dans l'ordre de la planche.
   L'ordre est lu directement dans js/lecture/planche-NN.js et js/contenu.js : c'est celui de l'application.
   Les fichiers produits s'importent tels quels dans l'onglet Voix (bouton d'import groupé de la planche) :
   chacun va à sa syllabe d'après son nom.

       # Toute la planche 1 (84 syllabes)
       python outils/decoupe_audio.py page10.mp3 --planche pl1 --sortie pl1/
       # Voir d'abord ce qui serait découpé, sans rien écrire
       python outils/decoupe_audio.py page10.mp3 --planche pl1 --essai
       # Un enregistrement qui ne lit qu'une partie de la page (de بَ à مُ), après 12 s d'introduction
       python outils/decoupe_audio.py ligne.mp3 --planche pl1 --depuis sy-l7-a --jusqua sy-l25-u --debut 12
       # Le maître lit, les élèves répètent : deux morceaux par syllabe, on garde le premier (le maître)
       python outils/decoupe_audio.py classe.mp3 --planche pl2 --repetitions 2 --garder 1

2. Une liste quelconque (alphabet, mots d'une leçon) :

       python outils/decoupe_audio.py alphabet.wav --sortie lettres/              # 28 lettres : 01_alif.mp3…
       python outils/decoupe_audio.py unite1.wav --noms noms.txt --sortie mots/   # un nom par ligne

Dépendance : ffmpeg installé et accessible dans le PATH. Aucune bibliothèque Python à installer.

Si le nombre de morceaux trouvés ne correspond pas au nombre attendu, le script cherche lui-même les réglages
de silence qui le donnent. S'il n'y arrive pas, rien n'est écrit : des fichiers mal nommés seraient pires
que pas de fichiers. Il affiche alors ce qu'il a trouvé et quoi essayer.
"""
import argparse
import array
import collections
import math
import os
import re
import subprocess
import sys

# Noms par défaut : les 28 lettres dans l'ordre alphabétique habituel (usage « liste »)
ALPHABET = ["alif", "ba", "ta", "tha", "jim", "ha", "kha", "dal", "dhal", "ra", "zay", "sin", "shin", "sad",
            "dad", "ta_emph", "za_emph", "ayn", "ghayn", "fa", "qaf", "kaf", "lam", "mim", "nun", "ha_fin", "waw", "ya"]

FREQ = 16000   # fréquence d'analyse (Hz) : suffisante pour repérer la voix
PAS_MS = 10    # taille d'une fenêtre d'analyse, en millisecondes

# Dossier js/ du dépôt, à côté de outils/ : on y lit les planches et les lettres
DOSSIER_JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js")


# --- Ordre des syllabes d'une planche, lu dans le code de l'application -------------------------------------------

def lettres_appli():
    """Renvoie {caractère arabe : identifiant} pour les 28 lettres de js/contenu.js (ex. « ب » -> « l7 »)."""
    with open(os.path.join(DOSSIER_JS, "contenu.js"), encoding="utf-8") as f:
        texte = f.read()
    # Chaque lettre est écrite { id: "l7", l: 101, ar: "ب", ... }
    return {ar: ident for ident, ar in re.findall(r'\{\s*id:\s*"(l\d+)",\s*l:\s*\d+,\s*ar:\s*"([^"]+)"', texte)}


def planches_appli():
    """Renvoie {identifiant de planche : liste ordonnée des identifiants de syllabes}, comme plSyllabes (js/lecture.js) :
    pour chaque lettre, dans l'ordre de la planche, une syllabe par signe (a, i, u).
    Préfixe « sk- » pour une planche de lettres à sukūn (forme: "sakin"), « sy- » sinon."""
    lettres = lettres_appli()
    dossier = os.path.join(DOSSIER_JS, "lecture")
    res = {}
    for nom in sorted(os.listdir(dossier)):
        if not re.fullmatch(r"planche-\d+\.js", nom):
            continue
        with open(os.path.join(dossier, nom), encoding="utf-8") as f:
            texte = f.read()
        # On ne lit que l'objet passé à PLANCHES.push(…), pas les commentaires d'en-tête
        bloc = texte[texte.index("PLANCHES.push("):]
        ident = re.search(r'\bid:\s*"([^"]+)"', bloc).group(1)
        prefixe = "sk-" if re.search(r'\bforme:\s*"sakin"', bloc) else "sy-"
        chars = re.findall(r'"([^"]+)"', re.search(r"\blettres:\s*\[([^\]]*)\]", bloc).group(1))
        signes = re.findall(r'"([^"]+)"', re.search(r"\bsignes:\s*\[([^\]]*)\]", bloc).group(1))
        res[ident] = [prefixe + lettres[c] + "-" + s for c in chars for s in signes]
    return res


# --- Analyse du son ----------------------------------------------------------------------------------------------

def lire_pcm(chemin):
    """Décode n'importe quel format audio en échantillons mono 16 bits, grâce à ffmpeg."""
    cmd = ["ffmpeg", "-v", "error", "-i", chemin, "-ac", "1", "-ar", str(FREQ), "-f", "s16le", "-"]
    brut = subprocess.run(cmd, capture_output=True, check=True).stdout
    ech = array.array("h")
    ech.frombytes(brut[: len(brut) // 2 * 2])
    return ech


def niveaux(ech):
    """Renvoie le niveau sonore (en dB) de chaque fenêtre de PAS_MS millisecondes."""
    n = FREQ * PAS_MS // 1000
    res = []
    for i in range(0, len(ech) - n + 1, n):
        bloc = ech[i:i + n]
        rms = math.sqrt(sum(x * x for x in bloc) / n)
        res.append(20 * math.log10(max(rms, 1.0) / 32768.0))
    return res


def segments(db, seuil_db, silence_ms, duree_min_ms, depart=0, arret=None):
    """Repère les passages parlés entre les fenêtres `depart` et `arret` : suites de fenêtres au-dessus du seuil,
    séparées par au moins `silence_ms` de silence. Renvoie des (début, fin) en millisecondes."""
    trou_max = silence_ms // PAS_MS      # un creux plus court que cela ne coupe pas le morceau
    arret = len(db) if arret is None else arret
    segs, debut, dernier_son = [], None, None
    for i in range(depart, arret):
        if db[i] > seuil_db:
            if debut is None:
                debut = i
            dernier_son = i
        elif debut is not None and i - dernier_son > trou_max:
            segs.append((debut, dernier_son + 1))
            debut = None
    if debut is not None:
        segs.append((debut, dernier_son + 1))
    # On écarte les bruits trop courts pour être une syllabe ou un mot (clic, souffle)
    return [(a * PAS_MS, b * PAS_MS) for a, b in segs if (b - a) * PAS_MS >= duree_min_ms]


def elargir(segs, db, seuil_bas, depart, arret):
    """Double seuil : les morceaux ont été séparés avec un seuil assez haut pour couper entre deux syllabes rapprochées,
    ce qui rogne les débuts et fins faibles (souffle de ح ou de خ, fin d'une voyelle). On repousse donc chaque bord
    tant que le son reste au-dessus d'un seuil bas, sans dépasser le milieu du silence qui le sépare de son voisin."""
    fen = [(a // PAS_MS, b // PAS_MS) for a, b in segs]
    res = []
    for k, (a, b) in enumerate(fen):
        gauche = (fen[k - 1][1] + a) // 2 if k else depart          # milieu du silence avec le morceau précédent
        droite = (b + fen[k + 1][0]) // 2 if k + 1 < len(fen) else arret
        while a > gauche and db[a - 1] > seuil_bas:
            a -= 1
        while b < droite and db[b] > seuil_bas:
            b += 1
        res.append((a * PAS_MS, b * PAS_MS))
    return res


def durees_anormales(segs, bas=0.4, haut=1.8):
    """Indices des morceaux dont la durée s'écarte trop de la durée médiane : un morceau 1,8 fois plus long que
    la médiane contient sans doute deux éléments collés (ou une annonce parlée) ; un morceau très court est un bruit."""
    if not segs:
        return set()
    mediane = sorted(b - a for a, b in segs)[len(segs) // 2]
    return {k for k, (a, b) in enumerate(segs) if not bas * mediane <= b - a <= haut * mediane}


def chercher_reglages(db, attendu, depart, arret, marges, silences, durees, repetitions=1):
    """Essaie toutes les combinaisons de réglages et garde celles qui donnent exactement `attendu` morceaux.
    Le bon nombre ne suffit pas : deux syllabes collées et un bruit pris pour une syllabe se compensent.
    On écarte donc les découpages qui ont un morceau de durée anormale, puis on choisit celui obtenu le plus
    souvent : un découpage juste reste le même sur une large plage de réglages.
    Renvoie (morceaux, réglages retenus, nombre de réglages qui donnaient ce découpage, propre) ou None ;
    propre vaut False si tous les découpages au bon nombre ont un morceau de durée anormale."""
    haut = max(db[depart:arret])
    trouves = collections.defaultdict(list)   # découpage -> réglages qui le donnent
    for m in marges:
        for s in silences:
            for d in durees:
                segs = segments(db, haut - m, s, d, depart, arret)
                if len(segs) == attendu:
                    # Deux découpages qui ne diffèrent que de quelques fenêtres aux bords sont le même découpage
                    cle = tuple((a // 50, b // 50) for a, b in segs)
                    trouves[cle].append((m, s, d, segs))
    if not trouves:
        return None
    # Avec des répétitions (maître puis élèves), les durées se comparent entre lectures du même rang
    propre = lambda segs: all(not durees_anormales(segs[r::repetitions]) for r in range(repetitions))
    propres = [v for v in trouves.values() if propre(v[0][3])]
    meilleur = max(propres or trouves.values(), key=len)
    m, s, d, segs = meilleur[len(meilleur) // 2]   # réglage du milieu de la plage
    return segs, (m, s, d), len(meilleur), bool(propres)


# --- Programme ---------------------------------------------------------------------------------------------------

def main():
    p = argparse.ArgumentParser(description="Découpe un enregistrement en un fichier par élément, sur les silences.")
    p.add_argument("audio", nargs="?", help="enregistrement source (wav, mp3, m4a, ogg, webm...)")
    p.add_argument("--planche", help="identifiant d'une planche de « Lire l'arabe » (pl1, pl2...) : fichiers nommés par syllabe")
    p.add_argument("--depuis", help="avec --planche : première syllabe lue dans l'enregistrement (ex. sy-l7-a)")
    p.add_argument("--jusqua", help="avec --planche : dernière syllabe lue dans l'enregistrement")
    p.add_argument("--repetitions", type=int, default=1, help="chaque élément est entendu N fois de suite (ex. 2 : le maître puis les élèves)")
    p.add_argument("--garder", type=int, default=1, help="avec --repetitions : laquelle des N répétitions garder (1 = la première)")
    p.add_argument("--liste-planche", action="store_true", help="affiche seulement les syllabes de la planche, dans l'ordre, puis s'arrête")
    p.add_argument("--noms", help="fichier texte : un nom de fichier par ligne, dans l'ordre de lecture (défaut : les 28 lettres)")
    p.add_argument("--sortie", default="decoupe", help="dossier où écrire les fichiers (défaut : decoupe/)")
    p.add_argument("--debut", type=float, default=0.0, help="ignorer ce qui précède cet instant, en secondes (titre, introduction)")
    p.add_argument("--fin", type=float, help="ignorer ce qui suit cet instant, en secondes")
    p.add_argument("--silence", type=int, help="silence minimal entre deux éléments, en ms (sinon : cherché automatiquement)")
    p.add_argument("--marge", type=float, help="écart en dB sous le niveau le plus fort en dessous duquel c'est du silence (sinon : cherché)")
    p.add_argument("--duree-min", type=int, help="durée minimale d'un élément, en ms (sinon : cherchée)")
    p.add_argument("--rembourrage", type=int, default=60, help="silence gardé avant et après chaque élément, en ms (défaut : 60)")
    p.add_argument("--format", choices=["wav", "mp3", "ogg"], help="format des fichiers produits (défaut : wav pour une planche, mp3 sinon)")
    p.add_argument("--essai", action="store_true", help="montrer le découpage sans rien écrire")
    p.add_argument("--forcer", action="store_true", help="écrire même si un morceau a une durée anormale (à écouter un par un)")
    a = p.parse_args()

    # Ce qu'on attend : la suite des noms de fichiers, dans l'ordre de lecture
    if a.planche or a.liste_planche:
        planches = planches_appli()
        if a.planche not in planches:
            sys.exit(f"Planche inconnue : {a.planche}. Planches de l'application : {', '.join(planches)}.")
        noms = planches[a.planche]
        # Enregistrement partiel : on garde la portion de la planche qu'il lit
        i0 = noms.index(a.depuis) if a.depuis else 0
        i1 = noms.index(a.jusqua) + 1 if a.jusqua else len(noms)
        if (a.depuis and a.depuis not in noms) or (a.jusqua and a.jusqua not in noms) or i1 <= i0:
            sys.exit("--depuis / --jusqua : syllabes absentes de la planche ou dans le mauvais ordre (voir --liste-planche).")
        noms = noms[i0:i1]
        if a.liste_planche:
            print("\n".join(noms))
            return
        prefixer, fmt = False, a.format or "wav"   # wav : aucune perte, comme les enregistrements faits dans l'application
    else:
        if a.noms:
            with open(a.noms, encoding="utf-8") as f:
                noms = [l.strip() for l in f if l.strip()]
        else:
            noms = ALPHABET
        prefixer, fmt = True, a.format or "mp3"
    if not a.audio:
        sys.exit("Il manque l'enregistrement à découper.")
    if a.repetitions < 1 or not 1 <= a.garder <= a.repetitions:
        sys.exit("--garder doit être compris entre 1 et --repetitions.")

    ech = lire_pcm(a.audio)
    db = niveaux(ech)
    if not db:
        sys.exit("Enregistrement vide ou illisible.")
    duree_totale = len(ech) / FREQ
    depart = int(a.debut * 1000 / PAS_MS)
    arret = len(db) if a.fin is None else min(len(db), int(a.fin * 1000 / PAS_MS))
    attendu = len(noms) * a.repetitions

    # Réglages : ceux donnés à la main, sinon une plage d'essais. Une syllabe seule est courte (0,2 à 0,4 s)
    # et deux syllabes lues d'affilée peuvent n'être séparées que de 0,1 s : la plage descend donc assez bas.
    marges = [a.marge] if a.marge is not None else [x / 2 for x in range(36, 91, 2)]            # 18 à 45 dB
    silences = [a.silence] if a.silence is not None else list(range(60, 801, 20))               # 60 à 800 ms
    durees = [a.duree_min] if a.duree_min is not None else ([60, 90, 120, 160] if a.planche else [120, 200])
    trouve = chercher_reglages(db, attendu, depart, arret, marges, silences, durees, a.repetitions)

    if trouve is None:
        # Rien ne donne le bon nombre : on montre ce que donnent les réglages du milieu, pour aider à comprendre
        haut = max(db[depart:arret])
        m, s, d = marges[len(marges) // 2], silences[len(silences) // 2], durees[0]
        segs = segments(db, haut - m, s, d, depart, arret)
        print(f"Aucun réglage ne donne {attendu} morceaux. Avec marge {m} dB, silence {s} ms : {len(segs)} morceaux.")
        for k, (t0, t1) in enumerate(segs, 1):
            print(f"  {k:>3}  {t0 / 1000:7.2f} s -> {t1 / 1000:7.2f} s   ({t1 - t0} ms)")
        print("\nÀ essayer : --debut / --fin pour écarter une introduction ou une conclusion parlée,")
        print("--depuis / --jusqua si l'enregistrement ne lit qu'une partie de la planche,")
        print("--repetitions si chaque syllabe est répétée. Rien n'a été écrit.")
        sys.exit(1)

    segs, (m, s, d), stabilite, propre = trouve
    segs = elargir(segs, db, max(db[depart:arret]) - 40, depart, arret)
    print(f"{len(segs)} morceaux trouvés pour {attendu} attendus (marge {m} dB, silence {s} ms, durée min {d} ms ;"
          f" même découpage pour {stabilite} réglages).")
    if stabilite < 5:
        print("Attention : ce découpage n'apparaît que pour très peu de réglages. Écoutez bien chaque fichier.")

    # Répétitions : on garde une seule des N lectures de chaque élément
    segs = segs[a.garder - 1::a.repetitions]

    douteux = durees_anormales(segs)
    if not propre and not a.forcer:
        # Le bon nombre, mais avec un morceau anormal : très probablement des éléments collés compensés par un bruit
        a.essai = True
        print("Le seul découpage au bon nombre contient un morceau de durée anormale (marqué ci-dessous) :")
        print("deux syllabes collées, ou une annonce prise pour une syllabe. Rien ne sera écrit.")
        print("Si l'enregistrement commence ou finit par autre chose que la planche, indiquez --debut / --fin ;")
        print("sinon, écoutez les morceaux marqués et relancez avec --forcer si tout est juste.")

    # Gain unique pour tout l'enregistrement : le plus fort sommet monte à -1 dB. Les écarts naturels entre
    # syllabes sont gardés (une normalisation morceau par morceau gonflerait le souffle des syllabes faibles).
    sommet = max(abs(x) for x in ech[int(a.debut * FREQ):int((a.fin or duree_totale) * FREQ)]) or 1
    gain = -1.0 - 20 * math.log10(sommet / 32768.0)

    lignes = ["fichier;element;debut;fin;duree_ms;douteux"]
    if not a.essai:
        os.makedirs(a.sortie, exist_ok=True)
    for k, ((t0, t1), nom) in enumerate(zip(segs, noms)):
        u0 = max(0.0, (t0 - a.rembourrage) / 1000)
        u1 = min(duree_totale, (t1 + a.rembourrage) / 1000)
        fichier = f"{k + 1:02d}_{nom}.{fmt}" if prefixer else f"{nom}.{fmt}"
        marque = "  <- à écouter" if k in douteux else ""
        print(f"  {k + 1:>3}  {fichier:<20} {u0:7.2f} s -> {u1:7.2f} s   ({t1 - t0} ms){marque}")
        lignes.append(f"{fichier};{nom};{u0:.3f};{u1:.3f};{t1 - t0};{'oui' if k in douteux else ''}")
        if a.essai:
            continue
        # On recoupe dans le fichier d'origine pour garder sa qualité ; fondus de 10 ms pour éviter un clic aux bords
        fondu = f"afade=t=in:d=0.01,afade=t=out:st={max(0.0, u1 - u0 - 0.01):.3f}:d=0.01,volume={gain:.2f}dB"
        cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{u0:.3f}", "-to", f"{u1:.3f}", "-i", a.audio,
               "-ac", "1", "-af", fondu, os.path.join(a.sortie, fichier)]
        subprocess.run(cmd, check=True)

    if douteux:
        print(f"\n{len(douteux)} morceau(x) de durée inhabituelle, marqués « à écouter ».")
    if a.essai:
        print("\nRien n'a été écrit.")
        sys.exit(0 if propre or a.forcer else 1)   # refus : code d'erreur, pour qu'un script appelant s'arrête
    # Liste de contrôle : quel passage de l'enregistrement est devenu quel fichier
    with open(os.path.join(a.sortie, "decoupe.csv"), "w", encoding="utf-8-sig") as f:
        f.write("\n".join(lignes) + "\n")
    print(f"\n{len(segs)} fichiers écrits dans {a.sortie}/, avec decoupe.csv (instants de chaque morceau).")
    if a.planche:
        print("Onglet Voix : choisir la planche, importer tous les fichiers d'un coup, écouter, puis déposer.")


if __name__ == "__main__":
    main()
