/* Unità «Case deboli e avamposti» (livello 4). */
const S='r1bqkb1r/5ppp/p1np1n2/1p2p1B1/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 9';
const S2='r1bqk2r/4bppp/p1np1n2/1p1Np1B1/4P3/N7/PPP2PPP/R2QKB1R w KQkq - 2 10';
const S3='r1bqk2r/5ppp/p1np1b2/1p1Np3/4P3/N1P5/PP3PPP/R2QKB1R b KQkq - 0 11';
export default {id:'case-deboli',livello:4,titolo:'Case deboli e avamposti',temi:['advantage','middlegame'],
 copertina:{fen:S,hl:['d5'],arrows:[['c3','d5']]},
 passi:[
 {kind:'Teoria',title:'La casa debole',type:'theory',fen:S,hl:['d5'],
  html:`<p>Una <span class="term">casa debole</span> è una casa che non può più essere controllata da un pedone avversario. In questa posizione il Nero ha spinto b5 e a6 e ha il pedone in e5 e d6: <b>nessun pedone nero può più difendere d5</b>.</p>
  <p>Una casa debole diventa importante quando un pezzo avversario può sistemarcisi senza poter essere cacciato: quello è un <span class="term">avamposto</span>.</p>
  <div class="callout">I pedoni non tornano indietro: ogni spinta lascia una casa che non può più essere difesa da quel pedone. Chi muove troppi pedoni crea debolezze.</div>`},
 {kind:'Teoria',title:'L\'avamposto',type:'theory',fen:S3,hl:['d5'],arrows:[['d5','f6'],['d5','b6'],['d5','e7']],
  html:`<p>Qui il Bianco ha messo il Cavallo in <b>d5</b>, protetto dal pedone e4. Il Nero non può più cacciarlo con un pedone: il Cavallo resta lì come un <b>avamposto</b>, controlla c7, e7, f6 e b6 e limita l'avversario.</p>
  <p>Un buon avamposto è: <b>1)</b> su una casa debole dell'avversario; <b>2)</b> protetto da un pedone; <b>3)</b> sostenuto da altri pezzi. Il Cavallo è il pezzo ideale per un avamposto: vale più di un Alfiere cattivo.</p>`},
 {kind:'Riconosci',title:'Trova la casa debole',type:'click',fen:S,answer:'d5',casaVuota:true,skill:'riconoscere le case deboli',
  html:`<p>Tocca la casa che il Nero non può più difendere con i pedoni e dove il Bianco può mettere un Cavallo.</p>`,
  ok:'Esatto: d5. Le case c6, e6 sono coperte dai pedoni neri; d5 non più, dopo e5, d6 e b5.',hint:'Cerca una casa avanzata, vicino al centro, che nessun pedone nero controlla.',arrowsAfter:[['c3','d5']]},
 {kind:'Esercizio guidato',title:'Occupa l\'avamposto',type:'play',fen:S,line:['c3d5'],skill:'occupare un avamposto',
  html:`<p>Muove il Bianco. Porta il Cavallo sulla casa debole del Nero.</p>`,
  hints:['Il Cavallo in c3 può raggiungere la casa debole.','Cavallo in d5.'],hintSq:'c3',
  ok:'Bene: Cd5. Il Cavallo è protetto dal pedone e4 e il Nero non può cacciarlo.'},
 {kind:'Esercizio guidato',title:'Elimina il difensore',type:'play',fen:S2,line:['g5f6','e7f6','c2c3'],skill:'rinforzare l\'avamposto',
  html:`<p>Il Cavallo in d5 è piazzato: ora liquida l'Alfiere nero che lo contrasta e rinforza il Cavallo con un pedone. <b>Muove il Bianco.</b></p>`,
  replies:{'e7f6':'1…Axf6 Il Nero riprende con l\'Alfiere.'},
  hints:['Scambia il tuo Alfiere con il Cavallo f6: elimina uno dei difensori di d5?','Dopo la ripresa, una mossa di pedone per rinforzare.','Pedone in c3.'],hintSq:'g5',
  ok:'Bene: Axf6 Axf6 c3. Il Cavallo d5 resta una spina e il Nero non può cacciarlo.'},
 {kind:'Attenzione',title:'Un avamposto protetto',type:'theory',fen:S3,hl:['d5','e4'],arrows:[['e4','d5']],
  html:`<p>Un Cavallo su una casa debole è forte solo se <b>nessun pedone avversario può attaccarlo</b> e se non è lasciato senza protezione. Qui il pedone e4 lo difende: se l'avversario scambia il Cavallo, riprendi con il pedone e rinforzi il centro.</p>
  <p>Se invece l'avamposto non ha difese o l'avversario ha un pezzo che può cacciarlo, è un obiettivo, non un punto di forza. Controlla sempre.</p>`},
 {kind:'Esempio commentato',title:'Il Cavallo in d5',type:'replay',
  meta:'Dalla variante Sveshnikov della Difesa Siciliana: il Nero concede la casa d5 in cambio di spazio e attività.',
  moves:['e4','c5','Nf3','Nc6','d4','cxd4','Nxd4','Nf6','Nc3','e5','Ndb5','d6','Bg5','a6','Na3','b5','Nd5','Be7','Bxf6','Bxf6','c3'],
  note:{1:'Pedone di Re.',2:'Difesa Siciliana.',3:'Sviluppo.',4:'Sviluppo e controllo di d4.',5:'Il Bianco apre il centro.',6:'Il Nero cattura.',7:'Il Bianco riprende.',8:'Il Nero attacca e4.',9:'Il Cavallo difende e4.',10:'Il Nero gioca e5: occupa il centro, ma lascia d5 senza difesa di pedoni.',11:'Il Cavallo attacca d6 e c7.',12:'Il Nero difende con d6: ora il pedone d6 è arretrato.',13:'Inchiodatura.',14:'Il Nero caccia il Cavallo.',15:'Il Cavallo si ritira per tornare in d5.',16:'Il Nero espande a b5: indebolisce c5 e d5.',17:'Il Cavallo si installa in d5: l\'avamposto.',18:'Il Nero sviluppa.',19:'Il Bianco scambia un difensore.',20:'Il Nero riprende.',21:'Rinforza il Cavallo.'},
  html:`<p>La Sveshnikov è l'esempio classico: il Nero accetta un pedone arretrato in d6 e una casa debole in d5 in cambio di vantaggi dinamici. Il Bianco la sfrutta con un Cavallo in avamposto.</p>`},
 {kind:'Giocala tu',title:'Gioca la Sveshnikov',type:'play',fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',line:['e2e4','c7c5','g1f3','b8c6','d2d4','c5d4','f3d4','g8f6','b1c3','e7e5','d4b5','d7d6','c1g5','a7a6','b5a3','b7b5','c3d5'],libera:true,skill:'occupare un avamposto',
  html:`<p>Ripeti le mosse della variante: sviluppo, Cavalli, e poi Cd5 sulla casa debole.</p>`,
  replies:{'c7c5':'1…c5','b8c6':'2…Cc6','c5d4':'3…cxd4','g8f6':'4…Cf6','e7e5':'5…e5','d7d6':'6…d6','a7a6':'7…a6','b7b5':'8…b5'},
  hints:['e4.','Cf3.','d4.','Cxd4.','Cc3.','Cdb5.','Ag5.','Ca3.','Cd5.'],
  ok:'Bene: il Cavallo è in avamposto.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'riconoscere le case deboli',q:'Che cos\'è una casa debole?',opts:['Una casa che nessun pedone avversario può più controllare','Una casa vicino al Re','Una casa occupata da un pezzo'],answer:0,ok:'Esatto.',bad:'È una casa che nessun pedone avversario può più controllare.'},
   {type:'click',fen:S,answer:'d5',casaVuota:true,skill:'riconoscere le case deboli',q:'Tocca la casa debole del Nero.',ok:'Giusto: d5.',bad:'Cerca la casa avanzata che nessun pedone nero controlla.'},
   {type:'play',fen:S,line:['c3d5'],skill:'occupare un avamposto',q:'Muove il Bianco: occupa l\'avamposto.',ok:'Cd5.',bad:'Il Cavallo c3 va sulla casa debole.'},
   {type:'mc',skill:'occupare un avamposto',q:'Un buon avamposto deve essere…',opts:['Protetto da un pedone','Sempre un Alfiere','Vicino al Re'],answer:0,ok:'Esatto.',bad:'Protetto da un pedone, così non lo si scaccia.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
