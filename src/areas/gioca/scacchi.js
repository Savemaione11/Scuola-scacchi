// Utilità di geometria sulla scacchiera, indipendenti da chess.js (che non espone gli attaccanti).
export const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
export const NOME = { p: 'pedone', n: 'Cavallo', b: 'Alfiere', r: 'Torre', q: 'Donna', k: 'Re' };
export const NOME_ART = { p: 'il pedone', n: 'il Cavallo', b: "l'Alfiere", r: 'la Torre', q: 'la Donna', k: 'il Re' };

const FILES = 'abcdefgh';
export const casa = (f, r) => FILES[f] + (r + 1);          // f 0..7, r 0..7 (0 = traversa 1)
export const coord = (sq) => [FILES.indexOf(sq[0]), +sq[1] - 1];

// Fotografia: mappa casa -> {type,color}
export function foto(g) {
  const m = new Map(); const b = g.board();
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) if (b[r][f]) m.set(casa(f, 7 - r), b[r][f]);
  return m;
}

const D_DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const D_ORTO = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const SALTI = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
const RE = [...D_DIAG, ...D_ORTO];
const inside = (f, r) => f >= 0 && f < 8 && r >= 0 && r < 8;

// Case attaccate (difese comprese) da un pezzo in sq.
export function attacca(F, sq) {
  const p = F.get(sq); if (!p) return [];
  const [f, r] = coord(sq); const out = [];
  if (p.type === 'p') {
    const dr = p.color === 'w' ? 1 : -1;
    for (const df of [-1, 1]) if (inside(f + df, r + dr)) out.push(casa(f + df, r + dr));
  } else if (p.type === 'n' || p.type === 'k') {
    for (const [df, dr] of (p.type === 'n' ? SALTI : RE)) if (inside(f + df, r + dr)) out.push(casa(f + df, r + dr));
  } else {
    const dirs = p.type === 'b' ? D_DIAG : p.type === 'r' ? D_ORTO : RE;
    for (const [df, dr] of dirs) {
      let x = f + df, y = r + dr;
      while (inside(x, y)) { const s = casa(x, y); out.push(s); if (F.has(s)) break; x += df; y += dr; }
    }
  }
  return out;
}

// Pezzi del colore `col` che attaccano la casa sq.
export function attaccanti(F, sq, col) {
  const res = [];
  for (const [s, p] of F) if (p.color === col && attacca(F, s).includes(sq)) res.push(s);
  return res;
}

export const trovaRe = (F, col) => { for (const [s, p] of F) if (p.type === 'k' && p.color === col) return s; return null; };

// Pezzi (non pedoni inclusi se opz.) in presa: attaccati e non difesi, oppure attaccati da un pezzo di minor valore.
export function inPresa(F, col) {
  const altro = col === 'w' ? 'b' : 'w'; const out = [];
  for (const [s, p] of F) {
    if (p.color !== col || p.type === 'k') continue;
    const att = attaccanti(F, s, altro); if (!att.length) continue;
    const dif = attaccanti(F, s, col);
    const minAtt = Math.min(...att.map((a) => VAL[F.get(a).type] || 99));
    if (!dif.length) out.push({ casa: s, tipo: p.type, motivo: 'indifeso', da: att });
    else if (minAtt < VAL[p.type]) out.push({ casa: s, tipo: p.type, motivo: 'minore', da: att });
  }
  return out;
}

// Inchiodature assolute: pezzi di `col` che non possono muoversi perché davanti al proprio Re.
export function inchiodati(F, col) {
  const re = trovaRe(F, col); if (!re) return [];
  const altro = col === 'w' ? 'b' : 'w'; const [rf, rr] = coord(re); const out = [];
  for (const dirs of [[D_ORTO, 'rq'], [D_DIAG, 'bq']]) {
    for (const [df, dr] of dirs[0]) {
      let x = rf + df, y = rr + dr, mio = null;
      while (inside(x, y)) {
        const s = casa(x, y), p = F.get(s);
        if (p) {
          if (!mio) { if (p.color === col) mio = s; else break; }
          else { if (p.color === altro && dirs[1].includes(p.type)) out.push({ casa: mio, da: s, tipo: F.get(mio).type }); break; }
        }
        x += df; y += dr;
      }
    }
  }
  return out;
}

export function materiale(F) {
  const m = { w: 0, b: 0 };
  for (const p of F.values()) m[p.color] += VAL[p.type];
  return m;
}
export const numeroPezzi = (F) => F.size;
