"""Set di pezzi «Calcio»: campioncini, cioè calciatori in miniatura in stile cartone animato, con la divisa
della squadra (maglia, pantaloncini, calzettoni) e in testa il copricapo del loro pezzo: corona per Re e Donna,
torre, mitra per l'Alfiere, testa di cavallo (dal disegno Classico di Colin M.L. Burnett, GPL v2+) per il Cavallo.
Il Pedone ha il pallone, il Re la fascia da capitano. Solo colori: niente stemmi, loghi o marchi.
Uscita: public/pezzi/<squadra>/{w,b}{K,Q,R,B,N,P}.svg e public/scacchiere/stemma-<squadra>.svg
Uso: python3 strumenti/calcio.py"""
import math, os, re
QUI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(QUI, "..", "src", "assets", "pezzi")
OUT = os.path.join(QUI, "..", "public", "pezzi")
OUT_SC = os.path.join(QUI, "..", "public", "scacchiere")

# divisa: (maglia, righe o None, rifiniture, copricapo, pantaloncini, calzettoni)
SQUADRE = {
    "napoli": (("#ffffff", None, "#12a0d7", "#12a0d7", "#ffffff", "#ffffff"), ("#12a0d7", None, "#ffffff", "#ffffff", "#ffffff", "#12a0d7")),
    "roma":   (("#f0bc42", None, "#8e1f2f", "#8e1f2f", "#8e1f2f", "#f0bc42"), ("#8e1f2f", None, "#f0bc42", "#f0bc42", "#ffffff", "#8e1f2f")),
    "juve":   (("#ffffff", None, "#151515", "#151515", "#ffffff", "#ffffff"), ("#151515", "#3a3a3a", "#ffffff", "#ffffff", "#151515", "#151515")),
    "milan":  (("#e2231a", "#151515", "#151515", "#e2231a", "#ffffff", "#151515"), ("#151515", None, "#e2231a", "#e2231a", "#151515", "#151515")),
    "inter":  (("#0a6fb5", "#151515", "#151515", "#0a6fb5", "#151515", "#151515"), ("#151515", None, "#0a6fb5", "#0a6fb5", "#151515", "#151515")),
}
# pelle e capelli diversi per ogni ruolo, come in una squadra vera
VOLTI = {"K": ("#e9b48a", "#3b2414"), "Q": ("#f3cfae", "#d9a441"), "R": ("#c68b5e", "#1b1310"),
         "B": ("#f1c6a0", "#8a3b1c"), "N": ("#8d5a3b", "#151010"), "P": ("#e0a97f", "#5a3a22")}
L = "#1d1d1d"
MAGLIA = "M15.2 22.4h14.6l4.4 2.6-1.8 4-2.6-1.1V33H15.2v-5.1l-2.6 1.1-1.8-4z"


def cavallo(fill, scala=.36, dx=0, dy=0):
    """testa del Cavallo dal disegno Classico (versione bianca), come cappuccio"""
    svg = open(os.path.join(SRC, "wN.svg")).read()
    corpo = re.sub(r"^<svg[^>]*>|</svg>$", "", svg.strip())
    corpo = corpo.replace('fill="#fff"', f'fill="{fill}"').replace('stroke="#000"', f'stroke="{L}"').replace('fill="#000"', f'fill="{L}"').replace('stroke-width="1.5"', 'stroke-width="2.6"')
    return f'<g transform="translate({dx:.2f} {dy:.2f}) scale({scala})">{corpo}</g>'


def copricapo(t, c):
    k = f'fill="{c}" stroke="{L}" stroke-width="1" stroke-linejoin="round"'
    if t == "K":
        return (f'<path d="M15.6 10.2 15 4.4l3.6 2.6 3.9-3.6 3.9 3.6 3.6-2.6-.6 5.8z" {k}/>'
                f'<path d="M22.5 3.6V.6M21 1.9h3" stroke="{L}" stroke-width="1.3" stroke-linecap="round"/>')
    if t == "Q":
        pts = [(15.2, 4.6), (18.6, 3.2), (22.5, 2.4), (26.4, 3.2), (29.8, 4.6)]
        return (f'<path d="M15.8 10.2 15.2 4.6l3.2 3.1.2-4.5 2.4 4.2 1.5-4.9 1.5 4.9 2.4-4.2.2 4.5 3.2-3.1-.6 5.6z" {k}/>'
                + "".join(f'<circle cx="{x}" cy="{y}" r="1.15" {k}/>' for x, y in pts))
    if t == "R":
        return f'<path d="M15.6 10.4V3.2h2.6v2.1h2.4V3.2h3.8v2.1h2.4V3.2h2.6v7.2z" {k}/><path d="M15.6 8.4h13.8" stroke="{L}" stroke-width=".8"/>'
    if t == "B":
        return (f'<path d="M16.8 10.4q-.6-5.8 5.7-8.6 6.3 2.8 5.7 8.6z" {k}/><circle cx="22.5" cy="1.4" r="1.1" {k}/>'
                f'<path d="M24.2 4.6l-2.6 3.4" stroke="{L}" stroke-width="1" stroke-linecap="round"/>')
    if t == "N":
        return cavallo(c, .36, 22.5 - 24 * .36, -2.2)
    return ""


def campioncino(t, kit):
    maglia, righe, rif, cap, calzon, calze = kit
    pelle, capelli = VOLTI[t]
    h = ['<svg xmlns="http://www.w3.org/2000/svg" style="color-scheme:light only" width="45" height="45" viewBox="0 0 45 45">',
         f'<defs><clipPath id="m"><path d="{MAGLIA}"/></clipPath></defs>']
    s = f'stroke="{L}" stroke-width="1" stroke-linejoin="round"'
    # gambe, calzettoni con la fascia, scarpini
    h.append(f'<path d="M16.6 35.5h3.2v3h-3.2zM25.2 35.5h3.2v3h-3.2z" fill="{pelle}" {s}/>')
    h.append(f'<path d="M16.5 37.6h3.4v4.2h-3.4zM25.1 37.6h3.4v4.2h-3.4z" fill="{calze}" {s}/>')
    h.append(f'<path d="M16.5 38.9h3.4M25.1 38.9h3.4" stroke="{rif}" stroke-width=".9"/>')
    h.append(f'<path d="M15.2 41.4h5q.9 0 .9 1.2v.9h-6.9q0-2.1 1-2.1zM24.8 41.4h5q1 0 1 2.1h-6.9v-.9q0-1.2.9-1.2z" fill="#202020" {s}/>')
    # braccia e mani
    h.append(f'<path d="M11.3 28.2l2.4 1v3.6q0 1.3-1.2 1.3t-1.2-1.3zM33.7 28.2l-2.4 1v3.6q0 1.3 1.2 1.3t1.2-1.3z" fill="{pelle}" {s}/>')
    # pantaloncini
    h.append(f'<path d="M15.2 32.6h14.6l.4 4.4h-6.6l-1.1-1.9-1.1 1.9h-6.6z" fill="{calzon}" {s}/>')
    # maglia con righe, maniche, colletto
    h.append(f'<path d="{MAGLIA}" fill="{maglia}"/>')
    if righe:
        h.append(f'<g clip-path="url(#m)" fill="{righe}">' + "".join(f'<rect x="{x}" y="20" width="2.2" height="16"/>' for x in (12.2, 16.6, 21.4, 26.2, 30.6)) + "</g>")
    h.append(f'<path d="M11.6 27.3l2 .9M33.4 27.3l-2 .9" stroke="{rif}" stroke-width="1.3" stroke-linecap="round"/>')
    h.append(f'<path d="{MAGLIA}" fill="none" stroke="{L}" stroke-width="1.2" stroke-linejoin="round"/>')
    h.append(f'<path d="M20.2 22.4l2.3 2.4 2.3-2.4" fill="none" stroke="{rif}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>')
    # testa grande da campioncino: orecchie, viso, capelli, occhi grandi, sorriso, guance
    h.append(f'<g {s}><circle cx="15.7" cy="15.4" r="1.6" fill="{pelle}"/><circle cx="29.3" cy="15.4" r="1.6" fill="{pelle}"/>'
             f'<circle cx="22.5" cy="15" r="7" fill="{pelle}"/>'
             f'<path d="M15.6 14.6q-.4-6.6 6.9-6.9 7.3.3 6.9 6.9-1.6-3-6.9-3.1-5.3.1-6.9 3.1z" fill="{capelli}"/></g>'
             f'<g fill="{L}"><ellipse cx="20" cy="16" rx="1" ry="1.25"/><ellipse cx="25" cy="16" rx="1" ry="1.25"/></g>'
             f'<g fill="#fff"><circle cx="20.35" cy="15.55" r=".38"/><circle cx="25.35" cy="15.55" r=".38"/></g>'
             f'<g fill="#e8836b" opacity=".45"><circle cx="18.2" cy="18.1" r="1.1"/><circle cx="26.8" cy="18.1" r="1.1"/></g>'
             f'<path d="M20.6 18.6q1.9 1.6 3.8 0" fill="none" stroke="{L}" stroke-width=".9" stroke-linecap="round"/>')
    h.append(copricapo(t, cap))
    if t == "K":  # fascia da capitano
        h.append(f'<path d="M11.3 30.2l2.4 1v1.8l-2.4-1z" fill="{rif}" stroke="{L}" stroke-width=".6"/>')
    if t == "P":  # pallone tra i piedi
        cx, cy, r = 34.6, 41, 3.4
        pent = [(cx + 1.3 * math.sin(a), cy - 1.3 * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
        fuori = [(cx + (r - .15) * math.sin(a), cy - (r - .15) * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
        h.append(f'<g stroke="{L}" stroke-width=".6" stroke-linejoin="round"><circle cx="{cx}" cy="{cy}" r="{r}" fill="#fff" stroke-width="1"/>'
                 f'<polygon points="{" ".join(f"{x:.2f},{y:.2f}" for x, y in pent)}" fill="{L}"/>'
                 + "".join(f'<path d="M{a[0]:.2f} {a[1]:.2f}L{b[0]:.2f} {b[1]:.2f}"/>' for a, b in zip(pent, fuori)) + "</g>")
    h.append("</svg>")
    return "".join(h)


def stemma(chiaro, scuro):
    """simbolo nostro, generico: scudo con pallone (non è lo stemma di nessuna squadra)"""
    cx, cy, r = 50, 54, 15
    pent = [(cx + 6 * math.sin(a), cy - 6 * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
    fuori = [(cx + r * math.sin(a), cy - r * math.cos(a)) for a in [i * 2 * math.pi / 5 for i in range(5)]]
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
            f'<path d="M50 6 86 18v30c0 24-17 38-36 46C31 86 14 72 14 48V18z" fill="{chiaro}" stroke="{scuro}" stroke-width="5" stroke-linejoin="round"/>'
            f'<path d="M50 15 78 24v24c0 19-13 31-28 38C35 79 22 67 22 48V24z" fill="none" stroke="{scuro}" stroke-width="2"/>'
            f'<g stroke="{scuro}" stroke-width="2.5" stroke-linejoin="round"><circle cx="{cx}" cy="{cy}" r="{r}" fill="{chiaro}"/>'
            f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pent)}" fill="{scuro}"/>'
            + "".join(f'<path d="M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}"/>' for a, b in zip(pent, fuori)) + "</g></svg>")


for sq, lati in SQUADRE.items():
    os.makedirs(os.path.join(OUT, sq), exist_ok=True)
    for col, kit in zip("wb", lati):
        for t in "KQRBNP":
            open(os.path.join(OUT, sq, f"{col}{t}.svg"), "w").write(campioncino(t, kit))
    w, b = lati
    open(os.path.join(OUT_SC, f"stemma-{sq}.svg"), "w").write(stemma(w[0] if w[0] != "#ffffff" else b[0], "#151515"))
print("ok")
