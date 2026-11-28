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
  'pezzo-in-presa': 'Prima di lasciare la mossa fai il controllo di sicurezza: che cosa attacca l’avversario? Che cosa resta senza difesa dopo la mia mossa?',
  forchetta: 'Quando il Re e un pezzo grosso stanno a un salto di cavallo dalla stessa casa, guarda se un cavallo nemico può arrivarci. Lo stesso vale per i pedoni e la Donna.',
  inchiodatura: 'Non lasciare un pezzo davanti al Re o alla Donna sulla linea di un alfiere o di una torre avversaria: è il bersaglio preferito delle inchiodature.',
  scoperta: 'Controlla i pezzi avversari allineati con il tuo Re o la tua Donna: se quello in mezzo si sposta, la linea si apre.',
  matto: 'A ogni mossa guarda prima gli scacchi e le catture che l’avversario può fare contro il tuo Re. Una casa di fuga per il Re vale spesso più di un pedone.',
  'scambio-sfavorevole': 'Prima di uno scambio conta: chi prende per ultimo e quanto vale ciò che dai rispetto a ciò che ricevi?',
  finale: 'Nel finale il Re diventa un pezzo d’attacco: portalo al centro presto e conta le mosse prima di correre con i pedoni.',
  posizionale: 'Quando non ci sono tattiche, chiediti qual è il tuo pezzo peggiore e come migliorarlo, e che cosa vuole fare l’avversario.',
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
    const t = ETICHETTE_TEMI[p.tema] && !['generico'].includes(p.tema) ? ` (${ETICHETTE_TEMI[p.tema].toLowerCase()})` : '';
    out.momenti.push({ i: p.i, tipo: 'errore', titolo: `${num(p)} ${it(p.san)}`, testo: `${p.classe === 'grave' ? 'Svista' : 'Errore'}${t}: la probabilità di vincere passa dal ${Math.round(p.pPrima * 100)}% al ${Math.round(p.pDopo * 100)}%.` });
  }
  for (const q of loro) {
    if (q.perdita < 0.2) continue;
    const r = rev.plies[q.i + 1];
    if (!r || r.col !== col || r.perdita < 0.1 || out.momenti.some((m) => m.i === r.i)) continue;
    out.momenti.push({ i: r.i, tipo: 'mancata', titolo: `${num(r)} ${it(r.san)}`, testo: `Occasione mancata: l’avversario aveva appena sbagliato con ${it(q.san)}, ma la risposta non ne approfitta.` });
    if (out.momenti.filter((m) => m.tipo === 'mancata').length >= 2) break;
  }
  out.momenti.sort((a, b) => a.i - b.i);

  // verdetto
  const prec = media(miei);
  const nErr = miei.filter((p) => GRAVI.includes(p.classe)).length;
  // la precisione media premia le partite lunghe e tranquille: gli errori seri pesano di più nel giudizio
  const voto = prec - 4 * nErr - 6 * miei.filter((p) => p.classe === 'grave').length;
  const apertura = voto >= 88 ? 'Partita giocata con grande precisione' : voto >= 76 ? 'Una partita solida' : voto >= 60 ? 'Una partita con alti e bassi' : 'Una partita difficile';
  out.verdetto.push(`${apertura}: precisione ${prec}%, ${nErr ? `${nErr} ${nErr === 1 ? 'errore serio' : 'errori seri'}` : 'nessun errore serio'}.`);
  if (out.fasi.length >= 2) {
    const ord = [...out.fasi].sort((a, b) => b.prec - a.prec);
    const [mx, mn] = [ord[0], ord[ord.length - 1]];
    if (mx.prec - mn.prec >= 8) out.verdetto.push(`Il punto forte è stato ${mx.nome === 'Apertura' ? 'l’apertura' : mx.nome === 'Finale' ? 'il finale' : 'il mediogioco'} (${mx.prec}%); il calo arriva ${mn.nome === 'Apertura' ? 'nell’apertura' : mn.nome === 'Finale' ? 'nel finale' : 'nel mediogioco'} (${mn.prec}%).`);
    else out.verdetto.push('Il livello è rimasto simile in tutte le fasi della partita.');
  }
  // vantaggio non concretizzato o partita salvata
  const v = rev.valori.map((x) => (col === 'w' ? x : 1 - x));
  const vinta = (risultato === '1-0' && col === 'w') || (risultato === '0-1' && col === 'b');
  const persa = (risultato === '1-0' && col === 'b') || (risultato === '0-1' && col === 'w');
  const iMax = v.indexOf(Math.max(...v));
  if (mio && v[iMax] >= 0.85 && !vinta && risultato !== '*') {
    const p = rev.plies[Math.max(0, iMax - 1)];
    out.verdetto.push(`Dopo ${num(p)} ${it(p.san)} eri in vantaggio decisivo ma la partita non è finita a tuo favore: vale la pena allenarsi a convertire il vantaggio.`);
    out.consiglio = { testo: 'Quando sei in vantaggio, semplifica: scambia i pezzi (non i pedoni), togli all’avversario il controgioco e solo dopo vai a vincere.', lezione: ['conversione-vantaggio', 'Convertire il vantaggio'] };
  } else if (mio && Math.min(...v) <= 0.15 && !persa && risultato !== '*') {
    out.verdetto.push(vinta ? 'Eri in una posizione persa e l’hai ribaltata: lottare fino in fondo paga.' : 'Eri in una posizione persa e ti sei salvato con la patta: lottare fino in fondo paga.');
  }
  if (!out.consiglio) {
    const conta = new Map();
    for (const p of miei) if (GRAVI.includes(p.classe) && CONSIGLI[p.tema]) conta.set(p.tema, (conta.get(p.tema) || 0) + 1);
    const top = [...conta].sort((a, b) => b[1] - a[1])[0];
    if (top) out.consiglio = { testo: CONSIGLI[top[0]], lezione: LEZIONI[top[0]] || null };
    else if (out.fasi.find((f) => f.id === 'apertura' && f.prec < 75)) out.consiglio = { testo: 'L’apertura è il punto da curare: sviluppa i pezzi verso il centro, arrocca presto e non muovere due volte lo stesso pezzo senza motivo.', lezione: ['sviluppo-centro', 'Sviluppo e centro'] };
    else if (!nErr) out.consiglio = { testo: 'Nessun errore serio: è il momento di provare un avversario un po’ più forte.', lezione: null };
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
    ${P.verdetto.map((x) => `<p>${esc(x)}</p>`).join('')}
    ${P.fasi.length > 1 ? `<div class="ms-fasi">${fasi}</div>` : ''}
    ${momenti ? `<div class="ms-etich">Momenti chiave</div><div class="ms-moms">${momenti}</div>` : ''}
    ${P.consiglio ? `<p class="ms-cons"><b>Per la prossima partita.</b> ${esc(P.consiglio.testo)}${l}</p>` : ''}
  </details>`;
}
