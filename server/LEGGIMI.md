# Server del salvataggio automatico

Un piccolo Cloudflare Worker con un database D1. Il piano gratuito basta e avanza (100.000 richieste al giorno, 5 GB). Non serve carta di credito.

## Attivarlo (una volta sola, circa 10 minuti)

1. Crea un account gratuito su https://dash.cloudflare.com/sign-up (basta l'email).
2. Menu **Storage e database › D1 SQL Database › Crea database**. Nome: `scuola-scacchi`. Crea.
3. Menu **Compute (Workers) › Workers e Pages › Crea › Crea Worker**. Nome: `scuola-scacchi-sinc`. Premi **Distribuisci**, poi **Modifica il codice**: cancella tutto, incolla il contenuto di `server/sinc-worker-da-incollare.js` e premi **Distribuisci**.
4. Nel Worker: **Impostazioni › Associazioni › Aggiungi › Database D1**. Nome della variabile: `DB` (maiuscolo, esatto). Database: `scuola-scacchi`. Salva e distribuisci.
5. Copia l'indirizzo del Worker (tipo `https://scuola-scacchi-sinc.TUONOME.workers.dev`) e mandalo a Claude: lo inserisce in `src/core/sinc.js` (`SERVER_PREDEFINITO`) e il bottone compare per tutti in Profilo › Salva e trasferisci.

Per prove: aprendo la Scuola, in console `localStorage["sinc.server"]="https://…workers.dev"` e ricarica.

## Come funziona e cosa sa il server
- Riceve solo coppie «chiave, valore, ora» delle aree dell'app e l'impronta (SHA-256) del codice. Non conosce il codice né nomi o email.
- Chi conosce il codice può leggere e scrivere quei progressi: è come una password. Il browser lascia usare il Worker solo al sito pubblicato (CORS), ma un programma qualsiasi può chiamarlo: per questo c'è anche un freno di 300 richieste al minuto per indirizzo.
- Due dispositivi che cambiano la stessa voce senza rete: ogni voce porta l'ora della versione del server da cui è partita; se nel frattempo è cambiata, il server non sovrascrive e il dispositivo unisce le due (partite, lezioni fatte, ripassi: `src/core/unione.js`), oppure tiene la più recente (impostazioni).
- Le voci oltre 1,5 MB non si salvano online: il server lo dice e l'app lo mostra in Impostazioni › Salvataggi.
- Limiti per codice: 15 MB. «Cancella i dati online» in Profilo li toglie tutti.

## Prova in locale
`npx wrangler dev --local` dalla cartella `server/` (il database è simulato), poi `localStorage["sinc.server"]="http://localhost:8787"`.

## Partite online con un amico (stesso Worker)
Il Worker contiene anche le partite online (rotta `/partita`): nessun secondo Worker e nessun altro servizio. Le tabelle si creano da sole nello stesso database D1.

**Se il Worker era già attivo (solo salvataggio dei progressi) bisogna aggiornarlo, una volta sola:** Cloudflare › Workers e Pages › `scuola-scacchi-sinc` › **Modifica il codice** › cancella tutto, incolla il nuovo contenuto di `server/sinc-worker-da-incollare.js` › **Distribuisci**. Il binding `DB` resta com'è.

**Da dove si copia:** il codice si scrive in `server/sinc-worker.js`; `npm run worker` lo impacchetta con chess.js in `server/sinc-worker-da-incollare.js`, che è il file da incollare (un file solo, niente da installare su Cloudflare). Dopo ogni modifica al Worker: `npm run worker` e si incolla di nuovo.

Come funziona:
- Chi crea la partita genera nel suo browser un codice segreto; il server lo associa al suo posto (Bianco o Nero). Chi apre il link ne genera un altro. Ricaricare la pagina o chiudere il browser non fa perdere il posto né la partita: il codice è in «gioca.online» (solo su quel dispositivo, non va nel salvataggio automatico) e in Gioca compare «Riprendi». Si abbandona solo con il tasto o uscendo dalla schermata dopo la conferma.
- Le mosse passano da un controllo periodico (circa ogni 1,5 s mentre aspetti l'altro, 4 s quando tocca a te, 6 s a scheda nascosta): niente Durable Objects, tutto nel piano gratuito.
- L'orologio lo tiene il server (ogni mossa scala il tempo trascorso, la bandierina cade quando arriva zero). Il server controlla le regole con chess.js: rifiuta le mosse illegali e decide lui matto, stallo, materiale insufficiente e 50 mosse; la triplice ripetizione la verifica rigiocando la partita quando il browser la segnala. Tiene la posizione attuale nella colonna `pos` (aggiunta da sola).
- Le partite non toccate per 14 giorni si cancellano.
- Costo: una partita da 20 minuti usa circa 1.000 richieste; il piano gratuito ne concede 100.000 al giorno, quindi decine di partite al giorno.

Prova in locale senza Cloudflare: `node server/locale.mjs` (porta 8787, database in memoria), poi in console `localStorage["sinc.server"]="http://localhost:8787"`. Prove automatiche del server: `node --no-warnings server/prova-partita.mjs`.
