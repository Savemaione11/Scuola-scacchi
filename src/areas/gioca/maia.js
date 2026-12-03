// Maia (rete neurale "umana" di lc0) eseguita in JavaScript puro, senza librerie né server.
// Legge direttamente il file dei pesi originale (.pb.gz, ~1,2 MB).
// Rete: 6 blocchi residui da 64 canali con Squeeze-Excitation, testa di policy convoluzionale.
import { Chess } from 'chess.js';

// ---- lettura protobuf minimale ----
function varint(b, i) { let r = 0, s = 0, c; do { c = b[i++]; r += (c & 127) * 2 ** s; s += 7; } while (c & 128); return [r, i]; }
function campi(b) {
  const out = []; let i = 0;
  while (i < b.length) {
    let k; [k, i] = varint(b, i); const f = k >> 3, t = k & 7; let v;
    if (t === 0) [v, i] = varint(b, i);
    else if (t === 2) { let l; [l, i] = varint(b, i); v = b.subarray(i, i + l); i += l; }
    else if (t === 5) { v = b.subarray(i, i + 4); i += 4; }
    else if (t === 1) { v = b.subarray(i, i + 8); i += 8; }
    else throw new Error('protobuf non valido');
    out.push([f, t, v]);
  }
  return out;
}
const get = (cs, f) => (cs.find((c) => c[0] === f) || [])[2];
const getAll = (cs, f) => cs.filter((c) => c[0] === f).map((c) => c[2]);
const f32 = (b) => new DataView(b.buffer, b.byteOffset, 4).getFloat32(0, true);

// Layer { min=1, max=2, params=3 (uint16 lineari) } -> Float32Array
function layer(b) {
  if (!b) return null;
  const cs = campi(b); const mn = f32(get(cs, 1)), mx = f32(get(cs, 2)); const p = get(cs, 3);
  const n = p.length >> 1, o = new Float32Array(n), dv = new DataView(p.buffer, p.byteOffset, p.length);
  for (let i = 0; i < n; i++) o[i] = mn + (mx - mn) * (dv.getUint16(i * 2, true) / 65535);
  return o;
}
// ConvBlock { weights=1, biases=2, bn_means=3, bn_stddivs=4, bn_gammas=5, bn_betas=6 }
function convBlock(b, cin, cout, k) {
  const cs = campi(b);
  const w = layer(get(cs, 1)), bias = layer(get(cs, 2));
  const mean = layer(get(cs, 3)), var_ = layer(get(cs, 4)), gam = layer(get(cs, 5)), bet = layer(get(cs, 6));
  const bw = new Float32Array(w), bb = new Float32Array(cout);
  for (let o = 0; o < cout; o++) {
    let sc = 1, sh = bias ? bias[o] : 0;
    if (mean) {
      sc = 1 / Math.sqrt(var_[o] + 1e-5);
      if (gam) sc *= gam[o];
      sh = (sh - mean[o]) * (mean ? 1 / Math.sqrt(var_[o] + 1e-5) * (gam ? gam[o] : 1) : 1) + (bet ? bet[o] : 0);
    }
    for (let j = 0; j < cin * k * k; j++) bw[o * cin * k * k + j] = w[o * cin * k * k + j] * sc;
    bb[o] = sh;
  }
  return { w: bw, b: bb, cin, cout, k };
}

// conv 3x3 (o 1x1) su 8x8, padding 1. x: [cin][64]
function conv(x, L, relu, skip) {
  const { w, b, cin, cout, k } = L; const y = new Float32Array(cout * 64);
  const r = k >> 1;
  for (let o = 0; o < cout; o++) {
    const base = o * 64;
    for (let s = 0; s < 64; s++) y[base + s] = b[o];
    for (let c = 0; c < cin; c++) {
      const xc = c * 64;
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        const wt = w[((o * cin + c) * k + (dy + r)) * k + (dx + r)];
        if (wt === 0) continue;
        for (let yy = 0; yy < 8; yy++) {
          const sy = yy + dy; if (sy < 0 || sy > 7) continue;
          for (let xx = 0; xx < 8; xx++) {
            const sx = xx + dx; if (sx < 0 || sx > 7) continue;
            y[base + yy * 8 + xx] += wt * x[xc + sy * 8 + sx];
          }
        }
      }
    }
  }
  if (skip) for (let i = 0; i < y.length; i++) y[i] += skip[i];
  if (relu) for (let i = 0; i < y.length; i++) if (y[i] < 0) y[i] = 0;
  return y;
}

export async function caricaPesi(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('pesi Maia non trovati');
  let dati = new Uint8Array(await r.arrayBuffer());
  if (dati[0] === 0x1f && dati[1] === 0x8b) {      // file .gz (il server non lo ha già decompresso)
    const ds = new Response(new Blob([dati]).stream().pipeThrough(new DecompressionStream('gzip')));
    dati = new Uint8Array(await ds.arrayBuffer());
  }
  const net = campi(dati);
  const W = campi(get(net, 10));
  const C = 64;
  const m = {
    input: convBlock(get(W, 1), 112, C, 3),
    res: getAll(W, 2).map((rb) => {
      const cs = campi(rb); const se = get(cs, 3) ? campi(get(cs, 3)) : null;
      return {
        c1: convBlock(get(cs, 1), C, C, 3), c2: convBlock(get(cs, 2), C, C, 3),
        se: se && { w1: layer(get(se, 1)), b1: layer(get(se, 2)), w2: layer(get(se, 3)), b2: layer(get(se, 4)) },
      };
    }),
    pol1: convBlock(get(W, 11), C, C, 3),
    pol: convBlock(get(W, 3), C, 80, 3),
  };
  return m;
}

function se(x, S) {
  const C = 64, h = S.b1.length;
  const pool = new Float32Array(C);
  for (let c = 0; c < C; c++) { let t = 0; for (let s = 0; s < 64; s++) t += x[c * 64 + s]; pool[c] = t / 64; }
  const a = new Float32Array(h);
  for (let j = 0; j < h; j++) { let t = S.b1[j]; for (let c = 0; c < C; c++) t += S.w1[j * C + c] * pool[c]; a[j] = Math.max(0, t); }
  const o = new Float32Array(2 * C);
  for (let j = 0; j < 2 * C; j++) { let t = S.b2[j]; for (let q = 0; q < h; q++) t += S.w2[j * h + q] * a[q]; o[j] = t; }
  return o;
}

export function propaga(m, planes) {
  let x = conv(planes, m.input, true);
  for (const r of m.res) {
    const t = conv(x, r.c1, true);
    let y = conv(t, r.c2, false);
    if (r.se) {
      const o = se(y, r.se);
      for (let c = 0; c < 64; c++) {
        const g = 1 / (1 + Math.exp(-o[c])), bt = o[c + 64];
        for (let s = 0; s < 64; s++) { const i = c * 64 + s; y[i] = g * y[i] + bt + x[i]; if (y[i] < 0) y[i] = 0; }
      }
    } else for (let i = 0; i < y.length; i++) { y[i] += x[i]; if (y[i] < 0) y[i] = 0; }
    x = y;
  }
  const p1 = conv(x, m.pol1, true);
  return conv(p1, m.pol, false);   // [80][64]
}

// ---- codifica della posizione ----
const TIPI = ['p', 'n', 'b', 'r', 'q', 'k'];
export function codifica(chess, cronologia = null) {
  // cronologia: FEN precedenti (dal più recente) di una partita vera: le posizioni mancanti restano vuote,
  // come nell'addestramento. Senza cronologia (posizione da FEN) si ripete la posizione corrente.
  const nero = chess.turn() === 'b';
  const planes = new Float32Array(112 * 64);
  const pos = [chess.fen(), ...(cronologia || [])].slice(0, 8);
  if (!cronologia) while (pos.length < 8) pos.push(pos[pos.length - 1]);
  pos.forEach((fen, h) => {
    const g = new Chess(fen);
    const b = g.board();
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const p = b[r][f]; if (!p) continue;
      // r=0 è la traversa 8. Per il bianco rank-from-bottom = 7-r; per il nero si specchia.
      const rr = nero ? r : 7 - r;
      const ours = p.color === (nero ? 'b' : 'w');
      const idx = (ours ? 0 : 6) + TIPI.indexOf(p.type);
      planes[(h * 13 + idx) * 64 + rr * 8 + f] = 1;
    }
  });
  const c = chess.fen().split(' ')[2];
  const us = nero ? 'kq' : 'KQ', them = nero ? 'KQ' : 'kq';
  const set = (pl, v) => { if (v) planes.fill(1, pl * 64, pl * 64 + 64); };
  set(104, c.includes(us[1])); set(105, c.includes(us[0])); set(106, c.includes(them[1])); set(107, c.includes(them[0]));
  set(108, nero);
  planes.fill(parseInt(chess.fen().split(' ')[4], 10) / 99, 109 * 64, 110 * 64);
  set(111, true);
  return planes;
}

// ---- mappa (canale, casa) -> mossa ----
const DIR = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]]; // (dfile, drank): N NE E SE S SW W NW
const KN = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
export function mossaDaCanale(ch, casa) {
  const rank = casa >> 3, file = casa & 7; let df, dr, promo = null;
  if (ch < 56) { const d = Math.floor(ch / 7), n = (ch % 7) + 1; df = DIR[d][0] * n; dr = DIR[d][1] * n; }
  else if (ch < 64) { [df, dr] = KN[ch - 56]; }
  else if (ch < 73) { const q = ch - 64; promo = 'nbr'[Math.floor(q / 3)]; df = (q % 3) - 1; dr = 1; }
  else return null;
  const tf = file + df, tr = rank + dr;
  if (tf < 0 || tf > 7 || tr < 0 || tr > 7) return null;
  return { from: [file, rank], to: [tf, tr], promo };
}

const sq = (f, r) => 'abcdefgh'[f] + (r + 1);
// Probabilità Maia per le mosse legali: restituisce [{uci, p}] ordinate.
export function probabilita(m, chess, cronologia = null) {
  const nero = chess.turn() === 'b';
  const out = propaga(m, codifica(chess, cronologia));
  const legali = chess.moves({ verbose: true });
  const punt = [];
  const mappa = new Map();
  for (let ch = 0; ch < 73; ch++) for (let s = 0; s < 64; s++) {
    const mv = mossaDaCanale(ch, s); if (!mv) continue;
    let [ff, fr] = mv.from, [tf, tr] = mv.to;
    if (nero) { fr = 7 - fr; tr = 7 - tr; }
    let uci = sq(ff, fr) + sq(tf, tr);
    if (mv.promo) uci += mv.promo;
    mappa.set(uci, out[ch * 64 + s]);
  }
  for (const l of legali) {
    let uci = l.from + l.to + (l.promotion || '');
    if (l.promotion === 'q') uci = l.from + l.to;   // promozione a donna: nessun suffisso
    // arrocco: la rete lo codifica come «Re che va sulla casa della Torre» (e1h1, e1a1), non e1g1/e1c1.
    // Prima si leggeva e1g1, una mossa che la rete non vede mai: Maia non arroccava quasi mai.
    if (l.flags.includes('k')) uci = l.from + 'h' + l.from[1];
    else if (l.flags.includes('q')) uci = l.from + 'a' + l.from[1];
    let v = mappa.get(uci);
    if (v === undefined && l.promotion === 'q') v = mappa.get(l.from + l.to);
    punt.push({ uci: l.from + l.to + (l.promotion || ''), san: l.san, logit: v ?? -20 });
  }
  const mx = Math.max(...punt.map((x) => x.logit));
  let z = 0; punt.forEach((x) => { x.p = Math.exp(x.logit - mx); z += x.p; });
  punt.forEach((x) => { x.p /= z; });
  return punt.sort((a, b) => b.p - a.p);
}
