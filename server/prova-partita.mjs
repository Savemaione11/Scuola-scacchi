/* Prova locale del server delle partite online, senza Cloudflare: un finto D1 sopra node:sqlite.
   Uso: node server/prova-partita.mjs */
import { creaDb } from "./d1-finto.mjs";
import assert from "node:assert/strict";
import worker from "./sinc-worker.js";

const env = { DB: creaDb() };
const sq = env.DB.sq;
const tok = () => [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, "0")).join("");
const chiama = async (corpo) => {
  const r = await worker.fetch(new Request("https://x/partita", { method: "POST", headers: { Origin: "http://localhost:5173" }, body: JSON.stringify(corpo) }), env);
  return { stato: r.status, ...(await r.json()) };
};

const A = tok(), B = tok(), C = tok();
let p = await chiama({ az: "crea", tok: A, nome: "Saverio", minuti: 5, inc: 2, colore: "w" });
assert.equal(p.tu, "w"); assert.equal(p.completa, false);
const id = p.id;
// finché manca l'avversario non si muove
p = await chiama({ az: "muovi", id, tok: A, n: 0, uci: "e2e4" });
assert.equal(p.rifiutata, true);
// l'anteprima del link non assegna nessun posto
p = await chiama({ az: "stato", id });
assert.equal(p.tu, null); assert.equal(p.completa, false);
p = await chiama({ az: "entra", id, tok: B, nome: "Amico" });
assert.equal(p.tu, "b"); assert.equal(p.completa, true); assert.equal(p.nomi.b, "Amico");
// un terzo non entra
p = await chiama({ az: "entra", id, tok: C, nome: "Intruso" });
assert.equal(p.tu, null);
// turno e doppioni
p = await chiama({ az: "muovi", id, tok: B, n: 0, uci: "e7e5" }); assert.equal(p.rifiutata, true);
p = await chiama({ az: "muovi", id, tok: A, n: 0, uci: "e2e4" }); assert.deepEqual(p.mosse, ["e2e4"]);
p = await chiama({ az: "muovi", id, tok: A, n: 0, uci: "d2d4" }); assert.equal(p.rifiutata, true);
p = await chiama({ az: "muovi", id, tok: B, n: 1, uci: "e7e5" }); assert.equal(p.orologio, true); assert.equal(p.turno, "w");
// riconnessione: stesso token = stesso posto
p = await chiama({ az: "entra", id, tok: A, nome: "Saverio" }); assert.equal(p.tu, "w"); assert.equal(p.mosse.length, 2);
// «uguale» se non è cambiato niente
const rev = p.rev;
p = await chiama({ az: "stato", id, tok: B, rev }); assert.equal(p.uguale, true);
// patta: offerta, rifiuto, nuova offerta, accordo
p = await chiama({ az: "patta", id, tok: A, mossa: "offri" }); assert.equal(p.patta, "w");
p = await chiama({ az: "patta", id, tok: B, mossa: "rifiuta" }); assert.equal(p.patta, null);
p = await chiama({ az: "patta", id, tok: B, mossa: "offri" }); assert.equal(p.patta, "b");
p = await chiama({ az: "muovi", id, tok: A, n: 2, uci: "g1f3" }); assert.equal(p.patta, null);   // muovere = rifiutare
p = await chiama({ az: "patta", id, tok: A, mossa: "offri" });
p = await chiama({ az: "patta", id, tok: B, mossa: "accetta" }); assert.equal(p.ris, "1/2-1/2"); assert.equal(p.motivo, "accordo");
p = await chiama({ az: "muovi", id, tok: B, n: 3, uci: "b8c6" }); assert.equal(p.rifiutata, true);

// matto dichiarato da chi muove, abbandono, annullamento
let q = await chiama({ az: "crea", tok: A, minuti: 0, colore: "b" }); assert.equal(q.tu, "b");
await chiama({ az: "entra", id: q.id, tok: B, nome: "x" });
await chiama({ az: "muovi", id: q.id, tok: B, n: 0, uci: "f2f3" });
await chiama({ az: "muovi", id: q.id, tok: A, n: 1, uci: "e7e5" });
q = await chiama({ az: "abbandona", id: q.id, tok: A }); assert.equal(q.ris, "1-0"); assert.equal(q.motivo, "abbandono");
q = await chiama({ az: "crea", tok: A, minuti: 0, colore: "w" });
await chiama({ az: "entra", id: q.id, tok: B });
q = await chiama({ az: "abbandona", id: q.id, tok: B }); assert.equal(q.ris, "*"); assert.equal(q.motivo, "annullata");
q = await chiama({ az: "crea", tok: A, minuti: 0, colore: "w" });
await chiama({ az: "entra", id: q.id, tok: B });
const mm = ["f2f3", "e7e5", "g2g4", "d8h4"];
let n = 0, ultimo;
for (const u of mm) { ultimo = await chiama({ az: "muovi", id: q.id, tok: n % 2 ? B : A, n, uci: u, fine: n === 3 ? { motivo: "matto" } : undefined }); n++; }
assert.equal(ultimo.ris, "0-1"); assert.equal(ultimo.motivo, "matto");

// orologio: il server toglie il tempo trascorso e fa cadere la bandierina
q = await chiama({ az: "crea", tok: A, minuti: 1, inc: 0, colore: "w" });
await chiama({ az: "entra", id: q.id, tok: B });
await chiama({ az: "muovi", id: q.id, tok: A, n: 0, uci: "e2e4" });
await chiama({ az: "muovi", id: q.id, tok: B, n: 1, uci: "e7e5" });
sq.prepare("UPDATE partite SET ts = ts - 61000 WHERE id = ?").run(q.id);   // passano 61 s
q = await chiama({ az: "stato", id: q.id, tok: B }); assert.equal(q.ris, "0-1"); assert.equal(q.motivo, "tempo");

// partita che parte da una posizione con il Nero al tratto
q = await chiama({ az: "crea", tok: A, minuti: 0, colore: "w", fen: "8/8/8/4k3/8/8/8/3QK3 b - - 0 1" });
assert.equal(q.turno, "b");
// id sbagliato / assente
p = await chiama({ az: "stato", id: "zzzzzzzz" }); assert.equal(p.stato, 404);
p = await chiama({ az: "stato", id: "no" }); assert.equal(p.stato, 400);
console.log("Partite online: tutte le prove superate.");
