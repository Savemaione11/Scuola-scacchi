/* Puzzle del giorno: chiusura comune (profilo, segno «fatto», tasto per continuare) e finestra in sovraimpressione
   usata dalla pagina Oggi. La pagina #allenamento/giorno usa la stessa chiusura. */
import { giocaPuzzle } from './sessione.js';
import { registra, TEMI } from './profilo.js';
import { leggiProfilo, salvaProfilo } from './archivio.js';
import { store } from '../../core/store.js';
import { Chess } from 'chess.js';
import { Board } from '../../core/board.js';
import { it } from '../../core/notation.js';
import './giorno.css';

/* da chiamare nel `fine` di giocaPuzzle: il profilo conta solo il primo tentativo del giorno */
export function chiudiGiorno(g, r) {
  if (!g.fatto) {
    const pr = leggiProfilo();
    registra(pr, { temi: g.pz.temi.filter(t => TEMI[t]), rating: g.pz.r, esito: r.giusto ? 1 : r.aiuti ? 0.5 : 0 }); salvaProfilo(pr);
    g.fatto = { giorno: g.data, ok: !!r.giusto };
    store.set('scuola.puzzleGiorno', g.fatto);
    dispatchEvent(new CustomEvent(EVENTO, { detail: g.fatto }));
  }
}

/* Lo stato del puzzle del giorno è uno solo (chiave scuola.puzzleGiorno, inclusa nei salvataggi):
   Oggi e Allenati lo leggono da lì e si aggiornano subito quando cambia, qui o in un'altra scheda. */
const EVENTO = 'puzzlegiorno';
const K = 'scuola.puzzleGiorno';
export const fattoOggi = g => { const f = store.get(K, null); return f && f.giorno === g.data ? f : null; };
/* testo ed esito comuni: «Risolto» (verde), «Da rivedere» (rosso) o chi muove */
export const statoGiorno = (g, turno) => {
  const f = g.fatto;
  return f ? { cls: f.ok ? 'ok' : 'ko', testo: f.ok ? 'Risolto' : 'Da rivedere' } : { cls: '', testo: `Muove il ${turno === 'w' ? 'Bianco' : 'Nero'}` };
};
/* chi muove con il pallino pieno del suo colore, come in Revisione (stessi colori fissi in chiaro e in scuro) */
export const turnoHtml = t => `<i class="pal pal-${t === 'w' ? 'w' : 'b'}"></i>Muove il ${t === 'w' ? 'Bianco' : 'Nero'}`;
/* chiama `fn(g)` a ogni cambio di stato finché `el` resta nella pagina */
export function seguiGiorno(el, g, fn) {
  let visto = JSON.stringify(g.fatto);
  const su = () => {
    if (!el.isConnected) { removeEventListener(EVENTO, su); removeEventListener('storage', st); return; }
    const f = fattoOggi(g), j = JSON.stringify(f);
    if (j === visto) return;
    visto = j; g.fatto = f; fn(g);
  };
  const st = e => { if (e.key === K || e.key === null) su(); };
  addEventListener(EVENTO, su); addEventListener('storage', st);
}

/* Apre il puzzle in una finestra sopra la pagina (a schermo intero sul telefono).
   Si chiude con la X, con Esc, toccando fuori o cambiando pagina. `chiuso()` viene chiamata alla chiusura. */
export function apriGiorno(g, { chiuso } = {}) {
  const prima = document.activeElement;
  const ov = document.createElement('div');
  ov.className = 'pzg-ov';
  ov.innerHTML = `<div class="pzg-fin" role="dialog" aria-modal="true" aria-labelledby="pzgT">
    <div class="pzg-testa"><h2 id="pzgT">Puzzle del giorno</h2><span class="turn pzg-turno" data-gturno></span>
    <button type="button" class="pzg-x" aria-label="Chiudi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="pzg-corpo" data-area></div></div>`;
  document.body.appendChild(ov);
  document.documentElement.classList.add('pzg-aperta');
  let ferma = null, via = false;
  const chiudi = () => {
    if (via) return; via = true;
    if (ferma) ferma();
    ov.remove(); document.documentElement.classList.remove('pzg-aperta');
    removeEventListener('hashchange', chiudi); removeEventListener('keydown', tasto, true);
    if (prima && prima.isConnected) prima.focus({ preventScroll: true });
    if (chiuso) chiuso();
  };
  const tasto = e => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); chiudi(); } };
  addEventListener('keydown', tasto, true);
  addEventListener('hashchange', chiudi);
  ov.addEventListener('pointerdown', e => { if (e.target === ov) chiudi(); });
  ov.querySelector('.pzg-x').onclick = chiudi;
  /* già giocato oggi: non si rifà (niente punti né statistiche), si guarda la soluzione con la spiegazione intera */
  if (g.fatto) {
    ov.querySelector('[data-gturno]').remove();
    ferma = mostraGiorno(ov.querySelector('[data-area]'), g, chiudi);
    ov.querySelector('.pzg-x').focus({ preventScroll: true });
    return chiudi;
  }
  /* chi muove sta accanto al titolo della finestra, al posto di «Tocca a te» e della riga sotto la scacchiera */
  ferma = giocaPuzzle(ov.querySelector('[data-area]'), g.pz, {
    turno: ov.querySelector('[data-gturno]'),
    etichetta: new Date().toLocaleDateString('it', { day: 'numeric', month: 'long' }),
    fine: r => {
      chiudiGiorno(g, r);
      ov.querySelectorAll('[data-hint],[data-sol]').forEach(b => { b.hidden = true; });
      const n = r.prossimo('<a class="btn pri" href="#allenamento/allenati">Altri puzzle &rarr;</a><button type="button" class="btn" data-chiudi>Chiudi</button>');
      n.querySelector('[data-chiudi]').onclick = chiudi;
    },
  });
  ov.querySelector('.pzg-x').focus({ preventScroll: true });
  return chiudi;
}

/* Puzzle del giorno già giocato: la scacchiera parte dalla posizione finale, le mosse della soluzione si sfogliano
   (frecce, tasti ← → o tocco sulla mossa) e sotto c'è la spiegazione completa. Nulla viene registrato.
   `chiudi` (facoltativa) aggiunge il tasto Chiudi. Restituisce la funzione che ferma i tasti freccia. */
export function mostraGiorno(el, g, chiudi) {
  const pz = g.pz, f = g.fatto || {};
  const c = new Chess(pz.fen);
  const lato = pz.orient || (pz.subito ? c.turn() : (c.turn() === 'w' ? 'b' : 'w'));
  /* mosse in notazione italiana con il numero: «23… Dg3#» se la prima è del Nero */
  let n = +pz.fen.split(' ')[5] || 1;
  const mosse = [];
  for (const u of pz.mosse) {
    const t = c.turn(), m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
    if (!m) break;
    mosse.push({ san: it(m.san), num: t === 'w' ? `${n}.` : (mosse.length ? '' : `${n}…`), tua: t === lato });
    if (t === 'b') n++;
  }
  const fine = mosse.length;
  el.innerHTML = `<div class="lesson pz pzg-mostra"><div><div class="boardbox" data-b></div>
    <div class="pzg-nav" role="group" aria-label="Sfoglia la soluzione">
     <button type="button" class="btn" data-v="0" aria-label="Posizione iniziale"><svg class="frc" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5l-7 7 7 7M7 5v14"/></svg></button>
     <button type="button" class="btn" data-v="-1" aria-label="Mossa precedente"><svg class="frc" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
     <button type="button" class="btn" data-v="1" aria-label="Mossa successiva"><svg class="frc" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
     <button type="button" class="btn" data-v="9" aria-label="Posizione finale"><svg class="frc" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5l7 7-7 7M17 5v14"/></svg></button></div></div>
    <div class="panel"><span class="kind">${new Date().toLocaleDateString('it', { day: 'numeric', month: 'long' })}</span>
    <h2 class="pzg-stato ${f.ok ? 'ok' : 'ko'}">${f.ok ? 'Risolto' : 'Da rivedere'}</h2>
    <p class="pzg-sol"><b>Soluzione</b> ${mosse.map((m, i) => `<button type="button" class="pzg-mv${m.tua ? ' tua' : ''}" data-i="${i + 1}">${m.num ? `<span>${m.num}</span>` : ''}${m.san}</button>`).join(' ')}</p>
    ${pz.spiegazione ? `<div class="fb info"><b>${pz.titolo || 'Perché'}</b><br>${pz.spiegazione}</div>` : ''}
    <p class="pzg-nota">Il puzzle di oggi l'hai già giocato: domani ne arriva un altro.</p>
    <div class="actions"><a class="btn pri" href="#allenamento/allenati">Altri puzzle &rarr;</a>${chiudi ? '<button type="button" class="btn" data-chiudi>Chiudi</button>' : ''}</div></div></div>`;
  const q = s => el.querySelector(s);
  const board = new Board(q('[data-b]'), { fen: pz.fen, orient: lato });
  board.interactive = false;
  let k = -1;
  const vai = i => {
    i = Math.max(0, Math.min(fine, i)); if (i === k) return; k = i;
    const b = new Chess(pz.fen); let m = null;
    for (let j = 0; j < i; j++) { const u = pz.mosse[j]; m = b.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); }
    board.game = b; board.last = m ? [m.from, m.to] : null; board.render();
    el.querySelectorAll('.pzg-mv').forEach(x => x.classList.toggle('on', +x.dataset.i === i));
    el.querySelectorAll('.pzg-nav [data-v]').forEach(x => { const v = +x.dataset.v; x.disabled = v <= 0 ? i === 0 : i === fine; });
  };
  el.querySelectorAll('.pzg-nav [data-v]').forEach(x => x.onclick = () => { const v = +x.dataset.v; vai(v === 0 ? 0 : v === 9 ? fine : k + v); });
  el.querySelectorAll('.pzg-mv').forEach(x => x.onclick = () => vai(+x.dataset.i));
  if (chiudi) q('[data-chiudi]').onclick = chiudi;
  const tasto = e => {
    if (!el.isConnected) { removeEventListener('keydown', tasto); return; }
    if (e.target.closest && e.target.closest('input,textarea,select')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); vai(k - 1); } else if (e.key === 'ArrowRight') { e.preventDefault(); vai(k + 1); }
  };
  addEventListener('keydown', tasto);
  vai(fine);
  return () => removeEventListener('keydown', tasto);
}
