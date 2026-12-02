"""Set di pezzi «Calcio»: i pezzi classici (disegno Classico di Colin M.L. Burnett, GPL v2+) ridisegnati a fumetto
con i due colori delle squadre, invertiti tra Bianchi e Neri (colore principale e rifiniture; righe sottili solo sul corpo per Juve, Milan e Inter), contorno marcato e un po' di volume, e dettagli da calcio:
testa del Pedone e palline della Donna e dell'Alfiere a pallone, rete da porta sulla Torre, sciarpa al Cavallo,
fascia da capitano al Re. Gli stemmi delle squadre (public/scacchiere/stemma-<squadra>.png) sono a parte, vedi public/pezzi/LICENZE.txt.
Uscita: public/pezzi/<squadra>/{w,b}{K,Q,R,B,N,P}.svg
Uso: python3 strumenti/calcio.py"""
import math, os, re
QUI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(QUI, "..", "src", "assets", "pezzi")
OUT = os.path.join(QUI, "..", "public", "pezzi")
OUT_SC = os.path.join(QUI, "..", "public", "scacchiere")

# maglia: (fondo, righe, larghezza righe, rifiniture, contorno)
SQUADRE = {
    "napoli": (("#ffffff", None, 0, "#12a0d7", "#0b3a5c"), ("#12a0d7", None, 0, "#ffffff", "#082c47")),
    "roma":   (("#f0bc42", None, 0, "#8e1f2f", "#4a0b16"), ("#8e1f2f", None, 0, "#f0bc42", "#2a050b")),
    "juve":   (("#ffffff", "#151515", 1.4, "#151515", "#000000"), ("#151515", "#ffffff", 1.4, "#ffffff", "#000000")),
    "milan":  (("#e2231a", "#151515", 1.6, "#151515", "#151515"), ("#151515", "#e2231a", 1.4, "#e2231a", "#000000")),
    "inter":  (("#0a6fb5", "#151515", 1.6, "#151515", "#03203a"), ("#151515", "#0a6fb5", 1.4, "#0a6fb5", "#000000")),
}


# dove stanno le righe (fascia verticale del corpo, in coordinate del disegno 45x45); testa sempre a tinta unita (vedi TESTA)
FASCIA = {"K": (17, 29.6), "Q": (26, 38), "R": (16.5, 29.5), "B": (26, 33.5), "N": (25, 39), "P": (27.4, 39)}
# la «testa» di ogni pezzo, a tinta unita nel secondo colore della squadra (così il pezzo ha testa e maglietta):
# fascia orizzontale in coordinate 45x45; il Re ha la sua parte centrale, il Pedone il pallone
TESTA = {"Q": (0, 25.8), "R": (0, 16.8), "B": (0, 26)}
TESTA_CAVALLO = "M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"
# teste: bianche per tutti i Bianchi, nere per tutti i Neri (Saverio 02/12); il corpo è la maglietta della squadra
TESTE = {"w": "#ffffff", "b": "#151515"}
TESTA_RE = "M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"


def pallone(cx, cy, r, linea, sw=1.2, nero=False):
    """pallone: bianco con le pezze nere, oppure (per i Neri) nero con le pezze bianche"""
    fondo, pezza = ("#151515", "#ffffff") if nero else ("#fff", linea)
    pent = [(cx + r * .38 * math.sin(a), cy - r * .38 * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
    fuori = [(cx + r * .95 * math.sin(a), cy - r * .95 * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
    return (f'<g stroke="{linea}" stroke-linejoin="round"><circle cx="{cx}" cy="{cy}" r="{r}" fill="{fondo}" stroke-width="{sw}"/>'
            f'<polygon points="{" ".join(f"{x:.2f},{y:.2f}" for x, y in pent)}" fill="{pezza}" stroke="{pezza}" stroke-width="{r * .12:.2f}"/>'
            + "".join(f'<path d="M{a[0]:.2f} {a[1]:.2f}L{b[0]:.2f} {b[1]:.2f}" stroke="{pezza}" stroke-width="{r * .14:.2f}"/>' for a, b in zip(pent, fuori)) + "</g>")


def classico(t, kit, col):
    fondo, righe, lr, rif, lin = kit
    testa = TESTE[col]
    svg = open(os.path.join(SRC, f"w{t}.svg")).read()
    corpo = re.sub(r"^<svg[^>]*>|</svg>$", "", svg.strip()).replace('stroke-width="1.5"', 'stroke-width="1.8"')
    # 1) sagoma piena per la maschera, 2) solo colore, 3) solo linee (le linee interne con il colore delle rifiniture)
    sagoma = corpo.replace('fill="#fff"', 'fill="#fff"').replace('fill="#000"', 'fill="#fff"').replace('stroke="#000"', 'stroke="#fff"')
    pieno = corpo.replace('fill="#fff"', f'fill="{fondo}"').replace('stroke="#000"', 'stroke="none"').replace('fill="#000"', 'fill="none"')
    linee = corpo.replace('fill="#fff"', 'fill="none"').replace('stroke="#000"', f'stroke="{lin}"').replace('fill="#000"', f'fill="{lin}"')
    linee = re.sub(r'(<path fill="none")(?![^>]*stroke=)', rf'\1 stroke="{rif}"', linee) if t in "KQB" else linee
    h = ['<svg xmlns="http://www.w3.org/2000/svg" style="color-scheme:light only" width="45" height="45" viewBox="0 0 45 45"><defs>',
         f'<mask id="s" maskUnits="userSpaceOnUse" x="0" y="0" width="45" height="45">{sagoma}</mask>',
         '<linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/>'
         '<stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>',
         pieno]
    if righe and t in FASCIA:  # righe sottili solo sul corpo (la «maglia»): corone, teste e basi restano a tinta unita
        y0, y1 = FASCIA[t]
        h.append(f'<g mask="url(#s)"><g fill="{righe}" opacity=".92">' + "".join(f'<rect x="{22.5 + k * 4.6 - lr / 2:.2f}" y="{y0}" width="{lr}" height="{y1 - y0}"/>' for k in range(-4, 5)) + "</g></g>")
    if t == "R":  # la Torre è una porta: rete sul corpo (se la maglia è a righe, la rete va solo sui merli)
        if righe:
            h.append(f'<g mask="url(#s)" stroke="{rif}" stroke-width=".5" opacity=".9">' + "".join(f'<path d="M{x} 9V14"/>' for x in (12.5, 14.5, 17, 19.5, 22.5, 25.5, 28, 30.5, 32.5)) + '<path d="M11 12.5H34"/></g>')
        else:
            h.append(f'<g mask="url(#s)" stroke="{rif}" stroke-width=".55" opacity=".9">' + "".join(f'<path d="M{x} 16.5V29.5"/>' for x in (16.4, 18.8, 21.2, 23.6, 26, 28.4))
                     + "".join(f'<path d="M14 {y}H31"/>' for y in (19, 21.5, 24, 26.5)) + "</g>")
    if t in TESTA:
        y0, y1 = TESTA[t]
        h.append(f'<g mask="url(#s)"><rect x="0" y="{y0}" width="45" height="{y1 - y0}" fill="{testa}"/></g>')
    if t == "K":
        h.append(f'<path d="{TESTA_RE}" fill="{testa}"/>')
    if t == "N":
        h.append(f'<path d="{TESTA_CAVALLO}" fill="{testa}"/>')
    if t == "N":  # sciarpa della squadra al collo
        h.append(f'<path d="M15.6 30.2q10.5-3.4 21.6-2.3l.3 3.3q-11-.8-21.9 2.6z" fill="{rif}" stroke="{lin}" stroke-width="1"/>'
                 f'<path d="M19.6 31.6l-1.4 6.2 2.9.5 1.3-6.9z" fill="{rif}" stroke="{lin}" stroke-width="1"/>'
                 f'<path d="M18.9 36.2l2.8.5" stroke="{fondo}" stroke-width=".9"/>')
    h.append('<rect width="45" height="45" fill="url(#v)" mask="url(#s)"/>')
    if t == "Q" and righe:  # Donna a righe: via le fasce orizzontali, se no viene un quadrettato
        linee = re.sub(r'<path fill="none"[^>]*d="M11.5 30c3.5-1[^"]*"/>', "", linee)
    if t == "B" and righe:  # Alfiere a righe: via le due fasce, resta la croce
        linee = linee.replace('d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5"', 'd="M22.5 15.5v5M20 18h5"')
    if t == "B":  # croce e fasce dell'Alfiere nel colore delle rifiniture
        linee = linee.replace(f'<path stroke-linejoin="miter" d="M17.5 26h10', f'<path stroke-linejoin="miter" stroke="{rif}" d="M17.5 26h10')
    h.append(linee)
    if t == "P":  # colletto della maglia
        h.append(f'<path d="M17.6 26.6q4.9 1.6 9.8 0" fill="none" stroke="{rif}" stroke-width="1.6" stroke-linecap="round"/>')
        h.append(pallone(22.5, 13, 4.3, lin, 1.6, col == "b"))
    if t == "B":
        h.append(pallone(22.5, 8, 2.7, lin, 1.2, col == "b"))
    if t == "Q":
        h.append("".join(pallone(x, y, 2.3, lin, 1.1, col == "b") for x, y in ((6, 12), (14, 8.5), (22.5, 7.5), (31, 9), (39, 12))))
    if t == "K":  # fascia da capitano
        h.append(f'<circle cx="22.5" cy="33.3" r="2.6" fill="{rif}" stroke="{lin}" stroke-width=".9"/>'
                 f'<text x="22.5" y="34.75" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="4" text-anchor="middle" fill="{fondo if fondo != rif else lin}">C</text>')
    h.append("</svg>")
    return "".join(h)


for sq, lati in SQUADRE.items():
    os.makedirs(os.path.join(OUT, sq), exist_ok=True)
    for col, kit in zip("wb", lati):
        for t in "KQRBNP":
            open(os.path.join(OUT, sq, f"{col}{t}.svg"), "w").write(classico(t, kit, col))
print("ok")
