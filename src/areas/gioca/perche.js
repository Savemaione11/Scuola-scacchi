// «Perché ha fatto questa mossa?» riusabile da qualsiasi area (archivio partite storiche, lezioni, Biblioteca).
// Uso:  const sp = creaSpiegatore();  sp.collega(bottone, box, () => ({ fen, uci }));  ...  sp.chiudi() in unmount().
import { Motore } from './engine.js';
import { spiegaMossa } from './spiega.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function creaSpiegatore() {
  let motore = null;
  const m = () => (motore ||= new Motore());

  // Restituisce { paragrafi:[testo], lezione }: stesse parole della Revisione (spiegaMossa)
  const perche = (fen, uci) => spiegaMossa(m(), fen, uci, { depth: 13 });

  // Collega un pulsante «?» a un riquadro: al tocco mostra la spiegazione della mossa corrente.
  function collega(bottone, box, daiPosizione) {
    bottone.setAttribute('aria-label', 'Perché questa mossa?');
    bottone.title = 'Perché questa mossa?';
    bottone.onclick = async () => {
      const pos = daiPosizione(); if (!pos) return;
      box.innerHTML = '<p class="nota carica">Sto analizzando la mossa…</p>';
      try {
        const s = await perche(pos.fen, pos.uci);
        const l = s.lezione;
        box.innerHTML = s.paragrafi.map((p) => `<p>${esc(p)}</p>`).join('') +
          (l ? `<p class="callout">${l.href ? `<a href="${l.href}">Lezione: ${esc(l.titolo)}</a>` : `Tema: ${esc(l.titolo)}`}${l.puzzle ? ` · <a href="${l.puzzle}">Esercizi su questo tema</a>` : ''}</p>` : '');
      } catch (e) { console.error(e); box.innerHTML = '<p>Non sono riuscito ad analizzare questa mossa. Riprova.</p>'; }
    };
  }
  return { perche, collega, chiudi() { motore?.chiudi(); motore = null; } };
}
