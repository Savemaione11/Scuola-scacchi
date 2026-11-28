/* «I tuoi errori»: le posizioni sbagliate nelle proprie partite (rivedute in Gioca) diventano esercizi
   con ripasso dilazionato. Carte con chiave "e:<idPartita>:<semimossa>" nello stesso archivio dei puzzle,
   ma senza toccare il punteggio dei puzzle: sono posizioni tue, non puzzle tarati. */
import { giocaPuzzle } from './sessione.js';
import { ripassa } from './fsrs.js';
import { leggiCarte, salvaCarte } from './archivio.js';
import { categoria } from './categorie.js';
import { erroriDaRipassare } from '../gioca/api.js';
import { it } from '../../core/notation.js';
import { collegaFen } from '../../core/anteprima.js';
import { Chess } from 'chess.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MAX = 10;

/* Errori da fare oggi: prima quelli già visti e in scadenza, poi i nuovi (dal più pesante). */
export function erroriDovuti(adesso = Date.now()) {
  const carte = leggiCarte();
  let lista = [];
  try { lista = erroriDaRipassare(); } catch (e) { lista = []; }
  const vecchi = lista.filter(e => carte['e:' + e.id] && carte['e:' + e.id].scad <= adesso).sort((a, b) => carte['e:' + a.id].scad - carte['e:' + b.id].scad);
  const nuovi = lista.filter(e => !carte['e:' + e.id]).sort((a, b) => b.perdita - a.perdita);
  return { dovuti: [...vecchi, ...nuovi], tutti: lista, nuovi: nuovi.length };
}

const quando = e => `Contro ${e.partita.avversario}${e.partita.data ? ', ' + new Date(e.partita.data).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }) : ''}`;
function sanDi(fen, uci) { try { const g = new Chess(fen); const m = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' }); return m ? m.san : uci; } catch (e) { return uci; } }
function lineaSan(fen, ucis, max = 4) {
  try { const g = new Chess(fen); const out = []; for (const u of ucis.slice(0, max)) { const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); if (!m) break; out.push(it(m.san)); } return out.join(' '); } catch (e) { return ''; }
}

export function paginaErrori(main, sub, vivo, setFerma) {
  const cat = categoria('errori');
  if (sub) return sessione(main, decodeURIComponent(sub), vivo, setFerma);
  const { dovuti, tutti } = erroriDovuti();
  const riga = e => `<a class="al-rip" href="#allenamento/errori/${encodeURIComponent(e.id)}" data-fen="${esc(e.fen)}" data-txt="${esc(`Mossa ${e.mossa} · che cosa era meglio?`)}"><span class="e" aria-hidden="true">♟️</span>
    <span><b>${esc(quando(e))}</b><small>Alla mossa ${esc(e.mossa)} hai giocato ${esc(it(e.sanGiocata))}</small></span><i class="vai">›</i></a>`;
  main.innerHTML = `<section class="al-wrap al-sez" style="--c:${cat.colore}">
    <div class="al-hero"><h1><span class="h1i al-e" aria-hidden="true">${cat.emoji}</span>${esc(cat.nome)}</h1>
      <div class="al-numeri"><div><b>${dovuti.length}</b><span>da rifare oggi</span></div><div><b>${tutti.length}</b><span>posizioni in tutto</span></div></div></div>
    ${tutti.length ? `${dovuti.length ? `<a class="btn pri big" href="#allenamento/errori/via">Rifai ${Math.min(MAX, dovuti.length)} ${Math.min(MAX, dovuti.length) === 1 ? 'posizione' : 'posizioni'}</a>` : '<p class="al-note">Per oggi hai rifatto tutto: le posizioni torneranno quando starai per dimenticarle.</p>'}
      <div class="al-rips">${(dovuti.length ? dovuti : tutti).slice(0, 12).map(riga).join('')}</div>`
      : `<div class="al-vuoto">Qui finiranno le posizioni in cui hai sbagliato nelle tue partite. <a href="#gioca">Gioca una partita</a> e rivedila con Stockfish: ogni errore serio diventa un esercizio.</div>`}
    <details class="info"><summary>Perché rifare i propri errori</summary><div>
      <p>Gli errori che fai in partita dicono più di qualsiasi test: sono le posizioni che <b>tu</b> non vedi. Rifarle finché la mossa giusta diventa naturale è l’allenamento più mirato che esista.</p>
      <p>Ogni posizione torna dopo qualche giorno; se la risolvi bene si allontana, se sbagli torna presto.</p></div></details>
  </section>`;
  collegaFen(main);
}

function sessione(main, primo, vivo, setFerma) {
  const { dovuti, tutti } = erroriDovuti();
  let coda = primo === 'via' ? dovuti.slice(0, MAX) : [tutti.find(e => e.id === primo), ...dovuti.filter(e => e.id !== primo)].filter(Boolean).slice(0, MAX);
  main.innerHTML = `<section class="fn-gioco"><div class="lhead"><a class="back" href="#allenamento/errori">&larr; I tuoi errori</a><h1>Che cosa era meglio?</h1><span class="al-score" data-t></span></div><div data-area></div></section>`;
  const area = main.querySelector('[data-area]');
  let fatti = 0, giusti = 0;
  const prossima = () => {
    if (!vivo(area)) return;
    const e = coda.shift();
    if (!e) {
      area.innerHTML = `<div class="al-card"><h2>${fatti ? 'Fatto' : 'Niente da rifare'}</h2><p class="al-note">${fatti ? `${giusti} giuste su ${fatti}. Le posizioni sbagliate torneranno presto.` : 'Per oggi non ci sono posizioni in scadenza.'}</p>
        <div class="actions"><a class="btn pri" href="#allenamento/errori">&larr; I tuoi errori</a><a class="btn" href="#gioca">Gioca una partita</a></div></div>`;
      return;
    }
    const meglio = sanDi(e.fen, e.migliore);
    const seguito = e.linea[0] === e.migliore ? lineaSan(e.fen, e.linea, 4).split(' ').slice(1).join(' ') : '';
    const pz = {
      id: 'e:' + e.id, fen: e.fen, mosse: [e.migliore], subito: true, temi: [], r: 0, titolo: 'In partita',
      spiegazione: esc(`${quando(e)}, alla mossa ${e.mossa} hai giocato ${it(e.sanGiocata)}. Era meglio ${it(meglio)}${seguito ? `, con il seguito ${seguito}` : ''}.`),
    };
    setFerma(giocaPuzzle(area, pz, {
      etichetta: `${quando(e)} · mossa ${e.mossa}`, mostraTemi: false,
      fine: r => {
        fatti++; if (r.giusto) giusti++;
        const cs = leggiCarte(), k = 'e:' + e.id;
        cs[k] = ripassa(cs[k] || null, r.giusto ? (r.aiuti ? 2 : 3) : 1);
        salvaCarte(cs);
        const gg = Math.max(1, Math.round((cs[k].scad - Date.now()) / 86400000));
        const n = r.prossimo(`<button class="btn pri">${coda.length ? 'Prossima &rarr;' : 'Fine'}</button><span class="al-note"> Tornerà tra ${gg} g.</span>`);
        n.querySelector('button').onclick = prossima;
        const sc = main.querySelector('[data-t]'); if (sc) sc.textContent = `${giusti} su ${fatti}`;
      },
    }));
  };
  prossima();
}
