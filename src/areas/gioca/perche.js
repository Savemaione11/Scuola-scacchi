// «Perché ha fatto questa mossa?» riusabile da qualsiasi area (archivio partite storiche, lezioni, Biblioteca).
// Uso:  const sp = creaSpiegatore();  sp.collega(bottone, box, () => ({ fen, uci }));  ...  sp.chiudi() in unmount().
import { Chess } from 'chess.js';
import { Motore } from './engine.js';
import { caricaPesi, probabilita } from './maia.js';
import { spiega, lineaTesto } from './spiega.js';
import { caratteristiche, descriviMossa } from './motivi.js';
import { it } from '../../core/notation.js';

const BASE = import.meta.env?.BASE_URL ?? '/';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function creaSpiegatore({ livello = 1500 } = {}) {
  let motore = null, rete = null;
  const m = () => (motore ||= new Motore());
  const maia = (fen) => (rete ||= caricaPesi(`${BASE}dati/gioca/maia/maia-${livello}.bin`)).then((n) => probabilita(n, new Chess(fen), null));

  // Restituisce { paragrafi:[testo], lezione }
  async function perche(fen, uci) {
    const car = caratteristiche(fen, uci);
    if (!car) return { paragrafi: ['Mossa non valida in questa posizione.'] };
    const r = await m().analizza(fen, { depth: 13, multipv: 2 });
    const [l1, l2] = r.linee;
    const prima = [];
    if (l1.mosse[0] === uci) {
      prima.push(`${it(car.san)} ${descriviMossa(car) || 'mantiene la posizione sotto controllo'}.${car.matto ? '' : ` Linea probabile: ${lineaTesto(fen, l1.mosse, 6)}.`}`);
      if (l2) {
        const sp = await spiega(m(), fen, uci, l2.mosse[0], { maia, livelloMaia: livello });
        return { paragrafi: [...prima, ...sp.paragrafi], lezione: sp.lezione };
      }
      return { paragrafi: prima };
    }
    const sp = await spiega(m(), fen, l1.mosse[0], uci, { maia, livelloMaia: livello });
    const intro = sp.differenza < 0.03 ? [] : [];
    return { paragrafi: [...intro, ...sp.paragrafi], lezione: sp.lezione };
  }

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
