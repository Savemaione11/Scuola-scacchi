/* Unità «L'infilata» (livello 2). */
export default {id:'infilata',livello:2,titolo:"L'infilata",temi:['skewer'],
 copertina:{fen:'8/8/8/b2k4/7R/8/8/4K3 w - - 0 1',arrows:[['h4','h5'],['h5','a5']],hl:['d5','a5']},
 passi:[
 {kind:'Teoria',title:'Che cos\'è un\'infilata',type:'theory',fen:'8/8/8/b2k4/7R/8/8/4K3 w - - 0 1',arrows:[['h4','h5'],['h5','a5']],hl:['d5','a5'],
  html:`<p>Un'<span class="term">infilata</span> è un attacco su una linea contro un pezzo <b>di valore</b>, che deve spostarsi, e dietro di lui ce n'è un altro che resta indifeso.</p>
  <p>Qui il Bianco gioca <b>Th5+</b>: la Torre dà scacco al Re in d5 lungo la quinta traversa. Il Re deve muoversi e la Torre cattura l'Alfiere in a5, che gli stava dietro sulla stessa linea.</p>
  <div class="callout">Possono fare infilate solo Torre, Alfiere e Donna: i pezzi che attaccano lungo una linea.</div>`},
 {kind:'Teoria',title:'Infilata e inchiodatura',type:'theory',fen:'7r/6k1/8/8/8/8/1B6/4K3 b - - 0 1',arrows:[['b2','g7'],['g7','h8']],hl:['g7','h8'],
  html:`<p>L'infilata è il contrario dell'inchiodatura. Nell'<b>inchiodatura</b> il pezzo meno prezioso sta davanti e non può muoversi. Nell'<b>infilata</b> davanti c'è il pezzo più prezioso, che deve spostarsi per forza, e dietro quello meno protetto.</p>
  <p>Qui l'Alfiere in b2 dà scacco al Re in g7 e dietro il Re c'è la Torre in h8: il Nero sposta il Re e l'Alfiere cattura la Torre.</p>
  <div class="callout">Dove c'è un Re «in fila» con un altro pezzo, cerca sempre uno scacco: la linea potrebbe essere un'infilata.</div>`},
 {kind:'Riconosci',title:'Dove dà scacco la Torre?',type:'click',fen:'8/8/8/b2k4/7R/2p5/2Kp4/8 w - - 10 57',answer:'h5',casaVuota:true,skill:'riconoscere un\'infilata',
  html:`<p>Muove il Bianco. Il Re nero e l'Alfiere sono sulla stessa traversa. Tocca la casa dove la Torre dà scacco e infilerà l'Alfiere.</p>`,
  ok:'Esatto: Th5+. Il Re nero si sposta e la Torre prende l\'Alfiere in a5.',hint:'Cerca una casa lungo la quinta traversa raggiungibile dalla Torre.',arrowsAfter:[['h5','d5'],['d5','a5']]},
 {kind:'Esercizio guidato',title:'Infilata con la Torre',type:'play',orient:'b',fen:'8/5pk1/6pp/1P5r/8/6P1/5P2/1R3K2 b - - 0 37',line:['h5h1','f1e2','h1b1'],libera:true,skill:'riconoscere un\'infilata',
  html:`<p>Muove il Nero. Il Re bianco è in f1 e la Torre in b1: stanno sulla stessa traversa. <b>Vinci la Torre.</b></p>`,
  replies:{'f1e2':'Il Re bianco si sposta in e2.'},
  hints:['La Torre può dare scacco sulla prima traversa.','Torre in h1 con scacco: il Re deve muoversi e la Torre in b1 resta senza difesa.'],hintSq:'h5',
  ok:'Bene: Th1+, poi Txb1. Un\'infilata ben vista decide una partita.'},
 {kind:'Esercizio guidato',title:'Infilata di Torre in finale',type:'play',orient:'b',fen:'6k1/5p2/5P2/p5P1/r7/3K3R/8/8 b - - 1 53',line:['a4a3','d3c4','a3h3'],libera:true,skill:'riconoscere un\'infilata',
  html:`<p>Muove il Nero. Re e Torre bianchi si trovano sulla stessa traversa. <b>Dai scacco e vinci la Torre.</b></p>`,
  replies:{'d3c4':'Il Re bianco si sposta in c4.'},
  hints:['Cerca uno scacco con la Torre sulla terza traversa.','Torre in a3 con scacco: il Re va via e la Torre prende in h3.'],hintSq:'a4',
  ok:'Bene: Ta3+, poi Txh3.'},
 {kind:'Attenzione',title:'Il pedone è un\'esca',type:'play',fen:'8/5p2/2r2k1p/7R/5P2/5K2/5P2/8 w - - 15 53',line:['h5h6','f6e7','h6c6'],libera:true,skill:'riconoscere un\'infilata',
  html:`<p>Il Nero ha messo il Re e la Torre sulla stessa traversa. Il pedone in h6 sembra un bocconcino: in realtà la cattura dà <b>scacco</b> e apre l'infilata. Muove il Bianco.</p>`,
  replies:{'f6e7':'1…Re7'},
  hints:['Cattura in h6: sei sulla stessa traversa del Re.','Dopo che il Re ha mosso, la Torre prende in c6.'],hintSq:'h5',
  ok:'Bene: Txh6+ e poi Txc6. Prima di mettere due pezzi sulla stessa linea con il Re, guarda sempre se l\'avversario può dare scacco.'},
 {kind:'Esempio commentato',title:'L\'errore di una Donna',type:'replay',start:'r7/p4pPk/np1N2pp/2p5/P1b3r1/4B3/5P2/1R1Q1K2 w - - 2 33',
  meta:'Una posizione reale da una partita giocata online, nel finale di un attacco.',
  moves:['Ke1','Rg1+','Kd2','Rxd1+'],
  note:{1:'Il Bianco sposta il Re in e1, sulla stessa traversa della Donna: è un errore.',2:'La Torre dà scacco sulla prima traversa. Dietro il Re c\'è la Donna.',3:'Il Re deve spostarsi: ora la Donna non ha più protezione.',4:'La Torre prende la Donna con scacco: infilata completata.'},
  segni:{2:'!'},
  html:`<p>Guarda come il Bianco ha messo da solo Re e Donna sulla stessa linea. Basta un solo scacco con la Torre per vincere il pezzo più forte.</p>`},
 {kind:'Giocala tu',title:'Gioca l\'infilata',type:'play',orient:'b',fen:'8/8/3R2Pk/8/3K4/2p5/2r5/8 b - - 0 65',line:['c2d2','d4c3','d2d6'],libera:true,skill:'riconoscere un\'infilata',
  html:`<p>Muove il Nero. Re e Torre bianchi sono sulla stessa colonna: dai scacco con la Torre e vinci l'altro pezzo.</p>`,
  replies:{'d4c3':'Il Re bianco prende il pedone.'},
  hints:['Cerca la colonna d: dai scacco da dietro.','Torre in d2 con scacco: dopo che il Re si è mosso, prendi in d6.'],hintSq:'c2',
  ok:'Bene: Td2+ e poi Txd6.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'riconoscere un\'infilata',q:'Nell\'infilata, il pezzo davanti rispetto a quello che sta dietro è…',opts:['Meno prezioso','Più prezioso','Dello stesso valore'],answer:1,ok:'Esatto: il più prezioso davanti, costretto a muoversi.',bad:'Nell\'infilata davanti c\'è il pezzo più prezioso; nell\'inchiodatura il meno prezioso.'},
   {type:'click',fen:'8/8/8/8/8/1RK5/1p2k2r/8 w - - 14 52',answer:'b2',skill:'riconoscere un\'infilata',q:'Muove il Bianco: tocca il pezzo da catturare con scacco.',ok:'Giusto: Txb2+ e poi Txh2.',bad:'Il pedone b2 è sulla stessa traversa del Re nero.'},
   {type:'play',fen:'8/8/8/8/8/1RK5/1p2k2r/8 w - - 14 52',line:['b3b2','e2f3','b2h2'],libera:true,skill:'riconoscere un\'infilata',q:'Muove il Bianco: vinci la Torre.',ok:'Txb2+ e poi Txh2.',bad:'Cattura con scacco: il Re deve muoversi.'},
   {type:'mc',skill:'riconoscere un\'infilata',q:'Quali pezzi possono dare un\'infilata?',opts:['Solo la Torre','Torre, Alfiere e Donna','Tutti i pezzi'],answer:1,ok:'Esatto.',bad:'Solo i pezzi che attaccano lungo una linea.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
