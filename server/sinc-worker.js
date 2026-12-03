/* Salvataggio automatico dei progressi della Scuola di scacchi.
   Un Cloudflare Worker con un database D1 (piano gratuito). Nessun account utente:
   ogni gruppo di dispositivi ha un codice segreto; qui arriva solo la sua impronta SHA-256.

   Ogni voce è una chiave dell'archivio dell'app con il suo valore e l'ora dell'ultima modifica:
   vince la modifica più recente. «rev» è un contatore per sapere cosa è cambiato da una visita all'altra.

   Richiesta: POST /sinc  { id, dopo, voci: [[chiave, valore|null, ora], ...] }
   Risposta:  { rev, voci: [[chiave, valore|null, ora], ...] }  (le voci cambiate dopo «dopo»)
   Eliminazione: POST /sinc { id, elimina: true }

   Partite online con link (stesso Worker, stesso database): POST /partita { az, ... }, vedi più sotto.

   Su Cloudflare si incolla server/sinc-worker-da-incollare.js: è questo file con dentro chess.js
   (lo prepara «npm run worker»). */
import { Chess } from "chess.js";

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

/* Freno contro chi tempesta il server di richieste (il piano gratuito ne concede 100.000 al giorno a tutti insieme).
   Conta in memoria, per indirizzo e per minuto: niente scritture nel database. Una partita online ne fa ~40 al minuto
   per giocatore, quindi il limite resta lontano dall'uso normale anche con più persone dalla stessa rete di casa. */
const MAX_AL_MINUTO = 300;
const conti = new Map();
function troppe(req) {
  const ip = req.headers.get("CF-Connecting-IP") || "";
  if (!ip) return false;
  const min = Math.floor(Date.now() / 60_000);
  if (conti.size > 5000) for (const [k, v] of conti) if (v.min !== min) conti.delete(k);
  const c = conti.get(ip);
  if (!c || c.min !== min) { conti.set(ip, { min, n: 1 }); return false; }
  return ++c.n > MAX_AL_MINUTO;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: intestazioni(req) });
    if (troppe(req)) return risposta(req, { errore: "troppe richieste, riprova tra un minuto" }, 429);
    if (url.pathname === "/" && req.method === "GET") return risposta(req, { ok: true, servizio: "scuola-scacchi-sinc" });
    if (url.pathname === "/partita" && req.method === "POST") return partita(req, env);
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
    const valide = [], scartate = [];
    for (const x of voci) {
      if (!Array.isArray(x) || (x.length !== 3 && x.length !== 4)) continue;
      const [k, v, t, base] = x;
      if (typeof k !== "string" || !CHIAVE.test(k)) continue;
      if (v !== null && (typeof v !== "string" || v.length > MAX_VOCE)) { scartate.push(k); continue; }   // troppo grande: lo si dice al dispositivo
      if (!Number.isFinite(t) || t < 1) continue;
      // base = ora della versione del server da cui il dispositivo è partito: se nel frattempo è cambiata, non si sovrascrive
      valide.push([k, v, Math.min(Math.floor(t), ora + 60_000), Number.isInteger(base) && base >= 0 ? base : null]);   // niente orologi nel futuro
    }

    if (valide.length) {
      const usato = await db.prepare("SELECT COALESCE(SUM(LENGTH(v)), 0) AS n FROM voci WHERE id = ?").bind(id).first("n");
      const nuovi = valide.reduce((s, [, v]) => s + (v ? v.length : 0), 0);
      if (usato + nuovi > MAX_CONTO) return risposta(req, { errore: "spazio esaurito per questo codice" }, 413);
      /* tutto in una transazione: il contatore sale e le voci prendono il nuovo numero */
      const passi = [
        db.prepare("INSERT INTO conti (id, rev, creato, visto) VALUES (?, 1, ?, ?) ON CONFLICT(id) DO UPDATE SET rev = rev + 1, visto = excluded.visto").bind(id, ora, ora),
      ];
      for (const [k, v, t, base] of valide) {
        passi.push(db.prepare(
          "INSERT INTO voci (id, k, v, t, rev) VALUES (?1, ?2, ?3, ?4, (SELECT rev FROM conti WHERE id = ?1)) " +
          "ON CONFLICT(id, k) DO UPDATE SET v = excluded.v, t = excluded.t, rev = excluded.rev " +
          "WHERE (?5 IS NULL AND excluded.t > voci.t) OR (?5 IS NOT NULL AND voci.t = ?5 AND excluded.t <> voci.t)"
        ).bind(id, k, v, t, base));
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
    return risposta(req, { rev, voci: cambiate.results.map((r) => [r.k, r.v, r.t]), ...(scartate.length ? { scartate } : {}) });
  },
};

/* ======================================================================================
   Partite online con link. Nessun account: chi crea la partita genera un codice segreto
   (token) nel proprio browser; chi apre il link ne genera un altro. Il server riconosce
   ciascuno dal token, quindi ricaricare la pagina o chiudere il browser non fa perdere
   il posto. Le mosse arrivano con un controllo periodico (polling): niente Durable Objects,
   tutto nel piano gratuito. L'orologio lo tiene il server (l'ora è la sua, non quella dei
   dispositivi): ogni mossa scala il tempo trascorso, la bandierina cade quando arriva zero.

   POST /partita  { az: "crea"|"entra"|"stato"|"muovi"|"abbandona"|"patta", id?, tok, ... }
   Risposta: lo stato della partita (mai i token degli altri).
   ====================================================================================== */
const ALFABETO = "abcdefghjkmnpqrstuvwxyz23456789";
const TOK = /^[0-9a-f]{32}$/;
const ID_PARTITA = /^[a-z0-9]{8}$/;
const UCI = /^[a-h][1-8][a-h][1-8][qrbn]?$/;
const FEN = /^[1-8prnbqkPRNBQK\/]{15,71} [wb] [KQkq-]{1,4} [a-h1-8-]{1,2} \d{1,3} \d{1,4}$/;
const MAX_PLY = 800;
const SCADENZA_GIORNI = 14;
const PRESENZA_MS = 25_000;       // «connesso» se il suo browser ha chiamato negli ultimi 25 s
const AGGIORNA_PRESENZA_MS = 10_000;
/* Le regole le controlla il server con chess.js: una mossa illegale si rifiuta e la fine (matto, stallo,
   materiale, 50 mosse) la decide lui. La triplice ripetizione si verifica rigiocando la partita, solo quando
   il browser la segnala (per non consumare tempo di calcolo a ogni mossa). */
function fenGiocabile(fen) {
  const g = new Chess();
  if (!g.validate_fen(fen).valid || !g.load(fen)) return false;
  const pezzi = fen.split(" ")[0], righe = pezzi.split("/");
  if (/[pP]/.test(righe[0] + righe[7])) return false;
  return (pezzi.match(/K/g) || []).length === 1 && (pezzi.match(/k/g) || []).length === 1 && !g.game_over();
}
function partitaDa(r, mosse) {
  const g = new Chess(r.fen || undefined);
  for (const u of mosse) if (!g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" })) return null;
  return g;
}

let prontoPartite = false;
async function preparaPartite(db) {
  if (prontoPartite) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS partite (id TEXT PRIMARY KEY, creata INTEGER NOT NULL, agg INTEGER NOT NULL, " +
      "tok_w TEXT, tok_b TEXT, nome_w TEXT, nome_b TEXT, visto_w INTEGER NOT NULL DEFAULT 0, visto_b INTEGER NOT NULL DEFAULT 0, " +
      "minuti INTEGER NOT NULL DEFAULT 0, inc INTEGER NOT NULL DEFAULT 0, fen TEXT, mosse TEXT NOT NULL DEFAULT '', " +
      "ms_w INTEGER NOT NULL DEFAULT 0, ms_b INTEGER NOT NULL DEFAULT 0, ts INTEGER NOT NULL DEFAULT 0, " +
      "patta TEXT, ris TEXT, motivo TEXT, rev INTEGER NOT NULL DEFAULT 1)"),
    db.prepare("CREATE INDEX IF NOT EXISTS partite_agg ON partite (agg)"),
  ]);
  // colonna aggiunta dopo: decimi di secondo spesi per ogni semimossa (misurati dall'orologio del server).
  // Sui database creati prima l'ALTER la aggiunge; se c'è già dà errore e va bene così.
  try { await db.prepare("ALTER TABLE partite ADD COLUMN tempi TEXT NOT NULL DEFAULT ''").run(); } catch (e) { /* già presente */ }
  // posizione dopo l'ultima mossa (FEN): il server controlla ogni mossa da qui senza rigiocare tutta la partita
  try { await db.prepare("ALTER TABLE partite ADD COLUMN pos TEXT").run(); } catch (e) { /* già presente */ }
  prontoPartite = true;
}

const nomePulito = (n, predefinito) => {
  const t = typeof n === "string" ? n.replace(/[\u0000-\u001f<>&"']/g, "").trim().slice(0, 20) : "";
  return t || predefinito;
};
const listaMosse = (r) => (r.mosse ? r.mosse.split(" ") : []);
const listaTempi = (r) => (r.tempi ? r.tempi.split(" ").map(Number) : []);
const turnoIniziale = (r) => (r.fen ? r.fen.split(" ")[1] : "w");
function chiMuove(r, n = listaMosse(r).length) {
  const t = turnoIniziale(r);
  return n % 2 === 0 ? t : t === "w" ? "b" : "w";
}
const completa = (r) => !!(r.tok_w && r.tok_b);
const altro = (c) => (c === "w" ? "b" : "w");
const ruoloDi = (r, tok) => (tok && r.tok_w === tok ? "w" : tok && r.tok_b === tok ? "b" : null);

/* Stato mandato ai browser. «ora» è l'ora del server: il browser calcola lo scarto per far
   scorrere l'orologio con l'ora giusta. L'orologio gira solo dopo la seconda mossa (la prima
   di ciascuno), come nelle partite contro il computer. */
function vista(r, tu, ora) {
  const mosse = listaMosse(r);
  return {
    id: r.id, rev: r.rev, ora, tu,
    nomi: { w: r.nome_w || null, b: r.nome_b || null },
    presenti: { w: ora - r.visto_w < PRESENZA_MS, b: ora - r.visto_b < PRESENZA_MS },
    minuti: r.minuti, inc: r.inc, fen: r.fen || null, mosse,
    ms: { w: r.ms_w, b: r.ms_b }, ts: r.ts,
    // secondi spesi per semimossa (uno per mossa, stesso ordine): servono a «Il tuo tempo» nella revisione
    tempi: listaTempi(r).map((d) => (d >= 0 ? d / 10 : null)),
    orologio: !!r.minuti && completa(r) && !r.ris && mosse.length >= 2,
    turno: chiMuove(r, mosse.length),
    patta: r.patta || null, ris: r.ris || null, motivo: r.motivo || null,
    completa: completa(r),
  };
}

/* Se a chi muove è finito il tempo, la partita è finita. Restituisce true se ha cambiato qualcosa. */
function controllaTempo(r, ora) {
  if (!r.minuti || r.ris || !completa(r)) return false;
  const mosse = listaMosse(r);
  if (mosse.length < 2) return false;
  const c = chiMuove(r, mosse.length);
  if (r["ms_" + c] - (ora - r.ts) > 0) return false;
  r["ms_" + c] = 0; r.ris = c === "w" ? "0-1" : "1-0"; r.motivo = "tempo"; r.patta = null; r.rev++; r.agg = ora;
  return true;
}

async function salva(db, r) {
  await db.prepare(
    "UPDATE partite SET agg=?, tok_w=?, tok_b=?, nome_w=?, nome_b=?, visto_w=?, visto_b=?, mosse=?, tempi=?, pos=?, ms_w=?, ms_b=?, ts=?, patta=?, ris=?, motivo=?, rev=? WHERE id=?"
  ).bind(r.agg, r.tok_w, r.tok_b, r.nome_w, r.nome_b, r.visto_w, r.visto_b, r.mosse, r.tempi || "", r.pos || null, r.ms_w, r.ms_b, r.ts, r.patta, r.ris, r.motivo, r.rev, r.id).run();
}

async function partita(req, env) {
  if (!env.DB) return risposta(req, { errore: "database non collegato (binding DB)" }, 500);
  const testo = await req.text();
  if (testo.length > 4000) return risposta(req, { errore: "richiesta troppo grande" }, 413);
  let b;
  try { b = JSON.parse(testo); } catch (e) { return risposta(req, { errore: "richiesta non valida" }, 400); }
  if (!b || typeof b.az !== "string") return risposta(req, { errore: "richiesta non valida" }, 400);
  const db = env.DB, ora = Date.now();
  await preparaPartite(db);
  const tok = typeof b.tok === "string" && TOK.test(b.tok) ? b.tok : null;

  if (b.az === "crea") {
    if (!tok) return risposta(req, { errore: "codice non valido" }, 400);
    const minuti = Number.isInteger(b.minuti) && b.minuti >= 0 && b.minuti <= 180 ? b.minuti : 0;
    const inc = Number.isInteger(b.inc) && b.inc >= 0 && b.inc <= 60 ? b.inc : 0;
    const fen = typeof b.fen === "string" && FEN.test(b.fen) && fenGiocabile(b.fen) ? b.fen : null;
    const colore = b.colore === "b" ? "b" : b.colore === "w" ? "w" : crypto.getRandomValues(new Uint8Array(1))[0] < 128 ? "w" : "b";
    await db.prepare("DELETE FROM partite WHERE agg < ?").bind(ora - SCADENZA_GIORNI * 86_400_000).run();
    for (let i = 0; i < 5; i++) {
      const a = crypto.getRandomValues(new Uint8Array(8));
      const id = Array.from(a, (x) => ALFABETO[x % ALFABETO.length]).join("");
      const ms = minuti * 60_000;
      const esito = await db.prepare(
        "INSERT OR IGNORE INTO partite (id, creata, agg, tok_w, tok_b, nome_w, nome_b, visto_w, visto_b, minuti, inc, fen, ms_w, ms_b) VALUES (?1,?2,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?12)"
      ).bind(id, ora, colore === "w" ? tok : null, colore === "b" ? tok : null,
        colore === "w" ? nomePulito(b.nome, "Amico") : null, colore === "b" ? nomePulito(b.nome, "Amico") : null,
        colore === "w" ? ora : 0, colore === "b" ? ora : 0, minuti, inc, fen, ms).run();
      if (esito.meta?.changes === 1) {
        const r = await db.prepare("SELECT * FROM partite WHERE id = ?").bind(id).first();
        return risposta(req, vista(r, colore, ora));
      }
    }
    return risposta(req, { errore: "non riesco a creare la partita, riprova" }, 500);
  }

  if (typeof b.id !== "string" || !ID_PARTITA.test(b.id)) return risposta(req, { errore: "partita non valida" }, 400);
  const r = await db.prepare("SELECT * FROM partite WHERE id = ?").bind(b.id).first();
  if (!r) return risposta(req, { errore: "Questa partita non esiste più (o il link è sbagliato).", assente: true }, 404);
  let tu = ruoloDi(r, tok);
  let cambiato = false;

  if (b.az === "entra") {
    if (!tok) return risposta(req, { errore: "codice non valido" }, 400);
    if (!tu && !completa(r)) {
      tu = r.tok_w ? "b" : "w";
      r["tok_" + tu] = tok; r["nome_" + tu] = nomePulito(b.nome, "Amico");
      r.visto_w = tu === "w" ? ora : r.visto_w; r.visto_b = tu === "b" ? ora : r.visto_b;
      r.ts = ora; r.rev++; r.agg = ora; cambiato = true;   // da qui parte la partita
    } else if (tu && typeof b.nome === "string" && nomePulito(b.nome, "") && nomePulito(b.nome, "") !== r["nome_" + tu]) {
      r["nome_" + tu] = nomePulito(b.nome, ""); r.rev++; cambiato = true;
    }
  } else if (b.az === "stato") {
    // niente da cambiare: solo presenza e controllo del tempo
  } else if (b.az === "muovi") {
    if (!tu) return risposta(req, { errore: "non sei in questa partita" }, 403);
    const mosse = listaMosse(r);
    if (controllaTempo(r, ora)) { await salva(db, r); return risposta(req, vista(r, tu, ora)); }
    if (r.ris || !completa(r) || mosse.length >= MAX_PLY) return risposta(req, { ...vista(r, tu, ora), rifiutata: true });
    // «n» = quante mosse aveva la partita secondo chi muove: evita doppioni e mosse fuori turno
    if (b.n !== mosse.length || chiMuove(r, mosse.length) !== tu || typeof b.uci !== "string" || !UCI.test(b.uci)) return risposta(req, { ...vista(r, tu, ora), rifiutata: true });
    // la mossa deve essere legale nella posizione attuale
    const g = r.pos ? new Chess(r.pos) : partitaDa(r, mosse);
    const fatta = g && g.move({ from: b.uci.slice(0, 2), to: b.uci.slice(2, 4), promotion: b.uci[4] || "q" });
    if (!fatta || (fatta.promotion && b.uci.length === 4) || (!fatta.promotion && b.uci.length === 5)) return risposta(req, { ...vista(r, tu, ora), rifiutata: true });
    r.pos = g.fen();
    if (r.minuti && mosse.length >= 2) r["ms_" + tu] -= ora - r.ts;
    // tempo speso: dall'ultima mossa (o dall'inizio della partita) a questa, con l'ora del server
    const tempi = listaTempi(r);
    while (tempi.length < mosse.length) tempi.push(-1);   // mosse giocate prima della colonna «tempi»: tempo sconosciuto
    tempi.length = mosse.length;
    tempi.push(Math.max(0, Math.round((ora - (r.ts || ora)) / 100)));
    mosse.push(b.uci); r.mosse = mosse.join(" "); r.tempi = tempi.join(" ");
    if (r.minuti && mosse.length > 2) r["ms_" + tu] += r.inc * 1000;
    if (r.minuti && r["ms_" + tu] <= 0) { r["ms_" + tu] = 0; r.ris = tu === "w" ? "0-1" : "1-0"; r.motivo = "tempo"; }
    else {
      let motivo = g.in_checkmate() ? "matto" : g.in_stalemate() ? "stallo" : g.insufficient_material() ? "materiale" : null;
      if (!motivo && b.fine?.motivo === "ripetizione") { const tutta = partitaDa(r, mosse); if (tutta && tutta.in_threefold_repetition()) motivo = "ripetizione"; }
      if (!motivo && Number(r.pos.split(" ")[4]) >= 100) motivo = "cinquanta";
      if (motivo) { r.motivo = motivo; r.ris = motivo === "matto" ? (tu === "w" ? "1-0" : "0-1") : "1/2-1/2"; }
    }
    r.ts = ora; r.patta = null; r.rev++; r.agg = ora; cambiato = true;
  } else if (b.az === "abbandona") {
    if (!tu) return risposta(req, { errore: "non sei in questa partita" }, 403);
    if (!r.ris) {
      if (listaMosse(r).length < 2) { r.ris = "*"; r.motivo = "annullata"; }          // nessuno ha ancora mosso: si annulla
      else { r.ris = tu === "w" ? "0-1" : "1-0"; r.motivo = "abbandono"; }
      r.patta = null; r.rev++; r.agg = ora; cambiato = true;
    }
  } else if (b.az === "patta") {
    if (!tu) return risposta(req, { errore: "non sei in questa partita" }, 403);
    if (!r.ris && completa(r) && listaMosse(r).length >= 2) {
      if (b.mossa === "offri" && r.patta !== tu) {
        if (r.patta === altro(tu)) { r.ris = "1/2-1/2"; r.motivo = "accordo"; r.patta = null; } else r.patta = tu;
        r.rev++; r.agg = ora; cambiato = true;
      } else if (b.mossa === "accetta" && r.patta === altro(tu)) {
        r.ris = "1/2-1/2"; r.motivo = "accordo"; r.patta = null; r.rev++; r.agg = ora; cambiato = true;
      } else if ((b.mossa === "rifiuta" && r.patta === altro(tu)) || (b.mossa === "ritira" && r.patta === tu)) {
        r.patta = null; r.rev++; r.agg = ora; cambiato = true;
      }
    }
  } else return risposta(req, { errore: "azione sconosciuta" }, 400);

  if (b.az !== "muovi" && controllaTempo(r, ora)) cambiato = true;
  // la presenza si scrive al massimo ogni 10 s: il piano gratuito di D1 limita le scritture
  if (tu && ora - r["visto_" + tu] > AGGIORNA_PRESENZA_MS) { r["visto_" + tu] = ora; cambiato = true; }
  if (cambiato) await salva(db, r);
  const v = vista(r, tu, ora);
  if (b.az === "stato" && Number.isInteger(b.rev) && b.rev === r.rev) return risposta(req, { uguale: true, rev: r.rev, ora, tu, presenti: v.presenti, turno: v.turno });
  return risposta(req, v);
}
