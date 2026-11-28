# Licenze dei dati della Biblioteca

- `argomenti.json`: mappa degli argomenti scritta per questo progetto. I temi usano i nomi dei puzzle Lichess (CC0) già presenti in `public/dati/allenamento/puzzle/`.
- `partite.json`: sequenze di mosse di partite storiche (fatti non coperti da diritto d'autore). Legalità verificata con chess.js. Le partite di Rotlewi, Fischer e Kasparov sono ricostruite e vanno confrontate con un database (non è stato possibile scaricarlo). Presentazioni e commenti scritti per il progetto.
- `posizioni.json`: matti ricavati da quelle partite (soluzione verificata con chess.js) e finali di Re e pedone contro Re, con esito e mosse giuste calcolati da un risolutore esatto (analisi retrograda). Campi in più rispetto allo schema base: `esito` (vince/patta) e `mosse_giuste` (UCI). Per le posizioni patta `soluzione` è una mossa qualsiasi tra quelle che mantengono la patta. Spiegazioni scritte per il progetto.

Il campo `fonte` serve solo ai dati interni e non va mostrato nell'interfaccia.
Non contiene testi, diagrammi o scansioni di libri.

Le posizioni `tat-NNN` e `fin-NNN` sono posizioni (fatti) con soluzione calcolata e controllata con Stockfish (profondità 16) e chess.js; le spiegazioni sono scritte per il progetto. Per i matti la soluzione è completa; per le altre sono le prime quattro semimosse della linea migliore.

Le posizioni `tac-NNN`, `mat-NNN` e `bril-NNN` sono posizioni (fatti: disposizione dei pezzi) con soluzione controllata con Stockfish e chess.js: per i matti la soluzione arriva fino al matto e `mosse_giuste` elenca tutte le prime mosse equivalenti; per le altre sono le prime quattro semimosse. Spiegazioni scritte per il progetto. Il repository non contiene testi, diagrammi o scansioni di libri.

- Posizioni «ill-*»: costruite per il progetto (matti di base, stallo, matto arabo) e due studi classici (Réti, Saavedra, fatti storici); verificate con chess.js e Stockfish, testi scritti per il progetto.

- Le posizioni `prob-…` sono problemi di matto (matto in 2, 3 e 4 mosse) tratti da raccolte storiche di dominio pubblico: sono fatti (disposizione dei pezzi), la chiave è stata verificata con chess.js e controllata con Stockfish. Le posizioni `inter-…` vengono da partite reali del database Lichess (CC0) con confronto Stockfish 15.1. Le partite `greco-…` sono linee dimostrative tramandate nelle raccolte di Greco (dominio pubblico), con giocatori ignoti; mosse verificate con chess.js. Spiegazioni scritte per il progetto.
