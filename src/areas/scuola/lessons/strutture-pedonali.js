/* Unità «Strutture pedonali: introduzione» (livello 3). */
const INIZIO='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const RUY='r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4';
export default {id:'strutture-pedonali',livello:3,titolo:'Strutture pedonali: introduzione',temi:['middlegame','advantage'],
 copertina:{fen:'4k3/pp3ppp/8/3p4/8/8/PP3PPP/4K3 w - - 0 1',hl:['d5']},
 passi:[
 {kind:'Teoria',title:'I pedoni deboli',type:'theory',fen:'4k3/pp3ppp/8/3p4/8/8/PP3PPP/4K3 w - - 0 1',hl:['d5'],
  html:`<p>I pedoni non tornano indietro: la <span class="term">struttura pedonale</span> di una partita dice molto su chi sta meglio. Tre debolezze comuni:</p>
  <ul><li>Il <b>pedone isolato</b>: non ha pedoni alleati sulle colonne vicine, quindi nessuno lo può difendere. Qui il Nero ha il pedone d5 isolato.</li>
  <li>I <b>pedoni doppiati</b>: due pedoni sulla stessa colonna: si ostacolano e difendono meno.</li>
  <li>Il <b>pedone arretrato</b>: resta indietro rispetto ai vicini e non può avanzare senza essere preso.</li></ul>
  <div class="callout">I pedoni deboli sono bersagli: la partita si decide spesso su chi riesce ad attaccarli e a difenderli.</div>`},
 {kind:'Teoria',title:'I pedoni forti',type:'theory',fen:'4k3/8/8/3P4/2P5/1P6/8/4K3 w - - 0 1',arrows:[['b3','c4'],['c4','d5']],hl:['b3','c4','d5'],
  html:`<p>Ci sono anche strutture che aiutano:</p>
  <ul><li>La <b>catena di pedoni</b>: ogni pedone protegge il successivo. Qui b3 protegge c4 e c4 protegge d5. Per spezzarla si attacca la base (b3).</li>
  <li>Il <b>pedone passato</b>: nessun pedone avversario può fermarlo o attaccarlo. Qui, senza pedoni neri, tutti i pedoni bianchi sono passati.</li>
  <li>Le <b>isole di pedoni</b>: gruppi di pedoni connessi; meno isole, struttura più solida.</li></ul>
  <div class="callout">Il pedone passato è una minaccia: «un pedone passato va spinto», dicevano i maestri.</div>`},
 {kind:'Riconosci',title:'Trova il pedone isolato',type:'click',fen:'4k3/pp3ppp/8/8/3P4/1P6/P4PPP/4K3 w - - 0 1',answer:'d4',skill:'riconoscere i pedoni deboli',
  html:`<p>Tocca il pedone <b>isolato</b> del Bianco.</p>`,
  ok:'Esatto: d4 non ha pedoni sulle colonne c ed e. Nessun pedone bianco può difenderlo: dovrà farlo un pezzo.',hint:'Cerca il pedone senza pedoni amici sulle colonne vicine.'},
 {kind:'Esercizio guidato',title:'Attacca l\'isolato',type:'play',fen:'r3k3/pp3ppp/8/8/3p4/8/PP3PPP/R2R2K1 w - - 0 1',line:['d1d4'],libera:true,skill:'sfruttare un pedone debole',
  html:`<p>Il pedone nero in d4 è isolato e nessuno lo difende. <b>Prendilo.</b></p>`,
  hints:['Quale pezzo vede il pedone d4?','Torre da d1 in d4.'],hintSq:'d1',
  ok:'Bene: Txd4. Un pedone isolato e indifeso è un regalo.'},
 {kind:'Esercizio guidato',title:'Doppia i pedoni avversari',type:'play',fen:RUY,line:['b5c6','d7c6'],libera:true,skill:'creare pedoni doppiati',
  html:`<p>Muove il Bianco. Cattura il Cavallo con l'Alfiere: il Nero dovrà riprendere con un pedone e rimarrà con i pedoni <b>doppiati</b> sulla colonna c.</p>`,
  hints:['L\'Alfiere va in c6.','Axc6: il Nero riprende dxc6 o bxc6.'],hintSq:'b5',
  ok:'Bene: Axc6 dxc6. I due pedoni c6 e c7 sono doppiati: più deboli del resto della struttura.'},
 {kind:'Attenzione',title:'Il pedone isolato non è sempre debole',type:'theory',fen:'r1bqr1k1/pp2bpp1/2n2n1p/3p4/3N4/2N1B1P1/PP2PPBP/R2Q1RK1 w - - 2 12',arrows:[['d4','f5'],['d4','b5']],hl:['d5','d4'],
  html:`<p>Il pedone isolato in d5 del Nero toglie spazio ai pezzi bianchi e dà ai pezzi neri case avanzate. Se non lo si attacca subito, può diventare una forza: i pezzi neri sono attivi e hanno un'iniziativa. Per questo non basta sapere che un pedone è isolato: bisogna anche contare quanto sono attivi i pezzi.</p>
  <p>Regola pratica: chi attacca l'isolato <b>cerca gli scambi</b>, perché nel finale la debolezza pesa; chi lo possiede <b>tiene i pezzi in gioco</b> e punta all'attacco.</p>`},
 {kind:'Esempio commentato',title:'Il Gambetto di Donna Tarrasch',type:'replay',
  meta:'Una struttura classica: il Nero accetta un pedone isolato in cambio di pezzi attivi.',
  moves:['d4','d5','c4','e6','Nc3','c5','cxd5','exd5','Nf3','Nc6','g3','Nf6','Bg2','Be7','O-O','O-O','Bg5','cxd4','Nxd4','h6','Be3','Re8'],
  note:{1:'Il Bianco occupa il centro.',2:'Il Nero fa lo stesso.',3:'Il Gambetto di Donna: il Bianco attacca d5.',4:'Il Nero difende con un pedone e prepara lo sviluppo.',5:'Il Cavallo difende c4 e pressione su d5.',6:'Il Nero prepara il contrattacco: la Variante Tarrasch.',7:'Il Bianco cattura per cambiare la struttura.',8:'Il Nero riprende: ora d5 sarà isolato dopo gli scambi.',9:'Sviluppo.',10:'Sviluppo.',11:'Preparazione dell\'Alfiere.',12:'Il Nero sviluppa.',13:'L\'Alfiere sulla lunga diagonale preme su d5.',14:'Sviluppo.',15:'Il Bianco arrocca.',16:'Il Nero arrocca.',17:'Inchiodatura del Cavallo.',18:'Il Nero cattura il pedone d4.',19:'Il Cavallo si centralizza e blocca l\'isolato.',20:'Il Nero chiede all\'Alfiere di scegliere.',21:'L\'Alfiere si ritira.',22:'Il Nero mette la Torre sulla colonna e: la posizione è bilanciata.'},
  html:`<p>Dopo gli scambi sulla colonna c, il Nero ha un pedone isolato in d5. È una debolezza strutturale, ma in cambio ha pezzi attivi: la posizione è <b>dinamicamente equilibrata</b>.</p>`},
 {kind:'Giocala tu',title:'Gioca il Tarrasch',type:'play',fen:INIZIO,line:['d2d4','d7d5','c2c4','e7e6','b1c3','c7c5','c4d5','e6d5','g1f3','b8c6','g2g3','g8f6','f1g2','f8e7','e1g1','e8g8'],libera:true,skill:'riconoscere le strutture',
  html:`<p>Gioca col Bianco le prime otto mosse della Tarrasch: pedone d4, c4, Cavallo, cxd5, sviluppo, arrocco.</p>`,
  replies:{'d7d5':'1…d5','e7e6':'2…e6','c7c5':'3…c5','e6d5':'4…exd5','b8c6':'5…Cc6','g8f6':'6…Cf6','f8e7':'7…Ae7','e8g8':'8…O-O'},
  hints:['Pedone di Donna in d4.','Pedone c4.','Cavallo in c3.','cxd5.','Cavallo in f3.','g3.','Alfiere in g2.','Arrocca.'],
  ok:'Bene: hai raggiunto la posizione tipica della Tarrasch.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'riconoscere i pedoni deboli',q:'Che cos\'è un pedone isolato?',opts:['Un pedone senza pedoni amici sulle colonne vicine','Un pedone avanzato in ottava','Un pedone doppiato'],answer:0,ok:'Esatto.',bad:'È un pedone senza altri pedoni amici sulle colonne adiacenti.'},
   {type:'click',fen:'4k3/pp3ppp/8/8/3P4/1P6/P4PPP/4K3 w - - 0 1',answer:'d4',skill:'riconoscere i pedoni deboli',q:'Tocca il pedone isolato.',ok:'Giusto.',bad:'Cerca il pedone senza vicini.'},
   {type:'play',fen:'r3k3/pp3ppp/8/8/3p4/8/PP3PPP/R2R2K1 w - - 0 1',line:['d1d4'],libera:true,skill:'sfruttare un pedone debole',q:'Cattura il pedone isolato.',ok:'Txd4.',bad:'La Torre in d1 vede il pedone d4.'},
   {type:'mc',skill:'riconoscere le strutture',q:'Come si spezza una catena di pedoni?',opts:['Attaccandone la base','Attaccandone la punta','Non si può'],answer:0,ok:'Esatto: la base è l\'unico pedone che nessun altro difende.',bad:'Si attacca la base: il pedone più arretrato della catena.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
