/* Unità «Studi artistici» (livello 6). */
const R='7K/8/k1P5/7p/8/8/8/8 w - - 0 1';
export default {id:'studi',livello:6,titolo:'Studi artistici',temi:['endgame','pawnEndgame'],
 copertina:{fen:R,arrows:[['h8','g7']],hl:['g7']},
 passi:[
 {kind:'Teoria',title:'Che cos\'è uno studio',type:'theory',fen:R,arrows:[['h8','g7']],hl:['g7'],
  html:`<p>Uno <span class="term">studio</span> è un problema con un finale ideato da un compositore: «Il Bianco muove e vince» o «e pareggia». C'è una sola soluzione, spesso <b>sorprendente</b>.</p>
  <p>Gli studi allenano tre cose: la <b>fantasia</b>, il <b>calcolo</b> e la conoscenza dei <b>temi ricorrenti</b>: stallo, promozione, Re che fa due minacce insieme.</p>`},
 {kind:'Teoria',title:'Il Re con due minacce',type:'theory',fen:R,arrows:[['g7','f6'],['f6','e5']],hl:['e5'],
  html:`<p>Lo studio più famoso è di <b>Réti</b> (1921). Il Bianco ha il Re in h8 e un pedone in c6; il Nero ha un pedone in h5 e il Re in a6. Sembra una partita persa: il pedone nero corre.</p>
  <p>La soluzione è un'idea di geometria: il Re bianco, muovendo in diagonale, <b>minaccia due cose insieme</b>: raggiungere il proprio pedone e fermare quello nero.</p>`},
 {kind:'Riconosci',title:'Dove va il Re?',type:'click',fen:R,answer:'g7',casaVuota:true,skill:'studi: due minacce',
  html:`<p>Muove il Bianco. Tocca la prima casa del Re nella <b>diagonale</b> che lo porta verso entrambi i pedoni.</p>`,
  ok:'Esatto: Rg7. Il Re bianco corre verso e5.',hint:'È la casa in diagonale da h8.'},
 {kind:'Esercizio guidato',title:'Il Re in diagonale',type:'play',fen:R,line:['h8g7','h5h4','g7f6','h4h3','f6e7'],libera:true,skill:'studi: due minacce',
  html:`<p>Muove il Bianco. Il Re va verso il pedone nero e il proprio pedone insieme.</p>`,
  replies:{'h5h4':'1…h4 Il Nero corre.','h4h3':'2…h3'},
  hints:['Re in g7.','Re in f6.','Re in e7.'],hintSq:'h8',
  ok:'Il Re ha raggiunto la zona del pedone c6 mentre il Nero corre.'},
 {kind:'Esercizio guidato',title:'Il pedone che si difende da sé',type:'play',orient:'b',fen:'8/8/8/1k2KP2/p7/8/8/8 b - - 0 53',line:['a4a3','f5f6','a3a2','e5e6','a2a1q'],libera:true,skill:'promozione',
  html:`<p>Muove il Nero. Il pedone a corre in avanti, ma il Re bianco avanza più in fretta: <b>conta le mosse</b>.</p>`,
  replies:{'f5f6':'2.f6','e5e6':'3.Re6'},
  hints:['Pedone in a3.','Pedone in a2.','Promuovi.'],hintSq:'a4',
  ok:'Promozione: a1=D. Il Re bianco arriva troppo tardi.'},
 {kind:'Attenzione',title:'La soluzione più naturale è sbagliata',type:'theory',fen:R,arrows:[['h8','g7']],hl:['g7'],
  html:`<p>In uno studio la <b>mossa ovvia</b> quasi sempre fallisce. Se pensi di avere una mossa che risolve tutto con poco sforzo, controlla: il compositore ha messo apposta una trappola.</p>
  <ul><li>Non fermarti alla prima idea.</li><li>Calcola le <b>risposte più scomode</b> dell'avversario.</li><li>Chiediti qual è il <b>tema</b>: stallo, tempo, promozione?</li></ul>`},
 {kind:'Esempio commentato',title:'Lo studio di Réti',type:'replay',start:R,
  meta:'Richard Réti, 1921. Il Bianco muove e pareggia.',
  moves:['Kg7','h4','Kf6','Kb6','Ke5','Kxc6','Kf4'],
  note:{1:'La diagonale: il Re va verso e5 e verso il pedone nero allo stesso tempo.',2:'Il pedone nero corre verso la promozione.',3:'Il Re bianco entra nel «quadrato» del pedone.',4:'Il Nero difende il pedone c6 e prova a eliminarlo.',5:'Il Re arriva in e5: ora raggiunge sia c6 sia h4.',6:'Il Nero prende il pedone, ma perde un tempo.',7:'Il Re bianco entra nel quadrato del pedone h: il Nero non può più promuovere. Patta.'},
  segni:{1:'!',5:'!'},
  html:`<p>Uno dei temi più belli degli scacchi: <b>un Re con due minacce</b>.</p>`},
 {kind:'Giocala tu',title:'Pedone contro Re',type:'play',orient:'b',fen:'7B/8/8/3K4/3P4/2pk4/8/8 b - - 0 74',line:['c3c2','h8f6','c2c1q'],libera:true,skill:'promozione',
  html:`<p>Muove il Nero. Il pedone c è vicino alla promozione: conta se il Bianco riesce a fermarlo.</p>`,
  replies:{'h8f6':'2.Af6 L\'Alfiere controlla la diagonale.'},
  hints:['Pedone in c2.','Promuovi.'],hintSq:'c3',
  ok:'Promozione: c1=D.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'studi',q:'Che cosa caratterizza uno studio?',opts:['Una soluzione unica, spesso sorprendente','Una partita completa','Un\'apertura nuova'],answer:0,ok:'Esatto.',bad:'È un problema con soluzione unica.'},
   {type:'click',fen:R,answer:'g7',casaVuota:true,skill:'studi: due minacce',q:'Dove va il Re bianco?',ok:'Giusto.',bad:'La diagonale.'},
   {type:'play',orient:'b',fen:'8/8/8/1k2KP2/p7/8/8/8 b - - 0 53',line:['a4a3','f5f6','a3a2','e5e6','a2a1q'],libera:true,skill:'promozione',q:'Muove il Nero: spingi il pedone.',ok:'a3, a2, a1=D.',bad:'Avanza il pedone a.'},
   {type:'mc',skill:'studi',q:'Nello studio di Réti, quale idea ricorre?',opts:['Il Re con due minacce','Un matto in tre','Una forchetta di Cavallo'],answer:0,ok:'Esatto.',bad:'Il Re minaccia due cose.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
