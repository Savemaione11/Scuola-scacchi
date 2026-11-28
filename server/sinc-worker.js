/* Salvataggio automatico dei progressi della Scuola di scacchi.
   Un Cloudflare Worker con un database D1 (piano gratuito). Nessun account utente:
   ogni gruppo di dispositivi ha un codice segreto; qui arriva solo la sua impronta SHA-256.

   Ogni voce è una chiave dell'archivio dell'app con il suo valore e l'ora dell'ultima modifica:
   vince la modifica più recente. «rev» è un contatore per sapere cosa è cambiato da una visita all'altra.

   Richiesta: POST /sinc  { id, dopo, voci: [[chiave, valore|null, ora], ...] }
   Risposta:  { rev, voci: [[chiave, valore|null, ora], ...] }  (le voci cambiate dopo «dopo»)
   Eliminazione: POST /sinc { id, elimina: true } */

const ORIGINI = [
  "https://savemaione11.github.io",
  "http://localhost:5173", "http://localhost:4173",
  "http://127.0.0.1:5173", "http://127.0.0.1:4173",
];
const MAX_RICHIESTA = 4_000_000;   // byte per richiesta
const MAX_VOCE = 1_500_000;        // byte per valore (D1 tiene righe fino a 2 MB)
const MAX_CONTO = 15_000_000;      // byte per codice
const MAX_VOCI = 400;              // voci per richiesta
const CHIAVE = /^[a-z]{2,20}\.[A-Za-z0-9_.:-]{1,100}$/;
const ID = /^[0-9a-f]{64}$/;

let pronto = false;
async function prepara(db) {
  if (pronto) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS conti (id TEXT PRIMARY KEY, rev INTEGER NOT NULL DEFAULT 0, creato INTEGER, visto INTEGER)"),
    db.prepare("CREATE TABLE IF NOT EXISTS voci (id TEXT NOT NULL, k TEXT NOT NULL, v TEXT, t INTEGER NOT NULL, rev INTEGER NOT NULL, PRIMARY KEY (id, k))"),
    db.prepare("CREATE INDEX IF NOT EXISTS voci_rev ON voci (id, rev)"),
  ]);
  pronto = true;
}

function intestazioni(req) {
  const o = req.headers.get("Origin");
  return {
    "Access-Control-Allow-Origin": ORIGINI.includes(o) ? o : ORIGINI[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}
const risposta = (req, corpo, stato = 200) =>
  new Response(JSON.stringify(corpo), { status: stato, headers: { ...intestazioni(req), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: intestazioni(req) });
    if (url.pathname === "/" && req.method === "GET") return risposta(req, { ok: true, servizio: "scuola-scacchi-sinc" });
    if (url.pathname !== "/sinc" || req.method !== "POST") return risposta(req, { errore: "non trovato" }, 404);
    if (!env.DB) return risposta(req, { errore: "database non collegato (binding DB)" }, 500);

    const testo = await req.text();
    if (testo.length > MAX_RICHIESTA) return risposta(req, { errore: "troppi dati in una volta" }, 413);
    let b;
    try { b = JSON.parse(testo); } catch (e) { return risposta(req, { errore: "richiesta non valida" }, 400); }
    if (!b || typeof b.id !== "string" || !ID.test(b.id)) return risposta(req, { errore: "codice non valido" }, 400);

    const db = env.DB, id = b.id, ora = Date.now();
    await prepara(db);

    if (b.elimina === true) {
      await db.batch([db.prepare("DELETE FROM voci WHERE id = ?").bind(id), db.prepare("DELETE FROM conti WHERE id = ?").bind(id)]);
      return risposta(req, { ok: true, rev: 0, voci: [] });
    }

    const dopo = Number.isInteger(b.dopo) && b.dopo >= 0 ? b.dopo : 0;
    const voci = Array.isArray(b.voci) ? b.voci : [];
    if (voci.length > MAX_VOCI) return risposta(req, { errore: "troppe voci in una volta" }, 413);
    const valide = [];
    for (const x of voci) {
      if (!Array.isArray(x) || x.length !== 3) continue;
      const [k, v, t] = x;
      if (typeof k !== "string" || !CHIAVE.test(k)) continue;
      if (v !== null && (typeof v !== "string" || v.length > MAX_VOCE)) continue;
      if (!Number.isFinite(t) || t < 1) continue;
      valide.push([k, v, Math.min(Math.floor(t), ora + 60_000)]);   // niente orologi nel futuro
    }

    if (valide.length) {
      const usato = await db.prepare("SELECT COALESCE(SUM(LENGTH(v)), 0) AS n FROM voci WHERE id = ?").bind(id).first("n");
      const nuovi = valide.reduce((s, [, v]) => s + (v ? v.length : 0), 0);
      if (usato + nuovi > MAX_CONTO) return risposta(req, { errore: "spazio esaurito per questo codice" }, 413);
      /* tutto in una transazione: il contatore sale e le voci prendono il nuovo numero */
      const passi = [
        db.prepare("INSERT INTO conti (id, rev, creato, visto) VALUES (?, 1, ?, ?) ON CONFLICT(id) DO UPDATE SET rev = rev + 1, visto = excluded.visto").bind(id, ora, ora),
      ];
      for (const [k, v, t] of valide) {
        passi.push(db.prepare(
          "INSERT INTO voci (id, k, v, t, rev) VALUES (?1, ?2, ?3, ?4, (SELECT rev FROM conti WHERE id = ?1)) " +
          "ON CONFLICT(id, k) DO UPDATE SET v = excluded.v, t = excluded.t, rev = excluded.rev WHERE excluded.t > voci.t"
        ).bind(id, k, v, t));
      }
      await db.batch(passi);
    } else {
      await db.prepare("UPDATE conti SET visto = ? WHERE id = ?").bind(ora, id).run();
    }

    const [conto, cambiate] = await db.batch([
      db.prepare("SELECT rev FROM conti WHERE id = ?").bind(id),
      /* anche le voci appena mandate: se sul server ce n'era una più recente, il dispositivo la riceve */
      db.prepare("SELECT k, v, t FROM voci WHERE id = ?1 AND (rev > ?2 OR k IN (SELECT value FROM json_each(?3)))").bind(id, dopo, JSON.stringify(valide.map((x) => x[0]))),
    ]);
    const rev = conto.results.length ? conto.results[0].rev : 0;
    return risposta(req, { rev, voci: cambiate.results.map((r) => [r.k, r.v, r.t]) });
  },
};
