/* Calcolo alla cieca: si legge una serie di mosse senza vedere la scacchiera, poi si risponde su dove sono finiti i pezzi.
   Le posizioni vengono dalle partite storiche della Biblioteca (public/dati/biblioteca/partite.json).
   Due esercizi: «Seguire le mosse» (la lunghezza si adatta a come rispondi) e «Colore delle case» (riscaldamento). */
import { Chess } from 'chess.js';
import { Board } from '../../core/board.js';
import { it } from '../../core/notation.js';
import { scelta } from '../../core/menu.js';
import { pezzoUrl } from '../../core/pezzi.js';
import { archivio } from './archivio.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const VUOTA = '8/8/8/8/8/8/8/8 w - - 0 1';
const NOME = { k: 'Re', q: 'Donna', r: 'Torre', b: 'Alfiere', n: 'Cavallo', p: 'pedone' };
const NOME_ART = { k: 'il Re', q: 'la Donna', r: 'una Torre', b: 'un Alfiere', n: 'un Cavallo', p: 'un pedone' };
const ART = { k: 'il Re', q: 'la Donna', r: 'la Torre', b: 'l’Alfiere', n: 'il Cavallo' };
const LATO = { w: 'bianco', b: 'nero' };
const rnd = n => Math.floor(Math.random() * n);
const scegli = a => a[rnd(a.length)];
const MIN = 2, MAX = 12;

/* ---------- statistiche ---------- */
const leggi = () => archivio.get('cieca', { n: 3, migliore: 0, giuste: 0, prove: 0, colori: 0 });
const salva = v => archivio.set('cieca', v);
export const statoCieca = () => { const s = leggi(); return s.prove ? `Livello attuale: ${s.n} mosse` : 'Mai provato'; };

/* ---------- partite ---------- */
let partite = null;
async function carica() {
  if (partite) return partite;
  try {
    const d = await (await fetch(import.meta.env.BASE_URL + 'dati/biblioteca/partite.json')).json();
    partite = d.filter(p => p.mosse && p.mosse.split(' ').length >= 24);
  } catch { partite = []; }
  return partite;
}

/** Sceglie una partita e un punto di partenza, con `n` mezze mosse da leggere. */
function preparaProva(lista, n) {
  for (let t = 0; t < 40; t++) {
    const p = scegli(lista), sans = p.mosse.split(' ').filter(x => !/^\d+\.|^(1-0|0-1|1\/2-1\/2|\*)$/.test(x));
    const max = sans.length - n; if (max < 10) continue;
    const start = 8 + rnd(max - 8 + 1), g = new Chess();
    let ok = true;
    for (let i = 0; i < start; i++) if (!g.move(sans[i])) { ok = false; break; }
    if (!ok) continue;
    const fenInizio = g.fen(), mosse = [];
    for (let i = start; i < start + n; i++) { const m = g.move(sans[i]); if (!m) { ok = false; break; } mosse.push(m); }
    if (!ok) continue;
    return { fenInizio, mosse, fenFine: g.fen(), titolo: p.titolo };
  }
  return null;
}

/** Domanda sulla posizione finale. */
function creaDomanda(fen, mosse) {
  const g = new Chess(fen), tipi = ['dove', 'dove', 'cosa', 'scacco'];
  const tipo = scegli(tipi);
  if (tipo === 'scacco') {
    const chi = g.turn();
    return { tipo, testo: `Il Re ${LATO[chi]} è sotto scacco?`, giusta: g.in_check() ? 'si' : 'no' };
  }
  const pezzi = [];
  g.board().forEach((riga, r) => riga.forEach((p, c) => { if (p) pezzi.push({ ...p, sq: 'abcdefgh'[c] + (8 - r) }); }));
  if (tipo === 'dove') {
    /* un pezzo unico del suo colore e tipo, che non sia un pedone, preferibilmente uno che si è mosso */
    const unici = pezzi.filter(p => p.type !== 'p' && pezzi.filter(q => q.color === p.color && q.type === p.type).length === 1);
    const mossi = unici.filter(p => mosse.some(m => m.piece === p.type && m.color === p.color));
    const cand = (mossi.length && rnd(3) ? mossi : unici);
    if (cand.length) {
      const p = scegli(cand);
      return { tipo, testo: `Dove si trova ${ART[p.type]} ${LATO[p.color]}? Tocca la casa sulla scacchiera vuota.`, giusta: p.sq };
    }
  }
  /* «cosa»: una casa occupata da un pezzo che non sia pedone oppure una casa vuota in una zona piena */
  const occupate = pezzi.filter(p => p.type !== 'p');
  const q = scegli(occupate.length ? occupate : pezzi);
  return { tipo: 'cosa', testo: `Che cosa c’è in ${q.sq}?`, sq: q.sq, giusta: q.color + q.type };
}

/* ---------- pagina ---------- */
export function pagina(el) {
  const s = leggi();
  el.innerHTML = `<section class="al-wrap">
    <p><a class="back" href="#allenamento">&larr; Allenamento</a></p>
    <div class="al-hero"><div><div class="eyebrow">Allenamento</div><h1>Calcolo alla cieca</h1>
      <p class="lead">Leggi le mosse senza guardare la scacchiera e ricostruisci la posizione a mente. È l’esercizio che allena davvero il calcolo.</p></div>
      <div class="stat"><div><b>${s.n}</b><span>mosse alla volta</span></div><div><b>${s.migliore || '–'}</b><span>il tuo record</span></div></div></div>
    <div class="al-actions"><a class="btn pri" href="#allenamento/cieca/mosse">Seguire le mosse</a><a class="btn" href="#allenamento/cieca/colori">Colore delle case</a></div>
    <details class="info"><summary>Come funziona</summary><div>
      <p><b>Seguire le mosse.</b> Vedi una posizione di una partita vera, per il tempo che vuoi. Poi la scacchiera sparisce e ti leggo alcune mosse, una alla volta. Alla fine ti faccio una domanda: dov’è finito un pezzo, che cosa c’è su una casa, se c’è scacco.</p>
      <p>Si parte da ${MIN + 1} mosse. Se rispondi giusto ne aggiungo una, se sbagli ne tolgo una: la lunghezza si adatta a te. I maestri arrivano a seguire dieci mosse o più.</p>
      <p><b>Colore delle case.</b> Un riscaldamento di dieci domande: è la base per vedere le diagonali senza scacchiera.</p>
      <p>Consiglio: non muovere i pezzi con le dita sulla scacchiera, e prova a rivedere la posizione «come una fotografia» prima di ogni mossa.</p></div></details>
    <div class="al-card"><h3>I tuoi numeri</h3><p class="al-note">${s.prove ? `Risposte giuste: ${s.giuste} su ${s.prove}. Colori delle case: record ${s.colori || 0} su 10.` : 'Ancora niente: appena provi, qui trovi i tuoi progressi.'}</p></div>
  </section>`;
  return () => {};
}

/* ---------- Seguire le mosse ---------- */
export function seguireMosse(el) {
  let vivo = true;
  const s0 = leggi();
  el.innerHTML = `<section class="fn-gioco">
    <div class="lhead"><a class="back" href="#allenamento/cieca">&larr; Calcolo alla cieca</a><h1>Seguire le mosse</h1></div>
    <div class="lesson"><div><div class="boardbox" data-b></div><div class="underboard"><span class="turn" data-turno></span><span data-n></span></div></div>
    <div class="sidecol"><div class="panel"><span class="kind" data-kind>Guarda</span><h2 data-titolo>Cerco una partita…</h2>
      <div data-corpo></div>
      <details class="info"><summary>Come funziona</summary><div><p>Guarda la posizione quanto vuoi, poi premi «La scacchiera sparisce». Ti leggo le mosse una alla volta: tienile a mente.</p><p>Nella modalità difficile vedi solo l’ultima mossa letta.</p></div></details>
    </div></div></div></section>`;
  const q = s => el.querySelector(s);
  const board = new Board(q('[data-b]'), { fen: VUOTA, orient: 'w', onRender: b => { const t = q('[data-turno]'); if (t) t.textContent = ''; } });
  let diff = 'facile', n = s0.n, prova = null, k = 0, rivelata = false;
  const fase = f => { el.querySelector('.fn-gioco').dataset.fase = f; };
  const corpo = h => { q('[data-corpo]').innerHTML = h; };

  async function nuova() {
    const lista = await carica(); if (!vivo) return;
    if (!lista.length) { q('[data-titolo]').textContent = 'Non riesco a caricare le partite'; corpo('<p class="al-note">Controlla la connessione e riprova.</p>'); return; }
    n = leggi().n; prova = preparaProva(lista, n); k = 0; rivelata = false;
    if (!prova) { q('[data-titolo]').textContent = 'Nessuna posizione adatta'; return; }
    const g = new Chess(prova.fenInizio), orient = g.turn();
    board.orient = orient; board.setFen(prova.fenInizio); board.hl = []; board.last = null; board.interactive = false; board.onClick = null; board.render();
    fase('guarda'); q('[data-kind]').textContent = 'Guarda'; q('[data-n]').textContent = `${n} ${n === 1 ? 'mossa' : 'mosse'} da seguire`;
    q('[data-titolo]').textContent = `Guarda bene la posizione. Muove il ${g.turn() === 'w' ? 'Bianco' : 'Nero'}.`;
    corpo(`<div class="fn-diff"><span>Difficoltà</span>${scelta('diff', [{ v: 'facile', nome: 'Facile', d: 'Le mosse già lette restano sullo schermo' }, { v: 'difficile', nome: 'Difficile', d: 'Vedi solo l’ultima mossa letta' }], diff)}</div>
      <div class="actions"><button class="btn pri" data-via>La scacchiera sparisce</button></div>`);
    q('#diff').addEventListener('change', e => { diff = e.currentTarget.dataset.v; });
    q('[data-via]').onclick = leggiMosse;
  }

  function leggiMosse() {
    board.setFen(VUOTA); board.last = null; board.render();
    q('[data-kind]').textContent = 'Leggi'; fase('leggi'); mostra();
  }
  function mostra() {
    const parti = prova.fenInizio.split(' '), f0 = +parti[5], nero0 = parti[1] === 'b';
    const letti = prova.mosse.slice(0, k);
    const testo = letti.map((m, i) => {
      const num = f0 + Math.floor((i + (nero0 ? 1 : 0)) / 2);
      return m.color === 'w' ? `${num}. ${it(m.san)}` : `${i === 0 ? `${num}… ` : ''}${it(m.san)}`;
    });
    const visibili = diff === 'difficile' ? testo.slice(-1) : testo;
    q('[data-titolo]').textContent = k ? (k < prova.mosse.length ? `Mossa ${k} di ${prova.mosse.length}` : 'Hai letto tutte le mosse') : 'Pronto?';
    corpo(`<div class="fn-letto" aria-live="polite">${visibili.map((t, i) => `<span class="${i === visibili.length - 1 ? 'ult' : ''}">${esc(t.trim())}</span>`).join('')}</div>
      <div class="actions">${k < prova.mosse.length ? `<button class="btn pri" data-next>${k ? 'Prossima mossa' : 'Leggi la prima mossa'}</button>` : '<button class="btn pri" data-dom>Rispondo</button>'}</div>`);
    const nx = q('[data-next]'); if (nx) nx.onclick = () => { k++; mostra(); };
    const dm = q('[data-dom]'); if (dm) dm.onclick = domanda;
  }

  function domanda() {
    const d = creaDomanda(prova.fenFine, prova.mosse);
    q('[data-kind]').textContent = 'Rispondi'; q('[data-titolo]').textContent = d.testo; fase('rispondi');
    board.setFen(VUOTA);
    if (d.tipo === 'dove') {
      corpo('<p class="al-note">La scacchiera è vuota: tocca la casa.</p>');
      board.onClick = sq => esito(sq === d.giusta, `Era in ${d.giusta}.`, sq);
      board.render();
    } else if (d.tipo === 'scacco') {
      corpo(`<div class="actions"><button class="btn" data-r="si">Sì</button><button class="btn" data-r="no">No</button></div>`);
      el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => esito(b.dataset.r === d.giusta, d.giusta === 'si' ? 'Sì, il Re è sotto scacco.' : 'No, non c’è scacco.'));
    } else {
      board.hl = [d.sq]; board.render();
      const tasti = ['w', 'b'].map(c => ['k', 'q', 'r', 'b', 'n', 'p'].map(t => `<button class="fn-pz" data-r="${c}${t}" aria-label="${NOME[t]} ${LATO[c]}" style="background-image:url(&quot;${pezzoUrl(c, t)}&quot;)"></button>`).join('')).join('');
      corpo(`<div class="fn-pzs">${tasti}</div><div class="actions"><button class="btn" data-r="vuota">La casa è vuota</button></div>`);
      el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => esito(b.dataset.r === d.giusta, `In ${d.sq} c’è ${NOME_ART[d.giusta[1]]} ${LATO[d.giusta[0]]}.`));
    }
  }

  function esito(giusto, spiega, toccata) {
    if (rivelata) return; rivelata = true; board.onClick = null;
    const st = leggi(); st.prove++; if (giusto) st.giuste++;
    const era = st.n; st.n = Math.max(MIN, Math.min(MAX, st.n + (giusto ? 1 : -1)));
    if (giusto) st.migliore = Math.max(st.migliore, era);
    salva(st);
    board.setFen(prova.fenFine); board.last = prova.mosse.length ? [prova.mosse.at(-1).from, prova.mosse.at(-1).to] : null;
    board.hl = toccata && !giusto ? [toccata] : []; board.render();
    fase('fine'); q('[data-kind]').textContent = giusto ? 'Giusto' : 'Sbagliato';
    q('[data-titolo]').textContent = giusto ? 'Esatto!' : 'Non era questa';
    const tiene = giusto ? (era >= MAX ? 'Sei al massimo: ottimo.' : `La prossima volta ${st.n} mosse.`) : (era <= MIN ? 'Riprova con la stessa lunghezza.' : `Si riparte con ${st.n} mosse.`);
    corpo(`<div class="fb ${giusto ? 'ok' : 'bad'}">${esc(spiega)} ${tiene}</div>
      <p class="al-note">Ora la scacchiera mostra la posizione vera: confrontala con quella che avevi in mente.</p>
      <div class="actions"><button class="btn pri" data-ancora>Un’altra posizione</button><a class="btn" href="#allenamento/cieca">Basta così</a></div>`);
    q('[data-ancora]').onclick = nuova;
  }
  nuova();
  return () => { vivo = false; };
}

/* ---------- Colore delle case ---------- */
export function coloriCase(el) {
  const NQ = 10; let i = 0, giuste = 0, t0 = 0, chiuso = false;
  el.innerHTML = `<section class="fn-gioco"><div class="lhead"><a class="back" href="#allenamento/cieca">&larr; Calcolo alla cieca</a><h1>Colore delle case</h1></div>
    <div class="panel fn-col"><span class="kind" data-kind>Domanda 1 di ${NQ}</span><div class="al-prog" data-prog></div>
      <div class="fn-casa" data-casa></div><h2>Di che colore è questa casa?</h2>
      <div class="actions fn-due"><button class="btn" data-c="l">Chiara</button><button class="btn" data-c="d">Scura</button></div>
      <div data-fb aria-live="polite"></div>
      <details class="info"><summary>Come funziona</summary><div><p>Ti dico il nome di una casa e tu rispondi senza scacchiera. Un trucco: a1 è scura; se la somma di colonna (a=1, b=2…) e traversa è pari la casa è scura, dispari chiara.</p><p>Dieci domande: conta quante ne indovini.</p></div></details></div></section>`;
  const q = s => el.querySelector(s);
  const esiti = [];
  const barra = () => { q('[data-prog]').innerHTML = Array.from({ length: NQ }, (_, j) => `<span class="${j < esiti.length ? (esiti[j] ? 'ok' : 'bad') : j === esiti.length ? 'cur' : ''}"></span>`).join(''); };
  let sq = '', col = '';
  const nuova = () => {
    const f = rnd(8), r = 1 + rnd(8); sq = 'abcdefgh'[f] + r; col = (f + 1 + r) % 2 === 0 ? 'd' : 'l';
    q('[data-casa]').textContent = sq; q('[data-kind]').textContent = `Domanda ${i + 1} di ${NQ}`; q('[data-fb]').innerHTML = ''; barra(); t0 = Date.now();
    el.querySelectorAll('[data-c]').forEach(b => { b.disabled = false; });
  };
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
    if (chiuso) return;
    const ok = b.dataset.c === col; esiti.push(ok); if (ok) giuste++; i++;
    if (i >= NQ) return fine();
    nuova();
  });
  function fine() {
    chiuso = true; barra();
    const st = leggi(); st.colori = Math.max(st.colori || 0, giuste); salva(st);
    q('[data-casa]').textContent = `${giuste}/${NQ}`; q('[data-kind]').textContent = 'Fatto';
    q('h2').textContent = giuste === NQ ? 'Tutte giuste!' : giuste >= 8 ? 'Molto bene' : 'Ancora un po’ di allenamento';
    el.querySelectorAll('[data-c]').forEach(b => { b.disabled = true; });
    q('[data-fb]').innerHTML = `<div class="actions"><button class="btn pri" data-ri>Ancora dieci</button><a class="btn" href="#allenamento/cieca">Esci</a></div>`;
    q('[data-ri]').onclick = () => pagina2();
  }
  const pagina2 = () => { i = 0; giuste = 0; esiti.length = 0; chiuso = false; q('h2').textContent = 'Di che colore è questa casa?'; nuova(); };
  nuova();
  return () => {};
}
