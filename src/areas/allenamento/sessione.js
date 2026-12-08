/* Un puzzle sulla scacchiera condivisa. Rispetta la convenzione Lichess: la prima mossa è dell'avversario,
   poi tocca a chi risolve. Vale anche ogni matto in una mossa, anche se diverso da quello previsto. */
import { Chess } from 'chess.js';
import { Board } from '../../core/board.js';
import { Sound } from '../../core/sound.js';
import { it } from '../../core/notation.js';
import { TEMI } from './profilo.js';
import { seguiEsito } from '../../core/esito.js';
import { rigaChiMuove, scriviChiMuove } from '../../core/chimuove.js';

const PAUSA = 600;

/* Restituisce una funzione per interrompere. `fine({giusto, aiuti, secondi})` viene chiamata una volta sola
   quando la soluzione è completata o l'utente la rivela. */
export function giocaPuzzle(el, pz, { fine, etichetta = '', mostraTemi = true, senzaAiuti = false, turno = null }) {
  const g = new Chess(pz.fen);
  const lato = pz.orient || (pz.subito ? g.turn() : (g.turn() === 'w' ? 'b' : 'w')); // chi risolve; nei puzzle Lichess muove dopo l'avversario
  const scelta = Array.isArray(pz.scelte) && pz.scelte.length > 1; // domanda a scelta multipla (che apertura è?)
  el.innerHTML = `<div class="lesson pz"><div><div class="boardbox" data-b></div></div>${rigaChiMuove('data-turno')}
    <div class="sidecol"><div class="panel"><span class="kind">${etichetta || 'Puzzle'}</span><h2 data-titolo>Guarda la posizione…</h2>
    ${pz.domanda ? `<p class="pz-dom">${pz.domanda}</p>` : ''}
    ${scelta ? `<div class="mc pz-scelte" role="group" aria-label="Risposte">${pz.scelte.map((t, i) => `<button type="button" class="pz-sc" data-i="${i}">${t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))}</button>`).join('')}</div>` : ''}
    <div data-fb aria-live="polite"></div>
    <div class="actions"><button class="btn" data-hint ${senzaAiuti ? 'hidden' : ''}>Suggerimento</button>
    <button class="btn" data-sol>${senzaAiuti ? 'Non lo so' : 'Mostra soluzione'}</button><span data-next></span></div></div></div></div>`;
  const q = s => el.querySelector(s);
  /* con `turno` (finestra del puzzle del giorno) basta chi muove accanto alla scacchiera: niente «Tocca a te», resta solo l'esito */
  const titolo = t => { const h = q('[data-titolo]'); h.textContent = t; h.hidden = !!turno && !chiuso; };
  seguiEsito(q('.panel'));
  const fb = (c, t) => { q('[data-fb]').innerHTML = `<div class="fb ${c}">${t}</div>`; };
  const t0 = Date.now(); let k = 0, aiuti = 0, sbagliato = false, chiuso = false, timer = null, vivo = true;
  const board = new Board(q('[data-b]'), {
    fen: pz.fen, orient: lato,
    /* pallino pieno del colore di chi muove, come in Revisione: bianco o nero anche nel tema scuro */
    onRender: b => { const el = q('[data-turno]'); if (!el) return; if (turno && chiuso) { scriviChiMuove(el, null); return; } scriviChiMuove(el, b.game.turn()); },
  });

  const termina = giusto => {
    if (chiuso) return; chiuso = true; board.interactive = false;
    if (giusto) Sound.esito('giusto', 0.12); board.hl = []; board.render();
    const temi = mostraTemi && !pz.ap ? pz.temi.filter(t => TEMI[t]).map(t => TEMI[t]) : [];
    titolo(giusto ? (aiuti || sbagliato ? 'Risolto, con qualche aiuto' : 'Risolto!') : 'Questa era da rivedere');
    q('[data-fb]').innerHTML = '';
    if (temi.length) fb(giusto ? 'ok' : 'info', `${giusto ? 'Il tema era' : 'Il tema è'}: ${temi.join(', ')}. Livello del puzzle: ${pz.r}.`);
    if (pz.spiegazione) q('[data-fb]').insertAdjacentHTML('beforeend', `<div class="fb info"><b>${pz.titolo || 'Perché'}</b><br>${pz.spiegazione}</div>`);
    fine({ giusto: giusto && !sbagliato, aiuti, secondi: Math.round((Date.now() - t0) / 1000), prossimo: html => {
      /* a puzzle finito restano solo «Avanti» e simili: si nascondono qui, senza contare su :has(:empty), che Safari su iPhone a volte non ricalcola */
      const az = q('.actions'); az.classList.add('finito'); az.querySelectorAll(':scope>.btn').forEach(b => { b.hidden = true; });
      q('[data-next]').innerHTML = html; return q('[data-next]'); } });
  };
  const mossa = uci => board.play(uci);
  const rispostaAvversario = () => {
    timer = setTimeout(() => {
      if (!vivo) return;
      const m = mossa(pz.mosse[k]); k++;
      if (k >= pz.mosse.length) { termina(true); return; }
      titolo('Tocca a te');
      fb('info', `${lato === 'w' ? 'Il Nero' : 'Il Bianco'} ha giocato ${it(m.san)}. ${pz.teoria ? 'Continua la linea.' : 'Trova la mossa migliore.'}`);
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
      sbagliato = true; board.flashSq(to, 'flashbad'); Sound.esito('sbagliato');
      const san = it(m ? m.san : 'Questa mossa'), dopo = senzaAiuti ? '.' : ', oppure chiedi un suggerimento.';
      if (pz.teoria) {
        /* nei puzzle di teoria si cerca la mossa della linea: dire dove porta l'altra mossa, o che arriva troppo presto */
        const altrove = pz.alt && pz.alt[uci.slice(0, 4)];
        const piuAvanti = pz.mosse.slice(k + 2).some((x, i) => i % 2 === 0 && x.slice(0, 4) === uci.slice(0, 4));
        fb('bad', altrove ? `${san} porta a un’altra apertura: ${altrove}. Qui si cerca la mossa di questa linea. Riprova${dopo}`
          : piuAvanti ? `${san} fa parte della linea, ma arriva più avanti. Riprova${dopo}`
          : `${san} non è la mossa di questa linea. Riprova${dopo}`);
      } else fb('bad', `${san} non è la migliore. Riprova${dopo}`);
    }
  };
  if (scelta) {
    /* scelta multipla: la scacchiera è solo da guardare; il suggerimento toglie una risposta sbagliata */
    const tasti = [...el.querySelectorAll('.pz-sc')];
    const chiudiScelta = i => {
      tasti.forEach((b, j) => { b.disabled = true; b.classList.toggle('right', j === pz.giusta); b.classList.toggle('wrong', j === i && i !== pz.giusta); });
    };
    tasti.forEach((b, i) => b.onclick = () => {
      if (chiuso) return;
      if (i !== pz.giusta) { sbagliato = true; Sound.esito('sbagliato'); chiudiScelta(i); termina(false); return; }
      chiudiScelta(i); termina(true);
    });
    q('[data-hint]').onclick = () => {
      if (chiuso) return;
      const via = tasti.filter((b, j) => j !== pz.giusta && !b.disabled);
      if (via.length <= 1) return;
      aiuti++; via[Math.floor(Math.random() * via.length)].disabled = true; fb('info', 'Ho tolto una risposta sbagliata.');
    };
    q('[data-sol]').onclick = () => { if (chiuso) return; sbagliato = true; chiudiScelta(-1); termina(false); };
    q('[data-titolo]').textContent = 'Che cosa vedi?';
    board.interactive = false; board.render();
    return () => { vivo = false; clearTimeout(timer); };
  }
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
  titolo('Guarda la posizione…');
  if (pz.subito) { titolo('Tocca a te'); board.interactive = true; board.render(); } else rispostaAvversario();
  return () => { vivo = false; clearTimeout(timer); };
}

function sanDi(fen, uci) {
  const c = new Chess(fen); const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
  return m ? m.san : uci;
}
