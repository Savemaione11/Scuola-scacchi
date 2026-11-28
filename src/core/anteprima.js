/* Anteprima al passaggio del mouse per qualsiasi scheda con data-fen="<posizione>" e data-txt="<didascalia>".
   Si disegna solo la prima volta; su telefono (senza mouse) non fa nulla. */
import { mini } from '../areas/allenamento/finali.js';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function collegaFen(radice) {
  if (!window.matchMedia('(hover:hover)').matches) return;
  radice.querySelectorAll('[data-fen]').forEach(a => {
    a.addEventListener('mouseenter', () => {
      if (a.querySelector('.al-prev')) return;
      const fen = a.dataset.fen, lato = fen.split(' ')[1] || 'w';
      a.insertAdjacentHTML('beforeend', `<span class="al-prev pronta" aria-hidden="true">${mini(fen, lato)}<span>${esc(a.dataset.txt || '')}</span></span>`);
    }, { once: true });
  });
}
