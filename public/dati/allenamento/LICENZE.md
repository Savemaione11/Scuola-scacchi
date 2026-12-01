# Licenze dei dati di allenamento

## puzzle/

I puzzle provengono dal database pubblico dei puzzle di Lichess
(https://database.lichess.org/#puzzles), rilasciato con licenza
**Creative Commons CC0** (pubblico dominio).

Il sottoinsieme è stato estratto l'1/12/2026 dall'export più recente con
`strumenti/prepara-puzzle.py`: 52 temi, per ogni tema al massimo 40 puzzle per fascia di
100 punti, solo puzzle con almeno 500 giocate, popolarità ≥ 85 e deviazione ≤ 90.
Per i temi rari (meno di 300 puzzle con questi filtri) ogni fascia si completa con
puzzle che hanno almeno 150 giocate, popolarità ≥ 75 e deviazione ≤ 100.

Formato: un file `<tema>.json` per tema, con righe `[id, fen, mosse, rating, temi]`
(id = PuzzleId Lichess, mosse in notazione UCI, la prima è la mossa dell'avversario),
più `indice.json` con il numero di puzzle per tema.

## Finali teorici e calcolo alla cieca
Le posizioni dei finali (`src/areas/allenamento/finali-dati.js`) sono posizioni classiche di dominio comune; i testi sono scritti per questo progetto. Gli esiti sono stati controllati con Stockfish; durante il gioco i risultati esatti vengono dalla tablebase Syzygy servita dall'API pubblica di Lichess (tablebase.lichess.ovh), con cache locale nel browser. Il calcolo alla cieca usa le partite storiche della Biblioteca.
