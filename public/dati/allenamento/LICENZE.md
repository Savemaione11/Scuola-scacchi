# Licenze dei dati di allenamento

## puzzle/

I puzzle provengono dal database pubblico dei puzzle di Lichess
(https://database.lichess.org/#puzzles), rilasciato con licenza
**Creative Commons CC0** (pubblico dominio).

Il sottoinsieme è stato estratto il 28/11/2026 dall'export del 1/11/2026 con
`strumenti/prepara-puzzle.py`: per ogni tema al massimo 25 puzzle per fascia di
100 punti, solo puzzle con almeno 500 giocate, popolarità ≥ 85 e deviazione ≤ 90.

Formato: un file `<tema>.json` per tema, con righe `[id, fen, mosse, rating, temi]`
(id = PuzzleId Lichess, mosse in notazione UCI, la prima è la mossa dell'avversario),
più `indice.json` con il numero di puzzle per tema.
