"""Set di pezzi «di materiale» (legno, avorio, marmo, metallo, vetro).
Si parte dalle sagome del set Classico (Colin M.L. Burnett, GPL v2+, src/assets/pezzi/)
e si riempiono con una trama del materiale generata qui + una sfumatura che dà il volume
(luce da sinistra). Opera derivata: resta GPL come l'originale (il progetto è GPL v3).
Uscita: public/pezzi/<set>/<wK…bP>.svg
Uso: python3 strumenti/pezzi-materiali.py   (serve numpy e Pillow)"""
import base64, io, os, re, sys
import numpy as np
from PIL import Image

sys.path.insert(0, os.path.dirname(__file__))
import scacchiere as T  # stesse funzioni di trama delle scacchiere

QUI = os.path.dirname(__file__)
SRC = os.path.join(QUI, "..", "src", "assets", "pezzi")
OUT = os.path.join(QUI, "..", "public", "pezzi")


def trama(arr, ruota=True):
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    if ruota:
        im = im.rotate(90)  # nei pezzi torniti la venatura corre in verticale
    im = im.resize((128, 128), Image.LANCZOS)
    b = io.BytesIO()
    im.save(b, "JPEG", quality=80, optimize=True)
    return "data:image/jpeg;base64," + base64.b64encode(b.getvalue()).decode()


VOLUME = ('<linearGradient id="vo" x1="0" x2="1" y1="0" y2="0">'
          '<stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".32" stop-color="#fff" stop-opacity=".06"/>'
          '<stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>')


def con_trama(img):
    return (VOLUME + f'<pattern id="ma" patternUnits="userSpaceOnUse" width="45" height="45">'
            f'<image href="{img}" width="45" height="45" preserveAspectRatio="none"/>'
            '<rect width="45" height="45" fill="url(#vo)"/></pattern>')


def con_sfumatura(stops, opac=1):
    s = "".join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{opac}"/>' for o, c in stops)
    return (f'<linearGradient id="mg" x1="0" x2="1" y1="0" y2="0">{s}</linearGradient>'
            '<linearGradient id="lu" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/>'
            '<stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>'
            '<pattern id="ma" patternUnits="userSpaceOnUse" width="45" height="45">'
            '<rect width="45" height="45" fill="url(#mg)"/><rect width="45" height="45" fill="url(#lu)"/></pattern>')


# per ogni set: (bianchi, neri); ciascuno = (defs, contorno, dettagli)
def materiali():
    bosso = trama(T.legno(101, "#f0d9a2", "#cfae6c", anelli=18, forza=.35, fibra=.2))
    palis = trama(T.legno(102, "#6b3420", "#2e140b", anelli=22, forza=.6))
    avorio = trama(T.legno(103, "#f6eedb", "#e3d4b2", anelli=40, forza=.18, fibra=.1))
    ebano = trama(T.legno(104, "#3a2a22", "#120c09", anelli=30, forza=.45, fibra=.25))
    carrara = trama(T.marmo(105, "#f3f1ec", "#8c8983", "#dedbd4"), ruota=False)
    marquina = trama(T.marmo(106, "#2d2d30", "#d8d5ce", "#18181a", sottili=.4), ruota=False)
    return {
        "legno": ((con_trama(bosso), "#4a2e14", "#4a2e14"), (con_trama(palis), "#1a0b05", "#d9b27a")),
        "avorio": ((con_trama(avorio), "#5b4a33", "#5b4a33"), (con_trama(ebano), "#000", "#d8c9a8")),
        "marmo": ((con_trama(carrara), "#4a4a4a", "#4a4a4a"), (con_trama(marquina), "#000", "#e6e3dc")),
        "metallo": ((con_sfumatura([(0, "#9aa1a8"), (.18, "#f7f9fa"), (.4, "#c3c9cf"), (.62, "#eef1f3"), (1, "#6f777f")]), "#3c4248", "#3c4248"),
                    (con_sfumatura([(0, "#4a3010"), (.2, "#b8863a"), (.42, "#6e4a1a"), (.65, "#c99a4b"), (1, "#3a240b")]), "#1c1104", "#f0d79a")),
        "vetro": ((con_sfumatura([(0, "#cfe3ec"), (.25, "#ffffff"), (.6, "#d9eaf2"), (1, "#9fbccb")], .78), "#4d6b7a", "#4d6b7a"),
                  (con_sfumatura([(0, "#121c24"), (.25, "#566876"), (.6, "#1f2c36"), (1, "#0a1015")], .88), "#05090c", "#c9dbe5")),
    }


def colora(svg, defs, contorno, dettagli, bianco):
    corpo = "url(#ma)"
    if bianco:
        svg = svg.replace('fill="#fff"', 'fill="' + corpo + '"').replace('fill="#000"', f'fill="{contorno}"')
    else:
        svg = svg.replace('fill="#000"', 'fill="' + corpo + '"').replace('fill="#ececec"', f'fill="{dettagli}"')
        svg = svg.replace('stroke="#ececec"', f'stroke="{dettagli}"')
    svg = svg.replace('stroke="#000"', f'stroke="{contorno}"')
    # il riempimento predefinito (nero) dei neri diventa il materiale: si avvolge tutto in un <g fill>
    a = svg.index(">", svg.index("<svg")) + 1
    b = svg.rindex("</svg>")
    return svg[:a] + f"<defs>{defs}</defs><g fill=\"{corpo}\">" + svg[a:b] + "</g></svg>"


if __name__ == "__main__":
    for nome, (bi, ne) in materiali().items():
        os.makedirs(os.path.join(OUT, nome), exist_ok=True)
        for f in os.listdir(SRC):
            if not re.fullmatch(r"[wb][KQRBNP]\.svg", f):
                continue
            svg = open(os.path.join(SRC, f)).read()
            d, c, det = bi if f[0] == "w" else ne
            open(os.path.join(OUT, nome, f), "w").write(colora(svg, d, c, det, f[0] == "w"))
        print(nome)
