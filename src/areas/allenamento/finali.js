/* Finali teorici: si gioca la posizione contro la difesa perfetta della tablebase (API gratuita di Lichess, con cache).
   Ogni mossa viene giudicata: se cambia il risultato teorico (da vinta a patta, da patta a persa) lo si dice subito
   e si può riprovare. Senza rete giudica Stockfish nel browser (stima, non verità assoluta). */
import { Chess } from 'chess.js';
import { Board } from '../../core/board.js';
import { it } from '../../core/notation.js';
import { menu } from '../../core/menu.js';
import { nomeLivello, pips } from '../../core/livelli.js';
import { pezzoUrl } from '../../core/pezzi.js';
import { interrogaTablebase, invertiTb, Motore } from '../gioca/api.js';
import { ripassa, inScadenza } from './fsrs.js';
import { archivio } from './archivio.js';
import { FINALI, GRUPPI, TIENI, trova } from './finali-dati.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PAUSA = 450;
/* ordine dei risultati dal punto di vista di chi muove */
const ORD = { loss: 0, 'maybe-loss': 0, 'blessed-loss': 1, draw: 2, 'cursed-win': 2, 'maybe-win': 3, win: 4 };
const PAROLA = { win: 'vinta', 'maybe-win': 'vinta', 'cursed-win': 'patta (la vittoria richiederebbe più di 50 mosse)', draw: 'patta', 'blessed-loss': 'patta (si salva per la regola delle 50 mosse)', loss: 'persa', 'maybe-loss': 'persa' };

/* ---------- archivio: { id: { carta, volte, perfetto } } ---------- */
const leggi = () => archivio.get('finali', {});
const salva = v => archivio.set('finali', v);
function stato(id) {
  const s = leggi()[id];
  if (!s) return { t: 'nuovo', testo: '' };
  if (s.carta && inScadenza(s.carta)) return { t: 'ripasso', testo: 'Da ripassare' };
  return { t: 'fatto', testo: s.perfetto ? 'Fatto senza errori' : 'Fatto' };
}
/** Prossimo finale consigliato: prima i ripassi scaduti, poi il primo non fatto (per livello). */
function consigliato() {
  const ord = [...FINALI].sort((a, b) => a.livello - b.livello);
  return ord.find(f => stato(f.id).t === 'ripasso') || ord.find(f => stato(f.id).t === 'nuovo') || null;
}
/** Per la pagina principale dell'Allenamento: quanti finali sono da ripassare. */
export const finaliDaRipassare = () => FINALI.filter(f => stato(f.id).t === 'ripasso').length;

/* ---------- scacchiera in miniatura (solo disegno) ---------- */
function mini(fen, orient) {
  const g = new Chess(fen); let h = '';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const rank = orient === 'w' ? 8 - r : r + 1, file = orient === 'w' ? c : 7 - c;
    const sq = 'abcdefgh'[file] + rank, p = g.get(sq), scura = (file + rank) % 2 === 1;
    h += `<i class="${scura ? 'd' : 'l'}"${p ? ` style="background-image:url(&quot;${pezzoUrl(p.color, p.type)}&quot;)"` : ''}></i>`;
  }
  return `<span class="fn-mini" aria-hidden="true">${h}</span>`;
}

/* ---------- elenco ---------- */
export function elencoFinali(el) {
  const cons = consigliato();
  const card = f => {
    const s = stato(f.id), lato = f.fen.split(' ')[1];
    return `<a class="fn-card ${s.t}" href="#allenamento/finali/${f.id}">${mini(f.fen, lato)}
      <span class="fn-tx"><small>${pips(f.livello)} ${esc(nomeLivello(f.livello))}</small><b>${esc(f.titolo)}</b>
      <span>${esc(f.compito)} col ${lato === 'w' ? 'Bianco' : 'Nero'}</span>${s.testo ? `<em>${esc(s.testo)}</em>` : ''}</span></a>`;
  };
  el.innerHTML = `<section class="al-wrap">
    <p><a class="back" href="#allenamento">&larr; Allenamento</a></p>
    <div class="al-hero"><div><div class="eyebrow">Allenamento</div><h1>Finali teorici</h1>
      <p class="lead">Le posizioni da sapere a memoria, giocate contro una difesa perfetta. Se una mossa butta via il risultato, te lo dico subito.</p></div></div>
    <div class="al-actions">${cons ? `<a class="btn pri" href="#allenamento/finali/${cons.id}">${stato(cons.id).t === 'ripasso' ? 'Ripassa' : 'Comincia'}: ${esc(cons.titolo)}</a>` : '<span class="al-note">Li hai fatti tutti: tornano qui quando è il momento di ripassarli.</span>'}</div>
    <details class="info"><summary>Come funziona</summary><div>
      <p>Giochi tu contro la <b>tablebase</b>: un archivio che conosce il risultato esatto di ogni posizione con pochi pezzi e difende sempre nel modo migliore.</p>
      <p>Dopo ogni tua mossa ti dico se il risultato è cambiato. Se hai trasformato una vittoria in patta, puoi annullare e riprovare. Con «Suggerimento» ti indico prima il pezzo, poi la mossa.</p>
      <p>Per vincere bisogna arrivare al traguardo indicato (il matto, la promozione o la cattura); per pareggiare basta difendersi bene per ${TIENI} mosse. Ogni finale torna da ripassare dopo qualche giorno, poi sempre più di rado.</p>
      <p>Serve la connessione: senza rete giudica Stockfish, che nei finali può sbagliare.</p></div></details>
    ${GRUPPI.map(g => { const v = FINALI.filter(f => f.gruppo === g); return v.length ? `<div class="fn-gr"><h2>${esc(g)}</h2><div class="fn-list">${v.map(card).join('')}</div></div>` : ''; }).join('')}
  </section>`;
}

/* ---------- giudice: tablebase con ripiego sul motore ---------- */
function creaGiudice() {
  let motore = null; const memo = new Map();
  async function motoreValuta(fen) {
    if (memo.has(fen)) return memo.get(fen);
    if (!motore) motore = new Motore();
    const r = await motore.analizza(fen, { depth: 16 });
    const l = r.linee[0] || {};
    const cat = l.matto != null ? (l.matto > 0 ? 'win' : 'loss') : (l.cp ?? 0) >= 250 ? 'win' : (l.cp ?? 0) <= -250 ? 'loss' : 'draw';
    const out = { cat, dtm: l.matto != null ? Math.abs(l.matto) : null, migliore: r.migliore, mosse: null, fonte: 'motore' };
    memo.set(fen, out); return out;
  }
  return {
    /* { cat (per chi muove), dtm, migliore (uci), mosse: [{uci, cat per chi muove ora}] | null, fonte } */
    async valuta(fen) {
      const tb = await interrogaTablebase(fen);
      if (tb && tb.cat) {
        const mosse = tb.mosse.map(m => ({ uci: m.uci, cat: invertiTb(m.cat) }));
        return { cat: tb.cat, dtm: tb.dtm != null ? Math.abs(tb.dtm) : null, migliore: mosse[0]?.uci || null, mosse, fonte: 'tablebase' };
      }
      return motoreValuta(fen);
    },
    chiudi() { motore?.chiudi(); motore = null; },
  };
}

/* ---------- partita su un finale ---------- */
export function giocaFinale(el, id) {
  const f = trova(id);
  if (!f) { location.hash = '#allenamento/finali'; return () => {}; }
  const io = f.fen.split(' ')[1];
  const giudice = creaGiudice();
  let vivo = true, timer = null;
  const prossimo = (() => { const i = FINALI.indexOf(f); return FINALI[i + 1] || null; })();

  el.innerHTML = `<section class="fn-gioco">
    <div class="lhead"><a class="back" href="#allenamento/finali">&larr; Finali</a><h1>${esc(f.titolo)}</h1></div>
    <div class="lesson"><div><div class="boardbox" data-b></div>
      <div class="underboard"><span class="turn" data-turno></span><span data-conta></span></div></div>
      <div class="sidecol"><div class="panel">
        <span class="kind">${esc(f.compito)} col ${io === 'w' ? 'Bianco' : 'Nero'}</span>
        <h2 data-titolo>${esc(f.breve)}</h2>
        <p class="fn-stato" data-stato aria-live="polite">Controllo la posizione…</p>
        <div data-fb aria-live="polite"></div>
        <div class="moves" data-mv hidden></div>
        <div class="actions"><button class="btn" data-hint>Suggerimento</button><button class="btn" data-ric>Ricomincia</button>
          ${menu('Altro', `<button type="button" data-undo>Annulla l’ultima mossa</button>${f.teoria ? `<a href="${f.teoria.href}">Teoria: ${esc(f.teoria.nome)}</a>` : ''}<a href="#allenamento/finali">Tutti i finali</a>`, 'dx up')}</div>
        <details class="info"><summary>L’idea chiave</summary><div>${f.idea.map(p => `<p>${esc(p)}</p>`).join('')}</div></details>
      </div></div></div></section>`;
  const q = s => el.querySelector(s);
  const board = new Board(q('[data-b]'), {
    fen: f.fen, orient: io,
    onRender: b => { const t = b.game.turn(), n = q('[data-turno]'); if (n) n.innerHTML = `<i style="background:${t === 'w' ? 'var(--fg)' : 'var(--bg)'}"></i>${t === io ? 'Tocca a te' : 'Risponde la tablebase…'}`; },
  });

  let storia, sans, corrente, errori, aiuti, chiuso, attesa, mieMosse, catIniziale;
  const fb = (c, t, extra = '') => { q('[data-fb]').innerHTML = t ? `<div class="fb ${c}">${t}${extra}</div>` : ''; };
  const descr = v => {
    if (!v) return '';
    const base = `Valutazione ${v.fonte === 'tablebase' ? 'esatta' : 'del motore (senza rete)'}: <b>${PAROLA[v.cat] || v.cat}</b>`;
    const dtm = v.dtm && (v.cat === 'win' || v.cat === 'loss') ? (v.cat === 'win' ? `, matto in ${Math.ceil(v.dtm / 2)}` : `, il Nero dà matto in ${Math.ceil(v.dtm / 2)}`) : '';
    return base + (io === board.game.turn() || v.cat !== 'loss' ? dtm.replace('il Nero dà', 'l’avversario dà') : '') + '.';
  };
  const mostraMosse = () => {
    const m = q('[data-mv]'); m.hidden = !sans.length;
    const off = new Chess(f.fen).turn() === 'b' ? 1 : 0; let h = off ? '<span class="n">1…</span>' : '';
    sans.forEach((s, i) => { const k = i + off; if (k % 2 === 0) h += `<span class="n">${k / 2 + 1}.</span>`; h += `<span>${it(s)}</span>`; });
    m.innerHTML = h;
    q('[data-conta]').textContent = f.obiettivo === 'patta' && !chiuso ? `Mosse tenute: ${Math.min(mieMosse, TIENI)} di ${TIENI}` : '';
  };
  const materialeSolo = (g, colore) => g.board().flat().filter(p => p && p.color === colore).map(p => p.type).sort().join('');

  async function inizia() {
    clearTimeout(timer);
    storia = [f.fen]; sans = []; errori = 0; aiuti = 0; chiuso = false; attesa = false; mieMosse = 0;
    board.setFen(f.fen); board.hl = []; board.arrows = []; board.interactive = false; board.render();
    fb('', ''); mostraMosse(); q('[data-titolo]').textContent = f.breve;
    q('[data-stato]').textContent = 'Controllo la posizione…';
    corrente = await giudice.valuta(f.fen); if (!vivo) return;
    catIniziale = corrente.cat;
    q('[data-stato]').innerHTML = descr(corrente);
    board.interactive = true; board.render();
  }

  function termina(ok, testo) {
    chiuso = true; board.interactive = false; board.hl = []; board.render();
    const perfetto = ok && !errori && !aiuti;
    const voto = !ok ? 1 : perfetto ? 4 : errori ? 2 : 3;
    const tutti = leggi(), s = tutti[f.id] || { volte: 0, perfetto: false };
    tutti[f.id] = { carta: ripassa(s.carta || null, voto), volte: s.volte + (ok ? 1 : 0), perfetto: s.perfetto || perfetto };
    salva(tutti);
    const giorni = Math.max(1, Math.round((tutti[f.id].carta.scad - Date.now()) / 86400000));
    q('[data-titolo]').textContent = ok ? (perfetto ? 'Perfetto!' : 'Ce l’hai fatta') : 'Questa volta no';
    const bilancio = ok ? ` ${errori ? `Mosse da rifare: ${errori}.` : 'Nessuna mossa sbagliata.'}${aiuti ? ` Suggerimenti: ${aiuti}.` : ''} Lo ripassiamo tra ${giorni} ${giorni === 1 ? 'giorno' : 'giorni'}.` : '';
    fb(ok ? 'ok' : 'bad', esc(testo) + bilancio, `<div class="actions">${ok && prossimo ? `<a class="btn pri" href="#allenamento/finali/${prossimo.id}">Prossimo finale</a>` : ''}<button class="btn${ok ? '' : ' pri'}" data-rifai>Rifallo</button></div>`);
    q('[data-rifai]').onclick = inizia;
    mostraMosse();
  }

  /* controlla se la partita è finita; chiMosso = colore di chi ha appena mosso */
  function finito(chiMosso, mossa, catPerMe) {
    const g = board.game;
    if (g.in_checkmate()) { termina(chiMosso === io, chiMosso === io ? 'Scacco matto!' : 'Hai subito il matto.'); return true; }
    if (g.in_draw() || g.in_stalemate() || g.in_threefold_repetition()) {
      const motivo = g.in_stalemate() ? 'stallo' : g.insufficient_material() ? 'non c’è più materiale per dare matto' : g.in_threefold_repetition() ? 'tripla ripetizione' : 'regola delle 50 mosse';
      termina(f.obiettivo === 'patta', f.obiettivo === 'patta' ? `Patta (${motivo}): obiettivo raggiunto.` : `La partita è patta (${motivo}).`); return true;
    }
    const vinta = catPerMe === 'win';
    if (f.obiettivo === 'vinci' && vinta && chiMosso === io && f.fine === 'promozione' && mossa?.promotion) { termina(true, 'Pedone promosso: la vittoria è tua.'); return true; }
    const lui = materialeSolo(g, io === 'w' ? 'b' : 'w'), mio = materialeSolo(g, io);
    if (f.obiettivo === 'vinci' && vinta && f.fine !== 'matto' && lui === 'k' && /q|r/.test(mio)) { termina(true, 'Al Nero è rimasto il Re solo: da qui è un matto elementare.'.replace('Nero', io === 'w' ? 'Nero' : 'Bianco')); return true; }
    if (f.obiettivo === 'patta' && mieMosse >= TIENI && ORD[catPerMe] >= 2) { termina(true, `Hai tenuto la patta per ${TIENI} mosse: la difesa è giusta.`); return true; }
    return false;
  }

  async function rispondi() {
    attesa = true;
    const v = await giudice.valuta(board.game.fen()); if (!vivo) return;
    const uci = v.migliore;
    if (!uci) { attesa = false; return; }
    await new Promise(r => { timer = setTimeout(r, PAUSA); }); if (!vivo) return;
    const m = board.play(uci); sans.push(m.san); storia.push(board.game.fen());
    corrente = await giudice.valuta(board.game.fen()); if (!vivo) return;
    attesa = false;
    q('[data-stato]').innerHTML = descr(corrente);
    mostraMosse();
    if (finito(io === 'w' ? 'b' : 'w', m, corrente.cat)) return;
    board.interactive = true; board.render();
  }

  board.onMove = async (from, to, mv) => {
    if (chiuso || attesa) return;
    const uci = from + to + (mv.promotion || '');
    const prima = corrente; board.interactive = false; attesa = true;
    let dopo;
    const daLista = prima.mosse && prima.mosse.find(m => m.uci === uci || m.uci === from + to + 'q');
    const m = board.play(from + to + (mv.promotion || '')); sans.push(m.san); storia.push(board.game.fen()); mieMosse++;
    mostraMosse();
    if (daLista) dopo = daLista.cat;
    else { const v = await giudice.valuta(board.game.fen()); if (!vivo) return; dopo = board.game.game_over() ? (board.game.in_checkmate() ? 'win' : 'draw') : invertiTb(v.cat); }
    attesa = false;
    const peggiora = ORD[dopo] < ORD[prima.cat] && !(ORD[prima.cat] >= 3 && ORD[dopo] >= 3);
    if (peggiora) {
      errori++;
      board.flashSq(to, 'flashbad');
      fb('bad', `${it(m.san)} cambia il risultato: la posizione era ${PAROLA[prima.cat]}, ora è ${PAROLA[dopo]}.`,
        `<div class="actions"><button class="btn pri" data-annulla>Annulla e riprova</button><button class="btn" data-avanti>Continua lo stesso</button></div>`);
      q('[data-annulla]').onclick = () => { annulla(1); fb('info', 'Riprova: cerca una mossa che mantenga il risultato. Se serve, chiedi un suggerimento.'); };
      q('[data-avanti]').onclick = () => { fb('', ''); if (!finito(io, m, dopo)) rispondi(); };
      return;
    }
    const lodi = ['Giusto.', 'Bene.', 'Esatto.', 'Così.'];
    fb('ok', `${it(m.san)}: ${lodi[sans.length % lodi.length]} ${f.obiettivo === 'patta' ? 'La patta regge.' : 'Resta vinta.'}`);
    if (finito(io, m, dopo)) return;
    rispondi();
  };

  /* annulla n mosse mie (e le risposte) */
  async function annulla(n) {
    if (attesa) return;
    clearTimeout(timer);
    let k = 0;
    while (storia.length > 1 && k < n) {
      storia.pop(); sans.pop();
      if (new Chess(storia[storia.length - 1]).turn() === io) { k++; mieMosse = Math.max(0, mieMosse - 1); }
    }
    board.setFen(storia[storia.length - 1]); board.hl = []; board.arrows = []; chiuso = false;
    corrente = await giudice.valuta(board.game.fen()); if (!vivo) return;
    q('[data-stato]').innerHTML = descr(corrente);
    board.interactive = true; board.render(); mostraMosse();
  }

  q('[data-hint]').onclick = () => {
    if (chiuso || attesa || !corrente?.migliore || board.game.turn() !== io) return;
    aiuti++;
    const u = corrente.migliore, nomi = { k: 'il Re', q: 'la Donna', r: 'la Torre', b: 'l’Alfiere', n: 'il Cavallo', p: 'il pedone' };
    if (!board.hl.length) { const p = board.game.get(u.slice(0, 2)); board.hl = [u.slice(0, 2)]; fb('info', `Muovi ${nomi[p.type]}.`); }
    else { board.arrows = [[u.slice(0, 2), u.slice(2, 4)]]; fb('info', 'Ecco la mossa: la freccia la indica.'); }
    board.render();
  };
  q('[data-ric]').onclick = inizia;
  q('[data-undo]').onclick = () => { if (storia.length > 1) { fb('', ''); annulla(1); } };
  inizia();
  return () => { vivo = false; clearTimeout(timer); giudice.chiudi(); };
}
