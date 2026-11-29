/* Un D1 finto sopra node:sqlite, per provare il Worker in locale senza Cloudflare. */
import { DatabaseSync } from "node:sqlite";

export function creaDb(file = ":memory:") {
  const sq = new DatabaseSync(":memory:");
  const stmt = (sql) => {
    let args = [];
    const o = {
      bind: (...a) => { args = a; return o; },
      run: async () => { const r = sq.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; },
      first: async (col) => { const r = sq.prepare(sql).get(...args); return r ? (col ? r[col] : { ...r }) : null; },
      all: async () => ({ results: sq.prepare(sql).all(...args) }),
    };
    return o;
  };
  const DB = { prepare: stmt, batch: async (l) => { for (const s of l) await s.run(); } };
  DB.sq = sq;
  return DB;
}
