/* Area «Allenati» (#allenamento): solo pratica (il piano del giorno sta nella pagina Oggi). Gli esercizi sono puzzle, quindi
   Allenamento e Puzzle sono una voce sola: in cima i tuoi errori e il ripasso, poi tutti i temi su misura, puzzle del giorno
   e test d’ingresso, poi le sei sezioni per argomento. Su PC niente sottomenu (le sezioni si aprono dai riquadri), su telefono è una fila di schede in alto.
   Rotte dei vecchi Puzzle: #allenamento/allenati (su misura), /ingresso, /giorno; i vecchi #puzzle/... li reindirizza main.js.
   Progressi nelle chiavi allenamento.* (invariate). */
import './allenamento.css';
import { giocaPuzzle } from './sessione.js';
import { ripassa, votoPuzzle } from './fsrs.js';
import { registra, debolezze, TEMI } from './profilo.js';
import * as ing from './ingresso.js';
import { finaliHtml, giocaFinale, finaliDaRipassare, mini } from './finali.js';
import * as cieca from './cieca.js';
import { caricaIndice, caricaTema, piuVicino, TEMI_APERTURE } from './puzzle.js';
import { schedaDi } from '../biblioteca/apertura.js';
import { iconaSezione } from '../biblioteca/icone.js';
import { scegliTema, prossimoPuzzle, ripassiScaduti } from './selezione.js';
import { archivio, leggiProfilo, salvaProfilo, leggiCarte, salvaCarte, leggiVisti, salvaVisti } from './archivio.js';
import { puzzleDelGiorno } from './api.js';
import { Chess } from 'chess.js';
import { Board } from '../../core/board.js';
import { pezzoUrl } from '../../core/pezzi.js';
import { chiudiGiorno, apriGiorno, mostraGiorno, chiudiConIndietro, statoGiorno, seguiGiorno, turnoHtml } from './giorno.js';
import { CATEGORIE, ESERCIZI, PUZZLE, indietroHtml, categoria, temiDi, categoriaDelTema, SPIEGA } from './categorie.js';
import * as aperture from '../aperture/index.js';
import * as R from '../aperture/repertorio.js';
import * as S from '../aperture/srs.js';
import { store } from '../../core/store.js';
import { nomeLivello, pips } from '../../core/livelli.js';
import { salvaCopia, annullaCaricamento } from '../../core/backup.js';
import { avviso } from '../../core/avviso.js';
import { collegaFen } from '../../core/anteprima.js';
import { paginaErrori, erroriDovuti } from './errori.js';
import { paginaRipasso } from './ripasso.js';

const SFIDE = [{ v: -250, nome: 'Più facile' }, { v: 0, nome: 'Adatto a te' }, { v: 250, nome: 'Più difficile' }];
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

export function mount(el, ctx) {
  radice = el; stop();
  const sub = (ctx && ctx.sub) || '';
  const sez = sezioneDi(sub);
  const col = categoria(sez)?.colore;
  el.innerHTML = `<div class="al-shell" data-sez="${sez || 'riepilogo'}"><div class="al-main"${col ? ` style="--accent:${col};--accent-soft:color-mix(in srgb,${col} 16%,transparent);--sq-hl:color-mix(in srgb,${col} 60%,transparent)"` : ''}></div></div>`;
  pagina(el.querySelector('.al-main'), sub);
}
export function unmount() { stop(); radice = null; setTimeout(prepara, 300); }

function pagina(main, sub) {
  const [a, b, c] = sub.split('/');
  if (!a) return riepilogo(main);
  if (a === 'allenati') return sessioneUI(main, { titolo: 'Tutti i temi', esci: '#allenamento', nomeEsci: 'Allenati' });
  if (a === 'ingresso') return ingressoUI(main);
  if (a === 'giorno') return giornoUI(main);
  if (a === 'aperture' && b === 'puzzle' && c) {
    /* i puzzle di una sola apertura (dalla voce della Biblioteca): tutti i temi delle aperture, filtrati per voce */
    const id = decodeURIComponent(c);
    return schedaDi(id).then(({ s }) => vivo(main) && sessioneUI(main, { temi: TEMI_APERTURE, filtro: pz => pz.ap === id, titolo: s ? `Puzzle: ${s.t}` : 'Puzzle sull’apertura', esci: s ? `#biblioteca/a/ap-${id}` : '#allenamento/aperture', nomeEsci: s ? s.t : 'Aperture' }));
  }
  if (a === 'aperture' && b) {
    aperture.mount(main, { sub: sub.split('/').slice(1).join('/') });
    ferma = () => aperture.unmount();
    const h = main.querySelector('h1');
    if (h) h.insertAdjacentHTML('afterbegin', '<span class="h1i al-e" aria-hidden="true">📖</span>');
    /* Esplora: si torna ad Aperture col tasto accanto al titolo, come negli esercizi */
    if (h && !h.closest('.lhead')) { const r = document.createElement('div'); r.className = 'lhead'; h.replaceWith(r); r.innerHTML = `<a class="back" href="#allenamento/aperture">&larr; Aperture</a>`; r.append(h); }
    if (b !== 'ripasso') main.insertAdjacentHTML('beforeend', `<a class="al-rip" href="#allenamento/aperture"><span class="e" aria-hidden="true">🧩</span>
      <span><b>Puzzle sulle aperture</b><small>${esc(categoria('aperture').breve)}</small></span><i class="vai">›</i></a>`);
    return;
  }
  if (a === 'finali' && b) { ferma = giocaFinale(main, b); return; }
  if (a === 'cieca' && b === 'mosse') { ferma = cieca.seguireMosse(main); return; }
  if (a === 'cieca' && b === 'colori') { ferma = cieca.coloriCase(main); return; }
  if (a === 'cieca') return paginaSezione(main, categoria('calcolo'));
  if (a === 'tema' && b) {
    const t = decodeURIComponent(b), cat = categoriaDelTema(t);
    return sessioneUI(main, { temi: [t], titolo: TEMI[t] || t, esci: cat ? '#allenamento/' + cat.id : '#allenamento', nomeEsci: cat ? cat.nome : 'Allenati' });
  }
  if (a === 'mix' && categoria(b)) {
    const cat = categoria(b);
    return sessioneUI(main, { temi: temiDi(cat), conRipassi: true, titolo: puzzleDi(cat), esci: '#allenamento/' + cat.id, nomeEsci: cat.nome });
  }
  if (a === 'ripasso' && b === 'puzzle') return sessioneUI(main, { soloRipasso: true, titolo: 'Ripasso dei puzzle', esci: '#allenamento/ripasso', nomeEsci: 'Ripasso' });
  if (a === 'ripasso') { paginaRipasso(main, contaRipassi()); collegaFen(main); return; }
  if (a === 'errori') return paginaErrori(main, sub.split('/').slice(1).join('/'), vivo, f => { ferma = f; });
  if (categoria(a)) return paginaSezione(main, categoria(a));
  return riepilogo(main);
}

/* ---------- pezzi comuni ---------- */
/* l'icona della sezione accanto al titolo, come nelle altre pagine (stessa figurina dei riquadri di Allenati) */
const titolo = (c, testo = c.nome) => `<h1><span class="h1-ic al-h1ic" aria-hidden="true">${iconaSezione(IC_AL[c.id] || c.id)}</span>${esc(testo)}</h1>`;

/* Livello medio di una sezione (sui temi provati almeno 3 volte). */
function livelloSezione(p, cat) {
  const v = temiDi(cat).map(t => p.temi[t]).filter(x => x && x.n >= 3);
  if (!v.length) return null;
  return Math.round(v.reduce((a, x) => a + x.r, 0) / v.length);
}
function statoSezione(p, cat) {
  if (cat.id === 'errori') { const { dovuti, tutti } = erroriDovuti(); return tutti.length ? (dovuti.length ? `${dovuti.length} da rifare oggi` : 'Niente per oggi') : ''; }
  if (cat.id === 'ripasso') { const n = contaRipassi().tot; return n ? `${n} da ripassare oggi` : 'Niente per oggi'; }
  if (cat.id === 'puzzle') return p.gen.n ? `${pips(livDi(p.gen.r))} ${esc(nomeLivello(livDi(p.gen.r)))}` : '';
  if (cat.id === 'calcolo') { const s = cieca.datiCieca(); if (s.prove) return `Alla cieca: ${s.n} mosse`; }
  if (cat.id === 'finali') { const f = finaliHtml(); if (f.fatti) return `${f.fatti} finali su ${f.totale}`; }
  const r = livelloSezione(p, cat);
  return r == null ? '' : `${pips(livDi(r))} ${esc(nomeLivello(livDi(r)))}`;
}

function sfidaHtml() {
  const s = +archivio.get('sfida', 0);
  return `<div class="al-seg" role="radiogroup" aria-label="Difficoltà">${SFIDE.map(x => `<button type="button" role="radio" aria-checked="${x.v === s}" data-s="${x.v}" class="${x.v === s ? 'on' : ''}">${x.nome}</button>`).join('')}</div>`;
}
function collegaSfida(el, cambiata) {
  el.querySelectorAll('.al-seg [data-s]').forEach(b => b.onclick = () => {
    archivio.set('sfida', +b.dataset.s);
    if (cambiata) cambiata();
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
      const r = (p.temi[t] || p.gen).r, elenco = await caricaTema(t, r);
      const pz = piuVicino(elenco, r, new Set());
      if (!pz) { box.remove(); return; }
      let fen = pz.fen, lato;
      if (!pz.subito) { const { Chess } = await import('chess.js'); const g = new Chess(pz.fen); const m = pz.mosse[0]; g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] }); fen = g.fen(); }
      lato = fen.split(' ')[1];
      box.innerHTML = `${mini(fen, lato)}<span>Muove il ${lato === 'w' ? 'Bianco' : 'Nero'} · clicca per provare</span>`;
      box.classList.add('pronta');
    });
  });
}

const puzzleDi = cat => `Puzzle di ${cat.nome.toLowerCase()}`;

function temaCard(t, indice, p, consigliato = false) {
  const v = p.temi[t];
  const st = v && v.n >= 3 ? `${pips(livDi(v.r))} ${esc(nomeLivello(livDi(v.r)))}` : v && v.n ? 'Appena cominciato' : '';
  return `<a class="al-tema${consigliato ? ' cons' : ''}" href="#allenamento/tema/${encodeURIComponent(t)}" data-prev="${t}">
    <span class="al-prev" aria-hidden="true"></span>${consigliato ? '<span class="al-tag">Consigliato</span>' : ''}
    <b>${esc(TEMI[t] || t)}</b><span class="d">${esc(SPIEGA[t] || '')}</span>
    ${st ? `<span class="st"><span>${st}</span></span>` : ''}</a>`;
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

/* ---------- pagina «Allenati»: Allenamento e Puzzle insieme ----------
   a sinistra il blocco «Tutti i temi» con la scacchiera; a destra, dall'alto: test d'ingresso (col livello attuale)
   e puzzle del giorno, poi le sei sezioni per fase della partita, in fondo i tuoi errori e il ripasso; sotto, i tuoi temi. */
const IC_AL={strategia:'piani'};
/* nel pannellino al passaggio del mouse i nomi lunghi dei temi del Calcolo, accorciati: il titolo «Calcolo» sopra dice già di che si tratta */
const CHIP={short:'Brevi',long:'Lunghe',veryLong:'Molto lunghe',master:'Da maestri',superGM:'Da campioni'}; /* icona della Biblioteca usata per ogni sezione dell'Allenamento */
/* riquadro «Test d'ingresso»: livello e punti, barra verso il livello successivo, tre dati (test, punto forte,
   da migliorare) e il tasto. Senza dati: «Da scoprire», la scala dei livelli vuota e che cosa è il test. */
const SOGLIE = [400, 800, 1000, 1200, 1500, 1800, 2100];
const giornoMese = t => new Date(t).toLocaleDateString('it', { day: 'numeric', month: 'short' }).replace('.', '');
function testHtml(p, fatto, deb, temi) {
  const r = Math.round(p.gen.r), haDati = !!(fatto || p.gen.n);
  const riga = (k, v, cl = '') => `<div><dt>${k}</dt><dd${cl ? ` class="${cl}"` : ''}>${v}</dd></div>`;
  const tema = x => `<a href="#allenamento/tema/${encodeURIComponent(x.tema)}">${esc(x.nome)}</a>`;
  if (!haDati) return `<div class="al-card al-test at-nuovo">
    <div class="at-testa"><h2>Test d’ingresso</h2></div>
    <div class="at-liv"><b>Da scoprire</b><strong>?</strong></div>
    <div class="at-scala"><span class="trk"><i style="width:0"></i></span><div class="at-capi"><span>${esc(nomeLivello(0))}</span><span>${esc(nomeLivello(6))}</span></div></div>
    <dl class="at-dati">${riga('Puzzle', '12')}${riga('Durata', 'circa 10 minuti')}${riga('Temi', 'misti')}</dl>
    <a class="btn pri" href="#allenamento/ingresso">Fai il test</a></div>`;
  const n = livDi(r), lo = SOGLIE[n], hi = SOGLIE[n + 1];
  const pct = hi ? Math.max(2, Math.min(100, Math.round((r - lo) / (hi - lo) * 100))) : 100;
  const certi = deb.filter(x => x.n >= 5 && x.r != null);
  const forte = certi.length > 1 ? certi.reduce((a, b) => b.dist < a.dist ? b : a) : null;
  const debole = certi.length > 1 ? certi.reduce((a, b) => b.dist > a.dist ? b : a) : null;
  const diff = fatto ? r - fatto.r : 0;
  return `<div class="al-card al-test">
    <div class="at-testa"><h2>Test d’ingresso</h2>${fatto ? `<small>${giornoMese(fatto.quando)}</small>` : ''}</div>
    <div class="at-liv"><b>${esc(nomeLivello(n))}</b><strong>${r}<span>punti</span></strong></div>
    <div class="at-scala"><span class="trk" role="img" aria-label="${hi ? `${hi - r} punti a ${nomeLivello(n + 1)}` : 'Livello più alto'}"><i style="width:${pct}%"></i></span>
      <div class="at-capi">${hi ? `<span>${lo}</span><span><em>${esc(nomeLivello(n + 1))}</em> ${hi}</span>` : `<span>${lo}</span><span>livello più alto</span>`}</div></div>
    <dl class="at-dati">${fatto ? riga('Dal test', (diff > 0 ? '+' : diff < 0 ? '−' : '') + Math.abs(diff), diff > 0 ? 'su' : diff < 0 ? 'giu' : '') : riga('Puzzle fatti', p.gen.n)}${forte && forte !== debole ? riga('Punto forte', tema(forte)) : ''}${debole && debole.dist > 0 ? riga('Da migliorare', tema(debole)) : ''}</dl>
    <div class="at-az"><a class="btn${fatto ? '' : ' pri'}" href="#allenamento/ingresso">${fatto ? 'Rifai il test' : 'Fai il test'}</a>${temi ? '<button type="button" class="btn at-temi" data-temi>I tuoi temi</button>' : ''}</div></div>`;
}
/* su PC «I tuoi temi» non sta più in fondo alla pagina (Allenati entra in una schermata): si apre in una finestra
   sopra la pagina, come il puzzle del giorno. Si chiude con la X, Esc, toccando fuori o cambiando pagina */
function apriTemi(barre) {
  const prima = document.activeElement, ov = document.createElement('div');
  ov.className = 'pzg-ov';
  ov.innerHTML = `<div class="pzg-fin at-fin" role="dialog" aria-modal="true" aria-labelledby="atT">
    <div class="pzg-testa"><h2 id="atT">I tuoi temi</h2>
    <button type="button" class="pzg-x" aria-label="Chiudi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="at-fin-c">${barre}</div></div>`;
  document.body.appendChild(ov);
  let via = false;
  const chiudi = () => {
    if (via) return; via = true; storia();
    ov.remove(); removeEventListener('hashchange', chiudi); removeEventListener('keydown', tasto, true);
    if (prima && prima.isConnected) prima.focus({ preventScroll: true });
  };
  const tasto = e => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); chiudi(); } };
  addEventListener('keydown', tasto, true); addEventListener('hashchange', chiudi);
  const storia = chiudiConIndietro(chiudi);
  ov.addEventListener('pointerdown', e => { if (e.target === ov) chiudi(); });
  ov.querySelector('.pzg-x').onclick = chiudi;
  ov.querySelector('.pzg-x').focus({ preventScroll: true });
}
async function riepilogo(main) {
  /* la pagina si disegna tutta insieme, scacchiere comprese: i dati sono quasi sempre già pronti (prepara());
     se la rete è lenta si aspetta poco e poi si disegna lo stesso, con la scacchiera vuota al suo posto */
  const [indice, pz, g] = await Promise.all([caricaIndice(), entro(calcolaPrimo()), entro(puzzleDelGiorno())]);
  if (!vivo(main)) return;
  const p = leggiProfilo();
  const fatto = archivio.get('ingresso', null), conta = contaRipassi();
  const oggiN = p.storia.filter(([t]) => new Date(t).toDateString() === new Date().toDateString()).length;
  const tile = c => {
    return `<a class="al-tile" href="#allenamento/${c.id}" style="--c:${c.colore}">
      <span class="al-ic" aria-hidden="true">${iconaSezione(IC_AL[c.id]||c.id)}</span><b>${esc(c.nome)}</b>
      ${(st => st ? `<span class="st">${st}</span>` : '')(statoSezione(p, c))}
      ${c.temi ? `<span class="al-chips">${temiDi(c).filter(t => indice[t]).slice(0, 6).map(t => `<i>${esc(CHIP[t] || TEMI[t])}</i>`).join('')}</span>` : ''}</a>`;
  };
  const fase = id => tile(categoria(id));
  const deb = debolezze(p, Object.keys(indice).filter(t => TEMI[t])).filter(x => x.n > 0);
  const barre = deb.slice().sort((a, b) => b.n - a.n).slice(0, 10).map(x => {
    const pct = x.r == null ? 0 : Math.max(4, Math.min(100, (x.r - 400) / 20));
    return `<a class="al-bar${x.dist > 80 && x.fiducia > .3 ? ' deb' : ''}" href="#allenamento/tema/${encodeURIComponent(x.tema)}"><span>${esc(x.nome)}</span><span class="trk"><i style="width:${pct}%"></i></span><small>${x.r ?? '–'}</small></a>`;
  }).join('');
  main.innerHTML = `<section class="al-wrap">
    <div class="al-hero"><h1>Allenati</h1>
      <div class="al-numeri">
        <div><b>${oggiN}</b><span>puzzle oggi</span></div>
        <a href="#allenamento/ripasso"><b>${conta.tot}</b><span>da ripassare</span></a>
      </div></div>
    ${Object.keys(indice).length ? '' : '<div class="al-vuoto">I puzzle non sono ancora stati caricati in questa versione dell’app.</div>'}
    <div class="al-eroe">
      <div class="al-card al-big-c">
        <div class="al-eroe-b" aria-hidden="true"${pz ? '' : ' hidden'}><div data-eroe></div></div>
        <h2>Tutti i temi</h2>
        <div class="al-big-az">${sfidaHtml()}<a class="btn pri" href="#allenamento/allenati">Inizia</a></div></div>
      <div class="al-dx">
        <div class="al-coppia al-su">
          ${testHtml(p, fatto, deb, !!barre)}
          <a class="al-card al-giorno" href="#allenamento/giorno" data-giorno><h2>Puzzle del giorno</h2><span class="al-giorno-b"></span><small data-gtxt>…</small></a>
        </div>
        <div class="al-mappa">
          <div class="al-fasi"><span class="al-fase">Le fasi della partita</span>
            <div class="al-riga">${fase('aperture')}${fase('strategia')}${fase('finali')}</div></div>
          <div class="al-fasi"><span class="al-fase">In ogni fase</span>
            <div class="al-riga">${fase('tattica')}${fase('matti')}${fase('calcolo')}</div></div>
        </div>
        <div class="al-coppia al-giu">${ESERCIZI.map(tile).join('')}</div>
      </div>
    </div>
    ${barre ? `<div class="al-card al-temi"><h2>I tuoi temi</h2>${barre}</div>` : ''}
  </section>`;
  collegaSfida(main, () => anteprimaEroe(main)); collegaFen(main);
  /* il pannellino dei temi si apre sotto la scheda; se lì uscirebbe dalla finestra (1280x720) si apre sopra.
     Si misura prima che compaia, nello stesso istante: niente sfarfallio e niente pagina che si allunga. */
  main.querySelectorAll('a.al-tile').forEach(t => t.addEventListener('pointerenter', () => {
    const c = t.querySelector('.al-chips'); if (!c) return;
    const d = c.style.display; c.style.display = 'flex';
    const h = c.offsetHeight; c.style.display = d;
    const r = t.getBoundingClientRect();
    t.toggleAttribute('data-su', r.bottom + h > innerHeight - 8 && r.top - h > 8);
  }));
  const bt = main.querySelector('[data-temi]'); if (bt) bt.onclick = () => apriTemi(barre);
  disegnaEroe(main, pz === ASPETTA ? null : pz);
  if (pz === ASPETTA) anteprimaEroe(main);
  if (g === ASPETTA) puzzleDelGiorno().then(x => vivo(main) && mettiGiorno(main, x)); else mettiGiorno(main, g);
}

/* Riquadro del Puzzle del giorno, come in Oggi: stessa scacchiera vera (pezzi, scacchiera, campo e contorni scelti
   in Impostazioni); risolto (o visto) oggi, l'anteprima mostra la posizione dopo la mossa giusta. */
function mettiGiorno(main, g) {
  const a = main.querySelector('[data-giorno]');
  if (!a || !vivo(a)) return;
  if (!g) { a.remove(); return; }
  const turno = g.pz.fen.split(' ')[1], txt = a.querySelector('[data-gtxt]');
  const disegna = () => {
    const box = a.querySelector('.al-giorno-b');
    box.innerHTML = '<div class="boardbox"></div>';
    const b = new Board(box.firstChild, { fen: g.pz.fen, orient: turno });
    const u = !g.pz.subito || g.fatto ? g.pz.mosse[0] : null;
    if (u) { const m = b.game.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); if (m) b.last = [m.from, m.to]; }
    b.interactive = false; b.render();
    const s = statoGiorno(g, turno);
    if (g.fatto) { txt.textContent = s.testo; txt.className = 'pzg-stato ' + s.cls; } else { txt.innerHTML = turnoHtml(turno); txt.className = 'turn'; }
  };
  disegna();
  seguiGiorno(a, g, disegna);
  /* si gioca nella stessa finestra di Oggi: chiusa, il riquadro è già aggiornato */
  a.addEventListener('click', e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); apriGiorno(g);
  });
}

/* La scacchiera del blocco «Tutti i temi»: è davvero il primo puzzle che parte con «Inizia»
   (scelto come in sessioneUI e tenuto in «primo»), mostrato dopo la mossa dell'avversario, dal lato di chi risolve.
   La scelta si fa una volta sola per stato del giocatore (difficoltà, puzzle visti, partite): così si può preparare
   in anticipo (prepara(), all'avvio dell'app e uscendo da Allenati) e la pagina la trova già pronta. */
let primo = null, scelta = null;
function calcolaPrimo() {
  const sfida = +archivio.get('sfida', 0), visti = leggiVisti(), p = leggiProfilo();
  const k = `${sfida}|${visti.length}|${visti[visti.length - 1] || ''}|${p.storia.length}`;
  if (!scelta || scelta.k !== k) {
    const pr = (async () => {
      const indice = await caricaIndice();
      const disp = Object.keys(indice).filter(t => TEMI[t]);
      return disp.length ? await prossimoPuzzle(p, scegliTema(p, disp) || disp[0], visti, undefined, sfida) : null;
    })().catch(() => null);
    scelta = { k, pr: pr.then(pz => (pz ? { pz, sfida } : null)) };
    pr.catch(() => { if (scelta && scelta.k === k) scelta = null; });
  }
  return scelta.pr;
}
/* attesa massima per i dati prima di disegnare comunque la pagina */
const ASPETTA = Symbol('aspetta');
const entro = (pr, ms = 600) => Promise.race([pr, new Promise(r => setTimeout(() => r(ASPETTA), ms))]);

/* Prepara i dati della pagina Allenati prima che la si apra: primo puzzle, puzzle del giorno, immagini dei pezzi. */
export function prepara() {
  calcolaPrimo().catch(() => {});
  puzzleDelGiorno().catch(() => {});
  try { for (const c of 'wb') for (const t of 'kqrbnp') { const u = pezzoUrl(c, t); if (!u.startsWith('data:')) new Image().src = u; } } catch (e) { /* solo un aiuto */ }
}

/* disegna la scacchiera del blocco: con x = null la scacchiera vuota (lo spazio resta lo stesso, niente salti) */
function disegnaEroe(main, x) {
  const a = main.querySelector('.al-eroe-b'), box = a && a.querySelector('[data-eroe]');
  if (!box) return;
  primo = x;
  if (x === null && !a.hidden) { box.innerHTML = ''; box.className = 'boardbox'; const b = new Board(box, { fen: '8/8/8/8/8/8/8/8 w - - 0 1' }); b.interactive = false; b.render(); return; }
  if (!x) { a.hidden = true; return; }
  const { pz } = x, g = new Chess(pz.fen); let last = null;
  if (!pz.subito) { const m = pz.mosse[0]; const y = g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] }); if (y) last = [y.from, y.to]; }
  box.innerHTML = ''; box.className = 'boardbox';
  const b = new Board(box, { fen: g.fen(), orient: g.turn() }); b.last = last; b.interactive = false; b.render();
  a.hidden = false;
}
/* al cambio di difficoltà (o se i dati arrivano tardi) */
async function anteprimaEroe(main) {
  const turno = ++anteprimaEroe.n;
  const x = await calcolaPrimo();
  if (!vivo(main) || turno !== anteprimaEroe.n) return;
  disegnaEroe(main, x || false);
}
anteprimaEroe.n = 0;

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
      ${f.gruppi}`;
  }
  if (cat.id === 'calcolo') {
    const s = cieca.datiCieca();
    extra = `<h2 class="al-h2">Scacchiera a mente</h2><div class="al-temi">
      <a class="al-tema grande" href="#allenamento/cieca/mosse"><span class="al-prev pronta" aria-hidden="true">${mini('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', 'w')}<span>Guarda bene… poi la scacchiera sparisce</span></span><span class="e" aria-hidden="true">🙈</span><b>Seguire le mosse</b>
        <span class="d">Memorizza la posizione, segui le mosse a mente: dov’è finito il pezzo?</span>
        ${s.prove ? `<span class="st"><span>${s.n} mosse alla volta · record ${s.migliore || s.n}</span><small>${s.giuste} giuste su ${s.prove}</small></span>` : ''}</a>
      <a class="al-tema grande" href="#allenamento/cieca/colori"><span class="al-prev pronta al-prev-casa" aria-hidden="true">${mini('8/8/8/8/8/8/8/8 w - - 0 1', 'w')}<span>e4 è chiara o scura?</span></span><span class="e" aria-hidden="true">⬛</span><b>Colore delle case</b>
        <span class="d">e4 è chiara o scura? La base per vedere le diagonali a occhi chiusi.</span>
        ${s.colori ? `<span class="st"><span>Record: ${s.colori} su 10</span></span>` : ''}</a></div>
      <details class="info"><summary>Come allenare il calcolo</summary><div>
        <p>Nel <b>seguire le mosse</b> la lunghezza si adatta: se rispondi giusto aggiungo una mossa, se sbagli ne tolgo una. I maestri arrivano a seguirne dieci o più.</p>
        <p>Non muovere i pezzi con le dita sulla scacchiera e prova a rivedere la posizione «come una fotografia» prima di ogni mossa. Nelle <b>combinazioni lunghe</b> calcola tutta la sequenza prima di toccare un pezzo.</p></div></details>`;
  }
  if (cat.id === 'aperture') {
    const n = R.leggi().linee.length;
    extra = `<h2 class="al-h2">Sulla scacchiera</h2><div class="al-temi">
      <a class="al-tema" href="#allenamento/aperture/esplora"><b>Esplora le aperture</b><span class="d">Ogni variante con il suo nome e l’idea delle mosse principali.</span></a>
      <a class="al-tema" href="#aperture/ripasso"><b>Ripassa i preferiti</b><span class="d">Le tue linee, mossa per mossa.</span>${n ? `<span class="st"><span>${n} ${n === 1 ? 'linea' : 'linee'}</span></span>` : ''}</a></div>`;
  }
  const gruppi = (cat.temi || []).map(([g, ts]) => {
    const v = ts.filter(t => indice[t] && TEMI[t]);
    return v.length ? `<h2 class="al-h2">${esc(g)}</h2><div class="al-temi">${v.map(t => temaCard(t, indice, p, cons && cons.t === t)).join('')}</div>` : '';
  }).join('');
  main.innerHTML = `<section class="al-wrap al-sez" style="--c:${cat.colore}">
    <div class="al-hero">${indietroHtml()}${titolo(cat)}${(st => st ? `<div class="al-numeri"><div><b>${st}</b><span>livello</span></div></div>` : '')(statoSezione(p, cat))}</div>
    ${cons ? `<div class="al-consiglio"><div><b>${esc(puzzleDi(cat))}</b></div>
      <div class="al-actions">${sfidaHtml()}<a class="btn pri" href="#allenamento/mix/${cat.id}">Inizia</a></div></div>` : ''}
    ${cat.id === 'finali' || cat.id === 'calcolo' ? extra : ''}
    ${gruppi}
    ${cat.id === 'aperture' ? extra : ''}
  </section>`;
  collegaSfida(main); collegaAnteprime(main);
}

/* ---------- test d'ingresso ---------- */
async function ingressoUI(el) {
  const indice = await caricaIndice();
  if (!vivo(el)) return;
  const temi = ing.TEMI_TEST.filter(t => indice[t]);
  if (!temi.length) { el.innerHTML = `<section class="al-wrap"><h1>Test d’ingresso</h1><div class="al-vuoto">Servono i puzzle: non sono ancora stati caricati.</div><a class="btn" href="#allenamento">&larr; Allenati</a></section>`; return; }
  /* il test si salva a ogni risposta: se si esce (o il telefono ricarica la pagina) riparte dalla domanda in corso */
  const salvato = archivio.get('ingressoInCorso', null);
  const ripresa = salvato && salvato.t && salvato.t.fatte > 0 && salvato.t.fatte < ing.DOMANDE;
  const t = ripresa ? salvato.t : ing.nuovoTest(store.get('profilo.esperienza', null)); const visti = new Set(ripresa ? salvato.visti : []); const esiti = ripresa ? salvato.esiti.slice() : [];
  const salvaInCorso = () => archivio.set('ingressoInCorso', { t, visti: [...visti], esiti });
  el.innerHTML = `<section class="fn-gioco"><div class="lhead"><a class="back" href="#allenamento">&larr; Allenati</a><h1>Test d’ingresso</h1></div>
    <div class="al-prog" data-prog></div>${ripresa ? `<p class="al-note">Riprendi dalla domanda ${t.fatte + 1}. <a href="#allenamento/ingresso" data-da-capo>Ricomincia da capo</a></p>` : ''}<div data-area></div></section>`;
  const area = el.querySelector('[data-area]'), prog = el.querySelector('[data-prog]');
  const dc = el.querySelector('[data-da-capo]'); if (dc) dc.onclick = e => { e.preventDefault(); archivio.set('ingressoInCorso', null); mount(radice, { sub: 'ingresso' }); };
  const barra = () => { prog.innerHTML = Array.from({ length: ing.DOMANDE }, (_, i) => `<span class="${i < esiti.length ? (esiti[i] ? 'ok' : 'bad') : i === esiti.length ? 'cur' : ''}"></span>`).join(''); };
  async function prossima() {
    barra();
    if (ing.finito(t)) return risultato();
    let tema = ing.prossimoTema(t, temi), pz = piuVicino(await caricaTema(tema, t.chiedi ?? t.r), t.chiedi ?? t.r, visti);
    if (!pz) for (const alt of temi) { pz = piuVicino(await caricaTema(alt, t.chiedi ?? t.r), t.chiedi ?? t.r, visti); if (pz) { tema = alt; break; } }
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
      <div class="al-actions"><a class="btn pri" href="#allenamento/allenati">Comincia ad allenarti</a><a class="btn" href="#scuola">Vai al percorso</a><a class="btn" href="#allenamento">Allenati</a></div></div>`;
  }
  prossima();
}

/* ---------- puzzle del giorno ---------- */
async function giornoUI(el) {
  const g = await puzzleDelGiorno();
  if (!vivo(el)) return;
  if (!g) { el.innerHTML = `<section class="al-wrap"><h1>Puzzle del giorno</h1><div class="al-vuoto">I puzzle non sono ancora stati caricati.</div></section>`; return; }
  el.innerHTML = `<section class="fn-gioco"><div class="lhead"><a class="back" href="#allenamento">&larr; Allenati</a><h1>Puzzle del giorno</h1></div><div data-area></div></section>`;
  const area = el.querySelector('[data-area]');
  /* già giocato oggi: niente seconda partita, solo la soluzione con la spiegazione */
  if (g.fatto) { ferma = mostraGiorno(area, g); return; }
  ferma = giocaPuzzle(area, g.pz, {
    etichetta: new Date().toLocaleDateString('it', { day: 'numeric', month: 'long' }),
    fine: r => {
      chiudiGiorno(g, r);
      r.prossimo('<a class="btn pri" href="#allenamento/allenati">Altri puzzle &rarr;</a><span class="al-note"> Domani ne arriva un altro.</span>');
    },
  });
}

/* ---------- sessione: ripassi scaduti, poi puzzle adattivi ---------- */
async function sessioneUI(el, { temi = null, filtro = null, titolo: tit = 'Puzzle', soloRipasso = false, conRipassi = false, esci = '#allenamento', nomeEsci = 'Allenati' }) {
  const carica = filtro ? (t, r) => caricaTema(t, r).then(a => a.filter(filtro)) : undefined;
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
    /* i ripassi scaduti passano prima: tutti nei puzzle su misura, solo quelli dei temi scelti nei puzzle di una sezione */
    const dovuti = ripassiScaduti(carte).filter(id => carte['p:' + id].pz)
      .filter(id => !scelti || (conRipassi && (carte['p:' + id].pz.temi || []).some(t => scelti.includes(t))));
    if (dovuti.length && (!scelti || conRipassi)) {
      pz = { ...carte['p:' + dovuti[0]].pz }; ripasso = true;
      /* un caso gemello (stessa struttura, un Re spostato) torna al posto dell'originale: il ripasso verifica il criterio, non la posizione */
      if (pz.gemello) {
        try { const g2 = (await caricaTema((pz.temi || [])[0], pz.r)).find(x => x.id === pz.gemello); if (g2) pz = { ...g2, id: pz.id }; } catch (e) { /* si ripassa l'originale */ }
      }
    }
    /* «Tutti i temi» dal riepilogo: si comincia dal puzzle mostrato sulla scacchiera grande */
    if (!pz && !soloRipasso && !scelti && primo && primo.sfida === +archivio.get('sfida', 0) && !visti.includes(primo.pz.id)) pz = primo.pz;
    primo = null;
    if (!pz && !soloRipasso) {
      const lista = scelti || disponibili;
      const tema = lista.length === 1 ? lista[0] : scegliTema(p, lista) || lista[0];
      pz = await prossimoPuzzle(p, tema, visti, carica, +archivio.get('sfida', 0));
      if (!pz) for (const alt of lista) { pz = await prossimoPuzzle(p, alt, visti, carica, +archivio.get('sfida', 0)); if (pz) break; }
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
        if (cs[chiave] || voto <= 2) { cs[chiave] = { ...ripassa(cs[chiave] || null, voto), pz: { id: pz.id, fen: pz.fen, mosse: pz.mosse, r: pz.r, temi: pz.temi, ...(pz.subito ? { subito: true, titolo: pz.titolo, spiegazione: pz.spiegazione, giuste: pz.giuste, gemello: pz.gemello } : {}), ...(pz.ap ? { ap: pz.ap, titolo: pz.titolo, spiegazione: pz.spiegazione, domanda: pz.domanda, scelte: pz.scelte, giusta: pz.giusta, alt: pz.alt, orient: pz.orient, teoria: pz.teoria } : {}) } }; }
        salvaCarte(cs); const vs = leggiVisti(); vs.push(pz.id); salvaVisti(vs);
        const quando = cs[chiave] ? `<span class="al-note"> Tornerà tra ${Math.max(1, Math.round((cs[chiave].scad - Date.now()) / 86400000))} g.</span>` : '';
        const n = r.prossimo(`<button class="btn pri">Prossimo &rarr;</button>${voto <= 2 ? quando : ''}`); n.querySelector('button').onclick = prossima;
        const sc = el.querySelector('[data-t]'); if (sc) sc.textContent = `${giusti} su ${fatti}`;
      },
    });
  }
  prossima();
}
