# Licenze dei componenti di «Gioca e analizza»

| Componente | Dove | Licenza | Origine |
|---|---|---|---|
| Stockfish 19 (build «lite», WebAssembly) | `public/dati/gioca/stockfish/` | GPL-3.0 | pacchetto npm `stockfish` (https://github.com/nmrugg/stockfish.js, motore di https://stockfishchess.org) |
| Pesi Maia 1100–1900 | `public/dati/gioca/maia/` | GPL-3.0 | https://github.com/CSSLab/maia-chess (McIlroy-Young et al., KDD 2020) |
| Esecutore della rete Maia in JavaScript | `src/areas/gioca/maia.js` | scritto per questo progetto | legge il formato dei pesi di Lc0 |
| Tablebase dei finali | nessun file | — | API pubblica di Lichess (`tablebase.lichess.ovh`), interrogata dal browser; le risposte sono tenute nella cache locale |
| Import partite | nessun file | — | API pubbliche di Lichess e Chess.com, interrogate dal browser |

Il testo della licenza GPL-3.0 di Stockfish è in `public/dati/gioca/stockfish/Copying.txt`.
Dato che il sito incorpora e distribuisce componenti GPL-3.0, il repository va pubblicato con licenza compatibile (GPL-3.0).
