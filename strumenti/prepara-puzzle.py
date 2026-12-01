#!/usr/bin/env python3
"""Estrae dal database dei puzzle Lichess (licenza CC0) un sottoinsieme leggero, diviso per tema.

Uso:
  curl -O https://database.lichess.org/lichess_db_puzzle.csv.zst
  python3 strumenti/prepara-puzzle.py lichess_db_puzzle.csv.zst public/dati/allenamento/puzzle

Accetta anche il .csv già decompresso. Per ogni tema tiene al massimo PER_FASCIA puzzle in ogni
fascia di 100 punti di difficoltà, scegliendo i più popolari e con stima di difficoltà affidabile.
Scrive un file <tema>.json per tema (righe [id, fen, mosse, rating, temi]) e un indice.json.
"""
import csv, io, json, os, subprocess, sys
from collections import defaultdict

# Solo temi che l'app sa spiegare (stessi nomi di src/areas/allenamento/profilo.js)
TEMI = """mateIn1 mateIn2 mateIn3 backRankMate smotheredMate fork pin skewer discoveredAttack hangingPiece
trappedPiece sacrifice deflection attraction interference clearance xRayAttack zugzwang quietMove advancedPawn
promotion exposedKing attackingF2F7 capturingDefender defensiveMove endgame pawnEndgame rookEndgame
bishopEndgame knightEndgame queenEndgame middlegame opening crushing advantage equality long veryLong
mateIn4 mateIn5 intermezzo doubleCheck anastasiaMate arabianMate hookMate bodenMate dovetailMate doubleBishopMate
enPassant underPromotion kingsideAttack queensideAttack""".split()
PER_FASCIA = 40
# Per i temi rari, se i filtri severi lasciano meno di MINIMO puzzle, si accettano quelli con filtri più larghi
MINIMO = 300
LARGHI = (150, 75, 100)
MIN_GIOCATE, MIN_POPOLARITA, MAX_DEV = 500, 85, 90


def apri(percorso):
    if percorso.endswith('.zst'):
        p = subprocess.Popen(['zstd', '-dc', percorso], stdout=subprocess.PIPE)
        return io.TextIOWrapper(p.stdout, encoding='utf-8')
    return open(percorso, encoding='utf-8', newline='')


def main(src, dest):
    os.makedirs(dest, exist_ok=True)
    scelti = defaultdict(lambda: defaultdict(list))  # tema -> fascia -> [(popolarità, riga)]
    ammessi = set(TEMI)
    larghi = defaultdict(lambda: defaultdict(list))  # stessi temi, filtri più larghi
    for r in csv.DictReader(apri(src)):
        severo = not (int(r['NbPlays']) < MIN_GIOCATE or int(r['Popularity']) < MIN_POPOLARITA or int(r['RatingDeviation']) > MAX_DEV)
        if not severo and (int(r['NbPlays']) < LARGHI[0] or int(r['Popularity']) < LARGHI[1] or int(r['RatingDeviation']) > LARGHI[2]):
            continue
        rating = int(r['Rating'])
        temi = [t for t in r['Themes'].split() if t in ammessi]
        riga = [r['PuzzleId'], r['FEN'], r['Moves'], rating, ' '.join(temi)]
        for t in temi:
            lista = (scelti if severo else larghi)[t][rating // 100]
            lista.append((int(r['Popularity']) * 1000 + int(r['NbPlays']) % 1000, riga))
            if len(lista) > PER_FASCIA * 4:  # tiene la memoria sotto controllo
                lista.sort(key=lambda x: -x[0]); del lista[PER_FASCIA * 2:]
    indice = {}
    for t in set(scelti) | set(larghi):
        quanti = sum(min(len(l), PER_FASCIA) for l in scelti[t].values())
        righe = []
        for f in set(scelti[t]) | set(larghi[t]):
            buoni = sorted(scelti[t].get(f, []), key=lambda x: -x[0])[:PER_FASCIA]
            if quanti < MINIMO:  # tema raro: ogni fascia si completa con i puzzle a filtri larghi
                buoni += sorted(larghi[t].get(f, []), key=lambda x: -x[0])[:PER_FASCIA - len(buoni)]
            righe += [x[1] for x in buoni]
        righe.sort(key=lambda x: x[3])
        with open(os.path.join(dest, t + '.json'), 'w', encoding='utf-8') as f:
            json.dump(righe, f, separators=(',', ':'), ensure_ascii=False)
        indice[t] = len(righe)
    with open(os.path.join(dest, 'indice.json'), 'w', encoding='utf-8') as f:
        json.dump(indice, f, separators=(',', ':'), sort_keys=True)
    print(f'{len(indice)} temi, {sum(indice.values())} puzzle')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(*sys.argv[1:])
