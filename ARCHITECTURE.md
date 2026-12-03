# Architettura

Sito statico in JavaScript (moduli ES) costruito con Vite. Nessun server, nessuna chiave API, nessun costo.

## Comandi
- `npm install` — installa le dipendenze
- `npm run dev` — server locale con ricarica automatica
- `npm run build` — genera `dist/` (è quello che pubblica GitHub Pages)

## Cartelle
```
index.html            guscio: barra di navigazione e contenitore #app
src/main.js           router (hash) e registro delle aree
src/styles/           tokens.css (colori, caratteri) e app.css (componenti)
src/core/             parti condivise (le gestisce il thread «struttura»)
  board.js            scacchiera: tocco, trascinamento, frecce, evidenziazioni
  sound.js            suoni delle mosse (campioni in public/suoni/)
  backup.js           esporta/importa progressi: file, link, codice
  offline.js          registra il service worker, stato offline, installazione
  avviso.js           avviso breve in basso
  store.js            archivio locale, chiavi «area.nome»
  notation.js         notazione italiana (R D T A C)
  placeholder.js      pagina provvisoria per le aree non ancora costruite
src/sw/sw.js          service worker (modello: la build mette versione ed elenco file)
src/areas/<area>/     una cartella per area: scuola, allenamento, aperture, gioca, biblioteca, profilo
public/dati/<area>/   dati statici di quell'area (JSON, PGN, modelli), serviti così come sono
```

## Progressi salvati
`core/backup.js` copia tutte le chiavi dell'archivio che iniziano per `scuola.`, `allenamento.`, `aperture.`, `gioca.`, `biblioteca.`, `profilo.`, `suoni.`. Una nuova area con un prefisso diverso va aggiunta all'elenco `AREE` in quel file, altrimenti i suoi dati non verrebbero salvati.

## Salvataggio automatico (facoltativo)
`core/sinc.js` copia le stesse chiavi su un Cloudflare Worker con database D1 (`server/sinc-worker.js`, piano gratuito). Nessun account: ogni gruppo di dispositivi ha un codice segreto di 16 caratteri e il server riceve solo la sua impronta SHA-256. Per ogni chiave vince la modifica più recente; le scritture si intercettano in `Storage.prototype.setItem/removeItem` (solo chiavi delle aree), con l'ora annotata in `sinc.tempi`. L'indirizzo del server è `SERVER_PREDEFINITO` in `sinc.js`; per provare in locale `localStorage["sinc.server"]="http://localhost:8787"`. Guida all'attivazione: `server/LEGGIMI.md`.

## Partite online (Gioca › Gioca con un amico)
`src/areas/gioca/online.js` + rotta `/partita` dello stesso Worker (`server/sinc-worker.js`, tabella `partite` in D1). Link `#gioca/online/<codice>`; ogni browser ha un token segreto per partita in `gioca.online` (escluso da file e salvataggio automatico: vale solo su quel dispositivo). Uscire, chiudere o ricaricare la pagina abbandona (scelta di Saverio); la ripresa c'è solo contro il computer. Il Worker controlla le mosse con chess.js: su Cloudflare si incolla `server/sinc-worker-da-incollare.js` (`npm run worker`). Controllo periodico (polling), orologio tenuto dal server, patta, abbandono, riconnessione. A fine partita la partita entra in `gioca.partite` (origine «Online») e si apre la revisione con il parere del maestro. Dettagli e prove in `server/LEGGIMI.md`.

## Funzioni recenti (rotte e chiavi)
- **Verifica di capitolo** (`src/areas/scuola/verifiche.js`, rotta `#scuola/verifica-<n>`): 10 esercizi nuovi «sul campo» (`src/areas/scuola/campo.json`, per lezione: posizioni da partite vere del database puzzle Lichess CC0, mai usate nelle lezioni né nei Puzzle dell'app, controllate con Stockfish e spiegate appena risolte; tasto «Mostrami la soluzione» che conta come errore). Si rigenerano con `CSV=lichess_db_puzzle.csv node tools/scuola/verifiche-campo.mjs` e si provano con `tools/scuola/percorri-verifiche.mjs`. Se un capitolo non ha esercizi si usano le verifiche delle lezioni. Soglia 70%; sblocca il capitolo dopo (`sbloccato`) e rimette nel ripasso (FSRS `u:<lezione>`) le lezioni con errori. Chiave `scuola.verifiche`.
- **Finali pratici**: Re e pedone, Lucena e Philidor sono in `allenamento/finali-dati.js` (giocati contro la tablebase in `finali.js`); compaiono anche in Gioca › «Si parte da».
- **Preferiti = repertorio personale** (Aperture › Preferiti). Il ripasso inserisce deviazioni dell'avversario (`repertorio.js › deviazione`) e Stockfish giudica la risposta (`aperture.deviazioni`, `aperture.senzaDeviazioni`).
- **Partite per tema** (`#biblioteca/partite/temi`, `#biblioteca/partite/tema/<argomento>`) e **Indovina le mosse** (`partite/indovina.js`, record in `biblioteca.indovina`).
- **Gestione del tempo**: Gioca salva in ogni partita `tempi` (secondi per semimossa) e `cadenza`; la revisione mostra «Il tuo tempo» (`gioca/tempo.js`) con le mosse lunghe finite male e quelle di fretta. Anche le partite online lo hanno: il Worker misura i secondi di ogni mossa con la sua ora (colonna `tempi` di `partite`, aggiunta da sola con ALTER) e li manda nello stato; `online.js` li salva con la partita. Con un Worker vecchio l'app misura solo le proprie mosse.

- **Ricerca unica** (`src/core/ricerca.js`, stili in fondo ad `app.css`): pannello a comparsa che cerca insieme lezioni della Scuola (`TUTTE`), argomenti della Biblioteca, schede e varianti delle aperture, partite dei maestri (anche epoche e temi). Si apre dalla casella «Cerca» della barra laterale (PC), dalla lente in basso a destra (telefono), con «/» o Ctrl+K. Usa gli stessi JSON delle aree, quindi funziona senza rete. Una nuova area da cercare si aggiunge in `costruisciIndice()`.

## Convenzioni
1. **Un'area, una cartella.** Ogni thread modifica solo `src/areas/<area>/` e `public/dati/<area>/`. Per cambiare `src/core/`, `src/main.js`, gli stili comuni o `package.json` si chiede al thread «struttura».
2. **Interfaccia di un'area.** `src/areas/<area>/index.js` esporta `mount(el, ctx)` e `unmount()`. `ctx.sub` è la parte dell'indirizzo dopo `#area/` (per esempio `#scuola/inchiodatura` dà `sub="inchiodatura"`). In `unmount` si liberano timer, motori e listener.
3. **Indirizzi.** Solo hash: `#area` oppure `#area/percorso`.
4. **Scacchiera.** Si usa `core/board.js`. Non se ne fanno altre.
5. **Archivio.** Chiavi `area.nome` (es. `allenamento.profilo`). Ogni area legge e scrive solo le proprie. Per scambiarsi dati si esporta una funzione da `src/areas/<area>/api.js`, non si leggono le chiavi altrui.
6. **Colori e caratteri.** Solo variabili CSS di `tokens.css`, mai colori fissi nei componenti: l'identità visiva si cambia in un punto solo.
7. **Dati grandi.** Oltre circa 100 KB vanno in `public/dati/<area>/` e si caricano con `fetch` a richiesta (`import.meta.env.BASE_URL + "dati/..."`), non dentro il codice.
8. **Lingua.** Tutto il testo in italiano.
9. **Licenze (il repository è pubblico).** Si carica solo materiale libero o scritto da noi: niente testi, PDF, suoni o immagini di cui non si sia verificata la licenza. La provenienza dei dati si registra nei file dati o in un `LICENZE.md` dell'area.
10. **Branch e PR.** Un branch per thread (`area/descrizione`), poi pull request su `main`. Prima di aprirla: `npm run build` senza errori.

## Ruoli delle aree (un posto solo per ogni cosa)
- **Oggi** (`home`): l'unica pagina «cosa faccio adesso»: lezione da riprendere, piano per il tempo disponibile, puzzle del giorno, settimana.
- **Gioca**: giocare: contro il computer (anche da una posizione) e online con un amico.
- **Revisione** (`#revisione`, voce sotto Gioca): le tue partite (giocate qui, online, da Lichess/Chess.com con «Sincronizza», PGN), la loro analisi con Stockfish (`#revisione/partita/<id>`), «Analizza un'altra partita» (`#revisione/importa`), errori ricorrenti, posizioni da studiare (`#revisione/studio/<id>`). Il codice è quello di Gioca (`mountRevisione` in `gioca/index.js`), le chiavi restano `gioca.*`. I vecchi `#gioca/rivedi/<id>` e `#gioca/studio/<id>` portano qui (`main.js`).
- **Scuola**: il percorso a capitoli con lezioni numerate e le lezioni a 10 passi (`#scuola` = capitoli, `#scuola/<unità>` = lezione).
- **Allenamento**: esercizi per argomento (aperture, tattica, matti, mediogioco, finali, calcolo), i tuoi errori, ripasso.
- **Puzzle** (`#puzzle`, voce propria del menu): su misura (`/allenati`), del giorno (`/giorno`), test d'ingresso (`/ingresso`), per tema (`/tema/<t>`, `/mix/<sezione>`). Il codice e i progressi sono quelli dell'Allenamento (`mountPuzzle` in `allenamento/index.js`, chiavi `allenamento.*`).
- **Biblioteca**: solo consultazione degli argomenti (sezioni → argomento). Nessuna mappa di collegamenti.
- **Partite dei maestri**: ultima sezione della Biblioteca (`#biblioteca/partite`, `/<epoca>`, `/temi`, `/p/<id>`); il codice resta in `src/areas/partite/`, montato da `biblioteca/index.js`.
- **Profilo**: progressi, salvataggio, impostazioni.
I vecchi indirizzi (`#scuola/mappa`, `#partite/...`, `#biblioteca/partita/<id>`, `#allenamento/puzzle|allenati|giorno|ingresso`) portano alla nuova pagina. Dopo il benvenuto (e all'apertura dell'app installata) si arriva su Oggi.

## Contratti tra aree
- `src/areas/allenamento/api.js` → `registraUnita(idUnita, temi, esito)`: la Scuola la chiama a fine unità. La mappa unità → temi Lichess è in `src/areas/scuola/curriculum.js`.
- `src/areas/gioca/api.js` → da concordare (per esempio «gioca questa posizione contro Maia»).
