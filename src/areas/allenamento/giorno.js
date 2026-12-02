/* Puzzle del giorno: chiusura comune (profilo, segno «fatto», tasto per continuare) e finestra in sovraimpressione
   usata dalla pagina Oggi. La pagina #allenamento/giorno usa la stessa chiusura. */
import { giocaPuzzle } from './sessione.js';
import { registra, TEMI } from './profilo.js';
import { leggiProfilo, salvaProfilo } from './archivio.js';
import { store } from '../../core/store.js';
import './giorno.css';

/* da chiamare nel `fine` di giocaPuzzle: il profilo conta solo il primo tentativo del giorno */
export function chiudiGiorno(g, r) {
  if (!g.fatto) {
    const pr = leggiProfilo();
    registra(pr, { temi: g.pz.temi.filter(t => TEMI[t]), rating: g.pz.r, esito: r.giusto ? 1 : r.aiuti ? 0.5 : 0 }); salvaProfilo(pr);
    g.fatto = { giorno: g.data, ok: !!r.giusto };
    store.set('scuola.puzzleGiorno', g.fatto);
  }
}

/* Apre il puzzle in una finestra sopra la pagina (a schermo intero sul telefono).
   Si chiude con la X, con Esc, toccando fuori o cambiando pagina. `chiuso()` viene chiamata alla chiusura. */
export function apriGiorno(g, { chiuso } = {}) {
  const prima = document.activeElement;
  const ov = document.createElement('div');
  ov.className = 'pzg-ov';
  ov.innerHTML = `<div class="pzg-fin" role="dialog" aria-modal="true" aria-labelledby="pzgT">
    <div class="pzg-testa"><h2 id="pzgT">Puzzle del giorno</h2>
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
  ferma = giocaPuzzle(ov.querySelector('[data-area]'), g.pz, {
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
