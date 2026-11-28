# Server del salvataggio automatico

Un piccolo Cloudflare Worker con un database D1. Il piano gratuito basta e avanza (100.000 richieste al giorno, 5 GB). Non serve carta di credito.

## Attivarlo (una volta sola, circa 10 minuti)

1. Crea un account gratuito su https://dash.cloudflare.com/sign-up (basta l'email).
2. Menu **Storage e database › D1 SQL Database › Crea database**. Nome: `scuola-scacchi`. Crea.
3. Menu **Compute (Workers) › Workers e Pages › Crea › Crea Worker**. Nome: `scuola-scacchi-sinc`. Premi **Distribuisci**, poi **Modifica il codice**: cancella tutto, incolla il contenuto di `server/sinc-worker.js` e premi **Distribuisci**.
4. Nel Worker: **Impostazioni › Associazioni › Aggiungi › Database D1**. Nome della variabile: `DB` (maiuscolo, esatto). Database: `scuola-scacchi`. Salva e distribuisci.
5. Copia l'indirizzo del Worker (tipo `https://scuola-scacchi-sinc.TUONOME.workers.dev`) e mandalo a Claude: lo inserisce in `src/core/sinc.js` (`SERVER_PREDEFINITO`) e il bottone compare per tutti in Profilo › Salva e trasferisci.

Per prove: aprendo la Scuola, in console `localStorage["sinc.server"]="https://…workers.dev"` e ricarica.

## Come funziona e cosa sa il server
- Riceve solo coppie «chiave, valore, ora» delle aree dell'app e l'impronta (SHA-256) del codice. Non conosce il codice né nomi o email.
- Chi conosce il codice può leggere e scrivere quei progressi: è come una password. Il Worker accetta richieste solo dal sito pubblicato.
- Limiti per codice: 15 MB. «Cancella i dati online» in Profilo li toglie tutti.

## Prova in locale
`npx wrangler dev --local` dalla cartella `server/` (il database è simulato), poi `localStorage["sinc.server"]="http://localhost:8787"`.
