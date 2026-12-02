"""Set di pezzi «Calcio»: i pezzi Classico (Colin M.L. Burnett, GPL v2+) vestiti con i colori delle squadre,
come una maglietta, e il Pedone con la testa a pallone. Solo colori: niente stemmi, loghi o marchi.
Uscita: public/pezzi/<squadra>/{w,b}{K,Q,R,B,N,P}.svg. Uso: python3 strumenti/calcio.py"""
import math, os, re
QUI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(QUI, "..", "src", "assets", "pezzi")
OUT = os.path.join(QUI, "..", "public", "pezzi")

# squadra: (bianchi, neri); ogni lato = (maglia, contorno, rifiniture, modello «w» = maglia chiara / «b» = maglia scura)
SQUADRE = {
    "napoli": (("#ffffff", "#0d2b4a", "#1d8fd6", "w"), ("#2a9be0", "#0b2440", "#ffffff", "w")),
    "roma":   (("#f5b427", "#3b1508", "#8c1c2c", "w"), ("#9e1a2e", "#1c0508", "#f5b427", "b")),
    "juve":   (("#ffffff", "#000000", "#000000", "w"), ("#141414", "#000000", "#f2f2f2", "b")),
    "milan":  (("#d3172a", "#1a0204", "#111111", "w"), ("#141414", "#000000", "#e0303c", "b")),
    "inter":  (("#1f5fbf", "#06152e", "#0b0b0b", "w"), ("#141414", "#000000", "#4d8ae0", "b")),
}


def pallone(cx=22.5, cy=13, r=4, linea="#000"):
    """testa del Pedone a pallone: tondo bianco, pentagono al centro e cuciture"""
    pent = [(cx + 1.55 * math.sin(a), cy - 1.55 * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
    fuori = [(cx + (r - .2) * math.sin(a), cy - (r - .2) * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
    p = " ".join(f"{x:.2f},{y:.2f}" for x, y in pent)
    cuc = "".join(f'<path d="M{a[0]:.2f} {a[1]:.2f}L{b[0]:.2f} {b[1]:.2f}"/>' for a, b in zip(pent, fuori))
    return (f'<g stroke="{linea}" stroke-width=".7" stroke-linejoin="round"><circle cx="{cx}" cy="{cy}" r="{r}" fill="#fff" stroke-width="1.5"/>'
            f'<polygon points="{p}" fill="{linea}"/>{cuc}</g>')


def vesti(svg, maglia, contorno, rifinitura, modello):
    if modello == "w":
        svg = svg.replace('fill="#fff"', f'fill="{maglia}"').replace('stroke="#000"', f'stroke="{contorno}"').replace('fill="#000"', f'fill="{contorno}"')
    else:
        svg = svg.replace('fill="#000"', f'fill="{maglia}"').replace('stroke="#000"', f'stroke="{contorno}"').replace('stroke="#ececec"', f'stroke="{rifinitura}"')
        svg = svg.replace("<svg ", f'<svg fill="{maglia}" ', 1)
    return svg


for sq, lati in SQUADRE.items():
    os.makedirs(os.path.join(OUT, sq), exist_ok=True)
    for col, (maglia, contorno, rif, modello) in zip("wb", lati):
        for t in "KQRBNP":
            svg = open(os.path.join(SRC, f"{modello}{t}.svg")).read()
            svg = vesti(svg, maglia, contorno, rif, modello)
            if modello == "w" and t != "P":
                # rifiniture della maglia: le linee interne (fasce, collarini) prendono il secondo colore
                svg = re.sub(r'(<path fill="none"[^>]*?)/>', lambda m: m.group(1) + f' stroke="{rif}"/>' if "stroke=" not in m.group(1) else m.group(0), svg)
            if t == "P":
                svg = svg.replace("</svg>", pallone(linea=contorno) + "</svg>")
            open(os.path.join(OUT, sq, f"{col}{t}.svg"), "w").write(svg)
print("ok")
