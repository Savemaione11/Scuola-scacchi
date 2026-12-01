/* Area «Allenamento»: solo pratica (il piano del giorno sta nella pagina Oggi). Un riepilogo e un sottomenu di sezioni (aperture, tattica, matti, mediogioco, finali, calcolo),
   più gli errori delle proprie partite e il ripasso. Su PC il sottomenu sta a sinistra, su telefono è una fila di schede in alto.
   Qui vive anche il codice dei Puzzle, che nel menu principale hanno una voce propria (#puzzle, vedi mountPuzzle):
   stessi dati e stessi progressi (chiavi allenamento.*), solo un ingresso diverso. */
import './allenamento.css';
import { giocaPuzzle } from './sessione.js';
import { ripassa, votoPuzzle } from './fsrs.js';
import { registra, debolezze, TEMI } from './profilo.js';
import * as ing from './ingresso.js';
import { finaliHtml, giocaFinale, finaliDaRipassare, mini } from './finali.js';
import * as cieca from './cieca.js';
import { caricaIndice, caricaTema, piuVicino } from './puzzle.js';
import { iconaSezione } from '../biblioteca/icone.js';
import { scegliTema, prossimoPuzzle, ripassiScaduti } from './selezione.js';
import { archivio, leggiProfilo, salvaProfilo, leggiCarte, salvaCarte, leggiVisti, salvaVisti } from './archivio.js';
import { puzzleDelGiorno } from './api.js';
import { CATEGORIE, ESERCIZI, PUZZLE, RIEPILOGO, categoria, temiDi, categoriaDelTema, SPIEGA } from './categorie.js';
import * as aperture from '../aperture/index.js';
import * as R from '../aperture/repertorio.js';
import * as S from '../aperture/srs.js';
import { store } from '../../core/store.js';
import { nomeLivello, pips } from '../../core/livelli.js';
import { salvaCopia, annullaCaricamento } from '../../core/backup.js';
import { avviso } from '../../core/avviso.js';
import { collegaFen } from '../../core/anteprima.js';
import { paginaErrori, erroriDovuti } from './errori.js';

const FEN_INIZIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const FEN_ITALIANA = 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';
const FEN_MATTO = '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1';
const FEN_FINALE = '8/8/8/4k3/8/4K3/4P3/8 w - - 0 1';
const SFIDE = [{ v: -250, nome: 'Più facile' }, { v: 0, nome: 'Adatta a te' }, { v: 250, nome: 'Più difficile' }];
let ferma = null, radice = null;
const stop = () => { if (ferma) { ferma(); ferma = null; } };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const livDi = r => ing.livelloPercorso(r);
const vivo = el => radice && radice.contains(el);

/* ---------- dove siamo: dalla rotta alla sezione ---------- */
function sezioneDi(sub) {
  const [a, b] = sub.split('/');
  if (!a) return '';
  if (a === 'aperture') return 'aperture';
  if (a === 'cieca') return 'calcolo';
  if (a === 'tema') return categoriaDelTema(decodeURIComponent(b || ''))?.id || '';
  if (a === 'mix') return categoria(b) ? b : '';
  return categoria(a) ? a : '';
}

/* Quante cose tornano oggi, per area. */
export function contaRipassi(adesso = Date.now()) {
  const carte = leggiCarte();
  const puzzle = ripassiScaduti(carte, adesso).length;
  const unita = Object.entries(carte).filter(([k, c]) => k.startsWith('u:') && c.scad <= adesso).length;
  const finali = finaliDaRipassare();
  let ap = 0;
  try { const cs = store.get('aperture.carte', {}); ap = R.carte(R.leggi()).filter(c => S.scaduta(cs[c.chiave], adesso)).length; } catch (e) { ap = 0; }
  let errori = 0;
  try { errori = erroriDovuti(adesso).dovuti.length; } catch (e) { errori = 0; }
  return { puzzle, unita, finali, aperture: ap, errori, tot: puzzle + unita + finali + ap + errori };
}

function menuLaterale(sez, sub) {
  const rip = contaRipassi().tot;
  const voce = (c, extra = '') => `<a href="#allenamento${c.id ? '/' + c.id : ''}" class="al-v${sez === c.id ? ' on' : ''}" style="--c:${c.colore || 'var(--accent)'}" title="${esc(c.nome)}"${sez === c.id ? ' aria-current="page"' : ''}>
    <span class="e" aria-hidden="true">${c.emoji}</span><span class="t">${esc(c.nome)}</span>${extra}</a>`;
  const apSub = sez === 'aperture' ? (() => {
    const v = sub.split('/')[1] || '';
    const on = x => (x === 'preferiti' ? ['preferiti', 'repertorio', 'ripasso'].includes(v) : x === 'esplora' ? v === 'esplora' : !['esplora', 'preferiti', 'repertorio', 'ripasso'].includes(v));
    return `<div class="al-subv">${[['', 'Scopri'], ['esplora', 'Esplora'], ['preferiti', 'Preferiti']].map(([x, t]) => `<a href="#aperture${x ? '/' + x : ''}" class="${on(x) ? 'on' : ''}">${t}</a>`).join('')}</div>`;
  })() : '';
  return `<nav class="al-side" aria-label="Sezioni dell’allenamento">
    ${voce(RIEPILOGO)}
    <div class="al-sep">Per argomento</div>
    ${CATEGORIE.map(c => voce(c) + (c.id === 'aperture' ? apSub : '')).join('')}
    <div class="al-sep">Esercizi</div>
    ${ESERCIZI.map(c => voce(c, c.id === 'ripasso' && rip ? `<span class="al-badge">${rip}</span>` : '')).join('')}
  </nav>`;
}

export function mount(el, ctx) {
  radice = el; stop();
  const sub = (ctx && ctx.sub) || '';
  const sez = sezioneDi(sub);
  const col = categoria(sez)?.colore;
  el.innerHTML = `<div class="al-shell" data-sez="${sez || 'riepilogo'}">${menuLaterale(sez, sub)}<div class="al-main"${col ? ` style="--accent:${col};--accent-soft:color-mix(in srgb,${col} 16%,transparent);--sq-hl:color-mix(in srgb,${col} 60%,transparent)"` : ''}></div></div>`;
  const nav = el.querySelector('.al-side .on');
  if (nav && window.matchMedia('(max-width:900px)').matches) nav.scrollIntoView({ block: 'nearest', inline: 'center' });
  pagina(el.querySelector('.al-main'), sub);
}
export function unmount() { stop(); radice = null; }

/* ---------- area «Puzzle» (voce propria del menu) ----------
   #puzzle              pagina dei puzzle: su misura, del giorno, test d'ingresso, per tema
   #puzzle/allenati     sessione su misura (prima i ripassi scaduti)
   #puzzle/tema/<t>     sessione su un tema · #puzzle/ingresso · #puzzle/giorno */
export function mountPuzzle(el, ctx) {
  radice = el; stop();
  const sub = (ctx && ctx.sub) || '';
  const [a, b] = sub.split('/');
  el.innerHTML = `<div class="pz-area" style="--accent:${PUZZLE.colore};--accent-soft:color-mix(in srgb,${PUZZLE.colore} 16%,transparent);--sq-hl:color-mix(in srgb,${PUZZLE.colore} 60%,transparent)"><div class="al-main"></div></div>`;
  const main = el.querySelector('.al-main');
  if (a === 'allenati') return sessioneUI(main, { titolo: 'Puzzle su misura', esci: '#puzzle', nomeEsci: 'Puzzle' });
  if (a === 'ingresso') return ingressoUI(main);
  if (a === 'giorno') return giornoUI(main);
  if (a === 'tema' && b) { const t = decodeURIComponent(b); return sessioneUI(main, { temi: [t], titolo: TEMI[t] || t, esci: '#puzzle', nomeEsci: 'Puzzle' }); }
  if (a === 'mix' && categoria(b) && categoria(b).temi) { const cat = categoria(b); return sessioneUI(main, { temi: temiDi(cat), titolo: `${cat.nome}: un po’ di tutto`, esci: '#puzzle', nomeEsci: 'Puzzle' }); }
  return paginaPuzzle(main);
}

function pagina(main, sub) {
  const [a, b, c] = sub.split('/');
  if (!a) return riepilogo(main);
  if (a === 'aperture') {
    aperture.mount(main, { sub: sub.split('/').slice(1).join('/') });
    ferma = () => aperture.unmount();
    const h = main.querySelector('h1');
    if (h) h.insertAdjacentHTML('afterbegin', '<span class="h1i al-e" aria-hidden="true">📖</span>');
    if (!b) main.insertAdjacentHTML('beforeend', `<a class="al-rip" href="#allenamento/tema/opening" data-fen="${FEN_ITALIANA}" data-txt="Esempio: punisci l’errore d’apertura"><span class="e" aria-hidden="true">🧩</span>
      <span><b>Puzzle d’apertura</b><small>${esc(SPIEGA.opening)}</small></span><i class="vai">›</i></a>`);
    collegaFen(main);
    return;
  }
  if (a === 'finali' && b) { ferma = giocaFinale(main, b); return; }
  if (a === 'cieca' && b === 'mosse') { ferma = cieca.seguireMosse(main); return; }
  if (a === 'cieca' && b === 'colori') { ferma = cieca.coloriCase(main); return; }
  if (a === 'cieca') return paginaSezione(main, categoria('calcolo'));
  if (a === 'tema' && b) {
    const t = decodeURIComponent(b), cat = categoriaDelTema(t);
    return sessioneUI(main, { temi: [t], titolo: TEMI[t] || t, esci: cat ? '#allenamento/' + cat.id : '#puzzle', nomeEsci: cat ? cat.nome : 'Puzzle' });
  }
  if (a === 'mix' && categoria(b)) {
    const cat = categoria(b);
    return sessioneUI(main, { temi: temiDi(cat), titolo: `${cat.nome}: un po’ di tutto`, esci: '#allenamento/' + cat.id, nomeEsci: cat.nome });
  }
  if (a === 'ripasso' && b === 'puzzle') return sessioneUI(main, { soloRipasso: true, titolo: 'Ripasso dei puzzle', esci: '#allenamento/ripasso', nomeEsci: 'Ripasso' });
  if (a === 'ripasso') return paginaRipasso(main);
  if (a === 'errori') return paginaErrori(main, sub.split('/').slice(1).join('/'), vivo, f => { ferma = f; });
  if (categoria(a)) return paginaSezione(main, categoria(a));
  return riepilogo(main);
}

/* ---------- pezzi comuni ---------- */
const titolo = (c, testo = c.nome) => `<h1><span class="h1i al-e" aria-hidden="true">${c.emoji}</span>${esc(testo)}</h1>`;

/* Livello medio di una sezione (sui temi provati almeno 3 volte). */
function livelloSezione(p, cat) {
  const v = temiDi(cat).map(t => p.temi[t]).filter(x => x && x.n >= 3);
  if (!v.length) return null;
  return Math.round(v.reduce((a, x) => a + x.r, 0) / v.length);
}
function statoSezione(p, cat) {
  if (cat.id === 'errori') { const { dovuti, tutti } = erroriDovuti(); return tutti.length ? (dovuti.length ? `${dovuti.length} da rifare oggi` : 'Niente per oggi') : 'Arrivano dalle tue partite'; }
  if (cat.id === 'ripasso') { const n = contaRipassi().tot; return n ? `${n} da ripassare oggi` : 'Niente per oggi'; }
  if (cat.id === 'puzzle') return p.gen.n ? `${pips(livDi(p.gen.r))} ${esc(nomeLivello(livDi(p.gen.r)))}` : 'Comincia dal test';
  if (cat.id === 'aperture') { const n = R.leggi().linee.length; return n ? `${n} ${n === 1 ? 'linea' : 'linee'} nei preferiti` : 'Nessun preferito'; }
  if (cat.id === 'calcolo') { const s = cieca.datiCieca(); if (s.prove) return `Alla cieca: ${s.n} mosse`; }
  if (cat.id === 'finali') { const f = finaliHtml(); if (f.fatti) return `${f.fatti} finali su ${f.totale}`; }
  const r = livelloSezione(p, cat);
  return r == null ? 'Da scoprire' : `${pips(livDi(r))} ${esc(nomeLivello(livDi(r)))}`;
}

function sfidaHtml() {
  const s = +archivio.get('sfida', 0);
  return `<div class="al-seg" role="radiogroup" aria-label="Difficoltà">${SFIDE.map(x => `<button type="button" role="radio" aria-checked="${x.v === s}" data-s="${x.v}" class="${x.v === s ? 'on' : ''}">${x.nome}</button>`).join('')}</div>`;
}
function collegaSfida(el) {
  el.querySelectorAll('.al-seg [data-s]').forEach(b => b.onclick = () => {
    archivio.set('sfida', +b.dataset.s);
    el.querySelectorAll('.al-seg [data-s]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
  });
}

/* Anteprima al passaggio del mouse: una posizione d'esempio del tema, vicina al livello del giocatore. */
function collegaAnteprime(el) {
  if (!window.matchMedia('(hover:hover)').matches) return;
  el.querySelectorAll('[data-prev]').forEach(a => {
    a.addEventListener('mouseenter', async () => {
      const box = a.querySelector('.al-prev');
      if (!box || box.dataset.ok) return;
      box.dataset.ok = '1';
      const t = a.dataset.prev, p = leggiProfilo();
      const elenco = await caricaTema(t);
      const pz = piuVicino(elenco, (p.temi[t] || p.gen).r, new Set());
      if (!pz) { box.remove(); return; }
      let fen = pz.fen, lato;
      if (!pz.subito) { const { Chess } = await import('chess.js'); const g = new Chess(pz.fen); const m = pz.mosse[0]; g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] }); fen = g.fen(); }
      lato = fen.split(' ')[1];
      box.innerHTML = `${mini(fen, lato)}<span>Muove il ${lato === 'w' ? 'Bianco' : 'Nero'} · clicca per provare</span>`;
      box.classList.add('pronta');
    });
  });
}

function temaCard(t, indice, p) {
  const v = p.temi[t];
  const st = v && v.n >= 3 ? `${pips(livDi(v.r))} ${esc(nomeLivello(livDi(v.r)))}` : v && v.n ? 'Appena cominciato' : 'Da scoprire';
  return `<a class="al-tema" href="#allenamento/tema/${encodeURIComponent(t)}" data-prev="${t}">
    <span class="al-prev" aria-hidden="true"></span>
    <b>${esc(TEMI[t] || t)}</b><span class="d">${esc(SPIEGA[t] || '')}</span>
    <span class="st"><span>${st}</span><small>${(indice[t] || 0).toLocaleString('it')} esercizi</small></span></a>`;
}

/* Il consiglio del maestro per una sezione: prima un tema debole, poi il prossimo mai provato, nell'ordine di studio. */
function consiglio(p, cat, indice) {
  const temi = temiDi(cat).filter(t => indice[t]);
  if (!temi.length) return null;
  const deb = debolezze(p, temi).find(x => x.dist > 80 && x.fiducia > .3);
  if (deb) return { t: deb.tema, perche: 'Qui sei sotto il tuo livello generale: vale la pena rinforzarlo.' };
  const nuovo = temi.find(t => !p.temi[t] || p.temi[t].n < 4);
  if (nuovo) return { t: nuovo, perche: temi.indexOf(nuovo) === 0 ? 'È il primo tema da conoscere in questa sezione.' : 'È il prossimo tema da scoprire, nell’ordine di studio.' };
  const d = debolezze(p, temi)[0];
  return { t: d.tema, perche: 'È il tema di questa sezione in cui hai più margine.' };
}

/* ---------- riepilogo ---------- */
const IC_AL={strategia:'piani'}; /* icona della Biblioteca usata per ogni sezione dell'Allenamento */
async function riepilogo(main) {
  const p = leggiProfilo(), indice = await caricaIndice();
  if (!vivo(main)) return;
  const fatto = archivio.get('ingresso', null), conta = contaRipassi();
  const r = Math.round(p.gen.r), haDati = fatto || p.gen.n;
  const oggiN = p.storia.filter(([t]) => new Date(t).toDateString() === new Date().toDateString()).length;
  const tile = c => `<a class="al-tile" href="#allenamento/${c.id}" style="--c:${c.colore}">
      <span class="al-ic" aria-hidden="true">${iconaSezione(IC_AL[c.id]||c.id)}</span><b>${esc(c.nome)}</b><small>${esc(c.breve)}</small>
      <span class="st">${statoSezione(p, c)}</span>
      <span class="al-chips">${(c.temi ? temiDi(c).filter(t => indice[t]).slice(0, 6).map(t => TEMI[t])
        : [`Puzzle: ${conta.puzzle}`, `Finali: ${conta.finali}`, `Aperture: ${conta.aperture}`, `Lezioni: ${conta.unita}`]).map(t => `<i>${esc(t)}</i>`).join('')}</span></a>`;
  const fase = id => tile(categoria(id));
  const deb = debolezze(p, Object.keys(indice).filter(t => TEMI[t])).filter(x => x.n >= 3);
  const forti = deb.slice().sort((a, b) => b.r - a.r).slice(0, 3), deboli = deb.filter(x => x.dist > 40).slice(0, 3);
  main.innerHTML = `<section class="al-wrap">
    <div class="al-hero"><h1>Allenamento</h1>
      <div class="al-numeri">
        <div><b>${haDati ? `${pips(livDi(r))}` : '–'}</b><span>${haDati ? `${esc(nomeLivello(livDi(r)))} · ${r} punti` : 'Livello da scoprire'}</span></div>
        <div><b>${oggiN}</b><span>puzzle oggi</span></div>
        <a href="#allenamento/ripasso"><b>${conta.tot}</b><span>da ripassare</span></a>
      </div></div>
    ${Object.keys(indice).length ? '' : '<div class="al-vuoto">I puzzle non sono ancora stati caricati in questa versione dell’app.</div>'}
    <div class="al-mappa">
      <div class="al-fasi"><span class="al-fase">Le tre fasi della partita</span>
        <div class="al-riga">${fase('aperture')}<i class="al-freccia" aria-hidden="true"></i>${fase('strategia')}<i class="al-freccia" aria-hidden="true"></i>${fase('finali')}</div></div>
      <div class="al-fasi"><span class="al-fase">Le abilità che servono in ogni fase</span>
        <div class="al-riga">${fase('tattica')}${fase('matti')}${fase('calcolo')}</div></div>
      <div class="al-fasi"><span class="al-fase">Esercizi</span>
        <div class="al-riga">${ESERCIZI.map(tile).join('')}</div></div>
    </div>
    ${deb.length ? `<div class="al-card"><h2>Punti forti e da rinforzare</h2><div class="al-fd">
      <div><h3>Forti</h3>${forti.map(x => `<a href="#allenamento/tema/${encodeURIComponent(x.tema)}">${pips(livDi(x.r))} ${esc(x.nome)}</a>`).join('')}</div>
      <div><h3>Da rinforzare</h3>${deboli.length ? deboli.map(x => `<a href="#allenamento/tema/${encodeURIComponent(x.tema)}">${pips(livDi(x.r))} ${esc(x.nome)}</a>`).join('') : '<p class="al-note">Nessun tema sotto il tuo livello: ottimo.</p>'}</div></div></div>` : ''}
  </section>`;
  collegaFen(main);
}

/* ---------- pagina di una sezione ---------- */
async function paginaSezione(main, cat) {
  const p = leggiProfilo(), indice = await caricaIndice();
  if (!vivo(main)) return;
  const cons = consiglio(p, cat, indice);
  let extra = '';
  if (cat.id === 'finali') {
    const f = finaliHtml();
    extra = `<h2 class="al-h2">Finali da sapere <small>${f.fatti} su ${f.totale}</small></h2>
      ${f.cons ? `<div class="al-actions"><a class="btn pri" href="#allenamento/finali/${f.cons.id}">${esc(f.consTesto)}</a></div>` : ''}
      ${f.gruppi}${f.come}`;
  }
  if (cat.id === 'calcolo') {
    const s = cieca.datiCieca();
    extra = `<h2 class="al-h2">Scacchiera a mente</h2><div class="al-temi">
      <a class="al-tema grande" href="#allenamento/cieca/mosse"><span class="al-prev pronta" aria-hidden="true">${mini('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', 'w')}<span>Guarda bene… poi la scacchiera sparisce</span></span><span class="e" aria-hidden="true">🙈</span><b>Seguire le mosse</b>
        <span class="d">Guardi una posizione di una partita vera, poi la scacchiera sparisce e ti leggo alcune mosse. Alla fine: dov’è finito un pezzo?</span>
        <span class="st"><span>${s.prove ? `${s.n} mosse alla volta · record ${s.migliore || s.n}` : 'Da scoprire'}</span><small>${s.prove ? `${s.giuste} giuste su ${s.prove}` : 'Si parte da 3 mosse'}</small></span></a>
      <a class="al-tema grande" href="#allenamento/cieca/colori"><span class="al-prev pronta al-prev-casa" aria-hidden="true">${mini('8/8/8/8/8/8/8/8 w - - 0 1', 'w')}<span>e4 è chiara o scura?</span></span><span class="e" aria-hidden="true">⬛</span><b>Colore delle case</b>
        <span class="d">Dieci domande veloci: di che colore è e4? E h7? È la base per vedere le diagonali senza scacchiera.</span>
        <span class="st"><span>${s.colori ? `Record: ${s.colori} su 10` : 'Da scoprire'}</span><small>Riscaldamento</small></span></a></div>
      <details class="info"><summary>Come allenare il calcolo</summary><div>
        <p>Nel <b>seguire le mosse</b> la lunghezza si adatta: se rispondi giusto aggiungo una mossa, se sbagli ne tolgo una. I maestri arrivano a seguirne dieci o più.</p>
        <p>Non muovere i pezzi con le dita sulla scacchiera e prova a rivedere la posizione «come una fotografia» prima di ogni mossa. Nelle <b>combinazioni lunghe</b> calcola tutta la sequenza prima di toccare un pezzo.</p></div></details>`;
  }
  const gruppi = (cat.temi || []).map(([g, ts]) => {
    const v = ts.filter(t => indice[t] && TEMI[t]);
    return v.length ? `<h2 class="al-h2">${esc(g)}</h2><div class="al-temi">${v.map(t => temaCard(t, indice, p)).join('')}</div>` : '';
  }).join('');
  const nTemi = temiDi(cat).filter(t => indice[t]).length;
  main.innerHTML = `<section class="al-wrap al-sez" style="--c:${cat.colore}">
    <div class="al-hero">${titolo(cat)}<div class="al-numeri"><div><b>${statoSezione(p, cat)}</b><span>il tuo livello qui</span></div></div></div>
    ${cons ? `<div class="al-consiglio"><span class="e" aria-hidden="true">♟️</span><div><small>Il consiglio del maestro</small><b>${esc(TEMI[cons.t])}</b><span>${esc(cons.perche)}</span></div>
      <div class="al-actions"><a class="btn pri" href="#allenamento/tema/${encodeURIComponent(cons.t)}">Allenati</a>${nTemi > 1 ? `<a class="btn" href="#allenamento/mix/${cat.id}">Un po’ di tutto</a>` : ''}</div></div>
      <div class="al-diff"><span>Difficoltà dei puzzle</span>${sfidaHtml()}</div>` : ''}
    ${cat.id === 'finali' || cat.id === 'calcolo' ? extra : ''}
    ${gruppi}
  </section>`;
  collegaSfida(main); collegaAnteprime(main);
}

/* ---------- Puzzle ---------- */
async function paginaPuzzle(main) {
  const p = leggiProfilo(), indice = await caricaIndice();
  if (!vivo(main)) return;
  const fatto = archivio.get('ingresso', null), r = Math.round(p.gen.r);
  const deb = debolezze(p, Object.keys(indice).filter(t => TEMI[t])).filter(x => x.n > 0);
  const barre = deb.slice().sort((a, b) => b.n - a.n).slice(0, 10).map(x => {
    const pct = x.r == null ? 0 : Math.max(4, Math.min(100, (x.r - 400) / 20));
    return `<a class="al-bar${x.dist > 80 && x.fiducia > .3 ? ' deb' : ''}" href="#allenamento/tema/${encodeURIComponent(x.tema)}"><span>${esc(x.nome)}</span><span class="trk"><i style="width:${pct}%"></i></span><small>${x.r ?? '–'}</small></a>`;
  }).join('');
  const cat = PUZZLE;
  /* i temi per argomento: un menu a comparsa per sezione, ogni tema apre una sessione di puzzle */
  const perTema = CATEGORIE.map(c => {
    const ts = temiDi(c).filter(t => indice[t] && TEMI[t]);
    if (!ts.length) return '';
    return `<details class="pz-gr" style="--c:${c.colore}"><summary><span class="al-ic" aria-hidden="true">${iconaSezione(IC_AL[c.id]||c.id)}</span><b>${esc(c.nome)}</b><small>${ts.length} ${ts.length === 1 ? 'tema' : 'temi'}</small></summary>
      <div class="pz-temi">${ts.length > 1 ? `<a href="#puzzle/mix/${c.id}" class="pz-mix">Un po’ di tutto</a>` : ''}${ts.map(t => `<a href="#puzzle/tema/${encodeURIComponent(t)}" title="${esc(SPIEGA[t] || '')}">${esc(TEMI[t])}<small>${(indice[t] || 0).toLocaleString('it')}</small></a>`).join('')}</div></details>`;
  }).join('');
  main.innerHTML = `<section class="al-wrap al-sez" style="--c:${cat.colore}">
    <div class="al-hero"><h1>Puzzle</h1><div class="al-numeri">
      <div><b>${fatto || p.gen.n ? pips(livDi(r)) : '–'}</b><span>${fatto || p.gen.n ? `${esc(nomeLivello(livDi(r)))} · ${r} punti` : 'Livello da scoprire'}</span></div>
      <div><b>${p.gen.n}</b><span>puzzle fatti</span></div></div></div>
    <div class="al-pz3">
      <div class="al-card al-big-c"><h2><span class="e" aria-hidden="true">🧩</span> Puzzle su misura</h2>
        <p class="al-note">Ti propongo i temi in cui hai più bisogno, alla tua misura. Gli errori tornano nel ripasso.</p>
        ${sfidaHtml()}
        <div class="al-actions">${fatto ? '<a class="btn pri" href="#puzzle/allenati">Allenati adesso</a>' : '<a class="btn pri" href="#puzzle/ingresso">Comincia dal test</a><a class="btn" href="#puzzle/allenati">Salta il test</a>'}</div></div>
      <div class="al-card al-test"><span class="e" aria-hidden="true">🎯</span><div><h2>Test d’ingresso</h2>
        <p class="al-note">${fatto ? `Fatto il ${new Date(fatto.quando).toLocaleDateString('it')}: partivi da ${fatto.r} punti.` : `${ing.DOMANDE} puzzle senza aiuti, che si adattano a come rispondi: trovano il tuo livello di partenza.`}</p></div>
        <a class="btn" href="#puzzle/ingresso">${fatto ? 'Rifai il test' : 'Fai il test'}</a></div>
      <a class="al-card al-giorno" href="#puzzle/giorno" data-giorno><h2>Puzzle del giorno</h2><span class="al-giorno-b"></span><small data-gtxt>…</small></a>
    </div>
    ${perTema ? `<h2 class="al-h2">Puzzle per tema</h2><div class="pz-grs">${perTema}</div>` : ''}
    <div class="al-card"><h2>I tuoi temi</h2>${barre || '<div class="vuoto"><span class="ve" aria-hidden="true">🎯</span><p>I tuoi temi compariranno dopo i primi puzzle, dal più debole al più forte.</p><a class="btn" href="#puzzle/allenati">Inizia con i puzzle</a></div>'}</div>
    <details class="info"><summary>Come funziona</summary><div>
      <p>Il <b>test d’ingresso</b> serve a trovare il tuo livello di partenza, non è un voto. Poi ogni puzzle sposta un poco il tuo punteggio, tema per tema.</p>
      <p>I <b>puzzle su misura</b> scelgono il tema in cui hai più bisogno e una difficoltà con cui riesci circa tre volte su quattro: abbastanza difficili da insegnarti qualcosa.</p>
      <p>Ogni puzzle sbagliato torna nel <b>ripasso</b> dopo pochi giorni, poi sempre più di rado, finché non lo sai.</p></div></details>
  </section>`;
  collegaSfida(main);
  puzzleDelGiorno().then(g => {
    const a = main.querySelector('[data-giorno]');
    if (!a || !vivo(a)) return;
    if (!g) { a.remove(); return; }
    import('chess.js').then(({ Chess }) => {
      let fen = g.pz.fen;
      if (!g.pz.subito) { const c = new Chess(fen); const m = g.pz.mosse[0]; c.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] }); fen = c.fen(); }
      a.querySelector('.al-giorno-b').innerHTML = mini(fen, fen.split(' ')[1]);
      a.querySelector('[data-gtxt]').innerHTML = g.fatto ? `${g.fatto.ok ? 'Risolto' : 'Da rivedere'} · ${esc(g.nome)}` : `${esc(g.nome)} · muove il ${fen.split(' ')[1] === 'w' ? 'Bianco' : 'Nero'}`;
    });
  });
}

/* ---------- Ripasso: tutto quello che torna oggi, da ogni sezione ---------- */
function paginaRipasso(main) {
  const c = contaRipassi(), cat = categoria('ripasso');
  const riga = (emoji, nome, n, href, testo, fen, did) => `<a class="al-rip${n ? '' : ' zero'}" href="${href}" data-fen="${fen}" data-txt="${did}"><span class="e" aria-hidden="true">${emoji}</span>
    <span><b>${nome}</b><small>${n ? testo : 'Niente in scadenza'}</small></span><span class="n">${n}</span><i class="vai">›</i></a>`;
  main.innerHTML = `<section class="al-wrap al-sez" style="--c:${cat.colore}">
    <div class="al-hero">${titolo(cat)}<div class="al-numeri"><div><b>${c.tot}</b><span>da ripassare oggi</span></div></div></div>
    <div class="al-rips">
      ${riga('🎯', 'Errori delle tue partite', c.errori, '#allenamento/errori', 'Le posizioni che hai sbagliato giocando', FEN_ITALIANA, 'Esempio di posizione')}
      ${riga('🧩', 'Puzzle sbagliati', c.puzzle, '#allenamento/ripasso/puzzle', 'Li rigiochi uno dopo l’altro', FEN_MATTO, 'Esempio di puzzle')}
      ${riga('🏁', 'Finali teorici', c.finali, '#allenamento/finali', 'Tornano i finali fatti qualche giorno fa', FEN_FINALE, 'Esempio: finale di pedone')}
      ${riga('📖', 'Aperture nei preferiti', c.aperture, '#aperture/ripasso', 'Rigiochi le tue linee mossa per mossa', FEN_ITALIANA, 'Esempio: Partita Italiana')}
      ${riga('🎓', 'Lezioni della Scuola', c.unita, '#scuola', 'Le lezioni da ripassare sono segnate nel percorso', FEN_INIZIO, 'Si riparte dalle basi')}
    </div>
    <details class="info"><summary>Perché ripassare</summary><div>
      <p>Quello che si impara si dimentica in fretta, se non lo si rivede. Il ripasso lo riporta davanti <b>proprio quando stai per dimenticarlo</b>: la prima volta dopo pochi giorni, poi dopo settimane, poi dopo mesi.</p>
      <p>Bastano pochi minuti al giorno. Se sbagli, l’esercizio torna presto; se lo sai bene, si allontana.</p></div></details>
  </section>`;
  collegaFen(main);
}

/* ---------- test d'ingresso ---------- */
async function ingressoUI(el) {
  const indice = await caricaIndice();
  if (!vivo(el)) return;
  const temi = ing.TEMI_TEST.filter(t => indice[t]);
  if (!temi.length) { el.innerHTML = `<section class="al-wrap"><h1>Test d’ingresso</h1><div class="al-vuoto">Servono i puzzle: non sono ancora stati caricati.</div><a class="btn" href="#puzzle">&larr; Puzzle</a></section>`; return; }
  /* il test si salva a ogni risposta: se si esce (o il telefono ricarica la pagina) riparte dalla domanda in corso */
  const salvato = archivio.get('ingressoInCorso', null);
  const ripresa = salvato && salvato.t && salvato.t.fatte > 0 && salvato.t.fatte < ing.DOMANDE;
  const t = ripresa ? salvato.t : ing.nuovoTest(); const visti = new Set(ripresa ? salvato.visti : []); const esiti = ripresa ? salvato.esiti.slice() : [];
  const salvaInCorso = () => archivio.set('ingressoInCorso', { t, visti: [...visti], esiti });
  el.innerHTML = `<section class="fn-gioco"><div class="lhead"><a class="back" href="#puzzle">&larr; Puzzle</a><h1>Test d’ingresso</h1></div>
    <div class="al-prog" data-prog></div>${ripresa ? `<p class="al-note">Riprendi dalla domanda ${t.fatte + 1}. <a href="#puzzle/ingresso" data-da-capo>Ricomincia da capo</a></p>` : ''}<div data-area></div></section>`;
  const area = el.querySelector('[data-area]'), prog = el.querySelector('[data-prog]');
  const dc = el.querySelector('[data-da-capo]'); if (dc) dc.onclick = e => { e.preventDefault(); archivio.set('ingressoInCorso', null); mountPuzzle(radice, { sub: 'ingresso' }); };
  const barra = () => { prog.innerHTML = Array.from({ length: ing.DOMANDE }, (_, i) => `<span class="${i < esiti.length ? (esiti[i] ? 'ok' : 'bad') : i === esiti.length ? 'cur' : ''}"></span>`).join(''); };
  async function prossima() {
    barra();
    if (ing.finito(t)) return risultato();
    let tema = temi[t.fatte % temi.length], pz = piuVicino(await caricaTema(tema), t.r, visti);
    if (!pz) for (const alt of temi) { pz = piuVicino(await caricaTema(alt), t.r, visti); if (pz) { tema = alt; break; } }
    if (!pz) return risultato();
    if (!vivo(area)) return;
    visti.add(pz.id);
    ferma = giocaPuzzle(area, pz, {
      etichetta: `Domanda ${t.fatte + 1} di ${ing.DOMANDE}`, senzaAiuti: true, mostraTemi: false,
      fine: r => { esiti.push(r.giusto); ing.rispondi(t, { esito: r.giusto ? 1 : 0, rating: pz.r, tema }); salvaInCorso(); barra();
        const n = r.prossimo('<button class="btn pri">Avanti &rarr;</button>'); n.querySelector('button').onclick = prossima; },
    });
  }
  function risultato() {
    const p = leggiProfilo();
    // il punteggio generale parte dalla stima del test; i temi si assestano poi con gli esercizi
    p.gen = { r: Math.round(t.r), n: Math.max(p.gen.n, 6) };
    for (const e of t.esiti) { if (!p.temi[e.tema]) p.temi[e.tema] = { r: p.gen.r, n: 0 }; }
    for (const e of t.esiti) registra(p, { temi: [e.tema], rating: e.rating, esito: e.esito });
    p.gen.r = Math.round(t.r); salvaProfilo(p); archivio.set('ingresso', { quando: Date.now(), r: Math.round(t.r) }); archivio.set('ingressoInCorso', null);
    const liv = ing.livelloPercorso(t.r);
    prog.innerHTML = '';
    area.innerHTML = `<div class="al-card"><h2>Il tuo punto di partenza</h2><div class="al-big">${pips(liv)} ${esc(nomeLivello(liv))}</div>
      <p>${Math.round(t.r)} punti. Giusti: ${esiti.filter(Boolean).length} su ${esiti.length}. Nel percorso della Scuola ti consiglio di cominciare dal livello <b>${nomeLivello(liv)}</b>.</p>
      <div class="al-actions"><a class="btn pri" href="#puzzle/allenati">Comincia ad allenarti</a><a class="btn" href="#scuola">Vai al percorso</a><a class="btn" href="#puzzle">Puzzle</a></div></div>`;
  }
  prossima();
}

/* ---------- puzzle del giorno ---------- */
async function giornoUI(el) {
  const g = await puzzleDelGiorno();
  if (!vivo(el)) return;
  if (!g) { el.innerHTML = `<section class="al-wrap"><h1>Puzzle del giorno</h1><div class="al-vuoto">I puzzle non sono ancora stati caricati.</div></section>`; return; }
  el.innerHTML = `<section class="fn-gioco"><div class="lhead"><a class="back" href="#puzzle">&larr; Puzzle</a><h1>Puzzle del giorno</h1></div><div data-area></div></section>`;
  const area = el.querySelector('[data-area]');
  ferma = giocaPuzzle(area, g.pz, {
    etichetta: new Date().toLocaleDateString('it', { day: 'numeric', month: 'long' }),
    fine: r => {
      const pr = leggiProfilo();
      if (!g.fatto) { registra(pr, { temi: g.pz.temi.filter(t => TEMI[t]), rating: g.pz.r, esito: r.giusto ? 1 : r.aiuti ? 0.5 : 0 }); salvaProfilo(pr); }
      store.set('scuola.puzzleGiorno', { giorno: g.data, ok: !!r.giusto });
      r.prossimo('<a class="btn pri" href="#puzzle/allenati">Altri puzzle &rarr;</a><span class="al-note"> Domani ne arriva un altro.</span>');
    },
  });
}

/* ---------- sessione: ripassi scaduti, poi puzzle adattivi ---------- */
async function sessioneUI(el, { temi = null, titolo: tit = 'Puzzle', soloRipasso = false, esci = '#allenamento', nomeEsci = 'Allenamento' }) {
  const indice = await caricaIndice();
  if (!vivo(el)) return;
  const disponibili = Object.keys(indice).filter(t => TEMI[t]);
  const scelti = temi ? temi.filter(t => indice[t]) : null;
  if (!disponibili.length || (scelti && !scelti.length)) { el.innerHTML = `<section class="al-wrap"><h1>${esc(tit)}</h1><div class="al-vuoto">I puzzle di questo tema non sono ancora stati caricati.</div><a class="btn" href="${esci}">&larr; ${esc(nomeEsci)}</a></section>`; return; }
  el.innerHTML = `<section class="fn-gioco"><div class="lhead"><a class="back" href="${esci}">&larr; ${esc(nomeEsci)}</a><h1>${esc(tit)}</h1><span class="al-score" data-t></span></div><div data-area></div></section>`;
  const area = el.querySelector('[data-area]');
  let fatti = 0, giusti = 0;
  async function prossima() {
    if (!vivo(area)) return;
    const carte = leggiCarte(), visti = leggiVisti(); const p = leggiProfilo();
    let pz = null, ripasso = false;
    const dovuti = ripassiScaduti(carte).filter(id => carte['p:' + id].pz);
    if (dovuti.length && !scelti) {
      pz = { ...carte['p:' + dovuti[0]].pz }; ripasso = true;
      /* un caso gemello (stessa struttura, un Re spostato) torna al posto dell'originale: il ripasso verifica il criterio, non la posizione */
      if (pz.gemello) {
        try { const g2 = (await caricaTema((pz.temi || [])[0])).find(x => x.id === pz.gemello); if (g2) pz = { ...g2, id: pz.id }; } catch (e) { /* si ripassa l'originale */ }
      }
    }
    if (!pz && !soloRipasso) {
      const lista = scelti || disponibili;
      const tema = lista.length === 1 ? lista[0] : scegliTema(p, lista) || lista[0];
      pz = await prossimoPuzzle(p, tema, visti, undefined, +archivio.get('sfida', 0));
      if (!pz) for (const alt of lista) { pz = await prossimoPuzzle(p, alt, visti, undefined, +archivio.get('sfida', 0)); if (pz) break; }
    }
    if (!vivo(area)) return;
    if (!pz) { area.innerHTML = `<div class="al-card"><h2>${soloRipasso ? 'Ripasso finito' : 'Hai finito i puzzle di questo tema'}</h2>
      <p class="al-note">${fatti ? `Oggi: ${giusti} giusti su ${fatti}.` : 'Torna domani: i ripassi arrivano da soli.'}</p><a class="btn pri" href="${esci}">&larr; ${esc(nomeEsci)}</a></div>`; return; }
    ferma = giocaPuzzle(area, pz, {
      etichetta: ripasso ? 'Ripasso' : 'Puzzle',
      fine: r => {
        fatti++; if (r.giusto) giusti++;
        const voto = votoPuzzle({ giusto: r.giusto, aiuti: r.aiuti, secondi: r.secondi });
        const pr = leggiProfilo(); const ts = pz.temi.filter(t => TEMI[t]);
        registra(pr, { temi: ts, rating: pz.r, esito: r.giusto ? (r.aiuti ? 0.5 : 1) : 0 }); salvaProfilo(pr);
        const cs = leggiCarte(), chiave = 'p:' + pz.id;
        if (cs[chiave] || voto <= 2) { cs[chiave] = { ...ripassa(cs[chiave] || null, voto), pz: { id: pz.id, fen: pz.fen, mosse: pz.mosse, r: pz.r, temi: pz.temi, ...(pz.subito ? { subito: true, titolo: pz.titolo, spiegazione: pz.spiegazione, giuste: pz.giuste, gemello: pz.gemello } : {}) } }; }
        salvaCarte(cs); const vs = leggiVisti(); vs.push(pz.id); salvaVisti(vs);
        const quando = cs[chiave] ? `<span class="al-note"> Tornerà tra ${Math.max(1, Math.round((cs[chiave].scad - Date.now()) / 86400000))} g.</span>` : '';
        const n = r.prossimo(`<button class="btn pri">Prossimo &rarr;</button>${voto <= 2 ? quando : ''}`); n.querySelector('button').onclick = prossima;
        const sc = el.querySelector('[data-t]'); if (sc) sc.textContent = `${giusti} su ${fatti}`;
      },
    });
  }
  prossima();
}
