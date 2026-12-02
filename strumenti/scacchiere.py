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


TEMI = {
    # legni
    "acero":      (lambda: legno(1, "#f1d9ae", "#c99c62", anelli=22, forza=.45), lambda: legno(2, "#9a6a40", "#5c3a20", anelli=18)),
    "ciliegio":   (lambda: legno(3, "#f0d3ad", "#cf9d70", anelli=24, forza=.4),  lambda: legno(4, "#a4553a", "#61291b", anelli=20)),
    "ebano":      (lambda: legno(5, "#f2dea4", "#d0b26a", anelli=30, forza=.35, fibra=.18), lambda: legno(6, "#4a3428", "#1c130f", anelli=34, forza=.5)),
    "rovere":     (lambda: legno(7, "#e4c894", "#b08a54", anelli=14, forza=.6, fibra=.35), lambda: legno(8, "#a47a48", "#684622", anelli=12, forza=.6, fibra=.35)),
    "palissandro":(lambda: legno(9, "#ecd0a2", "#c89a66", anelli=20, forza=.4), lambda: legno(10, "#7a3a26", "#3d1a10", anelli=26, forza=.65)),
    # marmi
    "marmo":      (lambda: marmo(11, "#f1efe9", "#8f8c86", "#dcd9d2"), lambda: marmo(12, "#2c2c2f", "#d9d6cf", "#1b1b1d", sottili=.4)),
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
    # carta
    "libro":      (lambda: carta(29, "#fbfaf6"), lambda: carta(30, "#fbfaf6", "#2a2a2a")),
    "pergamena":  (lambda: carta(31, "#efe1c1"), lambda: carta(32, "#efe1c1", "#5a3d22")),
}

if __name__ == "__main__":
    for id_, (l, d) in TEMI.items():
        a, b = l(), d()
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
