#!/usr/bin/env python3
"""Estrae dal database dei puzzle Lichess (licenza CC0) un sottoinsieme diviso per tema.

Uso:
  curl -O https://database.lichess.org/lichess_db_puzzle.csv.zst
  python3 strumenti/prepara-puzzle.py lichess_db_puzzle.csv.zst public/dati/allenamento/puzzle

Accetta anche il .csv già decompresso. Per ogni tema tiene al massimo PER_FASCIA puzzle in ogni
fascia di 100 punti di difficoltà, scegliendo prima quelli con stima affidabile e molto giocati,
poi i più popolari. Ogni puzzle finisce in UN solo file (si assegnano prima i temi più rari),
così passando da un tema all'altro non si ritrova mai lo stesso puzzle; la riga conserva però
tutti i suoi temi, per il punteggio. Scrive <tema>/<k>.json (righe [id, fen, mosse, rating, temi], k = rating // PEZZO), fasce.json
({tema: {k: quanti}}) e aggiorna indice.json lasciando com'erano i temi generati da altri strumenti (aperture).
La soluzione di ogni puzzle Lichess è già verificata dal motore: ogni mossa del giocatore è
l'unica buona (per i matti in una si accetta anche un altro matto).
"""
import csv, heapq, io, json, os, subprocess, sys
from collections import defaultdict

# Solo temi che l'app sa spiegare (stessi nomi di src/areas/allenamento/profilo.js)
TEMI = """mateIn1 mateIn2 mateIn3 mateIn4 mateIn5 backRankMate smotheredMate anastasiaMate arabianMate hookMate
bodenMate dovetailMate doubleBishopMate attackingF2F7 exposedKing pillsburysMate operaMate epauletteMate cornerMate
swallowstailMate triangleMate morphysMate blindSwineMate killBoxMate vukovicMate balestraMate
fork pin skewer discoveredAttack discoveredCheck doubleCheck hangingPiece trappedPiece capturingDefender deflection
attraction intermezzo sacrifice clearance interference xRayAttack enPassant underPromotion castling
middlegame quietMove defensiveMove zugzwang kingsideAttack queensideAttack advantage crushing equality
pawnEndgame advancedPawn promotion bishopEndgame knightEndgame rookEndgame queenEndgame queenRookEndgame endgame
short long veryLong master superGM finaliEssenziali""".split()
# finaliEssenziali non è un tema Lichess: sono i puzzle con al massimo PEZZI_ESSENZIALI pezzi sulla scacchiera
# (Re compresi), i finali da manuale; la soluzione si ricontrolla con strumenti/verifica-finali.mjs
PEZZI_ESSENZIALI = 6
PER_FASCIA = 520
# Ogni tema si divide in file di PEZZO punti di difficoltà: il telefono scarica solo quelli vicini al livello del giocatore
PEZZO = 200
# Livelli di qualità, dal più severo: (partite giocate minime, popolarità minima, deviazione massima)
LIVELLI = [(1000, 90, 80), (500, 85, 90), (150, 75, 100)]
TENUTI = PER_FASCIA * 3  # candidati per fascia tenuti in memoria (servono riserve: un puzzle va in un solo tema)
# Temi larghi: quasi ogni puzzle ne ha uno, e i migliori finiscono nei temi specifici; servono molte più riserve
LARGHI = set('middlegame endgame crushing advantage equality short long veryLong master superGM sacrifice advancedPawn kingsideAttack'.split())


def apri(percorso):
    if percorso.endswith('.zst'):
        p = subprocess.Popen(['zstd', '-dc', percorso], stdout=subprocess.PIPE)
        return io.TextIOWrapper(p.stdout, encoding='utf-8')
    return open(percorso, encoding='utf-8', newline='')


def livello(r):
    g, p, d = int(r['NbPlays']), int(r['Popularity']), int(r['RatingDeviation'])
    for i, (mg, mp, md) in enumerate(LIVELLI):
        if g >= mg and p >= mp and d <= md:
            return i
    return None


def main(src, dest):
    os.makedirs(dest, exist_ok=True)
    ammessi = set(TEMI)
    cand = defaultdict(list)  # (tema, fascia) -> heap di (qualità, id, riga): in cima il peggiore
    disponibili = defaultdict(int)
    for r in csv.DictReader(apri(src)):
        lv = livello(r)
        if lv is None:
            continue
        temi = [t for t in r['Themes'].split() if t in ammessi]
        if sum(c.isalpha() for c in r['FEN'].split()[0]) <= PEZZI_ESSENZIALI:
            temi.append('finaliEssenziali')
        if not temi:
            continue
        rating = int(r['Rating'])
        qualita = (-lv, int(r['Popularity']), min(int(r['NbPlays']), 100000))
        voce = (qualita, r['PuzzleId'], (r['PuzzleId'], r['FEN'], r['Moves'], rating, ' '.join(temi)))
        for t in temi:
            disponibili[t] += 1
            h = cand[(t, rating // 100)]
            if len(h) < (TENUTI * 6 if t in LARGHI else TENUTI):
                heapq.heappush(h, voce)
            elif voce > h[0]:
                heapq.heapreplace(h, voce)
    usati = set()
    indice = {}
    fasce_out = {}
    fasce = defaultdict(list)
    for (t, f) in cand:
        fasce[t].append(f)
    for t in sorted(fasce, key=lambda t: disponibili[t]):  # prima i temi rari
        righe = []
        for f in fasce[t]:
            presi = 0
            for _, pid, riga in sorted(cand[(t, f)], reverse=True):
                if presi >= PER_FASCIA:
                    break
                if pid in usati:
                    continue
                usati.add(pid); righe.append(list(riga)); presi += 1
        righe.sort(key=lambda x: (x[3], x[0]))
        cartella = os.path.join(dest, t)
        os.makedirs(cartella, exist_ok=True)
        for vecchio in os.listdir(cartella):
            os.remove(os.path.join(cartella, vecchio))
        if os.path.exists(os.path.join(dest, t + '.json')):
            os.remove(os.path.join(dest, t + '.json'))  # formato vecchio, un solo file per tema
        pezzi = defaultdict(list)
        for x in righe:
            pezzi[x[3] // PEZZO].append(x)
        for k, lista in pezzi.items():
            with open(os.path.join(cartella, f'{k}.json'), 'w', encoding='utf-8') as fh:
                json.dump(lista, fh, separators=(',', ':'), ensure_ascii=False)
        fasce_out[t] = {str(k): len(v) for k, v in sorted(pezzi.items())}
        indice[t] = len(righe)
    vecchio = os.path.join(dest, 'indice.json')
    if os.path.exists(vecchio):
        with open(vecchio, encoding='utf-8') as fh:
            for t, n in json.load(fh).items():
                if t not in ammessi and os.path.exists(os.path.join(dest, t + '.json')):
                    indice.setdefault(t, n)
    with open(os.path.join(dest, 'fasce.json'), 'w', encoding='utf-8') as fh:
        json.dump(fasce_out, fh, separators=(',', ':'), sort_keys=True)
    with open(vecchio, 'w', encoding='utf-8') as fh:
        json.dump(indice, fh, separators=(',', ':'), sort_keys=True)
    print(f'{len([t for t in indice if t in ammessi])} temi Lichess, {sum(indice[t] for t in indice if t in ammessi)} puzzle')
    for t in TEMI:
        print(f'  {t}: {indice.get(t, 0)}')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(*sys.argv[1:])
