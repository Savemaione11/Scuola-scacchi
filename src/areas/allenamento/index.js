/* Area «Allenamento»: test d'ingresso, puzzle adattivi per tema, ripasso dilazionato (FSRS), profilo delle debolezze. */
import './allenamento.css';
import { menu, scelta } from '../../core/menu.js';
import { giocaPuzzle } from './sessione.js';
import { ripassa, votoPuzzle } from './fsrs.js';
import { registra, debolezze, TEMI } from './profilo.js';
import * as ing from './ingresso.js';
import { elencoFinali, giocaFinale, finaliDaRipassare } from './finali.js';
import * as cieca from './cieca.js';
import { caricaIndice, caricaTema, piuVicino } from './puzzle.js';
import { scegliTema, prossimoPuzzle, ripassiScaduti } from './selezione.js';
import { archivio, leggiProfilo, salvaProfilo, leggiCarte, salvaCarte, leggiVisti, salvaVisti } from './archivio.js';
import { nomeLivello } from '../../core/livelli.js';

const GRUPPI = [
  ['Matti', ['mateIn1', 'mateIn2', 'mateIn3', 'mateIn5', 'backRankMate', 'smotheredMate']],
  ['Tattica', ['fork', 'pin', 'skewer', 'discoveredAttack', 'sacrifice', 'deflection', 'attraction', 'interference', 'clearance', 'xRayAttack', 'trappedPiece', 'hangingPiece', 'quietMove', 'capturingDefender', 'attackingF2F7', 'exposedKing']],
  ['Finali', ['endgame', 'pawnEndgame', 'rookEndgame', 'bishopEndgame', 'knightEndgame', 'queenEndgame', 'promotion', 'advancedPawn']],
  ['Mediogioco', ['middlegame', 'advantage', 'equality', 'crushing', 'defensiveMove', 'zugzwang', 'long', 'veryLong', 'opening']],
];
const SFIDE = [{ v: '-250', nome: 'Più facile' }, { v: '0', nome: 'Adatta a te' }, { v: '250', nome: 'Più difficile' }];
let ferma = null, radice = null;
const stop = () => { if (ferma) { ferma(); ferma = null; } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const vaiA = h => { location.hash = h; };

export function mount(el, ctx) {
  radice = el; stop();
  const sub = (ctx && ctx.sub) || '';
  if (sub === 'ingresso') return ingressoUI(el);
  if (sub === 'allenati') return sessioneUI(el, null);
  if (sub.startsWith('tema/')) return sessioneUI(el, decodeURIComponent(sub.slice(5)));
  if (sub === 'ripasso') return sessioneUI(el, null, true);
  if (sub === 'finali') { elencoFinali(el); return; }
  if (sub.startsWith('finali/')) { ferma = giocaFinale(el, sub.slice(7)); return; }
  if (sub === 'cieca') { ferma = cieca.pagina(el); return; }
  if (sub === 'cieca/mosse') { ferma = cieca.seguireMosse(el); return; }
  if (sub === 'cieca/colori') { ferma = cieca.coloriCase(el); return; }
  return casa(el);
}
export function unmount() { stop(); radice = null; }

/* ---------- pagina principale ---------- */
async function casa(el) {
  const p = leggiProfilo(), carte = leggiCarte(), indice = await caricaIndice();
  if (!radice) return;
  const scaduti = ripassiScaduti(carte).length + Object.entries(carte).filter(([k, c]) => k.startsWith('u:') && c.scad <= Date.now()).length + finaliDaRipassare();
  const fatto = archivio.get('ingresso', null);
  const disponibili = Object.keys(indice).filter(t => TEMI[t]);
  const deb = debolezze(p, disponibili.length ? disponibili : Object.keys(TEMI)).filter(x => x.n > 0);
  const generale = Math.round(p.gen.r);
  const tema = archivio.get('tema', 'auto'), sfida = archivio.get('sfida', 0);
  const vai = tema === 'auto' || !indice[tema] ? '#allenamento/allenati' : '#allenamento/tema/' + encodeURIComponent(tema);
  const barre = lista => lista.map(x => {
    const pct = x.r == null ? 0 : Math.max(4, Math.min(100, (x.r - 400) / 20));
    return `<div class="al-bar${x.dist > 80 && x.fiducia > .3 ? ' deb' : ''}"><span>${esc(x.nome)}</span><span class="trk"><i style="width:${pct}%"></i></span><small>${x.r ?? '–'}</small></div>`;
  }).join('');
  el.innerHTML = `<section class="al-wrap">
    <div class="al-hero"><div><h1>Esercizi su misura</h1></div>
      <div class="stat"><div><b>${fatto || p.gen.n ? generale : '–'}</b><span>il tuo livello</span></div><div><b>${scaduti}</b><span>ripassi di oggi</span></div></div></div>
    ${Object.keys(indice).length ? '' : '<div class="al-vuoto">I puzzle non sono ancora stati caricati in questa versione dell’app: appena ci sono, qui si accendono tutti i pulsanti.</div>'}
    <div class="al-barra"><div class="al-scelte">
      ${scelta('al-tema', [{ v: 'auto', nome: 'Tema scelto per te', d: 'Quelli in cui hai più bisogno' }, ...GRUPPI.flatMap(([g, ts]) => ts.filter(t => indice[t] && TEMI[t]).map(t => ({ v: t, nome: TEMI[t], d: indice[t] + ' esercizi', gruppo: g })))], tema)}
      ${scelta('al-sfida', SFIDE, String(sfida))}
    </div>
    <div class="al-actions">
      ${fatto ? `<a class="btn pri" data-vai href="${vai}">Allenati adesso</a>` : '<a class="btn pri" href="#allenamento/ingresso">Comincia dal test (12 puzzle)</a>'}
      ${scaduti ? `<a class="btn" href="#allenamento/ripasso">Ripasso (${scaduti})</a>` : ''}
      ${menu('Altro', `${fatto ? '<a href="#allenamento/ingresso">Rifai il test d’ingresso</a>' : `<a data-vai href="${vai}">Allenati adesso</a>`}${scaduti ? '' : '<a href="#allenamento/ripasso">Ripasso</a>'}`, 'dx')}</div></div>
    <div class="fn-porte">
      <a class="fn-porta" href="#allenamento/finali"><b>Finali teorici</b><span>Le posizioni da sapere, giocate contro la difesa perfetta della tablebase${finaliDaRipassare() ? ` · ${finaliDaRipassare()} da ripassare` : ''}.</span><i>Apri</i></a>
      <a class="fn-porta" href="#allenamento/cieca"><b>Calcolo alla cieca</b><span>Segui le mosse senza scacchiera e ricostruisci la posizione a mente · ${cieca.statoCieca()}.</span><i>Apri</i></a></div>
    <details class="info"><summary>Come funziona</summary><div>
      <p>Il <b>test d’ingresso</b> sono 12 puzzle che si adattano a come rispondi: serve a trovare il tuo livello di partenza, non è un voto.</p>
      <p>Poi <b>Allenati adesso</b> ti propone puzzle del tema in cui hai più bisogno, sempre alla tua misura.</p>
      <p>Gli errori tornano nel <b>ripasso</b> al momento giusto: ogni puzzle sbagliato ricompare dopo pochi giorni, poi dopo sempre di più, finché non lo sai.</p></div></details>
    <div class="al-card"><h3>I tuoi temi</h3>${deb.length ? barre(deb.slice().sort((a, b) => b.n - a.n).slice(0, 12)) :
      '<p class="al-note">Ancora nessun dato: compariranno dopo i primi puzzle.</p>'}</div>
    ${deb.filter(x => x.dist > 80 && x.fiducia > .3).length ? `<div class="al-card"><h3>Da rinforzare</h3><p class="al-note">Sotto il tuo livello generale.</p>
      <div class="al-actions">${deb.filter(x => x.dist > 80 && x.fiducia > .3).slice(0, 4).map(x => `<a class="btn" href="#allenamento/tema/${encodeURIComponent(x.tema)}">${esc(x.nome)}</a>`).join('')}</div></div>` : ''}
    </section>`;
  const aggiorna = () => {
    const t = el.querySelector('#al-tema').dataset.v, f = el.querySelector('#al-sfida').dataset.v;
    archivio.set('tema', t); archivio.set('sfida', +f);
    const href = t === 'auto' ? '#allenamento/allenati' : '#allenamento/tema/' + encodeURIComponent(t);
    el.querySelectorAll('[data-vai]').forEach(a => { a.href = href; });
  };
  el.querySelector('.al-scelte').addEventListener('change', aggiorna);
}

/* ---------- test d'ingresso ---------- */
async function ingressoUI(el) {
  const indice = await caricaIndice();
  const temi = ing.TEMI_TEST.filter(t => indice[t]);
  if (!temi.length) { el.innerHTML = `<section class="al-wrap"><h1>Test d’ingresso</h1><div class="al-vuoto">Servono i puzzle: non sono ancora stati caricati.</div><a class="btn" href="#allenamento">&larr; Allenamento</a></section>`; return; }
  const t = ing.nuovoTest(); const visti = new Set(); const esiti = [];
  el.innerHTML = `<section class="al-wrap"><div class="al-hero"><div><div class="eyebrow">Test d’ingresso</div><h1>Quanto sei forte?</h1>
    <p class="lead">${ing.DOMANDE} puzzle, senza aiuti, per trovare il tuo punto di partenza.</p></div></div>
    <div class="al-prog" data-prog></div><div data-area></div></section>`;
  const area = el.querySelector('[data-area]'), prog = el.querySelector('[data-prog]');
  const barra = () => { prog.innerHTML = Array.from({ length: ing.DOMANDE }, (_, i) => `<span class="${i < esiti.length ? (esiti[i] ? 'ok' : 'bad') : i === esiti.length ? 'cur' : ''}"></span>`).join(''); };
  async function prossima() {
    barra();
    if (ing.finito(t)) return risultato();
    let tema = temi[t.fatte % temi.length], pz = piuVicino(await caricaTema(tema), t.r, visti);
    if (!pz) for (const alt of temi) { pz = piuVicino(await caricaTema(alt), t.r, visti); if (pz) { tema = alt; break; } }
    if (!pz) return risultato();
    if (!radice) return;
    visti.add(pz.id);
    ferma = giocaPuzzle(area, pz, {
      etichetta: `Domanda ${t.fatte + 1} di ${ing.DOMANDE}`, senzaAiuti: true, mostraTemi: false,
      fine: r => { esiti.push(r.giusto); ing.rispondi(t, { esito: r.giusto ? 1 : 0, rating: pz.r, tema }); barra();
        const n = r.prossimo('<button class="btn pri">Avanti &rarr;</button>'); n.querySelector('button').onclick = prossima; },
    });
  }
  function risultato() {
    const p = leggiProfilo();
    // il punteggio generale parte dalla stima del test; i temi si assestano poi con gli esercizi
    p.gen = { r: Math.round(t.r), n: Math.max(p.gen.n, 6) };
    for (const e of t.esiti) { if (!p.temi[e.tema]) p.temi[e.tema] = { r: p.gen.r, n: 0 }; }
    for (const e of t.esiti) registra(p, { temi: [e.tema], rating: e.rating, esito: e.esito });
    p.gen.r = Math.round(t.r); salvaProfilo(p); archivio.set('ingresso', { quando: Date.now(), r: Math.round(t.r) });
    const liv = ing.livelloPercorso(t.r);
    prog.innerHTML = '';
    area.innerHTML = `<div class="al-card"><div class="eyebrow">Il tuo punto di partenza</div><div class="al-big">${Math.round(t.r)}</div>
      <p>Ti consiglio di cominciare dal livello <b>${nomeLivello(liv)}</b> del percorso. Giusti: ${esiti.filter(Boolean).length} su ${esiti.length}.</p>
      <div class="al-actions"><a class="btn pri" href="#allenamento/allenati">Comincia ad allenarti</a><a class="btn" href="#scuola">Vai al percorso</a><a class="btn" href="#allenamento">Il mio profilo</a></div></div>`;
  }
  prossima();
}

/* ---------- allenamento: ripassi scaduti, poi puzzle adattivi ---------- */
async function sessioneUI(el, temaFisso, soloRipasso = false) {
  const indice = await caricaIndice();
  const disponibili = Object.keys(indice).filter(t => TEMI[t]);
  if (!disponibili.length) { el.innerHTML = `<section class="al-wrap"><h1>Allenamento</h1><div class="al-vuoto">I puzzle non sono ancora stati caricati.</div><a class="btn" href="#allenamento">&larr; Allenamento</a></section>`; return; }
  el.innerHTML = `<section class="al-wrap"><div class="al-hero"><div><div class="eyebrow">${soloRipasso ? 'Ripasso' : temaFisso ? esc(TEMI[temaFisso] || temaFisso) : 'Allenati adesso'}</div>
    <h1 data-t>Pronti?</h1></div><a class="btn" href="#allenamento">Esci</a></div><div data-area></div></section>`;
  const area = el.querySelector('[data-area]');
  let fatti = 0, giusti = 0;
  async function prossima() {
    if (!radice) return;
    const carte = leggiCarte(), visti = leggiVisti(); const p = leggiProfilo();
    let pz = null, ripasso = false;
    const dovuti = ripassiScaduti(carte).filter(id => carte['p:' + id].pz);
    if (dovuti.length && !temaFisso) { pz = carte['p:' + dovuti[0]].pz; ripasso = true; pz = { ...pz }; }
    if (!pz && !soloRipasso) {
      const tema = temaFisso || scegliTema(p, disponibili);
      pz = await prossimoPuzzle(p, tema, visti, undefined, archivio.get('sfida', 0));
      if (!pz) pz = await prossimoPuzzle(p, disponibili[0], [], undefined, archivio.get('sfida', 0));
    }
    if (!pz) { area.innerHTML = `<div class="al-card"><h3>${soloRipasso ? 'Niente da ripassare oggi' : 'Hai finito i puzzle di questo tema'}</h3>
      <p class="al-note">${fatti ? `Oggi: ${giusti} giusti su ${fatti}.` : 'Torna domani: i ripassi arrivano da soli.'}</p><a class="btn pri" href="#allenamento">Torna al profilo</a></div>`; return; }
    ferma = giocaPuzzle(area, pz, {
      etichetta: ripasso ? 'Ripasso' : 'Puzzle',
      fine: r => {
        fatti++; if (r.giusto) giusti++;
        const voto = votoPuzzle({ giusto: r.giusto, aiuti: r.aiuti, secondi: r.secondi });
        const pr = leggiProfilo(); const temi = pz.temi.filter(t => TEMI[t]);
        registra(pr, { temi, rating: pz.r, esito: r.giusto ? (r.aiuti ? 0.5 : 1) : 0 }); salvaProfilo(pr);
        const cs = leggiCarte(), chiave = 'p:' + pz.id;
        if (cs[chiave] || voto <= 2) { cs[chiave] = { ...ripassa(cs[chiave] || null, voto), pz: { id: pz.id, fen: pz.fen, mosse: pz.mosse, r: pz.r, temi: pz.temi, ...(pz.subito ? { subito: true, titolo: pz.titolo, spiegazione: pz.spiegazione, giuste: pz.giuste } : {}) } }; }
        salvaCarte(cs); const vs = leggiVisti(); vs.push(pz.id); salvaVisti(vs);
        const quando = cs[chiave] ? `<span class="al-note"> Tornerà tra ${Math.max(1, Math.round((cs[chiave].scad - Date.now()) / 86400000))} g.</span>` : '';
        const n = r.prossimo(`<button class="btn pri">Prossimo &rarr;</button>${voto <= 2 ? quando : ''}`); n.querySelector('button').onclick = prossima;
        el.querySelector('[data-t]').textContent = `${giusti} giusti su ${fatti}`;
      },
    });
  }
  prossima();
}
