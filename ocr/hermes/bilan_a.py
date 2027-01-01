# bilan_a.py — Partie A : bilan chiffré du modèle livré (leger_doux_3jeux), sans réentraînement.
# Découpage et prétraitements identiques à entrainer3.py (source vérifiée md5 3aab55e7...).
# Sortie : candidats/bilan_a.json + tableaux imprimés.
import json, re, numpy as np, torch, torch.nn as nn

PREP = "/home/onyxia/work/ocr/prep"
JEUX = ["ahawp32", "hmbd32", "hijja32"]
VARIANTE = "corps"
FUSION = {"noon_begin": "beh_begin", "yaa_begin": "beh_begin",
          "noon_middle": "beh_middle", "yaa_middle": "beh_middle",
          "qaf_begin": "feh_begin", "qaf_middle": "feh_middle"}
RENOMMER = {"hmbd32": {"tah_middle": "tah_end"}}
EXCLURE = {"hmbd32": {"lam_alif", "lam_alif_end", "lam_alif_hamza", "lam_alif_hamza_end",
                      "lam_alif_madda", "lam_alif_madda_end"}}

blocs = {}
for jeu in JEUX:
    d = np.load(f"{PREP}/{jeu}.npz", allow_pickle=True)
    X = d[VARIANTE].astype(np.float32) / 255.0
    noms = np.array([FUSION.get(str(c), str(c)) for c in d["classe"]])   # corps : fusion des points
    if jeu in RENOMMER:
        noms = np.array([RENOMMER[jeu].get(c, c) for c in noms])
    garde = np.array([c not in EXCLURE.get(jeu, set()) for c in noms])
    petits = d["petits"]
    if not garde.all():
        X, noms, user, petits = X[garde], noms[garde], d["user"][garde], petits[garde]
        print(f"{jeu} : {int((~garde).sum())} écartées")
    else:
        user = d["user"]
    blocs[jeu] = dict(X=X, noms=noms, user=user, petits=petits)
classes = sorted(set(np.concatenate([b["noms"] for b in blocs.values()]).tolist()))
print(len(classes), "classes")

parts = {"val": [], "test": []}
for jeu, b in blocs.items():
    user = b["user"]; us = np.unique(user)
    if jeu.startswith("ahawp"):
        masque = {"val": (user >= 63) & (user <= 70), "test": user >= 71}
    else:
        us = np.sort(us)
        n_test = max(1, int(round(len(us) * 0.15)))
        n_val = max(1, int(round(len(us) * 0.12)))
        u_test, u_val = us[-n_test:], us[-(n_test + n_val):-n_test]
        masque = {"val": np.isin(user, u_val), "test": np.isin(user, u_test)}
    for p, m in masque.items():
        parts[p].append((jeu, np.nonzero(m)[0]))
print({p: sum(len(i) for _, i in parts[p]) for p in parts})

class Reseau(nn.Module):
    def __init__(self, n, arch):
        super().__init__()
        pool_apres = set(arch.get("pool_apres", [])); caches = arch.get("dense", [])
        nn_b = []; c_in = 1; dim = 32
        def bloc(a, b):
            return nn.Sequential(nn.Conv2d(a, b, 3, padding=1, bias=False), nn.BatchNorm2d(b), nn.ReLU())
        for i, co in enumerate(arch["canaux"]):
            nn_b.append(bloc(c_in, co))
            if (i + 1) in pool_apres:
                nn_b.append(nn.MaxPool2d(2)); dim //= 2
            c_in = co
        self.c = nn.Sequential(*nn_b)
        fd = [nn.Flatten(), nn.Dropout(0.3)]; entree = c_in * dim * dim
        for j, h in enumerate(caches):
            fd += [nn.Linear(entree, h), nn.ReLU(), nn.Dropout(0.2 if j == 0 else 0.1)]; entree = h
        fd.append(nn.Linear(entree, n))
        self.f = nn.Sequential(*fd)
    def forward(self, x): return self.f(self.c(x))

dm = torch.load("/home/onyxia/work/ocr/hermes/candidats/leger_doux_3jeux.pt", map_location="cpu", weights_only=False)
assert dm["classes"] == classes, "classes .pt != classes npz"
assert dm["variante"] == VARIANTE
dev = "cuda" if torch.cuda.is_available() else "cpu"
m = Reseau(len(classes), dm["arch"]); m.load_state_dict(dm["etat"]); m.to(dev); m.eval()

def inferer(part):
    Xs, ys, js, loc = [], [], [], []
    for jeu, idx in parts[part]:
        b = blocs[jeu]
        Xs.append(b["X"][idx])
        ys.append(np.array([classes.index(n) for n in b["noms"][idx]]))
        js += [jeu] * len(idx); loc.append(idx)
    X = torch.tensor(np.concatenate(Xs)).unsqueeze(1).to(dev)
    y = torch.tensor(np.concatenate(ys)).to(dev)
    with torch.no_grad():
        ps = [torch.softmax(m(X[i:i + 1024]), 1).cpu().numpy() for i in range(0, len(X), 1024)]
    return np.concatenate(Xs), y.cpu().numpy(), np.array(js), np.concatenate(loc), np.concatenate(ps)

Xv, yv, jv, lv, Pv = inferer("val")
Xt, yt, jt, lt, Pt = inferer("test")
print("val", Pv.shape, "test", Pt.shape)

SUFFIXE = re.compile(r"_(regular|begin|middle|end)$")
def decouper(nom):
    mt = SUFFIXE.search(nom)
    return (nom[:mt.start()], mt.group(1)) if mt else (nom, "regular")

GROUPES = {"alif": "alif", "alif_hamza": "alif", "alif_hamza_below": "alif", "alif_maqsura": "alif_maqsura",
 "heh": "heh", "kaf": "kaf", "lam": "lam", "meem": "meem", "waw": "waw", "waw_hamza": "waw",
 "hamza": "hamza", "lam_alif": "lam_alif",
 "beh": "beh", "teh": "beh", "theh": "beh", "noon": "noon", "yaa": "yaa", "yeh_hamza": "yaa",
 "jeem": "jeem", "hah": "jeem", "khah": "jeem",
 "dal": "dal", "thal": "dal", "raa": "raa", "zain": "raa",
 "seen": "seen", "sheen": "seen", "sad": "sad", "dad": "sad",
 "tah": "tah", "zah": "tah", "ain": "ain", "ghain": "ain",
 "feh": "feh", "qaf": "feh"}

def lettre_regle(groupe, forme, haut, bas):
    """Portage exact de ocrLettreRegle (js/ocr-lettres.js, branche ocr-live)."""
    reg = forme == "isolee" or forme == "fin"
    cle = ("beh_r" if reg else "beh_m") if groupe == "beh" else groupe
    T = {("alif", (0, 0)): "ا", ("beh_r", (0, 1)): "ب", ("beh_r", (2, 0)): "ت", ("beh_r", (3, 0)): "ث",
         ("beh_m", (0, 1)): "ب", ("beh_m", (2, 0)): "ت", ("beh_m", (3, 0)): "ث", ("beh_m", (1, 0)): "ن",
         ("beh_m", (0, 2)): "ي", ("noon", (1, 0)): "ن", ("yaa", (0, 2)): "ي",
         ("jeem", (0, 0)): "ح", ("jeem", (0, 1)): "ج", ("jeem", (1, 0)): "خ",
         ("dal", (0, 0)): "د", ("dal", (1, 0)): "ذ", ("raa", (0, 0)): "ر", ("raa", (1, 0)): "ز",
         ("seen", (0, 0)): "س", ("seen", (3, 0)): "ش", ("sad", (0, 0)): "ص", ("sad", (1, 0)): "ض",
         ("tah", (0, 0)): "ط", ("tah", (1, 0)): "ظ", ("ain", (0, 0)): "ع", ("ain", (1, 0)): "غ",
         ("feh", (1, 0)): "ف", ("feh", (2, 0)): "ق", ("heh", (0, 0)): "ه", ("kaf", (0, 0)): "ك",
         ("lam", (0, 0)): "ل", ("meem", (0, 0)): "م", ("waw", (0, 0)): "و"}
    return T.get((cle, (haut, bas)), "")

HAMZA_BASES = {"hamza", "alif_hamza", "alif_hamza_below", "waw_hamza", "yeh_hamza"}
FORME_DE_POS = {"regular": "isolee", "begin": "debut", "middle": "milieu", "end": "fin"}

def points_de(petit):
    """petits d'une image -> liste de [x, y] (gère liste de paires ou format à plat)."""
    if petit is None or len(petit) == 0: return []
    premier = np.asarray(petit[0], dtype=float).ravel()
    if premier.size >= 2:
        return [np.asarray(x, dtype=float).ravel() for x in petit]
    a = np.asarray(petit, dtype=float).ravel()
    return [a[i:i + 2] for i in range(0, a.size - 1, 2)]

def compter_points(x_corps, pts):
    """Comme ocrCompterPoints : milieu de la boîte du corps, petits au-dessus/en dessous."""
    yy, _ = np.nonzero(x_corps > 0.12)
    if not len(yy): return 0, 0
    milieu = (yy.min() + yy.max()) / 2.0
    haut = sum(1 for p in pts if p[1] * 32.0 < milieu)
    return haut, len(pts) - haut

# --- statistiques par classe (val et test) ---
def stats_classes(P, y):
    top3 = np.argsort(-P, 1)[:, :3]
    t1 = top3[:, 0] == y
    t3 = (top3 == y[:, None]).any(1)
    out = {}
    for k, nom in enumerate(classes):
        sel = y == k
        out[nom] = dict(n=int(sel.sum()),
                        top1=round(float(t1[sel].mean()), 4) if sel.sum() else None,
                        top3=round(float(t3[sel].mean()), 4) if sel.sum() else None)
    return out
st_v, st_t = stats_classes(Pv, yv), stats_classes(Pt, yt)

DEC = [decouper(nom) for nom in classes]
PAR_POS = {}
for k, (b2, p2) in enumerate(DEC):
    PAR_POS.setdefault(p2, []).append((k, b2))
FILT = {"hamza": lambda nom: DEC[classes.index(nom)][0] in HAMZA_BASES,
        "attachee": lambda nom: DEC[classes.index(nom)][1] in ("begin", "middle", "end"),
        "isolee": lambda nom: DEC[classes.index(nom)][1] == "regular" and DEC[classes.index(nom)][0] not in HAMZA_BASES}
FILT_CL = {g: [DEC[k][0] in HAMZA_BASES if g == "hamza" else
               (DEC[k][1] in ("begin", "middle", "end") if g == "attachee" else
                DEC[k][1] == "regular" and DEC[k][0] not in HAMZA_BASES)
               for k in range(len(classes))] for g in FILT}

def agregat(mask, P, y):
    if not mask.any(): return None
    top3 = np.argsort(-P[mask], 1)[:, :3]
    yy = y[mask]
    return dict(n=int(mask.sum()),
                top1=round(float((top3[:, 0] == yy).mean()), 4),
                top3=round(float((top3 == yy[:, None]).any(1).mean()), 4))

# --- simulation des refus (règles JS ; points = petits enregistrés, sinon [0, 0]) ---
for jeu in JEUX:
    p = blocs[jeu]["petits"]
    nz = next((x for x in p if len(x) > 0), None)
    print(jeu, "exemple petits:", repr(nz)[:100])
sim = {nom: dict(n=0, attendu=0, juste=0, refus=0, refus_prevu=0) for nom in classes}
sim_jeu = {jeu: dict(n=0, attendu=0, juste=0, refus=0, refus_prevu=0) for jeu in JEUX}
for i in range(len(yt)):
    jeu = jt[i]
    pts = points_de(blocs[jeu]["petits"][lt[i]])
    haut, bas = compter_points(Xt[i], pts)
    nom = classes[yt[i]]
    base, pos = DEC[yt[i]]
    forme = FORME_DE_POS[pos]
    attendu = lettre_regle(GROUPES[base], forme, haut, bas)
    scores = {}
    for k, b2 in PAR_POS[pos]:
        l = lettre_regle(GROUPES[b2], forme, haut, bas)
        if l: scores[l] = scores.get(l, 0.0) + float(Pt[i, k])
    js_top = max(scores, key=scores.get) if scores else None
    for d in (sim[nom], sim_jeu[jeu]):
        d["n"] += 1
        if attendu:
            d["attendu"] += 1
            if js_top == attendu: d["juste"] += 1
            elif js_top is None: d["refus"] += 1
        else:
            d["refus_prevu"] += 1
print("simulation refus terminée")

def pct(a, b): return round(100.0 * a / b, 1) if b else None

print("\n=== Par jeu (test) : top-1/top-3 par groupe ===")
for jeu in JEUX:
    row = [jeu]
    for g in ("hamza", "attachee", "isolee"):
        mask = (jt == jeu) & np.array([FILT_CL[g][k] for k in yt])
        a = agregat(mask, Pt, yt)
        row.append(f"{g} n={a['n'] if a else 0} top1={a['top1'] if a else '-'} top3={a['top3'] if a else '-'}")
    print(" | ".join(row))

print("\n=== Refus simulés (test, points depuis petits) ===")
for jeu in JEUX:
    d = sim_jeu[jeu]
    print(f"{jeu}: n={d['n']} attendu={pct(d['attendu'], d['n'])}% juste(attendu)={pct(d['juste'], d['attendu'])}%"
          f" refus_prevu={pct(d['refus_prevu'], d['n'])}% refus={pct(d['refus'], d['attendu'])}%")

print("\n=== Hamza, par classe (test) ===")
for nom in classes:
    if DEC[classes.index(nom)][0] in HAMZA_BASES:
        s, d = st_t[nom], sim[nom]
        print(f"{nom}: n={s['n']} top1={s['top1']} top3={s['top3']} attendu={pct(d['attendu'], d['n'])}%"
              f" juste={pct(d['juste'], d['attendu'])}% refus_prevu={pct(d['refus_prevu'], d['n'])}%")

print("\n=== Formes attachées par position (test groupé + comptes jeu entier) ===")
compte_pos = {jeu: {"begin": 0, "middle": 0, "end": 0, "regular": 0} for jeu in JEUX}
for jeu in JEUX:
    for nom in blocs[jeu]["noms"]:
        compte_pos[jeu][decouper(str(nom))[1]] += 1
for pos in ("begin", "middle", "end"):
    mask = np.array([DEC[k][1] for k in yt]) == pos
    a = agregat(mask, Pt, yt)
    print(f"{pos}: test top1={a['top1'] if a else '-'} top3={a['top3'] if a else '-'} n={a['n'] if a else 0}"
          f" | jeu entier: { {jeu: compte_pos[jeu][pos] for jeu in JEUX} }")

print("\n=== 15 plus faibles (test top1, n>=30) / 5 meilleurs ===")
avec = sorted((st_t[nom]["top1"], nom, st_t[nom]["n"]) for nom in classes if st_t[nom]["n"] >= 30)
for t1, nom, n in avec[:15]: print(f"{nom}: top1={t1} n={n}")
print("---")
for t1, nom, n in avec[-5:]: print(f"{nom}: top1={t1} n={n}")

print("\n=== Couverture petits ===")
for jeu in JEUX:
    p = blocs[jeu]["petits"]
    print(jeu, f"{sum(1 for x in p if len(x) > 0)}/{len(p)}")
DOT = ("beh", "teh", "theh", "noon", "yaa")
for nom in classes:
    if DEC[classes.index(nom)][0] in DOT:
        tot = ne = 0
        for jeu in JEUX:
            for j, c in enumerate(blocs[jeu]["noms"]):
                if str(c) == nom:
                    tot += 1
                    ne += 1 if len(blocs[jeu]["petits"][j]) > 0 else 0
        if tot: print(f"petits {nom}: {ne}/{tot}")

json.dump(dict(classes=classes, st_val=st_v, st_test=st_t, sim_class=sim, sim_jeu=sim_jeu,
               compte_pos=compte_pos,
               groupes_test={g: agregat(np.array([FILT_CL[g][k] for k in yt]), Pt, yt) for g in FILT},
               groupes_val={g: agregat(np.array([FILT_CL[g][k] for k in yv]), Pv, yv) for g in FILT}),
          open("/home/onyxia/work/ocr/hermes/candidats/bilan_a.json", "w"), ensure_ascii=False, indent=1)
print("JSON saved")
