# Scuola di Scacchi

Una scuola di scacchi digitale: percorso a livelli, lezioni interattive, allenamento, ripasso dilazionato.
Uso personale. Gratis, senza abbonamenti né chiavi API.

## Stato
Prototipo: percorso a livelli e una lezione completa («L'inchiodatura»).
Nessuna fase di build: il sito è statico (`index.html`).

## Pubblicazione
Il sito si pubblica con GitHub Pages a ogni modifica su `main`.
Attenzione: su un repository privato Pages richiede un piano GitHub a pagamento.
Con il piano gratuito il repository deve essere pubblico, oppure si usa un altro hosting statico gratuito (per esempio Cloudflare Pages).

## Suoni
I suoni delle mosse sono sintetizzati nel browser. Il prototipo privato usava i campioni «standard» di Lichess, esclusi da questo repository perché non hanno una licenza libera. Per usare suoni registrati basta inserire due mp3 liberi (in base64) in `Sound.data`.
