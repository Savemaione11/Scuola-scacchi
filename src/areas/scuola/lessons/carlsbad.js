/* Unità «Struttura Carlsbad» (livello 5). */
const A='r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PPQ1NPPP/R4RK1 w - - 0 11';
const B='r1bqrnk1/1p2bppp/2p2n2/p2p2B1/3P4/2NBP3/PPQ1NPPP/1R3RK1 w - - 0 12';
const RB='r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBP3/PPQ1NPPP/1R3RK1 b - - 1 11';
export default {id:'carlsbad',livello:5,titolo:'Struttura Carlsbad',temi:['middlegame','advantage'],
 copertina:{fen:A,hl:['b2','a2','c6','b7'],arrows:[['b2','b5']]},
 passi:[
 {kind:'Teoria',title:'La struttura Carlsbad',type:'theory',fen:A,hl:['d4','e3','c6','d5'],
  html:`<p>La <span class="term">struttura Carlsbad</span> nasce dal Gambetto di Donna scambiato: il Bianco ha i pedoni a2, b2, d4, e3 e il Nero a7, b7, c6, d5, e6. Il Bianco ha due pedoni sul lato di Donna contro tre del Nero: è una <b>maggioranza di pedoni nera</b> a sinistra.</p>
  <p>Il Bianco ha la maggioranza al centro (e3, d4 contro d5, e6) e di norma gioca <b>l'attacco di minoranza</b>: spinge b4-b5 per creare un pedone debole in c6 o per aprire la colonna b.</p>
  <div class="callout">Prende il nome dal torneo di Carlsbad del 1929, dove la struttura apparve spesso.</div>`},
 {kind:'Teoria',title:'Piani per i due colori',type:'theory',fen:B,hl:['b2','a2','a5','c6'],arrows:[['b2','b4']],
  html:`<p><b>Bianco</b>: attacco di minoranza con b4-b5 (preparato da a3, Tab1 e Tb1-b3), oppure rottura al centro e4 quando i pezzi sono ben piazzati.</p>
  <p><b>Nero</b>: contrastare la minoranza con ...a5 (blocca b4), attaccare sul lato di Re con ...Cg6 e ...Ch5, spingere ...c5 se si può, oppure cambiare l'Alfiere cattivo (c8) con ...Ae6-f5.</p>
  <p>In questa struttura il Bianco ha un piano ben definito. Il Nero deve reagire con attività e contromosse.</p>`},
 {kind:'Riconosci',title:'Il bersaglio dell\'attacco',type:'click',fen:A,answer:'c6',skill:'riconoscere il bersaglio dell\'attacco di minoranza',
  html:`<p>Il Bianco vuole spingere b4-b5. Tocca il pedone nero che diventerà <b>debole</b> dopo bxc6.</p>`,
  ok:'Esatto: il pedone c6. Se il Nero ricattura con b7xc6, resta con un pedone isolato e doppiato; se non lo fa, la colonna b si apre per le Torri bianche.',hint:'Il pedone davanti a b7: dopo la spinta b5 sarà il bersaglio.'},
 {kind:'Esercizio guidato',title:'Prepara l\'attacco di minoranza',type:'play',fen:A,line:['a1b1'],skill:'preparare l\'attacco di minoranza',
  html:`<p>Muove il Bianco. Porta la Torre sulla colonna b: pronta per b4-b5.</p>`,
  hints:['La Torre di Donna si sposta.','Torre in b1.'],hintSq:'a1',
  ok:'Bene: Tab1. Prepara b4 e sorveglia la colonna b.'},
 {kind:'Esercizio guidato',title:'Difendi con ...a5',type:'play',orient:'b',fen:RB,line:['a7a5'],skill:'contrastare l\'attacco di minoranza',
  html:`<p>Muove il Nero. Frena subito l'attacco di minoranza.</p>`,
  hints:['Quale pedone nero può impedire b4?','Pedone a7 in a5.'],hintSq:'a7',
  ok:'Bene: ...a5. Ora b4 si può giocare solo dopo a3 e con una preparazione maggiore.'},
 {kind:'Attenzione',title:'Non aspettare passivamente',type:'theory',fen:B,hl:['c6'],
  html:`<p>Se il Nero non reagisce al piano b4-b5 e si limita a spostare pezzi, il Bianco arriva comunque in b5. Il Nero dovrebbe giocare ...a5, preparare contromosse sull'ala di Re (...Cg6, ...Ch5, ...f5) e cambiare l'Alfiere di Re o l'Alfiere di Donna quando possibile.</p>
  <p>La struttura è favorevole al Bianco, ma non decisiva: <b>chi è più attivo</b> vince.</p>`},
 {kind:'Esempio commentato',title:'Il Carlsbad dal Gambetto di Donna',type:'replay',
  meta:'La linea del Gambetto di Donna scambiato, fino al piano di minoranza.',
  moves:['d4','d5','c4','e6','Nc3','Nf6','cxd5','exd5','Bg5','Be7','e3','O-O','Bd3','Nbd7','Qc2','Re8','Nge2','Nf8','O-O','c6','Rab1'],
  note:{1:'Il Bianco occupa il centro.',2:'Il Nero fa lo stesso.',3:'Gambetto di Donna.',4:'Il Nero lo rifiuta.',5:'Sviluppo.',6:'Sviluppo.',7:'Il Bianco cattura per cambiare la struttura.',8:'Il Nero riprende: nasce la struttura Carlsbad.',9:'L\'Alfiere inchioda il Cavallo.',10:'Il Nero si prepara ad arroccare.',11:'Il Bianco prepara lo sviluppo dell\'Alfiere di Re.',12:'Il Nero arrocca.',13:'L\'Alfiere si sviluppa sulla diagonale verso h7.',14:'Il Nero sviluppa l\'altro Cavallo.',15:'La Donna si prepara a muovere sulla diagonale b1-h7.',16:'La Torre sulla colonna e.',17:'Il Cavallo si prepara a salire in f4 o g3.',18:'Il Cavallo nero va verso e6 e g6.',19:'Il Bianco arrocca.',20:'Il Nero rinforza d5.',21:'La Torre in b1: prepara b4-b5, la minoranza.'},
  html:`<p>Ecco la struttura al completo. Il Bianco mette le Torri e prepara b4-b5; il Nero prepara contromosse.</p>`},
 {kind:'Giocala tu',title:'Prepara la minoranza',type:'play',fen:A,line:['a1b1','a7a5','g5f6','e7f6','a2a3'],skill:'preparare l\'attacco di minoranza',
  html:`<p>Muove il Bianco. Torre in b1, poi, dopo ...a5, scambia l'Alfiere di Re per liberarti e gioca a3 per preparare b4.</p>`,
  replies:{'a7a5':'1…a5','e7f6':'2…Axf6'},
  hints:['Torre in b1.','Alfiere prende in f6.','Pedone a3.'],
  ok:'Bene: ora b4 è pronto.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'riconoscere il bersaglio dell\'attacco di minoranza',q:'Che cos\'è l\'attacco di minoranza?',opts:['Spingere i pedoni b e a contro la maggioranza avversaria sul lato di Donna','Attaccare il Re con pochi pezzi','Un attacco con pochi pedoni'],answer:0,ok:'Esatto.',bad:'È la spinta b4-b5 con la minoranza di pedoni per creare una debolezza.'},
   {type:'click',fen:A,answer:'c6',skill:'riconoscere il bersaglio dell\'attacco di minoranza',q:'Tocca il pedone che diventa debole dopo b4-b5.',ok:'Giusto.',bad:'È il pedone davanti a b7.'},
   {type:'play',orient:'b',fen:RB,line:['a7a5'],skill:'contrastare l\'attacco di minoranza',q:'Muove il Nero: frena subito la minoranza.',ok:'Bene: ...a5.',bad:'Pedone a7 in a5.'},
   {type:'mc',skill:'preparare l\'attacco di minoranza',q:'In una struttura Carlsbad, chi ha di norma un piano chiaro?',opts:['Il Bianco, con b4-b5','Il Nero, con e4','Nessuno'],answer:0,ok:'Esatto.',bad:'Il Bianco: attacco di minoranza.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
