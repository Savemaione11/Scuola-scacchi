# Scuola di Scacchi

Una scuola di scacchi digitale: percorso a livelli, lezioni interattive, allenamento, ripasso dilazionato.
Uso personale. Gratis, senza abbonamenti né chiavi API.

## Stato
Prototipo: percorso a livelli e una lezione completa («L'inchiodatura»).
Sito statico costruito con Vite: vedi `ARCHITECTURE.md` per cartelle e convenzioni.

## Pubblicazione
Il sito si pubblica con GitHub Pages a ogni modifica su `main`.
Il repository è pubblico: Pages gratuito funziona. In Settings → Pages la sorgente deve essere «GitHub Actions».

## Suoni
I suoni delle mosse sono sintetizzati nel browser. Il prototipo privato usava i campioni «standard» di Lichess, esclusi da questo repository perché non hanno una licenza libera. Per usare suoni registrati basta inserire due mp3 liberi (in base64) in `Sound.data`.

## Licenza
Il codice è rilasciato con licenza **GNU GPL v3** (vedi `LICENSE`): chiunque può usarlo, modificarlo e ridistribuirlo, a condizione che le versioni distribuite restino aperte con la stessa licenza. Il progetto incorpora software GPL-3.0 (Stockfish, Maia). Testi, immagini e suoni di terzi mantengono le loro licenze originali.
