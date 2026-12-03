/* Un D1 finto sopra node:sqlite, per provare il Worker in locale senza Cloudflare. */
import { DatabaseSync } from "node:sqlite";

export function creaDb(file = ":memory:") {
  const sq = new DatabaseSync(":memory:");
  const stmt = (sql) => {
    let args = [];
    const o = {
      sql,
      bind: (...a) => { args = a; return o; },
      run: async () => { const r = sq.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; },
      first: async (col) => { const r = sq.prepare(sql).get(...args); return r ? (col ? r[col] : { ...r }) : null; },
      all: async () => ({ results: sq.prepare(sql).all(...args) }),
    };
    return o;
  };
  const DB = { prepare: stmt, batch: async (l) => { const out = []; for (const s of l) out.push(/^\s*SELECT/i.test(s.sql) ? await s.all() : await s.run()); return out; } };
  DB.sq = sq;
  return DB;
}
