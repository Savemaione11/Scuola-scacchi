"""Disegna le trame delle scacchiere «di materiale» (legno, marmo, pietra, panno, carta).
Ogni trama copre una scacchiera intera (512 px): ogni casa ne mostra un pezzo diverso,
così due case dello stesso colore non sono mai identiche, come su una scacchiera vera.
Uscita: public/scacchiere/<id>-l.jpg (case chiare) e <id>-d.jpg (case scure).
Tutto è generato qui (rumore casuale), nessuna immagine presa da fuori.
Uso: python3 strumenti/scacchiere.py   (serve numpy e Pillow)"""
import os
import numpy as np
from PIL import Image

N = 512
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "scacchiere")
os.makedirs(OUT, exist_ok=True)
Y, X = np.mgrid[0:N, 0:N] / N


def rumore(seme, gy, gx):
    """rumore liscio: griglia casuale gy x gx ingrandita a N x N (bicubica), valori 0..1"""
    r = np.random.default_rng(seme).random((gy, gx)).astype(np.float32)
    im = Image.fromarray((r * 255).astype(np.uint8)).resize((N, N), Image.BICUBIC)
    return np.asarray(im, dtype=np.float32) / 255


def fbm(seme, base=4, ottave=5, sx=1, sy=1):
    """rumore frattale; sx/sy allungano la trama (fibre del legno, strati della pietra)"""
    t, a, s = 0, 1.0, 0
    for o in range(ottave):
        g = base * 2 ** o
        t = t + a * rumore(seme + o, max(2, int(g * sy)), max(2, int(g * sx)))
        s += a
        a *= .5
    return t / s


def colore(hex_):
    hex_ = hex_.lstrip("#")
    return np.array([int(hex_[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32)


def mescola(a, b, t):
    t = np.clip(t, 0, 1)[..., None]
    return a * (1 - t) + b * t


def salva(arr, nome):
    Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).save(os.path.join(OUT, nome), quality=84, optimize=True, progressive=True)


def legno(seme, chiaro, scuro, anelli=26, forza=.55, fibra=.25):
    """venature lungo l'orizzontale: anelli deformati dal rumore + fibre sottili"""
    c1, c2 = colore(chiaro), colore(scuro)
    def_ = fbm(seme, base=2, ottave=4, sx=.6, sy=1.6)
    v = Y * anelli + def_ * 7 + X * 1.3
    an = (np.sin(v * 2 * np.pi) * .5 + .5) ** 2.2
    fib = fbm(seme + 50, base=4, ottave=5, sx=.08, sy=6)
    mac = fbm(seme + 90, base=3, ottave=3)
    t = an * forza + (fib - .5) * fibra * 2 + (mac - .5) * .25
    return mescola(c1, c2, t * .9 + .05)


def marmo(seme, fondo, vena, nuvole, giro=2.2, sottili=.6):
    """nuvole morbide + venature lunghe in diagonale, che si sfrangiano e si diramano"""
    c0, cv, cn = colore(fondo), colore(vena), colore(nuvole)
    nuv = fbm(seme + 20, base=2, ottave=5)
    def linee(sd, fx, fy, g, k):
        t = fbm(sd, base=2, ottave=5)
        v = np.abs(np.sin((X * fx + Y * fy + t * g) * np.pi))
        return (1 - v) ** k
    vene = linee(seme, 2.6, 1.5, giro, 22)
    vene = np.maximum(vene, linee(seme + 40, 1.2, 3.4, giro * 1.4, 40) * sottili)
    vene = np.maximum(vene, linee(seme + 70, 3.6, -1.1, giro * .8, 60) * sottili * .7)
    vene = vene * (.35 + .65 * fbm(seme + 60, base=3, ottave=3))
    base = mescola(c0, cn, (nuv - .35) * 1.4)
    alone = np.clip(linee(seme, 2.6, 1.5, giro, 5) * .35, 0, 1)
    base = mescola(base, cv, alone * .35)
    return mescola(base, cv, np.clip(vene * 1.3, 0, 1) * .85)


def granito(seme, base, chiari, scuri):
    cb, cc, cs = colore(base), colore(chiari), colore(scuri)
    a = mescola(cb, cs, (fbm(seme, base=3, ottave=3) - .5) * .5 + .08)
    a = mescola(a, cc, (fbm(seme + 4, base=96, ottave=2) - .5) * .9 + .1)
    p1 = rumore(seme + 7, 256, 256)
    p2 = rumore(seme + 8, 256, 256)
    a = mescola(a, cs, (p1 > .8) * .7)
    a = mescola(a, cc, (p2 > .82) * .6)
    return a


def ardesia(seme, base, ombra):
    cb, co = colore(base), colore(ombra)
    strati = fbm(seme, base=3, ottave=5, sx=.25, sy=3)
    fine = fbm(seme + 30, base=32, ottave=2)
    return mescola(cb, co, (strati - .5) * 1.1 + (fine - .5) * .35 + .3)


def travertino(seme, base, banda, pori):
    cb, cbn, cp = colore(base), colore(banda), colore(pori)
    b = fbm(seme, base=2, ottave=5, sx=.15, sy=4)
    a = mescola(cb, cbn, (b - .4) * 1.1)
    buchi = fbm(seme + 11, base=48, ottave=2, sx=.35, sy=1.4)
    return mescola(a, cp, np.clip((buchi - .7) * 8, 0, 1) * .5)


def panno(seme, base, forza=.06):
    cb = colore(base)
    f = fbm(seme, base=64, ottave=2) - .5
    g = fbm(seme + 3, base=4, ottave=3) - .5
    return cb * (1 + f * forza * 2 + g * forza)[..., None]


def carta(seme, base, inchiostro=None, passo=8, spessore=.34):
    """carta con grana; con «inchiostro» le case scure sono tratteggiate come nei libri"""
    cb = colore(base)
    grana = (fbm(seme, base=80, ottave=2) - .5) * .06 + (fbm(seme + 5, base=3, ottave=3) - .5) * .05
    a = cb * (1 + grana)[..., None]
    if inchiostro is not None:
        d = (X + Y) * N / passo
        riga = np.abs(d - np.round(d)) < spessore / 2 + (fbm(seme + 9, base=40, ottave=2) - .5) * .12
        a = mescola(a, colore(inchiostro), riga * .92)
    return a


def piastrelle(a, smusso=3, luce=.3, ombra=.22, fuga_=.3):
    """case come piastrelle separate: smusso fine chiaro in alto a sinistra, scuro in basso a destra, fuga a filo"""
    q = N // 8
    u = (np.arange(N) % q)[None, :].repeat(N, 0).astype(np.float32)
    v = (np.arange(N) % q)[:, None].repeat(N, 1).astype(np.float32)
    alto = np.clip(1 - np.minimum(u, v) / smusso, 0, 1)
    basso = np.clip(1 - np.minimum(q - 1 - u, q - 1 - v) / smusso, 0, 1)
    a = mescola(a, np.array([255, 255, 255], np.float32), alto * luce)
    a = mescola(a, np.array([0, 0, 0], np.float32), basso * ombra)
    fuga = (u < 1) | (v < 1) | (u > q - 2) | (v > q - 2)
    return mescola(a, np.array([0, 0, 0], np.float32), fuga * fuga_)


def vetro(seme, base, riflesso, fondo):
    """vetro: tinta, un velo più chiaro in diagonale (il riflesso), lieve brina"""
    cb, cr, cf = colore(base), colore(riflesso), colore(fondo)
    d = (X - Y) * .7 + (fbm(seme, base=2, ottave=3) - .5) * .25
    banda = np.exp(-((d - .05) / .12) ** 2) + .6 * np.exp(-((d + .45) / .07) ** 2)
    a = mescola(cb, cf, np.clip((X + Y) / 2, 0, 1) * .35)
    a = mescola(a, cr, banda * .55)
    a = a * (1 + (fbm(seme + 3, base=90, ottave=2) - .5) * .03)[..., None]
    return piastrelle(a, smusso=3, luce=.35, ombra=.25, fuga_=.25)


def spazzolato(seme, base, lucido):
    cb, cl = colore(base), colore(lucido)
    righe = fbm(seme, base=3, ottave=6, sx=.02, sy=12)
    d = (X + Y) * .5
    riflesso = np.exp(-((d - .35) / .18) ** 2) + .5 * np.exp(-((d - .8) / .1) ** 2)
    a = mescola(cb, cl, riflesso * .6 + (righe - .5) * .5)
    return piastrelle(a, smusso=2, luce=.25, ombra=.25, fuga_=.3)


def maglia(seme, base, forza=.05):
    """tessuto da maglia sportiva: trama a nido d'ape finissima, quasi invisibile, e lieve ondulazione"""
    cb = colore(base)
    q = N / 128
    fori = ((np.sin(X * N / q * np.pi) * np.sin(Y * N / q * np.pi)) > .55) * 1.0
    g = fbm(seme, base=4, ottave=3) - .5
    return cb * (1 - fori * forza + g * forza * .8)[..., None]


def campo(seme, base, forza=.05):
    """erba da campo di calcio: fili fitti (rumore finissimo allungato in verticale), ciuffi più chiari e più scuri,
    strisce di taglio larghe due traverse; le tinte restano quelle della squadra"""
    cb = colore(base)
    rng = np.random.default_rng(seme)
    fini = rng.random((N, N)).astype(np.float32)
    # fili: rumore bianco sfumato lungo la verticale (ogni filo è alto ~6 px, largo 1)
    k = 7
    fili = sum(np.roll(fini, d, axis=0) for d in range(-k // 2, k // 2 + 1)) / k - .5
    ciuffi = fbm(seme + 7, base=10, ottave=4) - .5
    taglio = np.tanh(2.5 * np.sin(2 * np.pi * 4 * Y))
    # sulle tinte molto scure la luce si vede poco: sulle case nere l'erba schiarisce un po' di più
    scuro = 1 + 2.2 * (cb.mean() < 60)
    f = 1 + (fili * .34 + ciuffi * .1 + taglio * .07) * scuro
    return cb * f[..., None]


def tenue(a, k=.5):
    """venature più leggere: ogni punto si avvicina alla tinta media (k = quanto resta del disegno)"""
    m = a.reshape(-1, 3).mean(0)
    return m + (a - m) * k


# quanto resta delle venature per ogni scacchiera (1 = intatte); carta, cristallo e metallo restano come sono
TENUE = {"napoli": 1, "roma": 1, "juve": 1, "milan": 1, "inter": 1, "libro": 1, "pergamena": 1, "cristallo": 1, "metallo": 1, "torneo": 1, "panno": .8, "biliardo": .8}

# materiali condivisi con i pezzi 3D (strumenti/pezzi3d/trame.py): stessa scacchiera, stessi pezzi
BOSSO = lambda s: legno(s, "#ecd2a0", "#c3955c", anelli=20, forza=.45, fibra=.22)
PALISSANDRO = lambda s: legno(s, "#7a3a26", "#3d1a10", anelli=26, forza=.65)
AVORIO = lambda s: legno(s, "#f4ead3", "#e0cda6", anelli=36, forza=.2, fibra=.08)
EBANO = lambda s: legno(s, "#6e4c34", "#1c120c", anelli=30, forza=.62, fibra=.3)  # ebano macassar: striato, non nero pieno
CARRARA = lambda s: marmo(s, "#f1efe9", "#8f8c86", "#dcd9d2")
MARQUINA = lambda s: marmo(s, "#2c2c2f", "#d9d6cf", "#1b1b1d", sottili=.4)

TEMI = {
    # legni
    "acero":      (lambda: legno(1, "#f1d9ae", "#c99c62", anelli=22, forza=.45), lambda: legno(2, "#9a6a40", "#5c3a20", anelli=18)),
    "ciliegio":   (lambda: legno(3, "#f0d3ad", "#cf9d70", anelli=24, forza=.4),  lambda: legno(4, "#a4553a", "#61291b", anelli=20)),
    "ebano":      (lambda: AVORIO(5), lambda: EBANO(6)),
    "rovere":     (lambda: legno(7, "#e4c894", "#b08a54", anelli=14, forza=.6, fibra=.35), lambda: legno(8, "#a47a48", "#684622", anelli=12, forza=.6, fibra=.35)),
    "palissandro":(lambda: BOSSO(9), lambda: PALISSANDRO(10)),
    # marmi
    "marmo":      (lambda: CARRARA(11), lambda: MARQUINA(12)),
    "marmoverde": (lambda: marmo(13, "#eeece4", "#9a968c", "#d9d6cc"), lambda: marmo(14, "#2d5847", "#d3e0d6", "#1d3c30")),
    "marmorosa":  (lambda: marmo(15, "#f1dcd2", "#c49a8c", "#e6c9bc"), lambda: marmo(16, "#7f3b33", "#e2c2b6", "#5e2721")),
    # pietre
    "ardesia":    (lambda: ardesia(17, "#c3c8cc", "#959ca3"), lambda: ardesia(18, "#56606a", "#2f363d")),
    "granito":    (lambda: granito(19, "#d9d5cf", "#f6f4f0", "#7a7570"), lambda: granito(20, "#5f5b58", "#a9a39d", "#2a2725")),
    "travertino": (lambda: travertino(21, "#ece1c9", "#d9c7a3", "#b49c74"), lambda: travertino(22, "#b9a07a", "#9b8260", "#7a6345")),
    # panni e plastica
    "torneo":     (lambda: panno(23, "#eeeed2", .03), lambda: panno(24, "#769656", .035)),
    "panno":      (lambda: panno(25, "#dfe6ea", .07), lambda: panno(26, "#4c7aa2", .09)),
    "biliardo":   (lambda: panno(27, "#dfe8d6", .07), lambda: panno(28, "#2f6b45", .1)),
    # vetro e metallo
    "cristallo":  (lambda: vetro(33, "#dfe9ee", "#ffffff", "#bfd0da"), lambda: vetro(34, "#22303a", "#5d7282", "#0e161c")),
    "metallo":    (lambda: spazzolato(35, "#aab1b8", "#f2f5f7"), lambda: spazzolato(36, "#5e3e1d", "#c99a5c")),
    # calcio: i colori veri delle maglie, su tessuto da maglia (solo colori, nessuno stemma)
    "napoli":     (lambda: campo(41, "#f7fafc"), lambda: campo(42, "#12a0d7")),
    "roma":       (lambda: campo(43, "#f0bc42"), lambda: campo(44, "#8e1f2f")),
    "juve":       (lambda: campo(45, "#f2f2f2"), lambda: campo(46, "#1a1a1a")),
    "milan":      (lambda: campo(47, "#e2231a"), lambda: campo(48, "#161616")),
    "inter":      (lambda: campo(49, "#0a6fb5"), lambda: campo(50, "#151515")),
    # carta
    "libro":      (lambda: carta(29, "#fbfaf6"), lambda: carta(30, "#fbfaf6", "#2a2a2a")),
    "pergamena":  (lambda: carta(31, "#efe1c1"), lambda: carta(32, "#efe1c1", "#5a3d22")),
}

if __name__ == "__main__":
    import sys
    solo = sys.argv[1:]
    for id_, (l, d) in TEMI.items():
        if solo and id_ not in solo:
            continue
        k = TENUE.get(id_, .5)
        a, b = tenue(l(), k), tenue(d(), k)
        salva(a, f"{id_}-l.jpg")
        salva(b, f"{id_}-d.jpg")
        # colore medio: serve come tinta di riserva e per le coordinate
        # miniatura 4x4 per la scelta in Profilo › Aspetto
        m = np.zeros((N // 2, N // 2, 3), dtype=np.float32)
        q = N // 8
        for r in range(4):
            for c in range(4):
                src = a if (r + c) % 2 == 0 else b
                m[r * q:(r + 1) * q, c * q:(c + 1) * q] = src[r * q * 2:r * q * 2 + q, c * q * 2:c * q * 2 + q]
        Image.fromarray(np.clip(m, 0, 255).astype(np.uint8)).resize((160, 160), Image.LANCZOS).save(os.path.join(OUT, f"{id_}-m.jpg"), quality=82, optimize=True)
        print(id_, "#%02x%02x%02x" % tuple(int(v) for v in a.reshape(-1, 3).mean(0)), "#%02x%02x%02x" % tuple(int(v) for v in b.reshape(-1, 3).mean(0)))
