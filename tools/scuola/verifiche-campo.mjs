/* Genera le domande «sul campo» delle verifiche di capitolo: posizioni nuove, mai viste nelle lezioni
   né tra i puzzle dell'app, prese da partite vere (database dei puzzle Lichess, CC0) e controllate con Stockfish.
   Due tipi di domanda:
   - «gioca»: trova la mossa (o la serie di mosse) migliore; il motore conferma che è nettamente la migliore;
   - «riconosci»: tocca la casa o scegli la risposta (pedone isolato, avamposto, colonna aperta…), calcolata
     con regole precise sulla struttura (campo-struttura.mjs), così la risposta giusta è una sola.
   Uso: CSV=/percorso/lichess_db_puzzle.csv node tools/scuola/verifiche-campo.mjs
        (serve stockfish: /usr/games/stockfish o SF=percorso; CACHE_SF=file.json per non rifare le analisi)
   Scrive src/areas/scuola/campo.json = { <id lezione>: [domande nel formato delle verifiche] }. */
import {createReadStream,readFileSync,readdirSync,existsSync,writeFileSync,statSync} from 'node:fs';
import {createInterface} from 'node:readline';
import {Chess} from 'chess.js';
import {pool,valore} from '../aperture/motore.mjs';
import {CAPITOLI} from '../../src/areas/scuola/curriculum.js';
import * as S from './campo-struttura.mjs';

const RADICE=new URL('../../',import.meta.url);
const CSV=process.env.CSV||'/tmp/lc/p.csv';
const PER_CAPITOLO=+process.env.PER_CAPITOLO||30;   // esercizi in riserva per capitolo (la verifica ne usa 10)
const IT={K:'R',Q:'D',R:'T',B:'A',N:'C'};const it=s=>s.replace(/[KQRBN]/g,m=>IT[m]);
const CAP={};for(const c of CAPITOLI)for(const [,id] of c.u)CAP[id]=c.n;
const NOME={};for(const c of CAPITOLI)for(const [n,id] of c.u)NOME[id]=n;
/* fascia di difficoltà (punteggio Lichess) per capitolo */
const FASCIA={1:[400,950],2:[500,1150],3:[900,1650],4:[900,1750],5:[1100,2000],6:[1200,2000],7:[1200,2000],8:[1200,2000],
  9:[1300,2050],10:[1300,2100],11:[1200,2100],12:[1300,2100],13:[1400,2200],14:[1900,2600]};

/* ---------- posizioni da escludere: quelle delle lezioni e i puzzle già nell'app ---------- */
const giaViste=new Set();
const dirLez=new URL('src/areas/scuola/lessons/',RADICE);
for(const f of readdirSync(dirLez))for(const m of readFileSync(new URL(f,dirLez),'utf8').matchAll(/([1-8pnbrqkPNBRQK]{1,8}(?:\/[1-8pnbrqkPNBRQK]{1,8}){7})/g))giaViste.add(m[1]);
const idApp=new Set();
(function leggi(dir){for(const f of readdirSync(dir)){const p=new URL(f,dir);if(statSync(p).isDirectory())leggi(new URL(f+'/',dir));
  else if(f.endsWith('.json')&&f!=='fasce.json'&&f!=='indice.json'){try{const d=JSON.parse(readFileSync(p,'utf8'));if(Array.isArray(d))for(const x of d)if(Array.isArray(x))idApp.add(x[0])}catch(e){}}}})(new URL('public/dati/allenamento/puzzle/',RADICE));
console.log(`escluse: ${giaViste.size} posizioni delle lezioni, ${idApp.size} puzzle dell'app`);

/* ---------- mossa semplice sulla tavola (per i filtri veloci; il controllo vero lo fa chess.js) ---------- */
function muovi(b,u){b={...b};const da=u.slice(0,2),a=u.slice(2,4),p=b[da];if(!p)return null;const cat=!!b[a];
  if(p.toLowerCase()==='p'&&da[0]!==a[0]&&!b[a])delete b[a[0]+da[1]];
  if(p.toLowerCase()==='k'&&Math.abs(da.charCodeAt(0)-a.charCodeAt(0))===2){const r=da[1];if(a[0]==='g'){b['f'+r]=b['h'+r];delete b['h'+r]}else{b['d'+r]=b['a'+r];delete b['a'+r]}}
  delete b[da];b[a]=u[4]?(S.colore(p)==='w'?u[4].toUpperCase():u[4]):p;return {b,pezzo:p.toUpperCase(),da,a,cat}}
const VAL={P:1,N:3,B:3,R:5,Q:9,K:0};
const materiale=(b,c)=>Object.values(b).filter(p=>S.colore(p)===c).reduce((t,p)=>t+VAL[p.toUpperCase()],0);
const conta=(b,c,t)=>Object.values(b).filter(p=>p===(c==='w'?t:t.toLowerCase())).length;
const alfieri=(b,c)=>Object.entries(b).filter(([,p])=>p===(c==='w'?'B':'b')).map(([s])=>S.coloreCasa(s));
const re=(b,c)=>Object.entries(b).find(([,p])=>p===(c==='w'?'K':'k'))[0];
const av=c=>c==='w'?'b':'w';
const ha=(b,lista)=>lista.every(x=>{const neg=x[0]==='!';const s=neg?x.slice(1):x;const t=s[0]==='w'?'P':'p';const k=s.slice(1);
  /* «wd» = un pedone bianco sulla colonna d; «wd4» = pedone bianco in d4 */
  const c=k.length===1?[...'12345678'].some(r=>b[k+r]===t):b[k]===t;return neg?!c:c});

/* ---------- le domande per lezione ---------- */
const G=(f,ok,bad,extra={})=>({tipo:'gioca',f,ok,bad,...extra});         // f(ctx) → bool
const R=(gen,extra={})=>({tipo:'riconosci',gen,...extra});               // gen(ctx) → domanda | null
const th=(...t)=>c=>t.some(x=>c.temi.has(x));
const tutti=(...t)=>c=>t.every(x=>c.temi.has(x));
const e=(...fs)=>c=>fs.every(f=>f(c));
const centro=c=>c.temi.has('middlegame');const finale=c=>c.temi.has('endgame');
const pezzo=p=>c=>c.m1.pezzo===p;const cattura=c=>c.m1.cat;
const mattoCon=p=>c=>c.matto&&c.ultimo.pezzo===p;
const nomeLato=c=>c==='w'?'Bianco':'Nero';const delLato=c=>c==='w'?'del Bianco':'del Nero';

/* domande di riconoscimento: si prova prima il lato che muove, poi l'altro */
const perLato=fn=>c=>fn(c,c.stm)||fn(c,av(c.stm));
const click=(c,lato,answer,q,ok,bad)=>({type:'click',fen:c.fen,orient:lato,answer,q,ok,bad});
const mc=(c,lato,q,opts,answer,ok,bad)=>({type:'mc',fen:c.fen,orient:lato,q,opts,answer,ok,bad});

const SPEC={
 /* 1 · Le regole */
 'movimento':G(e(th('hangingPiece'),th('oneMove'),cattura,c=>!c.matto),'il pezzo era senza difesa.','Cerca un pezzo avversario che nessuno difende.'),
 'scacco-matto':G(th('mateIn1'),'è scacco e il Re non ha scampo.','Cerca uno scacco a cui il Re non può sottrarsi.'),
 'mosse-speciali':G(c=>c.temi.has('castling')||c.temi.has('enPassant')||(c.temi.has('promotion')&&c.promo==='q'),'una mossa speciale fatta al momento giusto.','Pensa ad arrocco, presa en passant e promozione.'),
 /* 2 · I primi passi */
 'valore-pezzi':G(e(th('hangingPiece','advantage','crushing'),th('oneMove','short'),cattura,c=>!c.matto),'conta il materiale: guadagni più di quanto rischi.','Confronta il valore dei pezzi che si possono prendere.'),
 'matto-donna':G(e(th('mateIn1','mateIn2'),mattoCon('Q')),'la Donna, aiutata dal Re o da un altro pezzo, dà matto.','La Donna può chiudere il Re: cerca lo scacco decisivo.'),
 'matto-torre':G(e(th('mateIn1','mateIn2','backRankMate'),c=>c.matto,mattoCon('R')),'matto di Torre.','Una Torre sull\'ultima traversa o colonna può bastare.'),
 'sviluppo-centro':G(e(th('opening'),c=>c.mossa<=14),'in apertura si punisce chi trascura sviluppo e centro.','Guarda pezzi non sviluppati e Re ancora al centro.'),
 /* 3 · La tattica di base */
 'doppio-attacco':G(th('fork'),'il doppio attacco vince materiale.','Cerca una mossa che attacchi due bersagli insieme.'),
 'inchiodatura':G(th('pin'),"l'inchiodatura decide.",'Un pezzo avversario non può muoversi senza scoprire qualcosa di più prezioso.'),
 'infilata':G(th('skewer'),"l'infilata: il pezzo davanti si sposta e cade quello dietro.",'Attacca il pezzo di valore che ne copre un altro.'),
 'scoperta':G(th('discoveredAttack','discoveredCheck'),"l'attacco di scoperta.",'Sposta un pezzo per liberare la linea di un altro.'),
 'combinazioni-due':G(e(th('attraction','deflection','sacrifice','clearance'),c=>c.nUt===2),'una combinazione in due tempi.','Un sacrificio o una deviazione prepara il colpo finale.'),
 'calcolo':G(e(th('long'),c=>c.nUt===3),'calcolata fino in fondo.','Calcola le risposte forzate dell\'avversario, mossa per mossa.'),
 /* 4 · I primi finali */
 'quadrato':G(e(th('pawnEndgame'),th('promotion','advancedPawn'),pezzo('P')),'il pedone corre e il Re avversario non arriva in tempo.','Conta le mosse: il Re avversario entra nel quadrato del pedone?'),
 'opposizione':G(e(th('pawnEndgame'),pezzo('K')),'il Re prende la posizione giusta.','Nei finali di pedoni la casa del Re decide: cerca l\'opposizione.'),
 'lucena':G(e(th('rookEndgame'),th('promotion','advancedPawn')),'la Torre aiuta il pedone a promuovere.','Fai spazio al pedone: la Torre protegge il Re dagli scacchi.'),
 'philidor':G(e(th('rookEndgame'),th('defensiveMove','equality')),'la difesa giusta tiene il finale.','Difendi: la Torre deve restare attiva.'),
 'finali-torre-pratici':G(e(th('rookEndgame'),pezzo('R')),'la Torre più attiva vince.','Attiva la Torre: scacchi, pedoni deboli, settima traversa.'),
 're-attivo-centralizzato':G(e(finale,c=>!c.temi.has('pawnEndgame'),pezzo('K')),'nel finale il Re è un pezzo d\'attacco.','Nel finale il Re va avanti: dove serve?'),
 /* 5 · La struttura dei pedoni */
 'strutture-simmetriche':G(e(centro,c=>{const w=S.pedoni(c.b,'w').map(x=>x.f).sort().join(),n=S.pedoni(c.b,'b').map(x=>x.f).sort().join();return w===n&&S.pedoni(c.b,'w').length>=5}),'con pedoni simmetrici decide l\'attività dei pezzi.','In una struttura simmetrica conta chi ha i pezzi più attivi.'),
 'carlsbad':G(e(c=>!c.temi.has('endgame'),c=>ha(c.b,['wd4','!wc','bd5','bc6','!be'])||ha(c.b,['bd5','!bc','wd4','wc3','!we'])),'una mossa tipica della struttura Carlsbad.','Pensa ai piani tipici: attacco di minoranza o gioco sul Re.'),
 /* 6 · Case deboli e avamposti */
 'manovre-del-cavallo':G(e(th('quietMove','advantage'),pezzo('N'),c=>!c.m1.cat,c=>!c.matto),'il Cavallo va sulla casa giusta.','Cerca una casa migliore per il Cavallo.'),
 'pezzo-dominato':G(th('trappedPiece'),'il pezzo avversario resta senza case.','Un pezzo avversario ha poche case: toglile tutte.'),
 /* 7 · Alfieri e Cavalli */
 'coppia-alfieri':G(e(c=>alfieri(c.b,c.stm).length===2&&alfieri(c.b,av(c.stm)).length<2,pezzo('B')),'la coppia degli Alfieri domina la scacchiera.','Sfrutta gli Alfieri sulle diagonali aperte.'),
 'cavallo-contro-alfiere-cattivo':G(e(finale,c=>conta(c.b,c.stm,'N')===1&&conta(c.b,c.stm,'B')===0&&conta(c.b,av(c.stm),'B')===1&&conta(c.b,av(c.stm),'N')===0&&conta(c.b,'w','Q')+conta(c.b,'b','Q')===0),'il Cavallo vale più di un Alfiere chiuso dai suoi pedoni.','Il Cavallo raggiunge case che l\'Alfiere non controlla.'),
 'alfieri-colore-opposto-mediogioco':G(e(centro,c=>{const a=alfieri(c.b,'w'),n=alfieri(c.b,'b');return a.length===1&&n.length===1&&a[0]!==n[0]&&conta(c.b,'w','Q')===1}),"con gli Alfieri di colore opposto attacca chi ha l'iniziativa.",'Sulle case del tuo Alfiere l\'avversario non può difendersi bene.'),
 'alfiere-contro-cavallo':G(e(finale,c=>conta(c.b,c.stm,'B')===1&&conta(c.b,c.stm,'N')===0&&conta(c.b,av(c.stm),'N')===1&&conta(c.b,av(c.stm),'B')===0),"l'Alfiere a lungo raggio contro il Cavallo.",'L\'Alfiere controlla tutta la diagonale: usalo.'),
 'due-pezzi-leggeri-contro-torre':G(c=>{const l=c.stm,m=x=>conta(c.b,x,'N')+conta(c.b,x,'B'),t=x=>conta(c.b,x,'R');return Math.abs(m(l)-m(av(l)))===2&&Math.abs(t(l)-t(av(l)))===1&&(m(l)-m(av(l)))*(t(l)-t(av(l)))<0},'due pezzi leggeri ben coordinati contro la Torre.','Coordina i pezzi: insieme valgono più della Torre.'),
 'lunghe-diagonali':G(e(pezzo('B'),c=>{const d=s=>{const f=S.F.indexOf(s[0]),r=+s[1]-1;return f===r||f+r===7};return d(c.m1.da)&&d(c.m1.a)}),"l'Alfiere sulla grande diagonale.",'Guarda le due diagonali lunghe, da angolo ad angolo.'),
 /* 8 · Torri e Donna */
 'settima-traversa':G(e(pezzo('R'),c=>S.rel(+c.m1.a[1]-1,c.stm)===6),'la Torre in settima traversa.','La settima traversa è il bersaglio preferito delle Torri.'),
 'torri-raddoppiate-batterie':G(c=>{const r=Object.entries(c.b).filter(([,p])=>p===(c.stm==='w'?'R':'r')).map(([s])=>s[0]);return r.length===2&&r[0]===r[1]&&(c.m1.pezzo==='R'||c.m1.pezzo==='Q')},'le Torri raddoppiate sfondano.','Due pezzi pesanti sulla stessa linea moltiplicano la forza.'),
 'torre-attiva-contro-passiva':G(e(th('rookEndgame'),pezzo('R'),c=>!c.temi.has('promotion')),'Torre attiva contro Torre passiva.','Rendi attiva la Torre: attacca i pedoni o taglia il Re.'),
 'donna-al-centro':G(e(centro,pezzo('Q'),c=>['d4','d5','e4','e5'].includes(c.m1.a)),'la Donna centralizzata colpisce in più direzioni.','Dal centro la Donna attacca più bersagli insieme.'),
 'qualita-in-piu':G(c=>{const l=c.stm,m=x=>conta(c.b,x,'N')+conta(c.b,x,'B'),t=x=>conta(c.b,x,'R');return t(l)-t(av(l))===1&&m(av(l))-m(l)===1&&conta(c.b,'w','Q')===conta(c.b,'b','Q')},'chi ha la qualità in più deve aprire le linee per le Torri.','Con la qualità in più cerca linee aperte per la Torre.'),
 'donna-contro-torre-pezzo':G(c=>{const l=c.stm,q=x=>conta(c.b,x,'Q'),t=x=>conta(c.b,x,'R'),m=x=>conta(c.b,x,'N')+conta(c.b,x,'B');const d=q(l)-q(av(l));return Math.abs(d)===1&&t(l)-t(av(l))===-d&&m(l)-m(av(l))===-d},'Donna contro Torre e pezzo: contano coordinazione e Re scoperti.','Cerca doppi attacchi: i pezzi avversari non sono coordinati.'),
 'donna-contro-due-torri':G(c=>{const l=c.stm,q=x=>conta(c.b,x,'Q'),t=x=>conta(c.b,x,'R');const d=q(l)-q(av(l));return Math.abs(d)===1&&t(l)-t(av(l))===-2*d},'Donna contro due Torri.','Due Torri unite sono forti, ma la Donna colpisce i pezzi sparsi.'),
 /* 9 · Il centro */
 'centro-classico':G(e(c=>!finale(c),c=>c.stm==='w'?ha(c.b,['wd4','we4']):ha(c.b,['bd5','be5'])),'il centro di pedoni sostiene il gioco dei pezzi.','Il centro forte dà spazio ai pezzi: sfruttalo.'),
 'vantaggio-di-sviluppo':G(e(th('opening'),c=>{const sv=l=>{const r=l==='w'?'1':'8';return Object.entries(c.b).filter(([s,p])=>S.colore(p)===l&&'NB'.includes(p.toUpperCase())&&s[1]!==r).length};return sv(c.stm)-sv(av(c.stm))>=2}),"con più pezzi in gioco si apre la partita.",'Hai più pezzi sviluppati: apri il gioco prima che l\'avversario rimedi.'),
 'centro-mobile':G(e(c=>!finale(c),pezzo('P'),c=>!c.m1.cat&&'de'.includes(c.m1.da[0])),'i pedoni centrali avanzano.','Spingi un pedone centrale.'),
 'rotture-centrali':G(e(c=>!finale(c),pezzo('P'),c=>'cdef'.includes(c.m1.da[0])),'la rottura centrale apre il gioco.','Una spinta di pedone al centro cambia la posizione.'),
 'rotture-laterali':G(e(c=>!finale(c),pezzo('P'),c=>'abgh'.includes(c.m1.da[0])),'la spinta di pedone sull\'ala.','Usa un pedone dell\'ala.'),
 'centro-chiuso':G(e(c=>!finale(c),c=>ha(c.b,['wd4','bd5','we5','be6'])||ha(c.b,['wd5','bd6','we4','be5'])),'a centro chiuso si gioca sulle ali.','Il centro è bloccato: dove si gioca?'),
 'attacco-base-catena':G(e(c=>!finale(c),pezzo('P'),c=>ha(c.b,['wd4','bd5','we5','be6'])&&(c.stm==='w'?'f':'cf').includes(c.m1.da[0])||ha(c.b,['wd5','bd6','we4','be5'])&&(c.stm==='w'?'cf':'f').includes(c.m1.da[0])),'si attacca la base della catena.','Colpisci la catena alla base con un pedone.'),
 /* 10 · Piani e valutazione */
 'difesa-attiva':G(e(th('defensiveMove'),c=>!finale(c)),'una difesa attiva, non passiva.','Difenditi creando una minaccia.'),
 'profilassi':G(e(th('quietMove'),c=>!c.m1.cat),'la mossa tranquilla che toglie gioco all\'avversario.','Non c\'è un colpo immediato: cosa vuole fare l\'avversario?'),
 'scambio-qualita':G(e(pezzo('R'),cattura,c=>{const p=c.b0[c.m1.a];return p&&'nb'.includes(p.toLowerCase())}),'il sacrificio di qualità.','A volte la Torre vale meno di un pezzo leggero importante.'),
 'iniziativa':G(e(centro,th('sacrifice'),c=>!c.matto,th('crushing')),"l'iniziativa vale più del materiale.",'Sacrifica per tenere l\'avversario sulla difensiva.'),
 'conversione-vantaggio':G(e(finale,th('crushing'),c=>!c.temi.has('promotion')),'il vantaggio si trasforma in vittoria.','Sei in vantaggio: cerca il modo più netto.'),
 'eliminare-il-difensore-strategia':G(th('capturingDefender'),'si elimina il difensore.','Quale pezzo avversario tiene in piedi la difesa?'),
 'semplificazione-favorevole':G(e(cattura,c=>{const p=c.b0[c.m1.a];return p&&VAL[p.toUpperCase()]===VAL[c.m1.pezzo]&&VAL[c.m1.pezzo]>=3},th('advantage','crushing'),c=>!c.matto),'lo scambio giusto porta a un finale vinto.','Gli scambi che restano sono a tuo favore.'),
 'blocco-pedone-passato':G(e(th('advancedPawn'),th('defensiveMove','equality')),'il pedone passato va fermato.','Prima di tutto ferma il pedone avversario.'),
 /* 11 · Strutture tipiche */
 'morsa-maroczy':G(e(c=>!finale(c),c=>ha(c.b,['wc4','we4','!wd','bd6','!bc'])),'una mossa tipica della morsa di Maroczy.','Il Bianco tiene d5; il Nero cerca spinte di rottura.'),
 'struttura-riccio':G(e(c=>!finale(c),c=>ha(c.b,['ba6','bb6','bd6','be6','!bc','wc4','we4'])),'una mossa tipica del riccio.','Il riccio aspetta il momento per le spinte b5 o d5.'),
 'struttura-stonewall':G(e(c=>!finale(c),c=>ha(c.b,['wd4','we3','wf4','wc3'])||ha(c.b,['bd5','be6','bf5','bc6'])),'una mossa tipica dello Stonewall.','Con lo Stonewall la casa e5 o e4 è il centro del gioco.'),
 'catena-francese':G(e(c=>!finale(c),c=>ha(c.b,['wd4','we5','bd5','be6'])),'una mossa tipica della struttura francese.','La catena d4-e5 contro d5-e6: dove si gioca?'),
 'centro-indiana-di-re':G(e(c=>!finale(c),c=>ha(c.b,['wd5','we4','bd6','be5'])),"una mossa tipica dell'Indiana di Re.",'A centro chiuso: il Bianco sull\'ala di Donna, il Nero su quella di Re.'),
 'strutture-benoni':G(e(c=>!finale(c),c=>ha(c.b,['wd5','bc5','bd6','!be','!wc'])),'una mossa tipica della Benoni.','Pensa alla spinta e5 del Bianco e al gioco del Nero sull\'ala di Donna.'),
 'struttura-scheveningen':G(e(c=>!finale(c),c=>ha(c.b,['bd6','be6','!bc','we4','!wd'])),'una mossa tipica della Scheveningen.','Il Nero ha il centro compatto d6-e6: attenzione alle spinte del Bianco.'),
 'struttura-boleslavsky':G(e(c=>!finale(c),c=>ha(c.b,['bd6','be5','!bc','we4','!wd'])),'una mossa tipica della struttura Boleslavsky.','La casa d5 e il pedone d6 sono i punti chiave.'),
 'centro-spagnola-chiusa':G(e(c=>!finale(c),c=>ha(c.b,['wc3','wd4','we4','bd6','be5'])),'una mossa tipica della Spagnola chiusa.','Centro teso: pensa alle spinte d5 o dxe5.'),
 /* 12 · Il Re sotto attacco */
 'debolezze-re-arroccato':G(e(th('kingsideAttack'),c=>{const k=re(c.b,av(c.stm));return 'gh'.includes(k[0])}),'il Re arroccato ha le difese indebolite.','Guarda i pedoni davanti al Re avversario.'),
 'sicurezza-del-re':G(e(th('defensiveMove'),c=>c.temi.has('middlegame')),'prima la sicurezza del Re.','Il tuo Re è in pericolo: come lo metti al sicuro?'),
 'attacco-arrocchi-opposti':G(e(centro,c=>{const a=re(c.b,'w')[0],b=re(c.b,'b')[0];return 'abc'.includes(a)&&'gh'.includes(b)||'gh'.includes(a)&&'abc'.includes(b)},th('mate','crushing','kingsideAttack','queensideAttack')),'con gli arrocchi opposti vince chi arriva prima.','Arrocchi opposti: attacca il Re senza perdere tempo.'),
 'tempesta-di-pedoni':G(e(centro,pezzo('P'),c=>{const k=re(c.b,av(c.stm))[0];return Math.abs(S.F.indexOf(k)-S.F.indexOf(c.m1.da[0]))<=1}),'i pedoni avanzano contro il Re.','Usa i pedoni per aprire linee verso il Re avversario.'),
 'pedone-h-ariete':G(e(pezzo('P'),c=>c.m1.da[0]==='h'||c.m1.da[0]==='g',th('kingsideAttack','mate')),'il pedone dell\'ala apre le linee verso il Re.','Spingi un pedone dell\'ala di Re.'),
 're-al-centro':G(e(c=>!finale(c),c=>{const k=re(c.b,av(c.stm));return 'de'.includes(k[0])&&(k[1]==='1'||k[1]==='8'||k[1]==='2'||k[1]==='7')},th('mate','crushing'),c=>c.mossa<=25),'il Re rimasto al centro paga.','Apri il centro: il Re avversario non ha arroccato.'),
 'dalla-difesa-al-contrattacco':G(e(th('defensiveMove'),th('crushing','advantage'),centro),'la difesa che diventa contrattacco.','Difenditi con una minaccia tua.'),
 /* 13 · Finali avanzati */
 'finali-torre':G(e(th('rookEndgame'),c=>c.nUt>=2),'tecnica dei finali di Torre.','Re attivo, Torre attiva, pedoni avanti.'),
 'maggioranze-nel-finale':G(e(finale,pezzo('P'),th('advancedPawn','promotion'),c=>!c.temi.has('rookEndgame')),'la maggioranza crea il pedone passato.','Usa la maggioranza per creare un pedone passato.'),
 'cavallo-contro-alfiere-finale':G(e(finale,c=>conta(c.b,'w','N')+conta(c.b,'b','N')===1&&conta(c.b,'w','B')+conta(c.b,'b','B')===1&&conta(c.b,'w','R')+conta(c.b,'b','R')+conta(c.b,'w','Q')+conta(c.b,'b','Q')===0),'Cavallo contro Alfiere nel finale.','Cerca le case dove il pezzo avversario non arriva.'),
 'alfieri-colore-opposto-finale':G(e(finale,c=>{const a=alfieri(c.b,'w'),n=alfieri(c.b,'b');return a.length===1&&n.length===1&&a[0]!==n[0]&&conta(c.b,'w','R')+conta(c.b,'b','R')+conta(c.b,'w','Q')+conta(c.b,'b','Q')+conta(c.b,'w','N')+conta(c.b,'b','N')===0}),'Alfieri di colore opposto: conta ogni tempo.','Pensa alle case che l\'Alfiere avversario non può controllare.'),
 'dominio-e-zugzwang':G(th('zugzwang'),"lo zugzwang: all'avversario conviene non muovere, ma deve.",'Cerca una mossa che lasci l\'avversario senza mosse buone.'),
 /* 14 · Maestria */
 'dvoretsky':G(e(th('veryLong','long'),c=>c.nUt>=3),'calcolo profondo, fino alla fine.','Calcola tutte le risposte forzate prima di muovere.'),
 'studi':G(e(finale,c=>Object.keys(c.b).length<=9,th('quietMove','zugzwang','long','veryLong')),'una soluzione da studio.','Nei finali con pochi pezzi la mossa migliore è spesso sorprendente.'),
 'autoanalisi':G(e(th('defensiveMove','quietMove'),c=>c.r>=2000),'la mossa che si trova solo con calma.','Prima di muovere chiediti: cosa vuole l\'avversario?'),
};

/* lezioni sulla struttura: esercizi giocati in posizioni che hanno quella struttura, con la prima mossa che la sfrutta */
const sui=(sqs)=>c=>sqs.includes(c.m1.a);
Object.assign(SPEC,{
 'scacchiera':G(e(th('oneMove'),c=>!c.matto,c=>c.r<=650),'guarda bene tutta la scacchiera, angoli compresi.','Controlla ogni casa: quale pezzo avversario si può prendere?'),
 'strutture-pedonali':G(e(c=>!finale(c),pezzo('P'),c=>S.passati(c.b,c.stm).some(x=>x.s===c.m1.da)),'il pedone passato va spinto.','Hai un pedone passato: usalo.'),
 'case-deboli':G(e(c=>!finale(c),c=>c.m1.pezzo!=='P'&&S.avamposti(c.b,av(c.stm)).includes(c.m1.a)),'il pezzo si piazza sulla casa debole avversaria.','Cerca una casa che i pedoni avversari non possono più controllare.'),
 'pedone-isolato':G(e(c=>!finale(c),c=>S.isolati(c.b,'w').some(x=>x.f===3)||S.isolati(c.b,'b').some(x=>x.f===3)),'una mossa tipica con il pedone isolato.','Con il pedone isolato: attacco e pezzi attivi per chi lo ha, blocco e semplificazione per l\'altro.'),
 'pedoni-sospesi':G(e(c=>!finale(c),c=>['w','b'].some(l=>{const t=l==='w'?'P':'p',r=l==='w'?'4':'5';return c.b['c'+r]===t&&c.b['d'+r]===t&&ha(c.b,[`!${l}b`,`!${l}e`])})),'una mossa tipica con i pedoni sospesi.','I pedoni sospesi danno spazio ma possono diventare bersagli.'),
 'pedoni-doppiati':G(e(c=>!finale(c),c=>S.doppiati(c.b,av(c.stm)).length>0,cattura),'i pedoni doppiati sono un bersaglio.','I pedoni doppiati si difendono male tra loro.'),
 'pedone-arretrato':G(e(c=>!finale(c),c=>S.arretrati(c.b,av(c.stm)).length>0),'il pedone arretrato e la casa davanti a lui sono punti deboli.','Guarda il pedone rimasto indietro e la casa davanti a lui.'),
 'pedone-passato-protetto':G(e(c=>S.passati(c.b,c.stm).some(x=>S.difeso(c.b,c.stm,x)&&S.rel(x.r,c.stm)>=3)),'il pedone passato protetto è una forza.','Il pedone passato protetto non teme il Re avversario.'),
 'maggioranze-pedonali':G(e(finale,pezzo('P'),c=>{const m=S.maggioranza(c.b,c.stm);return m.donna>0&&'abcd'.includes(c.m1.da[0])||m.re>0&&'efgh'.includes(c.m1.da[0])}),'la maggioranza avanza e crea un pedone passato.','Spingi i pedoni dove sei in maggioranza.'),
 'catene-di-pedoni':G(e(c=>!finale(c),pezzo('P'),c=>S.catene(c.b,c.stm).some(x=>x.lung>=3)||S.catene(c.b,av(c.stm)).some(x=>x.lung>=3)),'la spinta giusta contro la catena.','Una catena si attacca alla base.'),
 'isole-di-pedoni':G(e(cattura,c=>S.isole(c.b,av(c.stm))>=3,c=>c.b[c.m1.a]&&c.b[c.m1.a].toLowerCase()==='p'),'i pedoni isolati in tante isole cadono uno a uno.','Più isole di pedoni ha l\'avversario, più bersagli trovi.'),
 'buco-in-d5':G(e(c=>!finale(c),c=>ha(c.b,['be5','bd6'])&&c.stm==='w'&&c.m1.a==='d5'||ha(c.b,['we4','wd3'])&&c.stm==='b'&&c.m1.a==='d4'),'il pezzo occupa la casa debole al centro.','Una casa del centro non è più difesa dai pedoni: occupala.'),
 'cavallo-su-avamposto':G(e(pezzo('N'),c=>S.avamposti(c.b,av(c.stm)).includes(c.m1.a)),'il Cavallo sull\'avamposto, dove nessun pedone può cacciarlo.','Il Cavallo cerca una casa protetta che i pedoni avversari non attaccano.'),
 'dominio-casa-centrale':G(e(c=>!finale(c),c=>c.m1.pezzo!=='P',sui(['d4','d5','e4','e5']),c=>S.avamposti(c.b,av(c.stm),{colonne:[3,4],traverse:[3,4]}).includes(c.m1.a)),'il pezzo domina la casa centrale.','Cerca la casa centrale che l\'avversario non può più contestare con i pedoni.'),
 'alfiere-buono':G(e(pezzo('B'),c=>{const a=alfieri(c.b,c.stm);if(a.length!==1)return false;const p=S.pedoni(c.b,c.stm);return p.length>=4&&p.filter(x=>S.coloreCasa(x.s)===a[0]).length<=1}),"l'Alfiere buono, libero dai suoi pedoni.",'I tuoi pedoni stanno sull\'altro colore: l\'Alfiere ha le diagonali libere.'),
 'colonne-aperte':G(e(c=>'RQ'.includes(c.m1.pezzo),c=>S.colonneAperte(c.b).includes(S.F.indexOf(c.m1.a[0]))),'il pezzo pesante sfrutta la colonna aperta.','Cerca la colonna senza pedoni.'),
 'colonne-semiaperte':G(e(pezzo('R'),c=>S.semiaperte(c.b,c.stm).includes(S.F.indexOf(c.m1.a[0]))),'la Torre preme sulla colonna semiaperta.','La colonna semiaperta porta la Torre contro un pedone avversario.'),
});
for(const id of Object.keys(SPEC))if(!CAP[id])console.log('lezione non nel percorso:',id);

/* ---------- lettura del database ---------- */
const hash=s=>{let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const TIENI=+process.env.TIENI||120;
const cand={};for(const id in SPEC)cand[id]=[];
const visti={};
let righe=0;
const rl=createInterface({input:createReadStream(CSV)});
for await (const riga of rl){
  if(!righe++)continue;
  const [id,fen,mosse,r,rd,pop,np,temiS]=riga.split(',');
  if(+pop<85||+np<400||+rd>90||idApp.has(id))continue;
  const R_=+r,temi=new Set(temiS.split(' '));
  const ms=mosse.split(' ');const nUt=ms.length/2;if(ms.length%2)continue;
  const ids=Object.keys(SPEC).filter(l=>{const [a,z]=FASCIA[CAP[l]];return R_>=a&&R_<=z&&(SPEC[l].tipo==='riconosci'||nUt<=(CAP[l]===14?4:3))});
  if(!ids.length)continue;
  const b0=S.tavola(fen);const m0=muovi(b0,ms[0]);if(!m0)continue;
  const b=m0.b;const stm=fen.split(' ')[1]==='w'?'b':'w';const m1=muovi(b,ms[1]);if(!m1)continue;
  let fin=b;for(const u of ms){const x=muovi(fin,u);if(!x)break;fin=x.b}
  const ultimo=muovi(S.tavola(fen),ms[0])&&(()=>{let t=b,ul=null;for(let i=1;i<ms.length;i++){const x=muovi(t,ms[i]);if(!x)return null;if(i%2===1)ul=x;t=x.b}return ul})();
  const ctx={id,fen0:fen,mosse:ms,r:R_,temi,nUt,b,b0:b,stm,m1,ultimo,matto:[...temi].some(t=>/^mateIn|^mate$/.test(t)),promo:ms[1][4],mossa:+fen.split(' ')[5]};
  const h=hash(id);
  for(const l of ids){const s=SPEC[l];if(s.tipo==='gioca'&&!s.f(ctx))continue;
    const c=cand[l];
    /* riconoscimento: la regola deve dare una sola risposta; si tengono le prime posizioni adatte (il file è già in ordine sparso) */
    if(s.tipo==='riconosci'){if(c.length>=TIENI||!(temi.has('middlegame')||temi.has('endgame'))||ctx.mossa<12)continue;
      /* le strutture si studiano nel mediogioco: almeno 14 pezzi in tavola */
      if(l!=='scacchiera'&&Object.keys(b).length<14)continue;
      if(!s.gen({fen:'',b,stm}))continue;c.push({h:c.length,riga:[id,fen,mosse,R_,temiS]});continue}if(c.length>=TIENI*4){c.sort((x,y)=>x.h-y.h);c.length=TIENI}
    c.push({h,riga:[id,fen,mosse,R_,temiS]})}
}
for(const l in cand){cand[l].sort((x,y)=>x.h-y.h);cand[l].length=Math.min(cand[l].length,TIENI)}
console.log(`lette ${righe} righe`);console.log(Object.entries(cand).map(([k,v])=>`${k}:${v.length}`).join(' '));

/* ---------- controllo e costruzione delle domande ---------- */
const sf=pool(+process.env.MOTORI||4);
const usati=new Set();
const sanLinea=(fen,linea)=>{const g=new Chess(fen);let n=g.turn()==='b'?`${g.fen().split(' ')[5]}…`:'';const out=[];
  linea.forEach((u,i)=>{const t=g.turn(),num=g.fen().split(' ')[5];const m=g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});out.push((t==='w'?num+'.':i===0?num+'…':'')+it(m.san))});return out.join(' ')};
const giuste=(g)=>g.moves({verbose:true}).filter(m=>{const h=new Chess(g.fen());h.move(m);return h.in_checkmate()}).map(m=>m.from+m.to+(m.promotion||''));


/* spiegazione mostrata appena l'esercizio è risolto: la soluzione, cosa si guadagna (contando anche la ripresa
   migliore dell'avversario, se c'è) e il motivo tattico o strategico della lezione */
const NOMI_PZ={p:['un pedone','due pedoni','tre pedoni'],n:['un Cavallo','due Cavalli'],b:['un Alfiere','due Alfieri'],r:['una Torre','due Torri'],q:['la Donna','due Donne']};
const VALORE={p:1,n:3,b:3,r:5,q:9};
const elenco=a=>{const n={};a.forEach(x=>n[x]=(n[x]||0)+1);const v=Object.entries(n).sort((x,y)=>VALORE[y[0]]-VALORE[x[0]]).map(([k,c])=>NOMI_PZ[k][Math.min(c,NOMI_PZ[k].length)-1]);
  return v.length>1?v.slice(0,-1).join(', ')+' e '+v.at(-1):v[0]};
async function spiega(fen,linea,lato,matto,spec){
  const sol=sanLinea(fen,linea);const chi=nomeLato(lato);
  const punto=spec.ok.charAt(0).toUpperCase()+spec.ok.slice(1);
  if(matto)return /matto/i.test(spec.ok)?`Giusto: ${sol}. ${punto}`:`Giusto: ${sol}. È matto. ${punto}`;
  const g=new Chess(fen);const presi=[],persi=[];
  for(const u of linea){const m=g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});if(m.captured)(m.color===lato?presi:persi).push(m.captured);if(m.promotion)(m.color===lato?presi:persi).push('promo')}
  let ripresa='';
  if(!g.game_over()){const an=await sf.analizza(g.fen(),{depth:14});const u=an[0]&&an[0].uci;
    if(u){const h=new Chess(g.fen());const m=h.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});if(m&&m.captured){persi.push(m.captured);ripresa=` (dopo la ripresa ${it(m.san)})`}}}
  const pr=presi.filter(x=>x!=='promo'),pe=persi.filter(x=>x!=='promo');
  /* i cambi alla pari (Donna per Donna, Torre per Torre…) non si raccontano: resta solo il guadagno vero */
  for(let i=pr.length-1;i>=0;i--){const j=pe.indexOf(pr[i]);if(j>=0){pe.splice(j,1);pr.splice(i,1)}}
  const saldo=pr.reduce((t,x)=>t+VALORE[x],0)-pe.reduce((t,x)=>t+VALORE[x],0)+(presi.includes('promo')?8:0);
  let bil;
  if(presi.includes('promo'))bil=`Il ${chi} promuove il pedone e resta con molto più materiale${ripresa}.`;
  else if(saldo>0&&!pe.length)bil=`Il ${chi} vince ${elenco(pr)} senza perdere nulla${ripresa}.`;
  else if(saldo>0)bil=`Il ${chi} prende ${elenco(pr)} e cede ${elenco(pe)}: alla fine ha più materiale${ripresa}.`;
  else if(saldo<0)bil=`Il ${chi} cede materiale, ma ottiene una posizione nettamente migliore.`;
  else bil=`Il materiale non cambia subito, ma il ${chi} ottiene una posizione nettamente migliore.`;
  return `Giusto: ${sol}. ${bil} ${punto}`;
}
async function gioca(l,[pid,fen0,mosse,r,temiS]){
  const ms=mosse.split(' ');const g=new Chess(fen0);const a=g.move({from:ms[0].slice(0,2),to:ms[0].slice(2,4),promotion:ms[0][4]});if(!a)return null;
  const fen=g.fen();const linea=ms.slice(1);const temi=temiS.split(' ');const matto=temi.some(t=>/^mateIn/.test(t));
  if(giaViste.has(fen.split(' ')[0]))return null;
  /* ogni mossa dell'utente: deve essere la migliore del motore; la prima con un margine netto sulla seconda */
  const h=new Chess(fen);let alternative=[];
  for(let i=0;i<linea.length;i++){
    const u=linea[i];
    if(i%2===0){
      const an=await sf.analizza(h.fen(),{depth:18,multipv:2});
      if(!an.length||an[0].uci!==u.slice(0,4)+(u[4]||'')&&an[0].uci!==u)return null;
      const v1=an[0].v,v2=an[1]?an[1].v:-1e6;
      if(matto&&i===linea.length-1){const mt=giuste(h);if(mt.length>1){if(i===0)alternative=mt.filter(x=>x!==u);else return null}}
      else if(v1>=90000){if(v2>=90000&&i===0)return null}
      else{if(v1-v2<(i===0?180:120))return null;if(v1<150)return null}
    }
    if(!h.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}))return null;
  }
  /* le promozioni chieste all'utente devono essere a Donna (la scacchiera promuove a Donna) */
  if(linea.some((u,i)=>i%2===0&&u[4]&&u[4]!=='q'))return null;
  const lato=g.turn(),n=Math.ceil(linea.length/2);
  const spec=SPEC[l];
  const q=`Muove il ${nomeLato(lato)}: ${matto?`matto in ${n}.`:n>1?'trova la continuazione migliore.':'trova la mossa migliore.'}`;
  const it_={type:'play',fen,line:linea,q,ok:await spiega(fen,linea,lato,matto,spec),bad:spec.bad,skill:NOME[l].toLowerCase(),fonte:'lichess:'+pid};
  if(lato==='b')it_.orient='b';if(matto)it_.matto=true;if(alternative.length)it_.alternative=alternative;
  return it_;
}
function riconosci(l,[pid,fen0,mosse]){
  const ms=mosse.split(' ');const g=new Chess(fen0);if(!g.move({from:ms[0].slice(0,2),to:ms[0].slice(2,4),promotion:ms[0][4]}))return null;
  const fen=g.fen();if(giaViste.has(fen.split(' ')[0]))return null;
  const b=S.tavola(fen);const ctx={fen,b,stm:g.turn()};
  const d=SPEC[l].gen(ctx);if(!d)return null;
  if(d.orient==='w')delete d.orient;
  return {...d,skill:NOME[l].toLowerCase(),fonte:'lichess:'+pid};
}

const out={};
for(const c of CAPITOLI){
  const lez=c.u.map(([,id])=>id).filter(id=>SPEC[id]&&cand[id].length);
  if(!lez.length){console.log(`capitolo ${c.n}: nessuna lezione con domande`);continue}
  const quote=Math.max(2,Math.ceil(PER_CAPITOLO/lez.length));
  await Promise.all(lez.map(async l=>{
    out[l]=[];
    for(const x of cand[l]){
      if(out[l].length>=quote)break;
      const pid=x.riga[0];if(usati.has(pid))continue;usati.add(pid);
      const d=SPEC[l].tipo==='gioca'?await gioca(l,x.riga):riconosci(l,x.riga);
      if(d&&![...Object.values(out)].flat().some(y=>y.fen.split(' ')[0]===d.fen.split(' ')[0]))out[l].push(d);
    }
  }));
  console.log(`capitolo ${c.n} (${c.t}): ${lez.map(l=>`${l} ${out[l].length}`).join(', ')}`);
}
sf.chiudi?.();
for(const k in out)if(!out[k].length)delete out[k];
writeFileSync(new URL('src/areas/scuola/campo.json',RADICE),JSON.stringify(out));
console.log('domande:',Object.values(out).flat().length);
process.exit(0);
