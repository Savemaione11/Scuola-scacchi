"""Set di pezzi «Calcio»: i pezzi classici (disegno Classico di Colin M.L. Burnett, GPL v2+) ridisegnati a fumetto
con i due colori delle squadre, invertiti tra Bianchi e Neri (colore principale e rifiniture), contorno marcato e un po' di volume, e dettagli da calcio:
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
    "juve":   (("#ffffff", None, 0, "#151515", "#000000"), ("#151515", None, 0, "#ffffff", "#000000")),
    "milan":  (("#e2231a", None, 0, "#151515", "#151515"), ("#151515", None, 0, "#e2231a", "#000000")),
    "inter":  (("#0a6fb5", None, 0, "#151515", "#03203a"), ("#151515", None, 0, "#0a6fb5", "#000000")),
}


def pallone(cx, cy, r, linea, sw=1.2):
    pent = [(cx + r * .38 * math.sin(a), cy - r * .38 * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
    fuori = [(cx + r * .95 * math.sin(a), cy - r * .95 * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
    return (f'<g stroke="{linea}" stroke-linejoin="round"><circle cx="{cx}" cy="{cy}" r="{r}" fill="#fff" stroke-width="{sw}"/>'
            f'<polygon points="{" ".join(f"{x:.2f},{y:.2f}" for x, y in pent)}" fill="{linea}" stroke-width="{r * .12:.2f}"/>'
            + "".join(f'<path d="M{a[0]:.2f} {a[1]:.2f}L{b[0]:.2f} {b[1]:.2f}" stroke-width="{r * .14:.2f}"/>' for a, b in zip(pent, fuori)) + "</g>")


def classico(t, kit):
    fondo, righe, lr, rif, lin = kit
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
    if righe:
        h.append(f'<g mask="url(#s)" fill="{righe}">' + "".join(f'<rect x="{x - lr / 2:.2f}" y="0" width="{lr}" height="45"/>' for x in (7.5, 13.5, 19.5, 25.5, 31.5, 37.5)) + "</g>")
    if t == "R":  # la Torre è una porta: rete sul corpo
        h.append(f'<g mask="url(#s)" stroke="{rif}" stroke-width=".55" opacity=".9">' + "".join(f'<path d="M{x} 16.5V29.5"/>' for x in (16.4, 18.8, 21.2, 23.6, 26, 28.4))
                 + "".join(f'<path d="M14 {y}H31"/>' for y in (19, 21.5, 24, 26.5)) + "</g>")
    if t == "N":  # sciarpa della squadra al collo
        h.append(f'<path d="M15.6 30.2q10.5-3.4 21.6-2.3l.3 3.3q-11-.8-21.9 2.6z" fill="{rif}" stroke="{lin}" stroke-width="1"/>'
                 f'<path d="M19.6 31.6l-1.4 6.2 2.9.5 1.3-6.9z" fill="{rif}" stroke="{lin}" stroke-width="1"/>'
                 f'<path d="M18.9 36.2l2.8.5" stroke="{fondo}" stroke-width=".9"/>')
    h.append('<rect width="45" height="45" fill="url(#v)" mask="url(#s)"/>')
    if t == "B":  # croce e fasce dell'Alfiere nel colore delle rifiniture
        linee = linee.replace(f'<path stroke-linejoin="miter" d="M17.5 26h10', f'<path stroke-linejoin="miter" stroke="{rif}" d="M17.5 26h10')
    h.append(linee)
    if t == "P":  # colletto della maglia
        h.append(f'<path d="M17.6 26.6q4.9 1.6 9.8 0" fill="none" stroke="{rif}" stroke-width="1.6" stroke-linecap="round"/>')
        h.append(pallone(22.5, 13, 4.3, lin, 1.6))
    if t == "B":
        h.append(pallone(22.5, 8, 2.7, lin, 1.2))
    if t == "Q":
        h.append("".join(pallone(x, y, 2.3, lin, 1.1) for x, y in ((6, 12), (14, 8.5), (22.5, 7.5), (31, 9), (39, 12))))
    if t == "K":  # fascia da capitano
        h.append(f'<circle cx="22.5" cy="33.3" r="2.6" fill="{rif}" stroke="{lin}" stroke-width=".9"/>'
                 f'<text x="22.5" y="34.75" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="4" text-anchor="middle" fill="{fondo if fondo != rif else lin}">C</text>')
    h.append("</svg>")
    return "".join(h)


for sq, lati in SQUADRE.items():
    os.makedirs(os.path.join(OUT, sq), exist_ok=True)
    for col, kit in zip("wb", lati):
        for t in "KQRBNP":
            open(os.path.join(OUT, sq, f"{col}{t}.svg"), "w").write(classico(t, kit))
print("ok")
