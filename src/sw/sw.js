/* Service worker della Scuola di scacchi: rende il sito usabile senza Internet.
   Questo è un modello: in build (vite.config.js) si sostituiscono versione ed elenco dei file.
   Tutti i file stanno in una cache sola, ognuno con l'impronta del suo contenuto:
   a ogni aggiornamento si riscaricano solo i file cambiati. */
const VERSIONE = self.__VERSIONE__;
const FILE = self.__FILE__;     // percorso → [impronta, byte]
const NUCLEO = self.__NUCLEO__; // file da avere subito (il resto si salva quando si usa)
const CACHE = "ss-file";
const ATTESA_RETE = 4000;       // oltre questo tempo la pagina si apre dalla copia salvata

const base = () => self.registration.scope;
const rel = (url) => {
  const s = base();
  if (!url.startsWith(s)) return null;
  const r = url.slice(s.length).split("#")[0].split("?")[0];
  return r === "" ? "index.html" : r;
};
const indirizzo = (r) => new URL(r, base()).href;
const impronta = (r) => (FILE[r] ? FILE[r][0] : null);

async function salva(cache, r, resp) {
  const h = new Headers(resp.headers);
  h.set("x-ss-impronta", impronta(r));
  const corpo = await resp.blob();
  await cache.put(indirizzo(r), new Response(corpo, { status: 200, statusText: "OK", headers: h }));
}

async function presenti(cache) {
  const m = new Map();
  for (const req of await cache.keys()) {
    const res = await cache.match(req);
    m.set(rel(req.url), res ? res.headers.get("x-ss-impronta") : null);
  }
  return m;
}

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const ci = await presenti(c);
    const mancano = NUCLEO.filter((r) => ci.get(r) !== impronta(r));
    for (let i = 0; i < mancano.length; i += 6) {
      await Promise.all(mancano.slice(i, i + 6).map(async (r) => {
        const resp = await fetch(indirizzo(r), { cache: "no-cache" });
        if (!resp.ok) throw new Error("file non trovato: " + r);
        await salva(c, r, resp);
      }));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("ss-") && k !== CACHE) await caches.delete(k);
    const c = await caches.open(CACHE);
    for (const req of await c.keys()) {
      const r = rel(req.url);
      const res = await c.match(req);
      if (!r || !FILE[r] || !res || res.headers.get("x-ss-impronta") !== impronta(r)) await c.delete(req);
    }
    await self.clients.claim();
  })());
});

async function pagina(req) {
  const c = await caches.open(CACHE);
  const copia = () => c.match(indirizzo("index.html"));
  const rete = fetch(req);
  rete.catch(() => {});
  const tempo = new Promise((ok) => setTimeout(() => ok("tempo"), ATTESA_RETE));
  try {
    const vinto = await Promise.race([rete, tempo]);
    if (vinto !== "tempo" && vinto.ok) return vinto;
    const salvata = await copia();
    if (salvata) return salvata;
    return await rete;
  } catch (err) {
    const salvata = await copia();
    if (salvata) return salvata;
    throw err;
  }
}

async function file(r, req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(indirizzo(r));
  if (hit) return hit;
  const resp = await fetch(req.url, { cache: "no-cache", credentials: "same-origin" });
  if (resp.status === 200) await salva(c, r, resp.clone()).catch(() => {});
  return resp;
}

/* Condivisione da un'altra app (Android): il PGN (file o testo) si mette da parte e si riapre l'app,
   che lo porta in Revisione › Analizza un'altra partita (src/core/pgnarrivo.js). */
async function condiviso(req) {
  try {
    const d = await req.formData();
    const testi = [];
    for (const f of d.getAll("pgn")) if (f && typeof f.text === "function" && f.size < 5e6) testi.push(await f.text());
    for (const k of ["text", "url", "title"]) { const v = d.get(k); if (typeof v === "string" && v.trim() && !testi.length) testi.push(v); }
    const c = await caches.open("pgn-condiviso");
    await c.put("ultimo", new Response(testi.join("\n\n"), { headers: { "content-type": "text/plain; charset=utf-8" } }));
  } catch (err) { /* si apre comunque l'app */ }
  return Response.redirect(indirizzo("./?condiviso=1#revisione/importa"), 303);
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method === "POST" && rel(req.url) === "condividi-pgn") { e.respondWith(condiviso(req)); return; }
  if (req.method !== "GET" || req.headers.has("range")) return;
  const r = rel(req.url);
  if (r === null) return;                       // altri siti (Lichess, Chess.com): sempre dalla rete
  if (req.mode === "navigate") { e.respondWith(pagina(req)); return; }
  if (!FILE[r]) return;
  e.respondWith(file(r, req));
});

/* La pagina Profilo chiede l'elenco per mostrare cosa è già disponibile senza rete. */
self.addEventListener("message", (e) => {
  if (e.data && e.data.tipo === "elenco" && e.ports[0]) e.ports[0].postMessage({ versione: VERSIONE, file: FILE, nucleo: NUCLEO });
});
