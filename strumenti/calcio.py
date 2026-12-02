"""Set di pezzi «Calcio». Re, Donna, Torre, Alfiere e Pedone sono figurine «vestite»: testa del pezzo (corona,
diadema, merli, mitra, testa tonda con gli occhi per il Pedone), collo, busto con la maglia indossata (scollo a V,
maniche corte, braccia lungo i fianchi, righe sottili per Juve, Milan e Inter) e base. Teste, braccia e basi sono
bianche per i Bianchi e nere per i Neri. Il Cavallo è il Classico di Colin M.L. Burnett (GPL v2+) con la sciarpa
della squadra e l'occhio. Gli stemmi (public/scacchiere/stemma-<squadra>.png) sono a parte, vedi public/pezzi/LICENZE.txt.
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
    # Neri di Juve, Milan e Inter in maglia da trasferta: nera tinta unita con i dettagli nel colore della squadra (Saverio 02/12)
    "juve":   (("#ffffff", "#151515", 1.4, "#151515", "#000000"), ("#151515", None, 0, "#ffffff", "#000000")),
    "milan":  (("#e2231a", "#151515", 1.6, "#151515", "#151515"), ("#151515", None, 0, "#e2231a", "#000000")),
    "inter":  (("#0a6fb5", "#151515", 1.6, "#151515", "#03203a"), ("#151515", None, 0, "#0a6fb5", "#000000")),
}


# dove stanno le righe (fascia verticale del corpo = maglietta, coordinate del disegno 45x45)
FASCIA = {"K": (29.6, 38), "Q": (30, 38), "R": (20.5, 29.5), "B": (26, 33.5), "N": (27.2, 39), "P": (16.2, 39.5)}
# la «testa» di ogni pezzo: bianca per tutti i Bianchi, nera per tutti i Neri (Saverio 02/12); sotto parte la maglietta.
# Re: parte alta con le linguette laterali; Donna: corona fin sotto il bordo; Cavallo: fino alla sciarpa
TESTA = {"K": (0, 29.6), "Q": (0, 30), "R": (0, 20.5), "B": (0, 26), "N": (0, 30.5), "P": (0, 16.2)}
TESTE = {"w": "#ffffff", "b": "#151515"}
# faccine (centro tra gli occhi, grandezza); il Cavallo ha solo l'occhio
FACCE = {"K": (22.5, 18.2, 1.05), "Q": (22.5, 27.7, 1.25), "R": (22.5, 17.6, 1.35), "B": (22.5, 22.4, 1.05), "P": (22.5, 12.5, 1.1)}
NO_OCCHIO_CAVALLO = ("m5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5", "")


def faccia(cx, cy, k, scura, lin):
    """occhietti tondi con la pupilla che guarda in alto a sinistra e un sorrisetto: pezzi un po' buffi"""
    tratto = "#ffffff" if scura else lin
    dx = 1.55 * k
    return (f'<g stroke="{lin}" stroke-width="{.45 * k:.2f}">' + "".join(f'<circle cx="{cx + s * dx:.2f}" cy="{cy}" r="{1.05 * k:.2f}" fill="#fff"/>' for s in (-1, 1)) + "</g>"
            + f'<g fill="#151515">' + "".join(f'<circle cx="{cx + s * dx - .3 * k:.2f}" cy="{cy - .25 * k:.2f}" r="{.55 * k:.2f}"/>' for s in (-1, 1)) + "</g>"
            + f'<path d="M{cx - 1.2 * k:.2f} {cy + 1.75 * k:.2f}q{1.2 * k:.2f} {1.05 * k:.2f} {2.4 * k:.2f} 0" fill="none" stroke="{tratto}" stroke-width="{.7 * k:.2f}" stroke-linecap="round"/>')


def classico(t, kit, col):
    fondo, righe, lr, rif, lin = kit
    testa = TESTE[col]
    svg = open(os.path.join(SRC, f"w{t}.svg")).read()
    corpo = re.sub(r"^<svg[^>]*>|</svg>$", "", svg.strip()).replace('stroke-width="1.5"', 'stroke-width="1.6"')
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
            h.append(f'<g mask="url(#s)" stroke="{rif}" stroke-width=".55" opacity=".9">' + "".join(f'<path d="M{x} 20.5V29.5"/>' for x in (16.4, 18.8, 21.2, 23.6, 26, 28.4))
                     + "".join(f'<path d="M14 {y}H31"/>' for y in (22.8, 25.1, 27.4)) + "</g>")
    y0, y1 = TESTA[t]
    h.append(f'<g mask="url(#s)"><rect x="0" y="{y0}" width="45" height="{y1 - y0}" fill="{testa}"/></g>')
    h.append('<rect width="45" height="45" fill="url(#v)" mask="url(#s)"/>')
    if t == "Q" and righe:  # Donna a righe: via le fasce orizzontali, se no viene un quadrettato
        linee = re.sub(r'<path fill="none"[^>]*d="M11.5 30c3.5-1[^"]*"/>', "", linee)
    if t == "K" and righe:  # Re a righe: via le fasce
        linee = linee.replace('d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"', 'd="M11.5 30c5.5-3 15.5-3 21 0"')
    if t == "N":
        linee = linee.replace(*NO_OCCHIO_CAVALLO)
    if t == "B" and righe:  # Alfiere a righe: via le due fasce, resta la croce
        linee = linee.replace('d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5"', 'd="M22.5 15.5v5M20 18h5"')
    if t == "B":  # croce e fasce dell'Alfiere nel colore delle rifiniture
        linee = linee.replace(f'<path stroke-linejoin="miter" d="M17.5 26h10', f'<path stroke-linejoin="miter" stroke="{rif}" d="M17.5 26h10')
    h.append(linee)
    if t == "N":  # sopra a tutto il resto, così non finisce sotto le linee del cavallo: sciarpa della squadra: giro intorno al collo (stretto alla sagoma), nodo davanti, due capi con le frange
        h.append(f'<g mask="url(#s)"><path d="M14.6 30.4Q24 26.9 40 27.6V31.4Q24 30.6 14.6 34.2z" fill="{rif}"/>'
                 f'<path d="M14.6 30.4Q24 26.9 40 27.6M14.6 34.2Q24 30.6 40 31.4" fill="none" stroke="{lin}" stroke-width=".9"/>'
                 f'<path d="M24 29.3l.4 3M29 28.5l.3 3.1M34 28.2l.2 3.2" stroke="{fondo if fondo != rif else lin}" stroke-width=".7" opacity=".8"/></g>')
        # il contorno del cavallo resta sopra i bordi della sciarpa
        h.append(f'<defs><clipPath id="sc"><path d="M14.6 30.4Q24 26.9 40 27.6V31.4Q24 30.6 14.6 34.2z"/></clipPath></defs><g clip-path="url(#sc)">{linee}</g>')
        cf = fondo if fondo != rif else lin
        for d in (f"M17.6 33.2Q16.6 35.8 15.4 38.6L18 39.2Q18.6 36.2 19.6 33.6z", f"M19.4 33.4Q20.6 36 20.6 38.9L23.2 38.6Q22.6 35.4 21.2 33z"):
            h.append(f'<path d="{d}" fill="{rif}" stroke="{lin}" stroke-width=".9" stroke-linejoin="round"/>')
        h.append(f'<path d="M15.9 37.4l2.5.5M20.7 37.6l2.4-.3" stroke="{cf}" stroke-width=".8"/>'
                 f'<path d="M15.6 38.9v1M16.5 39.1v1M17.4 39.2v1M20.9 38.9v1M21.8 38.8v1M22.7 38.7v1" stroke="{rif}" stroke-width=".55" stroke-linecap="round"/>')
        h.append(f'<ellipse cx="19.3" cy="32.9" rx="2" ry="1.7" fill="{rif}" stroke="{lin}" stroke-width=".9"/>')
    if t == "P":  # colletto della maglia
        h.append(f'<path d="M19.2 16.6q3.3 1.3 6.6 0" fill="none" stroke="{rif}" stroke-width="1.5" stroke-linecap="round"/>')
    if t in FACCE:
        h.append(faccia(*FACCE[t], col == "b", lin))
    if t == "N":  # occhio da cartone
        h.append(f'<circle cx="14.4" cy="15.9" r="1.45" fill="#fff" stroke="{lin}" stroke-width=".6"/><circle cx="14" cy="15.6" r=".75" fill="#151515"/>')
    if t == "K":  # fascia da capitano
        h.append(f'<circle cx="22.5" cy="33.3" r="2.6" fill="{rif}" stroke="{lin}" stroke-width=".9"/>'
                 f'<text x="22.5" y="34.75" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="4" text-anchor="middle" fill="{fondo if fondo != rif else lin}">C</text>')
    h.append("</svg>")
    return "".join(h)


TESTE_C = TESTE


def testa(t, c, lin):
    k0 = f'fill="{c}" stroke="{lin}" stroke-linejoin="round"'
    k = k0 + ' stroke-width="1.6"'
    if t == "K":  # corona con croce
        return (f'<path d="M22.5 10.4V3.6M19.9 6h5.2" stroke="{lin}" stroke-width="2.6" stroke-linecap="round"/><path d="M22.5 10.4V3.6M19.9 6h5.2" stroke="{c}" stroke-width="1.1" stroke-linecap="round"/>'
                f'<path d="M16 21.6 14.6 11.6l4.2 3.8 3.7-5.2 3.7 5.2 4.2-3.8-1.4 10z" {k}/><path d="M16.1 18.8h12.8" stroke="{lin}" stroke-width="1"/>')
    if t == "Q":  # diadema a punte con le perle
        pts = ((14.2, 10.8), (18.8, 8.6), (22.5, 7.8), (26.2, 8.6), (30.8, 10.8))
        return (f'<path d="M16.2 21.6 14.2 10.8l3.8 5 1-7.2 2.4 6.6 1.1-7.4 1.1 7.4 2.4-6.6 1 7.2 3.8-5-2 10.8z" {k}/>'
                + "".join(f'<circle cx="{x}" cy="{y}" r="1.5" {k0} stroke-width="1.1"/>' for x, y in pts)
                + f'<path d="M16.4 19.1h12.2" stroke="{lin}" stroke-width="1"/>')
    if t == "R":  # merli
        return f'<path d="M15.4 21.8V10h3.1v2.8h2.6V10h2.8v2.8h2.6V10h3.1v11.8z" {k}/><path d="M15.6 15.8h13.8" stroke="{lin}" stroke-width="1"/>'
    if t == "B":  # mitra con il taglio e la pallina
        return (f'<path d="M17.6 22q-1.5-8 4.9-13.6 6.4 5.6 4.9 13.6z" {k}/><circle cx="22.5" cy="6.9" r="1.6" {k0} stroke-width="1.2"/>'
                f'<path d="M24.6 11.6l-3.6 4.4" stroke="{lin}" stroke-width="1.5" stroke-linecap="round"/>')
    if t == "P":  # testa tonda con gli occhi
        return (f'<circle cx="22.5" cy="19.6" r="5.8" {k}/>'
                f'<g fill="#fff" stroke="{lin}" stroke-width=".6"><circle cx="20.4" cy="19.4" r="1.45"/><circle cx="24.6" cy="19.4" r="1.45"/></g>'
                f'<g fill="#151515"><circle cx="20" cy="19" r=".75"/><circle cx="24.2" cy="19" r=".75"/></g>')
    return ""


# (spalle, vita) del busto; il collo parte da y 23 (Pedone 23.6)
BUSTI = {"K": (9, 6.6), "Q": (8.7, 6.4), "R": (8.7, 6.8), "B": (8, 6), "P": (6.8, 5.2)}


def figura(t, kit, col):
    """pezzo «vestito»: testa del pezzo, collo, busto con la maglia indossata (scollo a V, maniche corte con le braccia), base"""
    fondo, righe, lr, rif, lin = kit
    c = TESTE[col]
    cx = 22.5
    T = 26.4 if t == "P" else 23
    S, W = BUSTI[t]
    H = 37  # orlo della maglia
    busto = (f"M{cx - 2.8} {T}Q{cx - S + .6} {T - .1} {cx - S} {T + 3.2}L{cx - S + .5} {T + 8.6}Q{cx - W + .2} {H - 4} {cx - W - 1.2} {H}"
             f"H{cx + W + 1.2}Q{cx + W - .2} {H - 4} {cx + S - .5} {T + 8.6}L{cx + S} {T + 3.2}Q{cx + S - .6} {T - .1} {cx + 2.8} {T}z")
    h = ['<svg xmlns="http://www.w3.org/2000/svg" style="color-scheme:light only" width="45" height="45" viewBox="0 0 45 45"><defs>',
         f'<clipPath id="m"><path d="{busto}"/></clipPath>',
         '<linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>'
         '<stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>']
    # base: anello e zoccolo
    h.append(f'<path d="M{cx - W - 1.6} {H - .4}h{2 * W + 3.2}l.9 2.2H{cx - W - 2.5}z" fill="{c}" stroke="{lin}" stroke-width="1.6" stroke-linejoin="round"/>')
    zb = 9.2 if t == "P" else 11.1  # il Pedone ha lo zoccolo più stretto
    h.append(f'<path d="M{cx - zb} 39.4h{2 * zb}q1.9 0 1.9 1.7v1.5H{cx - zb - 1.9}v-1.5q0-1.7 1.9-1.7z" fill="{c}" stroke="{lin}" stroke-width="1.6" stroke-linejoin="round"/>')
    # collo
    h.append(f'<rect x="{cx - 2.3}" y="{T - 3}" width="4.6" height="4.4" fill="{c}" stroke="{lin}" stroke-width="1.6"/>')
    # busto: maglia
    h.append(f'<path d="{busto}" fill="{fondo}"/>')
    if righe:
        h.append(f'<g clip-path="url(#m)" fill="{righe}" opacity=".92">' + "".join(f'<rect x="{cx + k * 4.2 - lr / 2:.2f}" y="{T}" width="{lr}" height="{H - T}"/>' for k in range(-3, 4)) + "</g>")
    if fondo == "#151515" and not righe and rif != "#ffffff" or (fondo == "#151515" and lin == "#000000" and not righe):
        # maglia da trasferta: profili nel colore della squadra su spalle e fianchi
        h.append(f'<g clip-path="url(#m)" fill="none" stroke="{rif}" stroke-width=".9" stroke-linecap="round">'
                 f'<path d="M{cx - 3.4} {T + .3}Q{cx - S + 2} {T + .6} {cx - S - .2} {T + 4.2}M{cx + 3.4} {T + .3}Q{cx + S - 2} {T + .6} {cx + S + .2} {T + 4.2}"/>'
                 f'<path d="M{cx - S + 3.2} {T + 7}Q{cx - W + 1.6} {H - 4} {cx - W + .4} {H}M{cx + S - 3.2} {T + 7}Q{cx + W - 1.6} {H - 4} {cx + W - .4} {H}"/></g>')
    # pieghe leggere della stoffa
    h.append(f'<g clip-path="url(#m)" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".7" stroke-linecap="round">'
             f'<path d="M{cx - W + 1.4} {H - 1}q1.6-3 1-6.4M{cx + W - 1.4} {H - 1}q-1.6-3-1-6.4M{cx - 1.6} {H - .6}q.6-2 1.8-2.8"/></g>')
    # braccia che escono dalle maniche, lungo i fianchi
    for s in (-1, 1):
        x0 = cx + s * (S - .2)
        x1 = cx + s * (W + .6)
        braccio = f"M{x0:.2f} {T + 6.4}Q{x0 + s * .5:.2f} {T + 10} {x1 + s * .9:.2f} {T + 12.4}Q{x1 - s * 1.4:.2f} {T + 12.8} {x1 - s * 1.6:.2f} {T + 11.4}Q{x0 - s * 2.4:.2f} {T + 9.6} {x0 - s * 2.6:.2f} {T + 6.6}z"
        h.append(f'<path d="{braccio}" fill="{c}" stroke="{lin}" stroke-width="1.1" stroke-linejoin="round"/>')
        # polsino della manica
        h.append(f'<path d="M{x0 + s * .3:.2f} {T + 6}L{x0 - s * 2.9:.2f} {T + 6.3}" stroke="{rif}" stroke-width="1.5" stroke-linecap="round"/>')
        # cucitura della spalla
        h.append(f'<path d="M{cx + s * (S - 3.4):.2f} {T + .9}Q{cx + s * (S - 3.4):.2f} {T + 4} {x0 - s * 2.6:.2f} {T + 6}" fill="none" stroke="{lin}" stroke-opacity=".45" stroke-width=".7"/>')
    h.append(f'<rect width="45" height="45" fill="url(#v)" clip-path="url(#m)"/>')
    h.append(f'<path d="{busto}" fill="none" stroke="{lin}" stroke-width="1.6" stroke-linejoin="round"/>')
    # scollo a V con il bordino
    h.append(f'<path d="M{cx - 2.8} {T + .1}L{cx} {T + 3.6}L{cx + 2.8} {T + .1}z" fill="{c}"/>'
             f'<path d="M{cx - 3.3} {T}L{cx} {T + 4}L{cx + 3.3} {T}" fill="none" stroke="{rif}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>')
    if t == "K":  # fascia da capitano a tracolla sul petto, come quella del sindaco, con la C
        h.append(f'<g clip-path="url(#m)"><path d="M{cx - S - 1:.2f} {T + 1.4:.2f}L{cx - S + 1.8:.2f} {T - .6:.2f}L{cx + W + 2.2:.2f} {H - 1.2:.2f}L{cx + W - .6:.2f} {H + .8:.2f}z" fill="{fondo if righe else rif}" stroke="{lin}" stroke-width=".8" stroke-linejoin="round"/></g>'
                 f'<circle cx="{cx + 1.6:.2f}" cy="{T + 8.6:.2f}" r="2" fill="{fondo if fondo != rif else "#ffffff"}" stroke="{lin}" stroke-width=".7"/>'
                 f'<text x="{cx + 1.6:.2f}" y="{T + 9.55:.2f}" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="2.7" text-anchor="middle" fill="{lin if fondo != "#151515" else rif}">C</text>')
    if t == "R" and not righe:  # la Torre è una porta: rete leggera sulla maglia (non sulle righe)
        h.append(f'<g clip-path="url(#m)" stroke="{rif}" stroke-width=".45" opacity=".7">' + "".join(f'<path d="M{x} {T + 4}V{H}"/>' for x in (19.3, 22.5, 25.7))
                 + "".join(f'<path d="M15 {y}H30"/>' for y in (29.5, 32.5)) + "</g>")
    h.append(testa(t, c, lin))
    if col == "b" and t != "P":  # teste nere: filo chiaro sui contorni e sulle linee interne, se no non si leggono (Saverio 02/12)
        filo = testa(t, "none", "#d6d6d6").replace('stroke="none"', 'stroke="#d6d6d6"')
        filo = re.sub(r'stroke-width="[0-9.]+"', 'stroke-width=".6"', filo)
        h.append(f'<g opacity=".9">{filo}</g>')
    h.append("</svg>")
    return "".join(h)


for sq, lati in SQUADRE.items():
    os.makedirs(os.path.join(OUT, sq), exist_ok=True)
    for col, kit in zip("wb", lati):
        for t in "KQRBNP":
            open(os.path.join(OUT, sq, f"{col}{t}.svg"), "w").write(classico(t, kit, col).replace('viewBox="0 0 45 45"', 'viewBox="0 -2.7 45 45"', 1) if t == "N" else figura(t, kit, col))
print("ok")
