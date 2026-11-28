# Scuola di Scacchi

Una scuola di scacchi digitale: percorso progressivo a capitoli, lezioni interattive, allenamento, ripasso dilazionato.
Uso personale. Gratis, senza abbonamenti né chiavi API.

## Stato
Prototipo: percorso a capitoli e una lezione completa («L'inchiodatura»).
Sito statico costruito con Vite: vedi `ARCHITECTURE.md` per cartelle e convenzioni.

## Pubblicazione
Il sito si pubblica con GitHub Pages a ogni modifica su `main`.
Il repository è pubblico: Pages gratuito funziona. In Settings → Pages la sorgente deve essere «GitHub Actions».

## Suoni
Legno registrato di Kenney («Impact Sounds», CC0), in `public/suoni/` (vedi `LICENZE.md` lì). Nessun suono di Lichess. Se i file non si caricano si usano suoni sintetizzati.

## Progressi e uso offline
- **Salvataggio**: nessun account né server. Dal Profilo › «Salva e trasferisci» si scarica un file `.json`, lo si invia o si copia un link con i progressi dentro (compressi nell'indirizzo, dopo `#`: non passano da nessun server). Sull'altro dispositivo si apre il link o si sceglie il file e si conferma; i progressi di prima restano recuperabili.
- **Offline**: `src/sw/sw.js` è il service worker; `vite.config.js` lo completa a ogni build con l'elenco dei file e le impronte, così ad ogni aggiornamento si riscaricano solo i file cambiati. Lezioni, aperture, biblioteca, motore e caratteri si salvano alla prima visita; puzzle e reti Maia a richiesta («Scarica tutto» nel Profilo). Funziona solo nel sito costruito, non con `npm run dev`.
- **App installabile**: `public/manifest.webmanifest` e icone in `public/icone/`.

## Licenza
Il codice è rilasciato con licenza **GNU GPL v3** (vedi `LICENSE`): chiunque può usarlo, modificarlo e ridistribuirlo, a condizione che le versioni distribuite restino aperte con la stessa licenza. Il progetto incorpora software GPL-3.0 (Stockfish, Maia). Testi, immagini e suoni di terzi mantengono le loro licenze originali.
