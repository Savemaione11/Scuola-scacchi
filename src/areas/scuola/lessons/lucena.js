/* Unità «Posizione di Lucena» (livello 3). */
const L0='3K4/3P1k2/8/8/8/8/r7/4R3 w - - 0 1';
export default {id:'lucena',livello:3,titolo:'Posizione di Lucena',temi:['rookEndgame','endgame'],
 copertina:{fen:L0,arrows:[['e1','e8']],hl:['d7','d8']},
 passi:[
 {kind:'Teoria',title:'La posizione vinta più importante',type:'theory',fen:L0,arrows:[['e1','e7']],hl:['d7','d8','f7'],
  html:`<p>La <span class="term">posizione di Lucena</span> è la più famosa dei finali di Torre. Il Bianco ha il pedone in <b>settima traversa</b>, il suo Re davanti, in ottava, e la Torre che <b>taglia fuori</b> il Re nero dalla colonna del pedone. Il Nero ha la Torre.</p>
  <p>Sulla scacchiera il Re bianco non può uscire: ogni volta che esce, la Torre nera dà scacco. Serve una tecnica: il <b>ponte</b>.</p>
  <div class="callout">Prende il nome da Luis Ramírez de Lucena, che la pubblicò nel Cinquecento. È sempre vinta, se si conosce il metodo.</div>`},
 {kind:'Teoria',title:'Il ponte',type:'theory',fen:'3K4/3P1k2/8/8/4R3/8/8/r7 w - - 2 2',arrows:[['e4','f4'],['e4','e8']],hl:['e4'],
  html:`<p>L'idea è portare la Torre sulla <b>quarta traversa</b>: <span class="term">Te4</span>. Quando il Re bianco uscirà, la Torre sarà pronta a ripararlo dagli scacchi laterali, mettendosi sulla stessa fila del Re nero.</p>
  <p>In pratica: <b>1.Te4</b> (fai il ponte), poi <b>Tf4+</b> costringe il Re nero a spostarsi; il Re bianco può uscire; e se il Nero dà scacco, la Torre si frappone e il pedone promuove.</p>
  <div class="callout">Metodo: Torre sulla quarta traversa, scacco di lato per allontanare il Re, uscita del Re, interposizione della Torre.</div>`},
 {kind:'Riconosci',title:'Dove si fa il ponte?',type:'click',fen:L0,answer:'e4',casaVuota:true,skill:'costruire il ponte',
  html:`<p>Muove il Bianco. Tocca la casa dove la Torre deve andare per fare il <b>ponte</b>.</p>`,
  ok:'Esatto: Te4. La quarta traversa è fuori dagli scacchi più comodi del Nero e ripara il Re quando uscirà.',hint:'Quarta traversa, colonna del Re nero: la colonna e.',arrowsAfter:[['e1','e4']]},
 {kind:'Esercizio guidato',title:'Il ponte e lo scacco',type:'play',fen:L0,line:['e1e4','a2a1','e4f4','f7e6'],libera:true,skill:'costruire il ponte',
  html:`<p>Muove il Bianco. Fai il ponte, poi dai scacco con la Torre per allontanare il Re nero.</p>`,
  replies:{'a2a1':'1…Ta1 Il Nero cerca scacchi dal retro.','f7e6':'2…Re6 Il Re nero si è spostato.'},
  hints:['Torre in e4: quarta traversa.','Torre in f4 con scacco.'],hintSq:'e1',
  ok:'Bene: Te4 e Tf4+. Il Re nero ha dovuto spostarsi.'},
 {kind:'Esercizio guidato',title:'Il Re esce, il pedone promuove',type:'play',fen:'3K4/3P4/4k3/8/5R2/8/8/r7 w - - 4 3',line:['d8e8','a1h1','d7d8q','h1h8','f4f8','h8f8','e8f8'],libera:true,skill:'sfruttare il ponte',
  html:`<p>Il Re nero è in e6 e la Torre bianca in f4. Fai uscire il Re e promuovi: se arriva uno scacco, interponi la Torre. <b>Muove il Bianco.</b></p>`,
  replies:{'a1h1':'1…Th1 La Torre cerca scacchi.','h1h8':'2…Th8+ Scacco!','h8f8':'3…Txf8+ La Torre ha preso la Torre.'},
  hints:['Re in e8, davanti al pedone.','Promuovi in d8.','Parata: la Torre si frappone in f8.','Riprendi con il Re.'],hintSq:'d8',
  ok:'Bene: il Bianco ha una Donna contro il solo Re nero. È la tecnica di Lucena.'},
 {kind:'Attenzione',title:'Non promuovere troppo presto',type:'theory',fen:'3K4/3P1k2/8/8/8/8/r7/4R3 w - - 0 1',arrows:[['a2','a8']],hl:['d8'],
  html:`<p>Un errore tipico: cercare di uscire subito con il Re. Se il Re bianco esce senza il ponte, la Torre nera lo insegue con scacchi e il pedone non promuove: patta.</p>
  <p>La regola è: <b>prima il ponte, poi l'uscita</b>. Se hai la Torre in quarta traversa e una colonna di margine, gli scacchi non servono più a nulla.</p>`},
 {kind:'Esempio commentato',title:'La tecnica completa',type:'replay',start:L0,
  meta:'Il metodo da imparare a memoria: ponte, scacco, uscita, interposizione.',
  moves:['Re4','Ra1','Rf4+','Ke6','Ke8','Rh1','d8=Q','Rh8+','Rf8','Rxf8+','Kxf8'],
  note:{1:'La Torre in e4 fa il ponte sulla quarta traversa.',2:'Il Nero cerca scacchi dal retro.',3:'Scacco con la Torre: il Re nero deve spostarsi.',4:'Il Re nero si sposta in e6.',5:'Il Re bianco esce dall\'angolo: ora il pedone può promuovere.',6:'Il Nero cerca ancora di fermare il pedone con scacchi dal lato.',7:'Il pedone promuove in Donna.',8:'La Torre nera dà scacco al Re.',9:'La Torre si frappone: la parata che fa vincere il Bianco.',10:'Il Nero cattura la Torre.',11:'Il Re cattura la Torre nera: il Bianco ha Donna contro Re.'},
  segni:{1:'!',9:'!'},
  html:`<p>Il Nero ha provato a difendersi con ogni scacco, ma la quarta traversa e la Torre interposta lo battono sempre. La posizione è vinta per il Bianco.</p>`},
 {kind:'Giocala tu',title:'Gioca la posizione di Lucena',type:'play',fen:L0,line:['e1e4','a2a1','e4f4','f7e6','d8e8','a1h1','d7d8q','h1h8','f4f8','h8f8','e8f8'],libera:true,skill:'sfruttare il ponte',
  html:`<p>Ripeti la tecnica dall'inizio: ponte, scacco di lato, uscita del Re, promozione e interposizione.</p>`,
  replies:{'a2a1':'1…Ta1','f7e6':'2…Re6','a1h1':'3…Th1','h1h8':'4…Th8+','h8f8':'5…Txf8+'},
  hints:['Torre in e4.','Torre in f4 con scacco.','Re in e8.','Promuovi in d8.','Torre in f8: interponi.','Il Re cattura la Torre.'],
  ok:'Bene: hai vinto la posizione di Lucena. Ora hai Donna contro Re.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'costruire il ponte',q:'Qual è la mossa chiave della posizione di Lucena?',opts:['Portare la Torre sulla quarta traversa','Spingere subito il pedone','Scambiare le Torri'],answer:0,ok:'Esatto: il ponte.',bad:'Il ponte: Torre sulla quarta traversa.'},
   {type:'click',fen:L0,answer:'e4',casaVuota:true,skill:'costruire il ponte',q:'Tocca la casa dove la Torre fa il ponte.',ok:'Giusto.',bad:'Sulla quarta traversa e sulla colonna del Re nero.'},
   {type:'play',fen:'3K4/3P4/4k3/8/5R2/8/8/r7 w - - 4 3',line:['d8e8','a1h1','d7d8q','h1h8','f4f8','h8f8','e8f8'],libera:true,skill:'sfruttare il ponte',q:'Muove il Bianco: fai uscire il Re e promuovi.',ok:'Bene.',bad:'Re in e8, poi promuovi e interponi la Torre.'},
   {type:'mc',skill:'sfruttare il ponte',q:'Quando il Re bianco esce senza il ponte, che cosa accade di solito?',opts:['Vince','Il Nero dà scacchi dal lato e il pedone non promuove','Perde la Torre'],answer:1,ok:'Esatto.',bad:'Gli scacchi dal lato fermano il pedone: serve il ponte.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
