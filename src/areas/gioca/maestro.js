// «Il parere del maestro»: riassunto a parole di una partita rivista.
// Fasi (apertura, mediogioco, finale), momenti chiave, occasioni mancate e un consiglio per la prossima partita.
// Solo regole sulle valutazioni di Stockfish già calcolate: nessun costo, nessuna AI generativa.
import './maestro.css';
import { it } from '../../core/notation.js';
import { ETICHETTE_TEMI } from './motivi.js';

const GRAVI = ['errore', 'grave'];
const VALORI = { q: 9, r: 5, b: 3, n: 3 };

// Materiale dei pezzi (senza Re e pedoni) di entrambi i colori: all'inizio 62
function pezzi(fen) {
  let s = 0;
  for (const ch of fen.split(' ')[0].toLowerCase()) s += VALORI[ch] || 0;
  return s;
}
const donne = (fen) => (fen.split(' ')[0].match(/q/gi) || []).length;

export function fase(p) {
  const m = pezzi(p.fenPrima);
  if (m <= 26 || (donne(p.fenPrima) === 0 && m <= 32)) return 'finale';
  if (p.i < 20) return 'apertura';
  return 'mediogioco';
}
export const NOMI_FASI = { apertura: 'Apertura', mediogioco: 'Mediogioco', finale: 'Finale' };

// Il consiglio del maestro per ogni tipo di errore
const CONSIGLI = {
  'pezzo-in-presa': 'Prima di muovere: che cosa attacca l’avversario? Che cosa lasci senza difesa?',
  forchetta: 'Re e pezzi grossi a un salto di cavallo dalla stessa casa? Guarda dove può arrivare il cavallo nemico.',
  inchiodatura: 'Mai un pezzo davanti a Re o Donna sulla linea di un alfiere o di una torre nemica.',
  scoperta: 'Occhio ai pezzi nemici allineati con il tuo Re o la tua Donna: se quello in mezzo si sposta, la linea si apre.',
  matto: 'A ogni mossa guarda prima scacchi e catture contro il tuo Re. Una casa di fuga vale più di un pedone.',
  'scambio-sfavorevole': 'Prima di cambiare conta: chi prende per ultimo e quanto vale quello che dai?',
  finale: 'Nel finale il Re attacca: portalo al centro presto e conta le mosse prima di spingere i pedoni.',
  posizionale: 'Senza tattiche: migliora il tuo pezzo peggiore e chiediti che cosa vuole l’avversario.',
};
const LEZIONI = {
  'pezzo-in-presa': ['valore-pezzi', 'Valore dei pezzi'], forchetta: ['doppio-attacco', 'Il doppio attacco'],
  inchiodatura: ['inchiodatura', 'L’inchiodatura'], scoperta: ['scoperta', 'Scacco di scoperta'], matto: ['scacco-matto', 'Scacco e scaccomatto'],
  'scambio-sfavorevole': ['valore-pezzi', 'Valore dei pezzi'], posizionale: ['attivita-coordinazione-pezzi', 'Attività dei pezzi'],
};

const num = (p) => `${Math.floor(p.i / 2) + 1}${p.col === 'w' ? '.' : '…'}`;
const media = (l) => (l.length ? Math.round(l.reduce((s, p) => s + p.precisione, 0) / l.length) : null);

/**
 * @param rev revisione espansa (plies con fenPrima), @param mio 'w'|'b'|null, @param risultato '1-0'|'0-1'|'1/2-1/2'|'*'
 * @returns {{ verdetto: string[], fasi: {id,nome,prec,errori,n}[], momenti: {i,tipo,titolo,testo}[], consiglio: {testo, lezione}|null }}
 */
export function parere(rev, mio, risultato) {
  const col = mio || 'w';
  const tu = mio ? 'tu' : (col === 'w' ? 'il Bianco' : 'il Nero');
  const miei = rev.plies.filter((p) => p.col === col);
  const loro = rev.plies.filter((p) => p.col !== col);
  const out = { verdetto: [], fasi: [], momenti: [], consiglio: null };
  if (miei.length < 3) return out;

  // fasi
  for (const id of ['apertura', 'mediogioco', 'finale']) {
    const l = miei.filter((p) => fase(p) === id);
    if (l.length >= 2) out.fasi.push({ id, nome: NOMI_FASI[id], prec: media(l), errori: l.filter((p) => GRAVI.includes(p.classe)).length, n: l.length });
  }

  // momenti chiave: i tuoi errori più pesanti, le occasioni mancate dopo un errore avversario
  const errori = miei.filter((p) => GRAVI.includes(p.classe)).sort((a, b) => b.perdita - a.perdita).slice(0, 3);
  for (const p of errori) {
    const t = ETICHETTE_TEMI[p.tema] && !['generico'].includes(p.tema) ? ` · ${ETICHETTE_TEMI[p.tema].toLowerCase()}` : '';
    out.momenti.push({ i: p.i, tipo: 'errore', titolo: `${num(p)} ${it(p.san)}`, testo: `${p.classe === 'grave' ? 'Svista' : 'Errore'}${t} · vittoria ${Math.round(p.pPrima * 100)}% → ${Math.round(p.pDopo * 100)}%` });
  }
  for (const q of loro) {
    if (q.perdita < 0.2) continue;
    const r = rev.plies[q.i + 1];
    if (!r || r.col !== col || r.perdita < 0.1 || out.momenti.some((m) => m.i === r.i)) continue;
    out.momenti.push({ i: r.i, tipo: 'mancata', titolo: `${num(r)} ${it(r.san)}`, testo: `Occasione mancata dopo ${it(q.san)}` });
    if (out.momenti.filter((m) => m.tipo === 'mancata').length >= 2) break;
  }
  out.momenti.sort((a, b) => a.i - b.i);

  // verdetto
  const prec = media(miei);
  const nErr = miei.filter((p) => GRAVI.includes(p.classe)).length;
  // la precisione media premia le partite lunghe e tranquille: gli errori seri pesano di più nel giudizio
  const voto = prec - 4 * nErr - 6 * miei.filter((p) => p.classe === 'grave').length;
  // il giudizio in una parola: precisione ed errori sono già in vista nella testata della revisione
  out.verdetto.push(voto >= 88 ? 'Precisione da maestro.' : voto >= 76 ? 'Partita solida.' : voto >= 60 ? 'Alti e bassi.' : 'Partita difficile.');
  // vantaggio non concretizzato o partita salvata
  const v = rev.valori.map((x) => (col === 'w' ? x : 1 - x));
  const vinta = (risultato === '1-0' && col === 'w') || (risultato === '0-1' && col === 'b');
  const persa = (risultato === '1-0' && col === 'b') || (risultato === '0-1' && col === 'w');
  const iMax = v.indexOf(Math.max(...v));
  if (mio && v[iMax] >= 0.85 && !vinta && risultato !== '*') {
    const p = rev.plies[Math.max(0, iMax - 1)];
    out.verdetto.push(`Dopo ${num(p)} ${it(p.san)} eri in vantaggio decisivo: vittoria sfumata.`);
    out.consiglio = { testo: 'In vantaggio semplifica: cambia i pezzi, non i pedoni, togli il controgioco e poi vinci.', lezione: ['conversione-vantaggio', 'Convertire il vantaggio'] };
  } else if (mio && Math.min(...v) <= 0.15 && !persa && risultato !== '*') {
    out.verdetto.push(vinta ? 'Da persa a vinta: gran rimonta.' : 'Da persa a patta: bel salvataggio.');
  }
  if (!out.consiglio) {
    const conta = new Map();
    for (const p of miei) if (GRAVI.includes(p.classe) && CONSIGLI[p.tema]) conta.set(p.tema, (conta.get(p.tema) || 0) + 1);
    const top = [...conta].sort((a, b) => b[1] - a[1])[0];
    if (top) out.consiglio = { testo: CONSIGLI[top[0]], lezione: LEZIONI[top[0]] || null };
    else if (out.fasi.find((f) => f.id === 'apertura' && f.prec < 75)) out.consiglio = { testo: 'Sviluppa i pezzi verso il centro, arrocca presto e non muovere due volte lo stesso pezzo.', lezione: ['sviluppo-centro', 'Sviluppo e centro'] };
    else if (!nErr) out.consiglio = { testo: 'Nessun errore serio: prova un avversario più forte.', lezione: null };
  }
  return out;
}

/** HTML del riquadro, con pulsanti data-vai="<indice mossa>" per saltare ai momenti chiave. */
export function parereHtml(P, esc, disponibile = () => true) {
  if (!P.verdetto.length) return '';
  const fasi = P.fasi.map((f) => `<div class="ms-fase"><span>${f.nome}</span><i style="--w:${Math.max(4, f.prec)}%" class="${f.prec >= 85 ? 'ok' : f.prec >= 70 ? 'med' : 'ko'}"></i><b>${f.prec}%</b></div>`).join('');
  const momenti = P.momenti.map((m) => `<button type="button" class="ms-mom ${m.tipo}" data-vai="${m.i}"><b>${esc(m.titolo)}</b><span>${esc(m.testo)}</span></button>`).join('');
  const l = P.consiglio?.lezione && disponibile(P.consiglio.lezione[0]) ? ` <a class="lnk" href="#scuola/${P.consiglio.lezione[0]}">Lezione: ${esc(P.consiglio.lezione[1])}</a>` : '';
  return `<details class="ms" open><summary>Il parere del maestro</summary>
    ${P.verdetto.map((x, i) => `<p${i ? '' : ' class="ms-verd"'}>${esc(x)}</p>`).join('')}
    ${P.fasi.length > 1 ? `<div class="ms-fasi">${fasi}</div>` : ''}
    ${momenti ? `<div class="ms-etich">Momenti chiave</div><div class="ms-moms">${momenti}</div>` : ''}
    ${P.consiglio ? `<p class="ms-cons"><b>Prossima volta:</b> ${esc(P.consiglio.testo)}${l}</p>` : ''}
  </details>`;
}
