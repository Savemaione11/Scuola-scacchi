/* Un puzzle sulla scacchiera condivisa. Rispetta la convenzione Lichess: la prima mossa è dell'avversario,
   poi tocca a chi risolve. Vale anche ogni matto in una mossa, anche se diverso da quello previsto. */
import { Chess } from 'chess.js';
import { Board } from '../../core/board.js';
import { it } from '../../core/notation.js';
import { TEMI } from './profilo.js';
import { seguiEsito } from '../../core/esito.js';

const PAUSA = 600;

/* Restituisce una funzione per interrompere. `fine({giusto, aiuti, secondi})` viene chiamata una volta sola
   quando la soluzione è completata o l'utente la rivela. */
export function giocaPuzzle(el, pz, { fine, etichetta = '', mostraTemi = true, senzaAiuti = false }) {
  const g = new Chess(pz.fen);
  const lato = pz.subito ? g.turn() : (g.turn() === 'w' ? 'b' : 'w'); // chi risolve; nei puzzle Lichess muove dopo l'avversario
  el.innerHTML = `<div class="lesson"><div><div class="boardbox" data-b></div>
    <div class="underboard"><span class="turn" data-turno></span></div></div>
    <div class="panel"><span class="kind">${etichetta || 'Puzzle'}</span><h2 data-titolo>Guarda la posizione…</h2>
    <div data-fb aria-live="polite"></div>
    <div class="actions"><button class="btn" data-hint ${senzaAiuti ? 'hidden' : ''}>Suggerimento</button>
    <button class="btn" data-sol>${senzaAiuti ? 'Non lo so' : 'Mostra soluzione'}</button><span data-next></span></div></div></div>`;
  const q = s => el.querySelector(s);
  seguiEsito(q('.panel'));
  const fb = (c, t) => { q('[data-fb]').innerHTML = `<div class="fb ${c}">${t}</div>`; };
  const board = new Board(q('[data-b]'), {
    fen: pz.fen, orient: lato,
    onRender: b => { if (!q('[data-turno]')) return; const t = b.game.turn(); q('[data-turno]').innerHTML = `<i style="background:${t === 'w' ? 'var(--fg)' : 'var(--bg)'}"></i>Muove il ${t === 'w' ? 'Bianco' : 'Nero'}`; },
  });
  const t0 = Date.now(); let k = 0, aiuti = 0, sbagliato = false, chiuso = false, timer = null, vivo = true;

  const termina = giusto => {
    if (chiuso) return; chiuso = true; board.interactive = false; board.hl = []; board.render();
    const temi = mostraTemi ? pz.temi.filter(t => TEMI[t]).map(t => TEMI[t]) : [];
    q('[data-titolo]').textContent = giusto ? (aiuti || sbagliato ? 'Risolto, con qualche aiuto' : 'Risolto!') : 'Questa era da rivedere';
    q('[data-fb]').innerHTML = '';
    if (temi.length) fb(giusto ? 'ok' : 'info', `${giusto ? 'Il tema era' : 'Il tema è'}: ${temi.join(', ')}. Livello del puzzle: ${pz.r}.`);
    if (pz.spiegazione) q('[data-fb]').insertAdjacentHTML('beforeend', `<div class="fb info"><b>${pz.titolo || 'Perché'}</b><br>${pz.spiegazione}</div>`);
    fine({ giusto: giusto && !sbagliato, aiuti, secondi: Math.round((Date.now() - t0) / 1000), prossimo: html => { q('[data-next]').innerHTML = html; return q('[data-next]'); } });
  };
  const mossa = uci => board.play(uci);
  const rispostaAvversario = () => {
    timer = setTimeout(() => {
      if (!vivo) return;
      const m = mossa(pz.mosse[k]); k++;
      if (k >= pz.mosse.length) { termina(true); return; }
      q('[data-titolo]').textContent = 'Tocca a te';
      fb('info', `${lato === 'w' ? 'Il Nero' : 'Il Bianco'} ha giocato ${it(m.san)}. Trova la mossa migliore.`);
      board.interactive = true; board.render();
    }, PAUSA);
  };
  board.onMove = (from, to, mv) => {
    if (chiuso) return;
    const uci = from + to + (mv.promotion ? mv.promotion : '');
    const atteso = pz.mosse[k];
    const prova = new Chess(board.game.fen()); const m = prova.move({ from, to, promotion: mv.promotion || 'q' });
    const matto = m && prova.in_checkmate();
    const altra = k === 0 && pz.giuste && pz.giuste.includes(uci.slice(0, 4)); // posizioni con più mosse giuste
    if (uci === atteso || (atteso.length === 4 && uci.slice(0, 4) === atteso) || matto || altra) {
      board.hl = []; mossa(altra && uci !== atteso ? uci : matto && uci !== atteso ? from + to + (mv.promotion || '') : atteso); k = matto ? pz.mosse.length : k + 1;
      if (k >= pz.mosse.length) { termina(true); return; }
      board.interactive = false; board.render(); fb('ok', 'Esatto, continua…'); rispostaAvversario();
      // la risposta avversaria avanza k da sola
    } else {
      sbagliato = true; board.flashSq(to, 'flashbad');
      fb('bad', `${it(m ? m.san : 'Questa mossa')} non è la migliore. Riprova${senzaAiuti ? '.' : ', oppure chiedi un suggerimento.'}`);
    }
  };
  q('[data-hint]').onclick = () => {
    if (chiuso || !board.interactive) return; aiuti++;
    const atteso = pz.mosse[k];
    if (aiuti === 1) { const p = board.game.get(atteso.slice(0, 2)); const nomi = { k: 'il Re', q: 'la Donna', r: 'una Torre', b: 'un Alfiere', n: 'un Cavallo', p: 'un pedone' };
      fb('info', `Muovi ${nomi[p.type]}.`); board.hl = [atteso.slice(0, 2)]; }
    else { board.hl = [atteso.slice(0, 2), atteso.slice(2, 4)]; fb('info', 'Ecco la mossa evidenziata.'); }
    board.render();
  };
  q('[data-sol]').onclick = () => {
    if (chiuso) return; sbagliato = true;
    board.interactive = false; board.arrows = [[pz.mosse[k].slice(0, 2), pz.mosse[k].slice(2, 4)]]; board.render();
    fb('info', `La mossa giusta era ${it(sanDi(board.game.fen(), pz.mosse[k]))}.`); termina(false);
  };
  q('[data-titolo]').textContent = 'Guarda la posizione…';
  if (pz.subito) { q('[data-titolo]').textContent = 'Tocca a te'; board.interactive = true; board.render(); } else rispostaAvversario();
  return () => { vivo = false; clearTimeout(timer); };
}

function sanDi(fen, uci) {
  const c = new Chess(fen); const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
  return m ? m.san : uci;
}
