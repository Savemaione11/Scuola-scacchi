/* Unità «Calcolo alla Dvoretsky» (livello 6). */
const Z='8/8/5k2/3p3p/3P3P/5K2/8/8 w - - 5 54';
export default {id:'dvoretsky',livello:6,titolo:'Calcolo alla Dvoretsky',temi:['zugzwang','quietMove'],
 copertina:{fen:Z,arrows:[['f3','f4']],hl:['f4']},
 passi:[
 {kind:'Teoria',title:'Pensare come un maestro',type:'theory',fen:Z,arrows:[['f3','f4']],hl:['f4'],
  html:`<p>Il maestro non cerca «la mossa migliore» a caso. Segue un metodo:</p>
  <ol><li><b>Che cosa vuole l'avversario?</b> Prima della tua idea, la sua.</li>
  <li><b>Quali sono i miei punti deboli?</b> Pezzi poco difesi, case vuote.</li>
  <li><b>Trova le mosse candidate</b>, anche le <i>mosse tranquille</i>.</li>
  <li><b>Calcola fino in fondo</b> la variante, poi giudica la posizione finale.</li></ol>`},
 {kind:'Teoria',title:'Le mosse tranquille e lo Zugzwang',type:'theory',fen:Z,arrows:[['f3','f4']],hl:['f4','f6'],
  html:`<p>Le mosse migliori non sempre danno scacco o catturano. A volte una <span class="term">mossa tranquilla</span> toglie all'avversario ogni buona risposta: è lo <span class="term">zugzwang</span> («obbligo di muovere»).</p>
  <p>Succede nei finali di pedoni: chi deve muovere peggiora la propria posizione. Si risolve con il <b>tempo</b>: avere una mossa d'attesa in più.</p>
  <div class="callout">Prima di muovere chiediti: <b>se fosse il turno dell'avversario, che cosa farebbe?</b></div>`},
 {kind:'Riconosci',title:'La mossa che toglie le risposte',type:'click',fen:Z,answer:'f4',casaVuota:true,skill:'mosse tranquille',
  html:`<p>Muove il Bianco. Tocca la casa del Re che prende l'opposizione e mette il Nero in <b>zugzwang</b>.</p>`,
  ok:'Esatto: Rf4. Dopo Re6 il Bianco avanza in g5.',hint:'Il Re va davanti ai pedoni, non indietro.'},
 {kind:'Esercizio guidato',title:'Zugzwang con il Re',type:'play',fen:Z,line:['f3f4','f6e6','f4g5'],libera:true,skill:'zugzwang',
  html:`<p>Muove il Bianco. Un solo Re entra in casa nemica: <b>Rf4</b>, poi il Nero deve cedere terreno.</p>`,
  replies:{'f6e6':'1…Re6 Il Nero tenta di restare vicino ai pedoni.'},
  hints:['Il Re va davanti.','Dopo Re6, vai a destra.'],hintSq:'f3',
  ok:'Rg5: il pedone h5 è attaccato e il Nero non può difenderlo.'},
 {kind:'Esercizio guidato',title:'Mossa tranquilla in un finale di pedoni',type:'play',fen:'8/2p5/3k1K2/8/8/6P1/8/8 w - - 2 66',line:['g3g4','d6d7','g4g5'],libera:true,skill:'mosse tranquille',
  html:`<p>Muove il Bianco. Il Re bianco è davanti al pedone: spingi il pedone e <b>mantieni l'opposizione</b>.</p>`,
  replies:{'d6d7':'1…Rd7'},
  hints:['Avanza il pedone g.','Ancora il pedone.'],hintSq:'g3',
  ok:'Il pedone avanza protetto dal Re: promozione inevitabile.'},
 {kind:'Attenzione',title:'Non avere fretta di muovere',type:'theory',fen:Z,arrows:[['f6','e6']],hl:['e6'],
  html:`<p>L'errore classico è <b>muovere in fretta</b>: la mossa «ovvia» spesso concede all'avversario un tempo. Prima di toccare un pezzo:</p>
  <ul><li>Se ci sono mosse forzanti, calcolale.</li><li>Se non ce ne sono, pensa a una <b>mossa tranquilla</b> che migliori il tuo pezzo peggiore.</li><li>Evita mosse «a caso» che peggiorano la posizione.</li></ul>`},
 {kind:'Esempio commentato',title:'Una mossa tranquilla',type:'replay',start:'8/8/K5p1/6Bp/1Pk4P/8/6b1/8 w - - 1 73',
  meta:'Finale di Alfieri di colori opposti con pedoni sul lato di Donna.',
  moves:['b5','Bf1','b6'],
  note:{1:'Il pedone avanza: è la mossa tranquilla che non permette all\'Alfiere nero di fermarlo.',2:'L\'Alfiere nero cerca una casa più utile.',3:'Il pedone b prosegue verso la promozione.'},
  segni:{1:'!'},
  html:`<p>Non servono scacchi per vincere: basta una mossa che l'avversario non può fermare.</p>`},
 {kind:'Giocala tu',title:'Pedone passato e tempo',type:'play',fen:'8/8/8/7P/p5K1/1k6/8/8 w - - 1 60',line:['h5h6','a4a3','h6h7','b3a2','h7h8q'],libera:true,skill:'tempo',
  html:`<p>Muove il Bianco. Sei in vantaggio di un tempo: spingi il pedone.</p>`,
  replies:{'a4a3':'1…a3','b3a2':'2…Ra2'},
  hints:['Avanza il pedone h.','Ancora il pedone.','Promuovi.'],hintSq:'h5',
  ok:'Promozione: h8=D. Il tempo contava più della posizione.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'metodo del calcolo',q:'Qual è la prima domanda da farsi?',opts:['Che cosa vuole fare l\'avversario?','Quale pezzo scambiare?','Dove posso dare scacco?'],answer:0,ok:'Esatto.',bad:'Parti dall\'idea dell\'avversario.'},
   {type:'click',fen:Z,answer:'f4',casaVuota:true,skill:'mosse tranquille',q:'Tocca la mossa tranquilla del Bianco.',ok:'Giusto.',bad:'Il Re va davanti.'},
   {type:'play',fen:'8/8/8/7P/p5K1/1k6/8/8 w - - 1 60',line:['h5h6','a4a3','h6h7','b3a2','h7h8q'],libera:true,skill:'tempo',q:'Muove il Bianco: spingi il pedone.',ok:'h6, h7, h8=D.',bad:'Avanza il pedone h.'},
   {type:'mc',skill:'zugzwang',q:'Che cos\'è lo zugzwang?',opts:['Muovere peggiora la posizione','Un matto in due','Uno scacco di scoperta'],answer:0,ok:'Esatto.',bad:'È l\'obbligo di muovere con danno.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
