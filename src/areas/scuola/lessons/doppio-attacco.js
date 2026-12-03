/* Unità «Il doppio attacco» (livello 2). */
const BLACKBURNE='r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4';
export default {id:'doppio-attacco',livello:2,titolo:'Il doppio attacco',temi:['fork'],
 copertina:{fen:'r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1',arrows:[['c7','e8'],['c7','a8']],hl:['c7']},
 passi:[
 {kind:'Teoria',title:'La forchetta di Cavallo',type:'theory',fen:'r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1',arrows:[['c7','e8'],['c7','a8']],hl:['c7'],
  html:`<p>Il <span class="term">doppio attacco</span> (o <span class="term">forchetta</span>) è una mossa che minaccia <b>due bersagli</b> insieme. L'avversario può parare una minaccia sola, e tu guadagni l'altro bersaglio.</p>
  <p>Qui il Cavallo in c7 dà scacco al Re e attacca la Torre in a8. Il Nero deve muovere il Re e poi perde la Torre. Con lo scacco la forchetta è ancora più forte: non c'è scelta.</p>
  <div class="callout">Il Cavallo è il re delle forchette perché i suoi attacchi non si possono parare con un'interposizione.</div>`},
 {kind:'Teoria',title:'Chi può fare una forchetta',type:'theory',fen:'4k3/8/2n1b3/3P4/8/8/8/4K3 b - - 0 1',arrows:[['d5','c6'],['d5','e6']],hl:['d5'],
  html:`<p>Qualunque pezzo può fare una forchetta: anche il <b>pedone</b>, come qui, che attacca insieme il Cavallo e l'Alfiere. E la <b>Donna</b>, che attacca in tutte le direzioni.</p>
  <p>Perché funzioni devi controllare tre cose: <b>1)</b> i due bersagli valgono qualcosa (o uno è il Re); <b>2)</b> il pezzo che fa la forchetta non può essere catturato (o la cattura costa all'avversario più di quanto vale); <b>3)</b> l'avversario non ha una contromossa con scacco.</p>`},
 {kind:'Riconosci',title:'Trova la forchetta',type:'click',orient:'b',fen:'8/5p2/5k2/1p5P/1P3pn1/P2R4/8/7K b - - 0 44',answer:'f2',casaVuota:true,skill:'riconoscere una forchetta',
  html:`<p>Muove il Nero. Il Re bianco è in h1 e la Torre in d3. Tocca la casa dove il Cavallo nero attacca <b>entrambi</b>.</p>`,
  ok:'Esatto: Cf2+ attacca il Re e la Torre in d3. Il Bianco deve muovere il Re e perde la Torre.',hint:'Cerca una casa dalla quale il Cavallo veda sia h1 che d3.',arrowsAfter:[['f2','h1'],['f2','d3']]},
 {kind:'Esercizio guidato',title:'Forchetta con scacco',type:'play',orient:'b',fen:'8/1kp3p1/6p1/8/3p1P2/P1nP2Pp/7P/2R3K1 b - f3 0 37',line:['c3e2','g1f2','e2c1'],libera:true,skill:'riconoscere una forchetta',
  html:`<p>Muove il Nero. Il Cavallo c3 può dare scacco e attaccare altro. <b>Vinci la Torre.</b></p>`,
  replies:{'g1f2':'Il Re bianco si sposta: la Torre in c1 è sotto attacco.'},
  hints:['Il Re bianco è in g1: cerca uno scacco di Cavallo.','Cavallo in e2 con scacco: attacca anche la Torre in c1.'],hintSq:'c3',
  ok:'Bene: Ce2+, poi Cxc1. La forchetta con scacco non lascia scelta.'},
 {kind:'Esercizio guidato',title:'La forchetta di pedone',type:'play',fen:'4k3/8/3b1n2/8/4P3/5N2/8/4K3 w - - 0 1',line:['e4e5','d6e5','f3e5'],libera:true,skill:'forchetta di pedone',
  html:`<p>L'Alfiere e il Cavallo neri sono sulle case dove un pedone può attaccarli. <b>Spingi e5.</b> Il pedone è protetto dal Cavallo.</p>`,
  replies:{'d6e5':'1…Axe5 Il Nero salva l\'Alfiere ma dà via un pezzo per un pedone.'},
  hints:['Il pedone avanza di una casa.','e5: attacca d6 e f6.'],hintSq:'e4',
  ok:'Bene: e5! Dopo Axe5 Cxe5 il Bianco ha vinto un pezzo (3) per un pedone (1), e ha ancora l\'altro pezzo nero sotto attacco.'},
 {kind:'Attenzione',title:'Non difenderti: contrattacca',type:'play',orient:'b',fen:'8/8/2p1k3/3n1r2/1p1P2QP/8/PPK5/8 b - - 4 42',line:['d5e3','c2b3','e3g4'],libera:true,skill:'riconoscere una forchetta',
  html:`<p>La Donna bianca in g4 attacca la tua Torre in f5. L'istinto è difenderla o ritirarla. <b>Cerca prima se hai una forchetta</b>: un attacco più forte vale più di una difesa.</p>`,
  replies:{'c2b3':'Il Re bianco si sposta: la Donna in g4 è sotto attacco.'},
  hints:['Hai un Cavallo ben piazzato: che cosa attacca da e3?','Cavallo in e3 con scacco: attacca anche la Donna in g4.'],hintSq:'d5',
  ok:'Perfetto: Ce3+ forchetta Re e Donna, poi Cxg4. Quando sei attaccato, cerca a tua volta un doppio attacco.'},
 {kind:'Partita lampo',title:'La trappola di Blackburne',type:'replay',
  meta:'Una trappola d\'apertura nota come «Blackburne Shilling Gambit», dal nome del campione inglese Joseph Henry Blackburne.',
  moves:['e4','e5','Nf3','Nc6','Bc4','Nd4','Nxe5','Qg5','Nxf7','Qxg2','Rf1','Qxe4+','Be2','Nf3#'],
  note:{1:'Pedone di Re.',2:'Il Nero risponde allo stesso modo.',3:'Il Bianco attacca e5 con il Cavallo.',4:'Il Nero difende e5.',5:'L\'Alfiere punta su f7.',6:'Il Nero offre un pedone: il Cavallo d4 attacca il Cavallo bianco in f3.',7:'Il Bianco accetta il pedone. Era l\'esca.',8:'Il Nero gioca la Donna in g5: attacca insieme il Cavallo in e5 e il pedone g2, e minaccia di prendere la Torre in h1. È un doppio attacco!',9:'Il Bianco prende f7 con il Cavallo, attaccando la Donna e la Torre in h8. Sembra una forchetta bianca.',10:'Ma il Nero ha una risorsa più forte: la Donna prende g2 e attacca la Torre in h1, mentre il Re bianco ha poche difese.',11:'Il Bianco prova a salvare la Torre.',12:'La Donna prende e4 con scacco sulla colonna e: il Bianco deve rispondere.',13:'Il Bianco para lo scacco con l\'Alfiere. Era meglio altro, ma ormai è tardi.',14:'Scacco matto di Cavallo: il Re bianco è soffocato dai suoi stessi pezzi.'},
  segni:{8:'!',14:'#'},
  html:`<p>Questo è un esempio di doppio attacco con la Donna: dopo l'offerta del pedone, Dg5 attacca due pezzi insieme. Chi prende troppo in fretta perde la partita in poche mosse.</p>`},
 {kind:'Giocala tu',title:'Gioca col Nero',type:'play',orient:'b',fen:BLACKBURNE,line:['d8g5','e5f7','g5g2','h1f1','g2e4','c4e2','d4f3'],matto:true,libera:true,skill:'riconoscere una forchetta',
  html:`<p>Il Bianco ha catturato il pedone in e5. Gioca col Nero: <b>5…Dg5!</b> e punisci la golosità.</p>`,
  replies:{'e5f7':'5.Cxf7','h1f1':'6.Tf1','c4e2':'7.Ae2'},
  hints:['Donna in g5: due attacchi insieme.','Dopo Cxf7, prendi il pedone g2.','Donna in e4 con scacco.','Cavallo in f3: matto.'],
  ok:'Scacco matto di Cavallo. Un doppio attacco ben scelto vale una partita.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'riconoscere una forchetta',q:'Che cos\'è un doppio attacco?',opts:['Una mossa che attacca due bersagli insieme','Due mosse di fila','Un attacco al Re con due pezzi'],answer:0,ok:'Esatto.',bad:'È una mossa che minaccia due bersagli insieme.'},
   {type:'click',orient:'b',fen:'8/5p2/5k2/1p5P/1P3pn1/P2R4/8/7K b - - 0 44',answer:'f2',casaVuota:true,skill:'riconoscere una forchetta',q:'Tocca la casa dove il Cavallo nero fa forchetta.',ok:'Giusto: f2.',bad:'Cerca la casa che attacca insieme il Re in h1 e la Torre in d3.'},
   {type:'play',fen:'6k1/p5pp/2r5/2pN4/p7/2P2K1P/1P6/8 w - - 0 44',line:['d5e7','g8f7','e7c6'],libera:true,skill:'riconoscere una forchetta',q:'Muove il Bianco: vinci la Torre.',ok:'Ce7+ e poi Cxc6.',bad:'Cerca uno scacco di Cavallo che attacchi anche la Torre.'},
   {type:'mc',skill:'riconoscere una forchetta',q:'Quale pezzo non si può parare interponendo un altro pezzo?',opts:['La Donna','Il Cavallo','La Torre'],answer:1,ok:'Esatto: il Cavallo salta.',bad:'Il Cavallo attacca saltando: nessuno può mettersi in mezzo.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
