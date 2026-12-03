/* PGN che arrivano da fuori: un file .pgn aperto con l'app (PC con l'app installata: «Apri con… Chess.o»)
   o condiviso da un'altra app sul telefono Android (WhatsApp, Lichess, file manager → Condividi → Chess.o).
   Il service worker riceve la condivisione (POST su «condividi-pgn»), mette il testo in una cache e riapre l'app
   su ?condiviso=1: qui si legge, si cancella e si porta in Revisione › Analizza un'altra partita. */
export const CACHE_CONDIVISO = "pgn-condiviso";
let attesa = null;

export function preparaArrivoPgn() {
  if ("launchQueue" in window) {
    window.launchQueue.setConsumer(async (p) => {
      const f = p.files?.[0]; if (!f) return;
      try { consegna(await (await f.getFile()).text()); } catch (e) { console.error(e); }
    });
  }
  if (new URLSearchParams(location.search).has("condiviso")) {
    history.replaceState(null, "", location.pathname + "#revisione/importa");
    caches.open(CACHE_CONDIVISO)
      .then(async (c) => { const r = await c.match("ultimo"); await c.delete("ultimo"); return r ? r.text() : null; })
      .then((t) => { if (t && t.trim()) consegna(t); })
      .catch(() => {});
  }
}

function consegna(t) {
  attesa = t;
  if (location.hash.startsWith("#revisione/importa")) window.dispatchEvent(new Event("pgn-arrivato"));
  else location.hash = "#revisione/importa";
}

/* Revisione prende il PGN arrivato (una volta sola). */
export function prendiPgn() { const t = attesa; attesa = null; return t; }
