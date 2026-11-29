/* Il Worker sul tuo computer: node server/locale.mjs  (porta 8787, database in memoria).
   Poi, nella console del browser: localStorage["sinc.server"]="http://localhost:8787" e ricarica. */
import http from "node:http";
import worker from "./sinc-worker.js";
import { creaDb } from "./d1-finto.mjs";

const env = { DB: creaDb() };
http.createServer(async (rq, rs) => {
  const corpo = await new Promise((ok) => { const c = []; rq.on("data", (d) => c.push(d)); rq.on("end", () => ok(Buffer.concat(c))); });
  const r = await worker.fetch(new Request(`http://localhost:8787${rq.url}`, { method: rq.method, headers: rq.headers, body: ["GET", "HEAD", "OPTIONS"].includes(rq.method) ? undefined : corpo }), env);
  rs.writeHead(r.status, Object.fromEntries(r.headers)); rs.end(Buffer.from(await r.arrayBuffer()));
}).listen(8787, () => console.log("Worker locale su http://localhost:8787"));
