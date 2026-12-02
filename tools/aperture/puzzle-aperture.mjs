/* Puzzle sulle aperture, ricavati dalla teoria della Biblioteca (schede.json: linee principali, varianti, trappole)
   e dall'albero delle aperture (eco.json, CC0). Ogni risposta è una mossa delle linee della voce o è verificata con Stockfish.

   Temi (in ordine di studio):
     teoriaMossa      «Mossa di teoria»   la prossima mossa della linea (la prima della Siciliana, la mossa della Najdorf…)
     teoriaLinea      «Gioca la linea»    tutte le mosse di un colore di una variante, l'avversario risponde da solo
     riconosciApertura «Che apertura è?»  quattro nomi, una posizione
     erroreApertura   «Punisci l'errore» l'avversario sbaglia una mossa naturale; trovi la confutazione (Stockfish)
     (pianoApertura, «Il piano giusto», con --piani: provato e lasciato fuori, distrattori troppo artificiali)

   Uso: node tools/aperture/puzzle-aperture.mjs   (serve stockfish: /usr/games/stockfish o SF=percorso)
   Scrive public/dati/allenamento/puzzle/<tema>.json (oggetti, non righe Lichess) e aggiorna puzzle/indice.json */
import { readFileSync, writeFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { pool } from './motore.mjs';
import { it, descriviMossa, tattica, fraseColpo, fraseGuadagno, fraseBilancio, materiale, scacchiera, attaccanti, VALORE } from './descrivi.mjs';

const RADICE = new URL('../../', import.meta.url).pathname;
const { schede } = JSON.parse(readFileSync(RADICE + 'public/dati/aperture/schede.json', 'utf8'));
const eco = JSON.parse(readFileSync(RADICE + 'public/dati/aperture/eco.json', 'utf8')).voci;
const SOLO = process.argv.includes('--senza-errori');
const sf = pool(+process.env.NSF || 4);

const chiave = fen => fen.split(' ').slice(0, 4).join(' ');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const colore = c => (c === 'w' ? 'Bianco' : 'Nero');
const del = c => (c === 'w' ? 'del Bianco' : 'del Nero');
const clamp = (x, a, b) => Math.max(a, Math.min(b, Math.round(x)));
let rnd = 12345; const caso = () => ((rnd = (rnd * 1103515245 + 12345) % 2147483648) / 2147483648);
const mescola = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(caso() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* «1.e4 c5 2.Cf3», a partire dalla semimossa `da` */
function testoLinea(san, da = 0, fino = san.length) {
  let s = '';
  for (let i = da; i < fino; i++) {
    const n = Math.floor(i / 2) + 1;
    if (i % 2 === 0) s += `${s ? ' ' : ''}${n}.${it(san[i])}`;
    else s += i === da ? `${n}...${it(san[i])}` : ` ${it(san[i])}`;
  }
  return s;
}
const numMossa = (i, san) => (i % 2 === 0 ? `${Math.floor(i / 2) + 1}.${it(san)}` : `${Math.floor(i / 2) + 1}...${it(san)}`);

/* gioca una linea in SAN inglese: [{fen, san, uci, c}] (fen = posizione prima della semimossa) + fen finale */
function gioca(m) {
  const g = new Chess(); const out = [];
  for (const s of m.split(' ').filter(Boolean)) {
    const fen = g.fen(), c = g.turn(); const r = g.move(s, { sloppy: true });
    if (!r) return null;
    out.push({ fen, san: r.san, uci: r.from + r.to + (r.promotion || ''), c });
  }
  return { mosse: out, fine: g.fen() };
}
const linkVoce = s => `<a href="#biblioteca/a/ap-${s.id}">Rivedi la voce: ${esc(s.t)}</a>`;

/* ---------- le linee della teoria ---------- */
const CON_IL_NERO = new Set(JSON.parse('[' + /CON_IL_NERO=new Set\(\[([^\]]*)\]/.exec(readFileSync(RADICE + 'src/areas/aperture/index.js', 'utf8'))[1] + ']'));
const perId = Object.fromEntries(schede.map(s => [s.id, s]));
const linee = [];
for (const s of schede) {
  const padre = s.approfondisce ? perId[s.approfondisce] : null;
  linee.push({ id: s.id, s, tipo: 'principale', nome: s.t, m: s.m, d: s.idea, padre: padre ? padre.m : '' });
  s.varianti.forEach((v, i) => linee.push({ id: `${s.id}-v${i}`, s, tipo: 'variante', nome: v.t.includes(s.t.split(' ').pop()) ? v.t : `${s.t}: ${v.t}`, breve: v.t, m: v.m, d: v.d, padre: s.m }));
  s.trappole.forEach((v, i) => linee.push({ id: `${s.id}-t${i}`, s, tipo: 'trappola', nome: v.t, m: v.m, d: v.d, padre: s.m }));
}
for (const l of linee) {
  const g = gioca(l.m);
  if (!g) { console.warn('linea illegale, scartata:', l.id, l.m); l.no = true; continue; }
  l.p = g.mosse; l.fine = g.fine; l.san = g.mosse.map(x => x.san);
}
const valide = linee.filter(l => !l.no);

/* le varianti con nome dell'albero (eco.json), dentro le famiglie delle voci, con nomi tutti in italiano */
const INGLESE0 = /\b(Attack|Variation|Gambit|Defen[cs]e|Trap|Line|System|Opening|Countergambit|English|Austrian|Accelerated|Modern|Classical|Exchange|Main|Advance|Closed|Open|Old|New|Improved|Dream|Knight|Bishop|Queen|King|Rook|Pawn|Deferred|Declined|Accepted|Knights|Two|Three|Four|Double|Semi-Slav|Slav|Reversed|Symmetrical|Wing|Fork|Mainline|Hyperaccelerated|Grand Prix|Black|White|American|Argentinian|Australian|Bulgarian|Catalan|Center|Central|Check|Cheese|Chinese|Development|Deviations|Dutch|Early|Edge|Elbow|Endgame|Extension|Finnish|Flank|Flexible|Forgotten|French|Full|Great|Hedgehog|Hillbilly|Horsefly|Hunt|Hybrid|Icelandic|Immediate|Inner|Italian|Kingside|Lesser|Lion|Long|Monster|Move|Norwegian|Offer|Order|Original|Penguin|Pin|Polish|Portuguese|Positional|Potato|Primitive|Provincial|Push|Queenside|Quiet|Rare|Retreat|Russian|Scandinavian|Scotch|Sharp|Short|Shuffle|Sicilian|Sideline|Slow|Snake|Squirrel|Standard|Storm|Swedish|Swiss|Symmetry|The|Toilet|Traditional|Transfer|Ukrainian|Unpin|Valencian|Western|Whip|Wild|Winter|Wolf|Spike|Big|Brick|Break|Doll|Drill|Drunken|Gibbon|Giraffe|Mongoose|Porcupine|Walrus|Bind|Clamp|Cavalry|Banker|Wuss|Dodo|Mafia|Thunderbunny|Fort|Springs|Counterthrust|Pickler|Castling|Compromised|Delayed|Fishing|Forcing|Formation|Invitation|Refutation|Tumbleweed|Ultra-Delayed|Anti-Fried|Liver|Pole|Fried|Simul|Martian|Alien|Amazon|Apocalypse|Arctic|Cow|Monkey|Rat|Elephant|Vulture|Kangaroo|Wing|Gambit|Pseudo-Scandinavian|Anglo-Dutch|Anglo-Scandinavian|Anglo-Lithuanian|Nimzo-Dutch|Nimzo-American|Franco-Sicilian|Venice|Vienna|Brussels|Frankfurt|Prague|Warsaw|Zurich|Moscow|Anti-Moscow|Belgrade|Stockholm|Wimpy|Potter|Chameleon|Mongoose|Scorpion-Grob|Scorpion-Horus|Nightingale|Kingfisher|Cracow|Godiva|Abbazia)\b|'s\b|\b[KQRBN]x?[a-h][1-8]\b/;
const lineeEco = [];
{
  const fam = schede.filter(s => !s.approfondisce).map(s => s.m.split(' '));
  const pref = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };
  const visti = new Set(valide.map(l => l.fine.split(' ').slice(0, 4).join(' ')));
  for (const v of eco) {
    const m = v[3].split(' ');
    if (m.length > 16 || INGLESE0.test(v[2]) || !fam.some(f => pref(m, f) === f.length)) continue;
    const g = gioca(v[3]); if (!g) continue;
    const k = g.fine.split(' ').slice(0, 4).join(' '); if (visti.has(k)) continue; visti.add(k);
    const san = g.mosse.map(x => x.san);
    /* la voce della Biblioteca più vicina: la linea più lunga che è un prefisso */
    const voce = valide.filter(l => l.tipo !== 'trappola' && pref(l.san, san) === l.san.length).sort((a, b) => b.san.length - a.san.length)[0]
      || valide.filter(l => l.tipo !== 'trappola').sort((a, b) => pref(b.san, san) - pref(a.san, san))[0];
    lineeEco.push({ id: 'eco-' + v[0] + '-' + lineeEco.length, s: voce.s, tipo: 'eco', nome: v[2], m: v[3], p: g.mosse, fine: g.fine, san, d: '' });
  }
}
const prefisso = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };

/* nomi italiani di eco senza parole inglesi rimaste, per dire «questa mossa porta alla …» */
const INGLESE = /\b[KQRBN]x?[a-h][1-8]\b|\b(American|Argentinian|Australian|Bulgarian|Catalan|Center|Central|Check|Cheese|Chinese|Development|Deviations|Dutch|Early|Edge|Elbow|Endgame|Extension|Finnish|Flank|Flexible|Forgotten|French|Full|Great|Hedgehog|Hillbilly|Horsefly|Hunt|Hybrid|Icelandic|Immediate|Inner|Italian|Kingside|Lesser|Lion|Long|Monster|Move|Norwegian|Offer|Order|Original|Penguin|Pin|Polish|Portuguese|Positional|Potato|Primitive|Provincial|Push|Queenside|Quiet|Rare|Retreat|Russian|Scandinavian|Scotch|Sharp|Short|Shuffle|Sicilian|Sideline|Slow|Snake|Squirrel|Standard|Storm|Swedish|Swiss|Symmetry|The|Toilet|Traditional|Transfer|Ukrainian|Unpin|Valencian|Western|Whip|Wild|Winter|Wolf|Spike|Big|Brick|Break|Doll|Drill|Drunken|Gibbon|Giraffe|Mongoose|Porcupine|Walrus|Bind|Clamp|Cavalry|Banker|Wuss|Dodo|Mafia|Thunderbunny|Fort|Springs|Counterthrust|Pickler|Castling|Compromised|Delayed|Fishing|Forcing|Formation|Invitation|Refutation|Tumbleweed|Ultra-Delayed|Anti-Fried|Liver|Pole|Fried|Simul|Martian|Alien|Amazon|Apocalypse|Arctic|Cow|Monkey|Rat|Elephant|Vulture|Kangaroo|Wing|Gambit|Pseudo-Scandinavian|Anglo-Dutch|Anglo-Scandinavian|Anglo-Lithuanian|Nimzo-Dutch|Nimzo-American|Franco-Sicilian|Venice|Vienna|Brussels|Frankfurt|Prague|Warsaw|Zurich|Moscow|Anti-Moscow|Belgrade|Stockholm|Wimpy|Potter|Chameleon|Mongoose|Scorpion-Grob|Scorpion-Horus|Nightingale|Kingfisher|Cracow|Godiva|Abbazia)\b|\b(Knights|Two|Three|Four|Double|Semi-Slav|Slav|Reversed|Symmetrical|Wing|Fork|Black|White|Attack|Variation|Gambit|Defen[cs]e|Trap|Line|System|Opening|Countergambit|English|Austrian|Accelerated|Modern|Classical|Exchange|Main|Advance|Closed|Open|Old|New|Improved|Dream|Knight|Bishop|Queen|King|Rook|Pawn|Deferred|Declined|Accepted)\b|'s\b/;
const nomeEco = new Map();
for (const v of eco) {
  const g = gioca(v[3]); if (!g) continue;
  const n = INGLESE.test(v[2]) ? v[2].split(':')[0] : v[2];
  if (!INGLESE.test(n) && !nomeEco.has(chiave(g.fine))) nomeEco.set(chiave(g.fine), n);
}
/* posizione → nome di una linea della Biblioteca che finisce lì */
const nomeLinea = new Map();
for (const l of valide) if (l.tipo !== 'trappola' && !nomeLinea.has(chiave(l.fine))) nomeLinea.set(chiave(l.fine), l.nome);
const nomeDi = fen => nomeLinea.get(chiave(fen)) || nomeEco.get(chiave(fen)) || null;

/* mosse alternative che portano ad altre aperture con nome: {uci: nome} */
function alternative(fen, giusta, nomeGiusto) {
  const g = new Chess(fen); const out = {};
  for (const m of g.moves({ verbose: true })) {
    const u = m.from + m.to; if (u === giusta.slice(0, 4)) continue;
    g.move(m); const n = nomeDi(g.fen()); g.undo();
    if (n && n !== nomeGiusto) out[u] = n;
  }
  const k = Object.keys(out).slice(0, 10);
  return k.length ? Object.fromEntries(k.map(x => [x, out[x]])) : undefined;
}

const puzzle = [];
const visti = new Set();
const aggiungi = p => { const k = p.tema + '|' + chiave(p.fen) + '|' + p.mosse.join(' ') + (p.scelte ? '|' + p.id : ''); if (visti.has(k)) return false; visti.add(k); puzzle.push(p); return true; };

/* ---------- controllo col motore: la mossa di teoria non deve essere un errore ---------- */
const cacheValuta = new Map();
async function perdita(fen, uci) {
  const k = fen + uci; if (cacheValuta.has(k)) return cacheValuta.get(k);
  const [best] = await sf.analizza(fen, { depth: 13 });
  const g = new Chess(fen); g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  const dopo = await sf.analizza(g.fen(), { depth: 12 });
  const v = g.game_over() ? 0 : best.v - (-(dopo[0]?.v ?? 0));
  cacheValuta.set(k, v); return v;
}

/* semimossa che distingue la linea: la prima dopo il tratto in comune con la linea madre e con le altre linee della stessa voce */
function semimossaDecisiva(l) {
  let k = l.padre ? prefisso(l.san, gioca(l.padre).mosse.map(x => x.san)) : 0;
  if (l.tipo !== 'principale') for (const o of valide) if (o !== l && o.s === l.s && o.tipo !== 'trappola' && o.san.length < l.san.length) k = Math.max(k, prefisso(l.san, o.san));
  return Math.min(k, l.san.length - 1);
}

async function teoria() {
  let scartate = 0;
  for (const l of valide) {
    if (l.tipo === 'trappola') continue;
    const k0 = semimossaDecisiva(l);
    /* 1) mossa per mossa: per la linea principale ogni semimossa dalla decisiva in poi, per le varianti solo la decisiva */
    const dove = l.tipo === 'principale' ? l.p.map((_, i) => i).filter(i => i >= k0) : [k0];
    for (const i of dove) {
      const x = l.p[i];
      if (await perdita(x.fen, x.uci) > 220) { scartate++; console.warn('  mossa dubbia, saltata:', l.id, numMossa(i, x.san)); continue; }
      const prima = i ? `Dopo ${testoLinea(l.san, 0, i)}, qual` : 'Qual';
      const ord = i < 2 ? (x.c === 'w' ? 'la prima mossa del Bianco' : 'la prima mossa del Nero') : `la mossa ${del(x.c)}`;
      const spiega = l.tipo === 'principale' ? (l.s.spiega?.[i] || '') : l.d;
      /* se il nome della variante contiene la mossa («Con ...Dc7») la domanda usa solo il nome dell'apertura */
      const svela = l.nome.includes(it(x.san).replace(/[+#]/g, ''));
      const nomeDom = svela ? `${l.s.t}, una variante` : l.nome;
      aggiungi({
        id: `ap-m-${l.id}-${i}`, tema: 'teoriaMossa', ap: l.s.id, fen: x.fen, mosse: [x.uci], subito: true,
        r: clamp(430 + 42 * i + (l.s.approfondisce ? 120 : 0) + (l.tipo === 'variante' ? 80 : 0), 400, 1900),
        domanda: `<b>${esc(nomeDom)}.</b> ${prima} è ${ord} in questa linea?`,
        titolo: `${numMossa(i, x.san)}: ${esc(l.nome)}`,
        spiegazione: `${esc(spiega)}${spiega ? ' ' : ''}La linea: ${testoLinea(l.san, 0, i + 1)}. ${linkVoce(l.s)}`,
        alt: alternative(x.fen, x.uci, l.nome),
      });
    }
    /* 2) tutta la linea con un colore: chi sceglie l'apertura (o la variante) gioca le sue mosse, l'avversario risponde da solo */
    const lati = new Set([CON_IL_NERO.has(l.s.id) ? 'b' : 'w']); if (l.tipo === 'variante') lati.add(l.p[k0].c);
    for (const c of lati) {
      let da = k0, fino = l.p.length; if (l.p[fino - 1].c !== c) fino--;
      if (fino <= da) continue;
      const conta = () => l.p.slice(da, fino).filter(x => x.c === c).length;
      if (conta() < 2) continue;
      while (conta() > 6) da += 2;
      const subito = l.p[da].c === c;
      aggiungi({
        id: `ap-l-${l.id}-${c}`, tema: 'teoriaLinea', ap: l.s.id, fen: l.p[da].fen, mosse: l.p.slice(da, fino).map(x => x.uci), subito, orient: c,
        r: clamp(700 + 35 * fino + 60 * conta(), 800, 2200),
        domanda: `<b>${esc(l.nome)}.</b> Gioca le ${conta()} mosse ${del(c)} di questa linea${da ? ` (finora ${testoLinea(l.san, 0, da)})` : ''}: l’avversario risponde da solo.`,
        titolo: esc(l.nome),
        spiegazione: `${esc(l.d)} La linea: ${testoLinea(l.san, 0, fino)}. ${linkVoce(l.s)}`,
      });
    }
  }
  /* le varianti dell'albero: la mossa che dà il nome, e (se lunga) tutta la variante */
  for (const l of lineeEco) {
    const i = l.p.length - 1, x = l.p[i];
    const padre = nomeDi(x.fen);
    if (padre === l.nome) continue;
    if (await perdita(x.fen, x.uci) > 220) { scartate++; continue; }
    const svela = l.nome.includes(it(x.san).replace(/[+#]/g, ''));
    const nomeDom = svela ? l.nome.split(':')[0] + ', una variante' : l.nome;
    aggiungi({
      id: `ap-m-${l.id}`, tema: 'teoriaMossa', ap: l.s.id, fen: x.fen, mosse: [x.uci], subito: true,
      r: clamp(520 + 45 * i, 500, 2000),
      domanda: `<b>${esc(nomeDom)}.</b> ${i ? `Dopo ${testoLinea(l.san, 0, i)}, qual` : 'Qual'} è la mossa ${del(x.c)} che dà il nome a questa linea?`,
      titolo: `${numMossa(i, x.san)}: ${esc(l.nome)}`,
      spiegazione: `${descriviMossa(x.fen, x.uci)} La linea: ${testoLinea(l.san)}. ${linkVoce(l.s)}`,
      alt: alternative(x.fen, x.uci, l.nome),
    });
    /* gioca la linea: dal punto in cui lascia la voce della Biblioteca */
    const base = valide.filter(o => o.s === l.s && o.tipo !== 'trappola').reduce((k, o) => Math.max(k, prefisso(o.san, l.san)), 0);
    const c = l.p[Math.min(base, i)].c;
    let da = Math.min(base, i), fino = l.p.length; if (l.p[fino - 1].c !== c) fino--;
    const conta = () => l.p.slice(da, fino).filter(y => y.c === c).length;
    if (fino > da && conta() >= 2) {
      while (conta() > 6) da += 2;
      aggiungi({
        id: `ap-l-${l.id}`, tema: 'teoriaLinea', ap: l.s.id, fen: l.p[da].fen, mosse: l.p.slice(da, fino).map(y => y.uci), subito: l.p[da].c === c, orient: c,
        r: clamp(800 + 35 * fino + 60 * conta(), 900, 2300),
        domanda: `<b>${esc(l.nome)}.</b> Gioca le ${conta()} mosse ${del(c)} di questa linea${da ? ` (finora ${testoLinea(l.san, 0, da)})` : ''}: l’avversario risponde da solo.`,
        titolo: esc(l.nome),
        spiegazione: `La linea: ${testoLinea(l.san, 0, fino)}. ${linkVoce(l.s)}`,
      });
    }
  }
  console.log('teoria:', puzzle.length, 'puzzle,', scartate, 'mosse dubbie saltate');
}

/* ---------- che apertura è? ---------- */
function riconosci() {
  const cand = valide.filter(l => l.tipo !== 'trappola');
  const posDi = l => new Set([...l.p.map(x => chiave(x.fen)), chiave(l.fine)]);
  for (const l of cand) {
    const pos = posDi(l);
    /* escluse: linee che passano per questa posizione (sarebbero giuste anche loro) o per cui questa passa */
    const ok = cand.filter(o => o !== l && o.nome !== l.nome && !pos.has(chiave(o.fine)) && !posDi(o).has(chiave(l.fine)));
    const vicine = ok.filter(o => o.san[0] === l.san[0] && prefisso(o.san, l.san) >= Math.min(2, l.san.length - 1)).sort((a, b) => prefisso(b.san, l.san) - prefisso(a.san, l.san));
    const lontane = ok.filter(o => o.san[0] !== l.san[0] || o.s.cat !== l.s.cat);
    const fai = (dis, liv) => {
      if (dis.length < 3) return;
      const nomi = [l.nome, ...dis.slice(0, 3).map(o => o.nome)];
      const scelte = mescola(nomi);
      aggiungi({
        id: `ap-r-${l.id}-${liv}`, tema: 'riconosciApertura', ap: l.s.id, fen: l.fine, mosse: [], subito: true,
        r: clamp((liv === 'f' ? 560 : 1050) + 28 * l.san.length, 500, 2100),
        domanda: 'Guarda la posizione e scegli il nome dell’apertura.', orient: 'w',
        scelte, giusta: scelte.indexOf(l.nome),
        titolo: esc(l.nome),
        spiegazione: `${testoLinea(l.san)}. ${esc(l.d)} ${linkVoce(l.s)}`,
      });
    };
    const scelteV = [...new Map(vicine.map(o => [o.nome, o])).values()];
    fai(mescola(lontane.filter((o, i, a) => a.findIndex(y => y.nome === o.nome) === i)), 'f');
    if (scelteV.length >= 3) fai(scelteV.slice(0, 6).sort(() => caso() - 0.5), 'd');
  }
  /* varianti dell'albero: distrattori della stessa famiglia (più difficili) */
  const posEco = l => new Set([...l.p.map(x => chiave(x.fen)), chiave(l.fine)]);
  const famDi = n => n.split(':')[0];
  for (const l of lineeEco) {
    if (l.san.length < 4 || l.san.length > 14) continue;
    const pos = posEco(l);
    const cug = lineeEco.filter(o => o !== l && famDi(o.nome) === famDi(l.nome) && o.nome !== l.nome && !pos.has(chiave(o.fine)) && !posEco(o).has(chiave(l.fine)));
    const dis = [...new Map(mescola(cug).map(o => [o.nome, o])).values()].slice(0, 3);
    if (dis.length < 3) continue;
    const scelte = mescola([l.nome, ...dis.map(o => o.nome)]);
    aggiungi({
      id: `ap-r-${l.id}`, tema: 'riconosciApertura', ap: l.s.id, fen: l.fine, mosse: [], subito: true,
      r: clamp(1150 + 35 * l.san.length, 1200, 2200),
      domanda: 'Guarda la posizione e scegli il nome della variante.', orient: 'w',
      scelte, giusta: scelte.indexOf(l.nome), titolo: esc(l.nome),
      spiegazione: `${testoLinea(l.san)}. ${linkVoce(l.s)}`,
    });
  }
  console.log('riconosci:', puzzle.filter(p => p.tema === 'riconosciApertura').length);
}

/* ---------- il piano giusto ---------- */
/* Un piano «sbagliato» deve nominare una spinta di pedone impossibile per quel colore nella posizione:
   il pedone di quella colonna non c'è più o ha già superato la casa. Così la risposta giusta resta una sola. */
function spinteImpossibili(frase, fen, c) {
  const b = scacchiera(fen);
  const tok = [...frase.matchAll(/(^|[\s(,]+)((?:\.\.\.)?)([a-h])([1-8])(?![a-h0-9-])/g)]
    .filter(m => { const prima = frase.slice(0, m.index + m[1].length).trim().split(/\s+/).pop() || ''; return m[2] || /^(giocare|spingere|spinta|spinte|con|poi|e|preparare|prepararsi|rottura|cercare|subito|anche|,|\(|)$/i.test(prima.replace(/[,(]$/, '')) && !/^(in|su|verso)$/i.test(prima); })
    .map(m => m[3] + m[4]);
  const imp = [];
  for (const t of tok) {
    const f = t[0], r = +t[1];
    if (b[t] && b[t].c === c && b[t].t === 'p') continue; // già lì: compatibile
    const pedoni = Object.keys(b).filter(s => s[0] === f && b[s].t === 'p' && b[s].c === c).map(s => +s[1]);
    const raggiungibile = pedoni.some(x => (c === 'w' ? x < r : x > r));
    if (!raggiungibile) imp.push(t);
  }
  return { imp, tutte: tok.length > 0 && imp.length === tok.length };
}
function piani() {
  for (const s of schede) {
    const l = valide.find(x => x.id === s.id); if (!l) continue;
    for (const c of ['w', 'b']) {
      const miei = (c === 'w' ? s.bianco : s.nero) || [];
      const giusta = miei.find(f => spinteImpossibili(f, l.fine, c).imp.length === 0 && /[a-h][1-8]/.test(f)) || miei[0];
      if (!giusta || spinteImpossibili(giusta, l.fine, c).imp.length) continue;
      const altri = schede.filter(o => o.id !== s.id && o.id !== s.approfondisce && o.approfondisce !== s.id && o.m.split(' ')[0] !== s.m.split(' ')[0])
        .flatMap(o => ((c === 'w' ? o.bianco : o.nero) || []).map(f => ({ f, o })))
        .filter(x => spinteImpossibili(x.f, l.fine, c).tutte && x.f.length < 140);
      const dis = mescola(altri).filter((x, i, a) => a.findIndex(y => y.o.id === x.o.id) === i).slice(0, 3);
      if (dis.length < 3) continue;
      const scelte = mescola([giusta, ...dis.map(x => x.f)]);
      const perche = 'Le altre risposte vengono da aperture diverse: ' + dis.map(x => `${esc(x.o.t)} (qui ${spinteImpossibili(x.f, l.fine, c).imp[0]} non si può più giocare)`).join(', ') + '.';
      aggiungi({
        id: `ap-p-${s.id}-${c}`, tema: 'pianoApertura', ap: s.id, fen: l.fine, mosse: [], subito: true,
        r: clamp(1100 + 20 * l.san.length, 1000, 1900),
        domanda: `<b>${esc(s.t)}</b>, dopo ${testoLinea(l.san)}. Giochi con il ${colore(c)}: quale piano fa per te?`,
        scelte, giusta: scelte.indexOf(giusta), orient: c,
        titolo: `Il piano ${del(c)}`,
        spiegazione: `${esc(giusta)} ${perche} ${linkVoce(s)}`,
      });
    }
  }
  console.log('piani:', puzzle.filter(p => p.tema === 'pianoApertura').length);
}

/* ---------- punisci l'errore ---------- */
/* quanto una mossa «sembra» naturale: catture golose, sviluppo, scacchi, spinte al centro */
function naturale(fen, m, ply) {
  const b = scacchiera(fen); const lui = m.color === 'w' ? 'b' : 'w';
  let p = 0;
  if (m.captured) p += 3;
  if ('nb'.includes(m.piece) && m.from[1] === (m.color === 'w' ? '1' : '8')) p += 2;
  if (m.flags.includes('k') || m.flags.includes('q')) p += 2;
  if (m.san.includes('+')) p += 1;
  if (m.piece === 'p' && 'cdef'.includes(m.from[0])) p += 1;
  const g = new Chess(fen); g.move(m); const d = scacchiera(g.fen());
  if (!m.captured && m.piece !== 'p') {
    const att = attaccanti(d, m.to, lui);
    if (att.some(s => d[s].t === 'p')) p -= 3;
    else if (att.length && !attaccanti(d, m.to, m.color).length) p -= 1;
  }
  if (m.piece === 'q' && ply < 8 && !m.captured) p -= 1;
  if (m.piece === 'k' && !m.flags.includes('k') && !m.flags.includes('q')) p -= 3;
  if (m.piece === 'r') p -= 1;
  if (m.piece === 'p' && 'abgh'.includes(m.from[0]) && !m.captured) p -= 1;
  return p;
}

const unica = (l) => l[0] && l[0].v >= 250 && (!l[1] || (l[1].v <= l[0].v - 200 && l[1].v < 250) || (l[0].mate != null && l[0].mate > 0 && (l[1].mate == null || l[1].mate <= 0)));

async function soluzione(fenDopoErrore) {
  const mosse = []; let fen = fenDopoErrore; let pv = null;
  for (let n = 0; n < 4; n++) {
    const l = await sf.analizza(fen, { depth: 15, multipv: 2 });
    if (!unica(l)) break;
    if (n === 0) pv = l[0].pv;
    const g = new Chess(fen); const m = g.move({ from: l[0].uci.slice(0, 2), to: l[0].uci.slice(2, 4), promotion: l[0].uci[4] });
    mosse.push(l[0].uci);
    if (g.game_over()) break;
    const forzante = m.captured || g.in_check() || l[0].mate != null;
    if (!forzante) break;
    const [r] = await sf.analizza(g.fen(), { depth: 14 });
    if (!r) break;
    /* continua solo se la mossa dopo è ancora unica */
    const g2 = new Chess(g.fen()); g2.move({ from: r.uci.slice(0, 2), to: r.uci.slice(2, 4), promotion: r.uci[4] });
    const l2 = await sf.analizza(g2.fen(), { depth: 15, multipv: 2 });
    if (!unica(l2) || g2.game_over()) break;
    mosse.push(r.uci); fen = g2.fen();
  }
  return mosse.length ? { mosse, pv } : null;
}

async function errori() {
  /* posizioni: tutte quelle della teoria (voci + albero eco delle stesse famiglie) entro la 14ª semimossa */
  const famiglie = schede.filter(s => !s.approfondisce).map(s => s.m.split(' '));
  const pos = new Map(); // chiave → {fen, ply, linea (la più profonda della Biblioteca), san}
  const teoriche = new Map(); // chiave → set di mosse uci giocate dalla teoria in quella posizione
  const segna = (fen, uci) => { const k = chiave(fen); if (!teoriche.has(k)) teoriche.set(k, new Set()); teoriche.get(k).add(uci.slice(0, 4)); };
  const deLinea = san => valide.filter(l => l.tipo !== 'trappola' && prefisso(l.san, san) === l.san.length).sort((a, b) => b.san.length - a.san.length)[0]
    || valide.filter(l => l.tipo !== 'trappola').sort((a, b) => prefisso(b.san, san) - prefisso(a.san, san))[0];
  const tutte = [...valide.filter(l => l.tipo !== 'trappola').map(l => l.m), ...eco.map(v => v[3]).filter(m => famiglie.some(f => prefisso(m.split(' '), f) === f.length))];
  for (const m of tutte) {
    const g = gioca(m); if (!g) continue;
    const san = g.mosse.map(x => x.san);
    g.mosse.forEach((x, i) => {
      segna(x.fen, x.uci);
      if (i < 3 || i > 18) return;
      const k = chiave(x.fen);
      if (!pos.has(k)) pos.set(k, { fen: x.fen, ply: i, san: san.slice(0, i) });
    });
  }
  /* le trappole della Biblioteca: lì l'errore è voluto */
  const trappole = valide.filter(l => l.tipo === 'trappola');
  const elenco = [...pos.values()];
  console.log('errori: posizioni da esaminare', elenco.length);
  const trovati = [];
  let fatte = 0;
  await Promise.all(elenco.map(async P => {
    /* prima le mosse che «sembrano» naturali (senza motore), poi il motore solo su quelle */
    const g = new Chess(P.fen); const vm = Object.fromEntries(g.moves({ verbose: true }).map(m => [m.from + m.to + (m.promotion || ''), m]));
    const teo = teoriche.get(chiave(P.fen)) || new Set();
    const nat = Object.entries(vm).filter(([u]) => !teo.has(u.slice(0, 4))).map(([u, m]) => ({ u, n: naturale(P.fen, m, P.ply) })).filter(x => x.n >= 2);
    if (++fatte % 300 === 0) console.log('  ', fatte, '/', elenco.length, 'candidati', trovati.length);
    if (!nat.length) return;
    const [top] = await sf.analizza(P.fen, { depth: 11 });
    if (!top || Math.abs(top.v) > 250) return; // posizione già sbilanciata: non è più «teoria»
    const l = await sf.analizza(P.fen, { depth: 10, multipv: nat.length, searchmoves: nat.map(x => x.u) });
    const best = top.v;
    const cand = l.filter(x => x.v <= best - 300 && x.v <= -200 && vm[x.uci])
      .map(x => ({ x, n: nat.find(y => y.u === x.uci)?.n ?? 0 })).sort((a, b) => b.n - a.n).slice(0, 2);
    for (const c of cand) trovati.push({ P, uci: c.x.uci, nat: c.n, m: vm[c.x.uci] });
  }));
  /* le trappole: ogni semimossa che il motore giudica un errore grave */
  for (const t of trappole) {
    for (let i = 2; i < t.p.length; i++) {
      const x = t.p[i];
      const per = await perdita(x.fen, x.uci);
      if (per >= 250) { trovati.unshift({ P: { fen: x.fen, ply: i, san: t.san.slice(0, i) }, uci: x.uci, nat: 9, m: new Chess(x.fen).moves({ verbose: true }).find(m => m.from + m.to === x.uci.slice(0, 4)), trappola: t }); break; }
    }
  }
  console.log('errori: candidati', trovati.length);
  /* verifica profonda e soluzione unica */
  const buoni = [];
  fatte = 0;
  await Promise.all(trovati.map(async T => {
    const g = new Chess(T.P.fen);
    const [best] = await sf.analizza(T.P.fen, { depth: 14 });
    g.move({ from: T.uci.slice(0, 2), to: T.uci.slice(2, 4), promotion: T.uci[4] });
    const sol = await soluzione(g.fen());
    if (++fatte % 100 === 0) console.log('  verificati', fatte, '/', trovati.length, 'buoni', buoni.length);
    if (!sol) return;
    const [dopo] = await sf.analizza(g.fen(), { depth: 14 });
    if (best.v - (-dopo.v) < 280) return;
    buoni.push({ ...T, sol, dopoV: dopo.v, fenDopo: g.fen() });
  }));
  /* scelta: le trappole famose, poi per ogni voce i più naturali, senza ripetere la stessa posizione */
  buoni.sort((a, b) => (b.trappola ? 1 : 0) - (a.trappola ? 1 : 0) || b.nat - a.nat || a.P.ply - b.P.ply);
  const perVoce = {}; const usate = new Set(), perPos = {}; let n = 0;
  for (const B of buoni) {
    const kp = chiave(B.P.fen), k = kp + B.uci; if (usate.has(k) || (perPos[kp] || 0) >= 2) continue;
    /* la Donna messa dove la si prende subito non è un errore «naturale»: la si lascia fuori */
    if (B.m.piece === 'q' && B.sol.mosse[0].slice(2, 4) === B.m.to && !B.trappola) continue;
    const linea = B.trappola || deLinea(B.P.san);
    const s = linea.s;
    if ((perVoce[s.id] = (perVoce[s.id] || 0) + 1) > 120) continue;
    usate.add(k); perPos[kp] = (perPos[kp] || 0) + 1;
    const io = B.m.color === 'w' ? 'b' : 'w';
    const t1 = tattica(B.fenDopo, B.sol.mosse[0]);
    const colpo = fraseColpo(t1);
    /* guadagno lungo la variante del motore (fino a 8 semimosse, finendo dopo la risposta avversaria) */
    const mat0 = materiale(B.P.fen); const d0 = mat0[io] - mat0[B.m.color];
    const gpv = new Chess(B.fenDopo); let d1 = d0, matto = t1?.matto;
    /* che cosa si prende davvero: catture di chi risolve contro catture avversarie (compreso l'errore) */
    const presi = [], persi = B.m.captured ? [B.m.captured] : []; let conti = { presi: [], persi: [...persi] };
    const pv = B.sol.pv.slice(0, 8);
    for (let i = 0; i < pv.length; i++) {
      const r = gpv.move({ from: pv[i].slice(0, 2), to: pv[i].slice(2, 4), promotion: pv[i][4] }); if (!r) break;
      if (gpv.in_checkmate()) { matto = true; break; }
      if (r.captured) (i % 2 === 0 ? presi : persi).push(r.captured);
      if (i % 2 === 1) { const mm = materiale(gpv.fen()); d1 = mm[io] - mm[B.m.color]; conti = { presi: [...presi], persi: [...persi] }; }
    }
    const esito = matto || B.dopoV <= -90000 ? 'e il matto arriva presto' : 'e ' + fraseBilancio(conti.presi, conti.persi, d1 - d0);
    const errSan = numMossa(B.P.ply, B.m.san);
    const solSan = new Chess(B.fenDopo).move({ from: B.sol.mosse[0].slice(0, 2), to: B.sol.mosse[0].slice(2, 4), promotion: B.sol.mosse[0][4] }).san;
    const sol1 = numMossa(B.P.ply + 1, solSan);
    const lunga = B.sol.mosse.length > 1;
    const r = clamp(650 + 30 * B.P.ply + (lunga ? 220 * Math.ceil(B.sol.mosse.length / 2) : 0) + (t1?.presa ? 0 : 200) + (t1?.presaIndifesa ? -150 : 0) + (t1?.scacco ? -50 : 0), 500, 2300);
    const tit = B.trappola ? esc(B.trappola.nome) : `Un errore: ${esc(linea.nome)}`;
    const contesto = B.trappola ? `${esc(B.trappola.d)} ` : '';
    const spiegazione = `${contesto}${errSan}? sembra una mossa normale, ma dopo ${sol1}! il ${colore(io)} ${colpo ? colpo + ' ' : ''}${esito}.${lunga ? ` La soluzione completa: ${testoSol(B.fenDopo, B.sol.mosse, B.P.ply + 1)}.` : ''} ${linkVoce(s)}`;
    aggiungi({
      id: `ap-e-${s.id}-${hash(B.P.fen + B.uci)}`, tema: 'erroreApertura', ap: s.id, fen: B.P.fen, mosse: [B.uci, ...B.sol.mosse], r,
      domanda: `<b>${esc(linea.nome)}</b>, dopo ${testoLinea(B.P.san)}. Il ${colore(B.m.color)} risponde ${errSan}: punisci l’errore.`,
      titolo: tit, spiegazione,
    });
    n++;
  }
  console.log('errori scelti:', n);
}
function testoSol(fen, mosse, ply) {
  const g = new Chess(fen); const s = [];
  mosse.forEach((u, i) => { const r = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); s.push(i === 0 || (ply + i) % 2 === 0 ? numMossa(ply + i, r.san) : it(r.san)); });
  return s.join(' ');
}
function hash(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); }

await teoria();
riconosci();
if (process.argv.includes('--piani')) piani(); // prova scartata: le risposte sbagliate si riconoscevano solo da una spinta impossibile
if (!SOLO) await errori();
sf.chiudi();
const ordine = ['teoriaMossa', 'teoriaLinea', 'riconosciApertura', 'erroreApertura', 'pianoApertura'];
puzzle.sort((a, b) => ordine.indexOf(a.tema) - ordine.indexOf(b.tema) || a.r - b.r);
for (const p of puzzle) for (const k of Object.keys(p)) if (p[k] === undefined) delete p[k];
/* un file per tema accanto ai puzzle Lichess (stesso caricamento, stessa cache offline), e il conteggio nell'indice */
const DIR = RADICE + 'public/dati/allenamento/puzzle/';
const indice = JSON.parse(readFileSync(DIR + 'indice.json', 'utf8'));
for (const t of ordine) {
  const v = puzzle.filter(p => p.tema === t);
  writeFileSync(DIR + t + '.json', JSON.stringify(v));
  if (v.length) indice[t] = v.length; else delete indice[t];
}
writeFileSync(DIR + 'indice.json', JSON.stringify(indice));
const conta = {}; for (const p of puzzle) conta[p.tema] = (conta[p.tema] || 0) + 1;
console.log('totale', puzzle.length, conta);
