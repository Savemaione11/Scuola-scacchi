"""Set di pezzi «Calcio»: ogni pezzo è base + maglietta con i colori della squadra (invertiti tra Bianchi e Neri,
righe sottili per Juve, Milan e Inter) + testa del pezzo: bianca per i Bianchi, nera per i Neri (corona, diadema,
merli, mitra, testa tonda con gli occhi per il Pedone). Il Cavallo usa la testa del Classico di Colin M.L. Burnett
(GPL v2+) con l'occhio. Gli stemmi (public/scacchiere/stemma-<squadra>.png) sono a parte, vedi public/pezzi/LICENZE.txt.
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


L = None  # contorno: viene dalla squadra


def maglietta(cx, T, w):
    """sagoma di maglia da calcio con maniche corte, dal colletto (T) fino alla base (y 40.5)"""
    n = w * .42
    return (f"M{cx - n:.2f} {T}L{cx - w:.2f} {T + 1.2:.2f}L{cx - w - 3.3:.2f} {T + 4.6:.2f}L{cx - w - 1.5:.2f} {T + 7:.2f}L{cx - w + .5:.2f} {T + 5.8:.2f}"
            f"L{cx - w + .9:.2f} 40.6H{cx + w - .9:.2f}L{cx + w - .5:.2f} {T + 5.8:.2f}L{cx + w + 1.5:.2f} {T + 7:.2f}L{cx + w + 3.3:.2f} {T + 4.6:.2f}"
            f"L{cx + w:.2f} {T + 1.2:.2f}L{cx + n:.2f} {T}Q{cx} {T + 3:.2f} {cx - n:.2f} {T}z")


# (centro, colletto, mezza larghezza del busto) per ogni pezzo
BUSTO = {"K": (22.5, 20.6, 8.4), "Q": (22.5, 21, 8.1), "R": (22.5, 21.4, 7.9), "B": (22.5, 22.4, 7.3), "N": (24.2, 25.2, 7.8), "P": (22.5, 25.4, 7)}
TESTE = {"w": "#ffffff", "b": "#151515"}  # teste bianche per i Bianchi, nere per i Neri (Saverio 02/12)


def testa(t, c, lin):
    k0 = f'fill="{c}" stroke="{lin}" stroke-linejoin="round"'
    k = k0 + ' stroke-width="1.6"'
    if t == "K":  # corona con croce
        return (f'<path d="M22.5 10.4V3.6M19.9 6h5.2" stroke="{lin}" stroke-width="2.6" stroke-linecap="round"/><path d="M22.5 10.4V3.6M19.9 6h5.2" stroke="{c}" stroke-width="1.1" stroke-linecap="round"/>'
                f'<path d="M15.2 21.2 14 11.6l4.4 3.8 4.1-5.2 4.1 5.2 4.4-3.8-1.2 9.6z" {k}/><path d="M15.4 18.6h14.2" stroke="{lin}" stroke-width="1"/>')
    if t == "Q":  # diadema a punte con le perle
        pts = ((13.4, 10.6), (18.6, 8.4), (22.5, 7.6), (26.4, 8.4), (31.6, 10.6))
        return (f'<path d="M15.6 21.4 13.4 10.6l4 5 1.2-7.2 2.6 6.6 1.3-7.4 1.3 7.4 2.6-6.6 1.2 7.2 4-5-2.2 10.8z" {k}/>'
                + "".join(f'<circle cx="{x}" cy="{y}" r="1.55" {k0} stroke-width="1.1"/>' for x, y in pts)
                + f'<path d="M15.7 18.9h13.6" stroke="{lin}" stroke-width="1"/>')
    if t == "R":  # merli
        return f'<path d="M14.6 21.8V9.4h3.3v2.8h2.9V9.4h3.4v2.8h2.9V9.4h3.3v12.4z" {k}/><path d="M14.8 15.6h15.4" stroke="{lin}" stroke-width="1"/>'
    if t == "B":  # mitra con il taglio e la pallina
        return (f'<path d="M17.2 22.8q-1.6-8.4 5.3-14.4 6.9 6 5.3 14.4z" {k}/><circle cx="22.5" cy="7" r="1.7" {k0} stroke-width="1.2"/>'
                f'<path d="M24.8 11.6l-3.8 4.6" stroke="{lin}" stroke-width="1.5" stroke-linecap="round"/>')
    if t == "P":  # testa tonda con gli occhi
        return (f'<circle cx="22.5" cy="18.6" r="6.4" {k}/>'
                f'<g fill="#fff" stroke="{lin}" stroke-width=".6"><circle cx="20.2" cy="18.4" r="1.55"/><circle cx="24.8" cy="18.4" r="1.55"/></g>'
                f'<g fill="#151515"><circle cx="19.8" cy="18" r=".8"/><circle cx="24.4" cy="18" r=".8"/></g>')
    return ""


def cavallo(c, lin):
    """testa del Cavallo Classico (Colin M.L. Burnett) con il collo, tagliata dove comincia la maglia, e occhio da cartone"""
    collo = "M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"
    muso = "M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"
    return (f'<defs><clipPath id="nt"><rect width="45" height="27.6"/></clipPath></defs>'
            f'<g clip-path="url(#nt)" fill="{c}" stroke="{lin}" stroke-width="1.6" stroke-linejoin="round"><path d="{collo}"/><path d="{muso}"/></g>'
            f'<circle cx="9" cy="25.5" r=".6" fill="{lin}"/>'
            f'<circle cx="14.4" cy="15.9" r="1.6" fill="#fff" stroke="{lin}" stroke-width=".6"/><circle cx="14" cy="15.6" r=".85" fill="#151515"/>')


def pezzo(t, kit, col):
    fondo, righe, lr, rif, lin = kit
    c = TESTE[col]
    cx, T, w = BUSTO[t]
    m = maglietta(cx, T, w)
    h = ['<svg xmlns="http://www.w3.org/2000/svg" style="color-scheme:light only" width="45" height="45" viewBox="0 0 45 45"><defs>',
         f'<clipPath id="m"><path d="{m}"/></clipPath>',
         '<linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>'
         '<stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>']
    # base
    h.append(f'<path d="M11.6 40.2h21.8q1.8 0 1.8 1.6v1.2H9.8v-1.2q0-1.6 1.8-1.6z" fill="{c}" stroke="{lin}" stroke-width="1.5" stroke-linejoin="round"/>')
    if t == "N":
        h.append(cavallo(c, lin))
    # maglietta: colore, righe sottili, luce, contorno, colletto e polsini nel colore delle rifiniture
    h.append(f'<path d="{m}" fill="{fondo}"/>')
    if righe:
        h.append(f'<g clip-path="url(#m)" fill="{righe}" opacity=".92">' + "".join(f'<rect x="{cx + k * 4.4 - lr / 2:.2f}" y="{T}" width="{lr}" height="{41 - T:.1f}"/>' for k in range(-3, 4)) + "</g>")
    h.append(f'<rect width="45" height="45" fill="url(#v)" clip-path="url(#m)"/>')
    h.append(f'<path d="{m}" fill="none" stroke="{lin}" stroke-width="1.6" stroke-linejoin="round"/>')
    n = w * .42
    h.append(f'<path d="M{cx - n + .3:.2f} {T + .4:.2f}Q{cx} {T + 3.2:.2f} {cx + n - .3:.2f} {T + .4:.2f}" fill="none" stroke="{rif}" stroke-width="1.6" stroke-linecap="round"/>')
    h.append(f'<path d="M{cx - w - 3:.2f} {T + 5:.2f}l1.5 1.7M{cx + w + 3:.2f} {T + 5:.2f}l-1.5 1.7" stroke="{rif}" stroke-width="1.3" stroke-linecap="round"/>')
    if t == "K":  # fascia da capitano sulla manica
        h.append(f'<path d="M{cx - w - 2.4:.2f} {T + 3.7:.2f}l1.9 2.2" stroke="{rif}" stroke-width="2.2"/><path d="M{cx - w - 2.4:.2f} {T + 3.7:.2f}l1.9 2.2" stroke="{fondo if fondo != rif else lin}" stroke-width=".5"/>')
    if t == "R":  # la Torre è una porta: rete leggera sul petto
        h.append(f'<g clip-path="url(#m)" stroke="{rif}" stroke-width=".5" opacity=".75">' + "".join(f'<path d="M{x} {T + 3}V40"/>' for x in (17.3, 20.8, 24.2, 27.7))
                 + "".join(f'<path d="M14 {y}H31"/>' for y in (28, 31.5, 35)) + "</g>")
    if t != "N":
        h.append(testa(t, c, lin))
    h.append("</svg>")
    return "".join(h)


for sq, lati in SQUADRE.items():
    os.makedirs(os.path.join(OUT, sq), exist_ok=True)
    for col, kit in zip("wb", lati):
        for t in "KQRBNP":
            open(os.path.join(OUT, sq, f"{col}{t}.svg"), "w").write(pezzo(t, kit, col))
print("ok")
