// «Perché?» di una mossa, in italiano semplice e sempre nello stesso ordine:
//  1) che cosa succede dopo la mossa (la risposta concreta dell'avversario e il rischio),
//  2) che cosa era meglio e perché, 3) in sintesi, come cambia la partita (a parole, senza numeri).
// Solo analisi del motore + regole sui motivi (motivi.js): niente AI generativa, nessun costo.
import { Chess } from 'chess.js';
import { winProb } from './engine.js';
import { caratteristiche, descriviMossa, riassumiLinea, temaErrore, giocaUci, elenco } from './motivi.js';
import { NOME_ART, VAL, foto, inPresa } from './scacchi.js';
import { it } from '../../core/notation.js';
import { lezionePerTema } from './temi.js';

export function parolaValutazione(cp, matto) {
  if (matto === 0) return 'scacco matto';
  if (matto != null) return matto > 0 ? `matto in ${Math.abs(matto)}` : `subisce matto in ${Math.abs(matto)}`;
  const a = Math.abs(cp), v = (cp / 100).toFixed(1).replace('.', ',').replace(/^(-?)/, (m) => (cp > 0 ? '+' : m));
  const g = a < 30 ? 'posizione pari' : a < 100 ? 'leggero vantaggio' : a < 250 ? 'vantaggio' : a < 500 ? 'netto vantaggio' : 'vantaggio decisivo';
  return a < 30 ? `${g} (${v})` : `${g} ${cp > 0 ? 'per te' : "per l'avversario"} (${v})`;
}

// «12. Cxe5 Cxe5 13. d4» a partire da una FEN
export function lineaTesto(fen, pv, n = 6) {
  const g = new Chess(fen); const num0 = parseInt(fen.split(' ')[5] || '1', 10);
  let n_ = num0; const out = [];
  for (const u of pv.slice(0, n)) {
    const m = giocaUci(g, u); if (!m) break;
    const pre = m.color === 'w' ? `${n_}. ` : (out.length === 0 ? `${n_}… ` : '');
    out.push(pre + it(m.san));
    if (m.color === 'b') n_++;
  }
  return out.join(' ');
}

const COL = { w: 'il Bianco', b: 'il Nero' };
const avv = (c) => (c === 'w' ? 'b' : 'w');
const pron = (t) => (t === 'q' || t === 'r' ? 'la' : 'lo');
const soloRePedoni = (fen) => !/[nbrqNBRQ]/.test(fen.split(' ')[0]);
const casaPezzo = (x) => `${NOME_ART[x.tipo]} in ${x.casa}`;

// Com'è la partita, a parole, dal punto di vista dei colori (non «per te»: in Revisione si guardano anche le mosse dell'avversario).
// cp/matto: punto di vista di `col` (chi ha appena mosso).
export function statoParole(cp, matto, col) {
  if (matto === 0) return `${COL[col]} ha dato scacco matto`;
  if (matto != null) return matto > 0 ? `${COL[col]} dà matto in ${matto}` : `${COL[avv(col)]} dà matto in ${-matto}`;
  const a = Math.abs(cp ?? 0), chi = (cp ?? 0) > 0 ? COL[col] : COL[avv(col)];
  if (a < 35) return 'la partita è pari';
  if (a < 100) return `${chi} sta un po' meglio`;
  if (a < 220) return `${chi} sta meglio`;
  if (a < 450) return `${chi} sta nettamente meglio`;
  return `${chi} sta vincendo`;
}

async function valuta(motore, fenDopo, depth) {
  const g = new Chess(fenDopo);
  if (g.in_checkmate()) return { cp: null, matto: 0, vittoria: 1, pv: [], terminale: 'matto' };
  if (g.in_stalemate() || g.in_draw()) return { cp: 0, matto: null, vittoria: 0.5, pv: [], terminale: 'patta' };
  const r = await motore.analizza(fenDopo, { depth, multipv: 1 });
  const l = r.linee[0];
  // il punteggio è dal punto di vista di chi muove in fenDopo (l'avversario): lo giriamo
  return {
    cp: l.cp == null ? null : -l.cp, matto: l.matto == null ? null : -l.matto,
    vittoria: 1 - winProb(l.cp ?? 0, l.matto), pv: l.mosse,
  };
}

// Materiale guadagnato (+) o perso (−) da `col` lungo la linea, contando dalla posizione `fen`.
function bilancio(fen, pv, col, max = 8) {
  const rs = riassumiLinea(fen, pv, max);
  return rs.chi === col ? rs.delta : -rs.delta;
}
const pezzoPerso = (n) => (n >= 8 ? 'la Donna' : n >= 5 ? 'una Torre' : n >= 3 ? 'un pezzo' : n >= 2 ? 'due pedoni' : 'un pedone');

// Che cosa succede dopo la mossa peggiore: la risposta dell'avversario e che cosa costa. col = chi ha giocato la mossa.
function cosaSuccede(fen, P, col) {
  const replica = P.v.pv[0];
  const A = COL[avv(col)];
  if (P.v.terminale === 'patta') return { frase: `Dopo ${P.s} la partita finisce patta.`, tema: null };
  if (!replica) return { frase: '', tema: null };
  const tema = temaErrore(fen, P.m, replica, P.v.pv);
  const gp = new Chess(P.fen);
  const rsan = it(gp.move({ from: replica.slice(0, 2), to: replica.slice(2, 4), promotion: replica[4] || 'q' }).san);
  const r = caratteristiche(P.fen, replica);
  const perso = -bilancio(P.fen, P.v.pv, col);          // materiale che perde chi ha giocato P
  const seguito = lineaTesto(P.fen, P.v.pv, 6);
  const mieiInPresaPrima = inPresa(foto(new Chess(P.fen)), col);

  if (P.v.matto != null && P.v.matto < 0) {
    const n = -P.v.matto;
    return { tema, concreto: true, frase: n === 1
      ? `Dopo ${P.s} ${A} dà subito scacco matto con ${rsan}.`
      : `Dopo ${P.s} ${A} ha un attacco che finisce con lo scacco matto in ${n} mosse: ${lineaTesto(P.fen, P.v.pv, 2 * n)}.` };
  }
  if (r?.motivi.some((m) => m.t === 'forchetta')) {
    const f = r.motivi.find((m) => m.t === 'forchetta');
    return { tema, concreto: true, frase: `Dopo ${P.s} ${A} gioca ${rsan} e attacca insieme ${elenco(f.bersagli.map(casaPezzo))}: non si possono salvare tutti${perso >= 1 ? `, e ${COL[col]} perde ${pezzoPerso(perso)}` : ''}.` };
  }
  if (r?.cattura) {
    const x = mieiInPresaPrima.find((y) => y.casa === r.a);
    if (x && perso >= 1) {
      const catture = riassumiLinea(P.fen, P.v.pv, 8).catture.length;
      return { tema, concreto: true, frase: `Con ${P.s} ${COL[col]} lascia ${casaPezzo(x)} ${x.motivo === 'indifeso' ? 'senza difesa' : 'dove un pezzo di valore minore può prenderlo'}: ${A} ${pron(x.tipo)} prende con ${rsan}${perso >= VAL[x.tipo] ? '' : ` e alla fine ${COL[col]} perde ${pezzoPerso(perso)}`}.${catture >= 3 ? ` Il seguito più probabile: ${seguito}.` : ''}` };
    }
  }
  if (r?.motivi.some((m) => m.t === 'inchiodatura')) {
    const x = r.motivi.find((m) => m.t === 'inchiodatura');
    return { tema, concreto: true, frase: `Dopo ${P.s} ${A} gioca ${rsan} e inchioda ${casaPezzo(x)}: quel pezzo non può più muoversi senza scoprire il Re${perso >= 1 ? `, e ${COL[col]} perde ${pezzoPerso(perso)}` : ''}.` };
  }
  if (r?.motivi.some((m) => m.t === 'scoperta')) {
    return { tema, concreto: true, frase: `Dopo ${P.s} ${A} ha ${rsan}, uno scacco di scoperta: mentre il Re si mette al riparo, l'altro pezzo colpisce${perso >= 1 ? ` e ${COL[col]} perde ${pezzoPerso(perso)}` : ''}.` };
  }
  if (perso >= 1) {
    return { tema, concreto: true, frase: `Dopo ${P.s} ${A} risponde ${rsan} e, nel seguito più probabile (${seguito}), ${COL[col]} perde ${pezzoPerso(perso)}.` };
  }
  // nessuna perdita di materiale: che cosa fa di buono la risposta dell'avversario
  const fa = r && descriviMossa(r);
  const tipFinale = soloRePedoni(P.fen) ? ' Nei finali con soli Re e pedoni un passo del Re può cambiare il risultato: conta chi arriva prima davanti ai pedoni.' : '';
  return { tema, frase: `Dopo ${P.s} non si perde materiale, ma ${A} ha una buona risposta: ${rsan}${fa ? `, che ${fa}` : ''}.${tipFinale}` };
}

// Perché la mossa migliore funziona (in una frase) + il seguito.
function percheMeglio(fen, M, P, col) {
  if (M.v.matto === 0) return `Meglio ${M.s}: è scacco matto.`;
  if (M.v.matto != null && M.v.matto > 0) return `Meglio ${M.s}, che porta allo scacco matto in ${M.v.matto}: ${lineaTesto(M.fen, M.v.pv, 2 * M.v.matto - 1)}.`;
  const parti = [];
  const dm = M.c && descriviMossa(M.c);
  if (M.c?.sacrificio) parti.push(`offre ${NOME_ART[M.c.sacrificio]}, ma se ${COL[avv(col)]} lo prende il seguito lo ripaga`);
  else if (dm) parti.push(dm);
  // la stessa risposta che punisce la mossa peggiore qui non funziona: lo diciamo in modo concreto
  const replica = P.v.pv[0];
  if (replica && !parti.length) {
    const g = new Chess(M.fen);
    const mv = g.move({ from: replica.slice(0, 2), to: replica.slice(2, 4), promotion: replica[4] || 'q' });
    if (mv) {
      const gp = new Chess(P.fen); gp.move({ from: replica.slice(0, 2), to: replica.slice(2, 4), promotion: replica[4] || 'q' });
      const deboliP = inPresa(foto(gp), col).map((x) => x.casa);
      const deboliM = new Set(inPresa(foto(g), col).map((x) => x.casa));
      const salvi = deboliP.filter((s) => !deboliM.has(s) && foto(g).get(s));
      if (salvi.length) parti.push(`così, anche dopo ${it(mv.san)}, ${elenco(salvi.map((s) => casaPezzo({ casa: s, tipo: foto(g).get(s).type })))} ${salvi.length > 1 ? 'restano difesi' : 'resta difeso'}`);
    }
  }
  const seg = M.v.pv.length ? ` Il seguito più probabile: ${lineaTesto(M.fen, M.v.pv, 4)}.` : '';
  return `Meglio ${M.s}${parti.length ? ': ' + parti[0] : ', che tiene la posizione più solida'}.${seg}`;
}

/**
 * Confronta due mosse della stessa posizione e spiega perché una è meglio dell'altra.
 * @param {Motore} motore
 * @param {string} fen posizione prima delle mosse
 * @param {string} a mossa «migliore» (UCI)   @param {string} b mossa «alternativa» (UCI), di solito quella giocata
 * @param {{depth?: number, sbagliata?: boolean}} opz
 * @returns {{paragrafi: string[], tema, lezione, a, b, differenza}}
 */
export async function spiega(motore, fen, a, b, opz = {}) {
  const depth = opz.depth ?? 14;
  const g = new Chess(fen); const col = g.turn();
  const ga = new Chess(fen), gb = new Chess(fen);
  const ma = giocaUci(ga, a), mb = giocaUci(gb, b);
  if (!ma || !mb) return { paragrafi: ['Una delle due mosse non è legale in questa posizione.'] };
  if (a === b) return { paragrafi: [`${it(ma.san)} è la mossa migliore.`] };
  const [va, vb] = await Promise.all([valuta(motore, ga.fen(), depth), valuta(motore, gb.fen(), depth)]);
  const sa = it(ma.san), sb = it(mb.san);
  const dif = va.vittoria - vb.vittoria;
  const A = { m: a, s: sa, v: va, c: caratteristiche(fen, a), fen: ga.fen() };
  const B = { m: b, s: sb, v: vb, c: caratteristiche(fen, b), fen: gb.fen() };
  /* opz.sbagliata: il giudizio (più profondo) ha già detto che b è un errore: la spiegazione non lo contraddice
     con «la differenza non conta» né scambia le due mosse per il rumore fra due ricerche diverse */
  const [meglio, peggio] = dif >= 0 || opz.sbagliata ? [A, B] : [B, A];
  const par = [];
  let tema = null, concreto = false;

  if (Math.abs(dif) < 0.03 && !opz.sbagliata) {
    const fb = B.c && descriviMossa(B.c);
    par.push(`Va bene anche ${sb}${fb ? `, che ${fb}` : ''}: il motore preferisce di poco ${sa}, ma la differenza non conta. Scegli la mossa che capisci meglio.`);
  } else {
    // 1) che cosa succede dopo la mossa peggiore
    const cs = cosaSuccede(fen, peggio, col);
    tema = cs.tema; concreto = cs.concreto;
    if (Math.abs(dif) < 0.08 && !(peggio.v.matto != null) && -bilancio(peggio.fen, peggio.v.pv, col) < 1) {
      par.push(`Non è un errore grave, ma ${meglio.s} era più precisa. ${cs.frase}`.trim());
    } else if (cs.frase) par.push(cs.frase);
    // 2) che cosa era meglio e perché
    par.push(percheMeglio(fen, meglio, peggio, col));
    // 3) in sintesi, a parole
    const sm = statoParole(meglio.v.cp, meglio.v.matto, col), sp = statoParole(peggio.v.cp, peggio.v.matto, col);
    if (meglio.v.matto !== 0) {
      const davanti = (meglio.v.cp ?? 0) > 0;
      par.push(sm !== sp ? `In sintesi: con ${meglio.s} ${sm}; con ${peggio.s} ${sp}.`
        : sm === 'la partita è pari' ? `In sintesi: la partita resta pari, ma ${meglio.s} era più precisa.`
        : `In sintesi: ${sm} in tutti e due i casi, ma con ${meglio.s} ${davanti ? 'il vantaggio sarebbe stato più grande' : `${COL[col]} avrebbe resistito meglio`}.`);
    }
  }
  const lezione = tema ? lezionePerTema(tema) : null;
  return { paragrafi: par, tema, lezione, a: { san: sa, ...va }, b: { san: sb, ...vb }, differenza: dif, concreto: !!concreto };
}

/**
 * «Perché?» di una mossa giocata: se è la migliore spiega che cosa fa e che cosa rischiava un'alternativa,
 * altrimenti la confronta con la migliore. È quella usata da Revisione e dalle partite della Biblioteca.
 * @param {Motore} motore
 * @param {string} fen posizione prima della mossa   @param {string} uci mossa giocata
 * @param {{migliore?: string, lineaMigliore?: string[], depth?: number}} opz se manca la migliore la cerca il motore
 * @returns {{paragrafi: string[], lezione, tema}}  il primo paragrafo da solo è già un riassunto
 */
export async function spiegaMossa(motore, fen, uci, opz = {}) {
  const depth = opz.depth ?? 14;
  const col = new Chess(fen).turn();
  let migliore = opz.migliore, linea = opz.lineaMigliore;
  if (!migliore) {
    const r = await motore.analizza(fen, { depth, multipv: 1 });
    migliore = r.linee[0]?.mosse[0]; linea = r.linee[0]?.mosse;
  }
  const car = caratteristiche(fen, uci);
  if (!car) return { paragrafi: ['Mossa non valida in questa posizione.'] };
  const s = it(car.san);
  if (migliore && migliore !== uci) return spiega(motore, fen, migliore, uci, { depth, sbagliata: opz.sbagliata });

  // è la mossa migliore
  if (car.matto) return { paragrafi: [`${s} è scacco matto: la partita finisce qui.`] };
  const par = [];
  const dm = descriviMossa(car);
  const seg = linea?.length > 1 ? lineaTesto(fen, linea, 5) : '';
  if (car.sacrificio) {
    const g1 = new Chess(fen); giocaUci(g1, uci);
    const conMatto = linea && new Chess(fen).turn() && (() => { const gg = new Chess(fen); for (const u of linea.slice(0, 9)) if (!giocaUci(gg, u)) break; return gg.in_checkmate(); })();
    const recupera = linea && bilancio(g1.fen(), linea.slice(1), avv(col), 8) <= 0;
    const poi = conMatto ? 'il seguito porta allo scacco matto' : recupera ? `${COL[col]} recupera subito il materiale` : "l'attacco che segue vale di più";
    par.push(`${s} è la mossa migliore, anche se offre ${NOME_ART[car.sacrificio]}: se ${COL[avv(col)]} ${pron(car.sacrificio)} prende, ${poi}.${seg ? ` Il seguito più probabile: ${seg}.` : ''}`);
  } else {
    par.push(`${s} è la mossa migliore${dm ? `: ${dm}` : ''}.${seg ? ` Il seguito più probabile: ${seg}.` : ''}`);
  }
  // l'alternativa più naturale: serve solo se avrebbe cambiato qualcosa
  const r2 = await motore.analizza(fen, { depth: Math.min(depth, 12), multipv: 3 });
  const alt = r2.linee.find((l) => l.mosse[0] !== uci);
  if (alt) {
    const sp = await spiega(motore, fen, uci, alt.mosse[0], { depth });
    if (Math.abs(sp.differenza ?? 0) < 0.03) {
      par.push(`Andava bene anche ${sp.b.san}: la differenza è minima.`);
    } else if (sp.a.matto > 0 && !(sp.b.matto > 0)) {
      par.push(`Con un'altra mossa, per esempio ${sp.b.san}, il matto sfuma.`);
    } else if (!sp.concreto) {
      par.push(`Le altre mosse erano meno buone: con ${sp.b.san}, per esempio, ${statoParole(sp.b.cp, sp.b.matto, col)}.`);
    } else {
      // le frasi di spiega() parlano dell'alternativa peggiore: la prima dice che cosa sarebbe successo
      const primo = sp.paragrafi[0].replace(/^Non è un errore grave, ma [^.]+\. /, '');
      par.push(`Attenzione all'alternativa: ${primo.replace(/^(Dopo|Con) /, (x) => x.toLowerCase())}`);
    }
    return { paragrafi: par, tema: null, lezione: null };
  }
  return { paragrafi: par, tema: null, lezione: null };
}
