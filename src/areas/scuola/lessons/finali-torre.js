/* Unità «Finali di Torre teorici» (livello 5). */
const L0='3K4/3P1k2/8/8/8/8/r7/4R3 w - - 0 1';
const P0='4k3/8/r7/3PK3/8/8/8/7R w - - 0 1';
export default {id:'finali-torre',livello:5,titolo:'Finali di Torre teorici',temi:['rookEndgame','endgame'],
 copertina:{fen:L0,arrows:[['e1','e4']],hl:['d7','d8']},
 passi:[
 {kind:'Teoria',title:'Le regole d\'oro',type:'theory',fen:L0,arrows:[['e1','e7']],hl:['d8','d7'],
  html:`<p>I finali di Torre sono i più frequenti. Cinque regole guidano quasi tutte le scelte:</p>
  <ol><li><b>La Torre attiva vale più di un pedone</b>: se sei in difficoltà, cerca contro-gioco con la Torre.</li>
  <li><b>La Torre sta dietro il pedone passato</b>, il tuo o quello avversario (regola di Tarrasch).</li>
  <li><b>Taglia il Re avversario</b> con la Torre su una colonna o traversa.</li>
  <li><b>Il Re deve essere attivo</b>: nei finali è un pezzo da usare.</li>
  <li><b>Conosci le due posizioni base</b>: Lucena (vinta) e Philidor (patta).</li></ol>`},
 {kind:'Teoria',title:'Le due posizioni da conoscere',type:'theory',fen:P0,arrows:[['a6','h6']],hl:['a6','e8'],
  html:`<p>Se hai un pedone in più e il tuo Re è davanti al pedone, di solito vinci con la <b>posizione di Lucena</b>: Torre sulla quarta traversa (il ponte), Re fuori, scacchi parati.</p>
  <p>Se difendi, cerca la <b>posizione di Philidor</b>: Torre sulla sesta traversa finché il pedone non avanza, poi Torre in fondo per scacchi da dietro. Sono i due schemi che hai già incontrato.</p>
  <div class="callout">Con questi due schemi e la Torre attiva si salva o si vince la maggior parte dei finali di Torre.</div>`},
 {kind:'Riconosci',title:'Il ponte di Lucena',type:'click',fen:L0,answer:'e4',casaVuota:true,skill:'tecnica di Lucena',
  html:`<p>Muove il Bianco. Tocca la casa in cui la Torre costruisce il <b>ponte</b>.</p>`,
  ok:'Esatto: Te4. La quarta traversa è la chiave della posizione di Lucena.',hint:'Quarta traversa, colonna del Re nero.'},
 {kind:'Esercizio guidato',title:'Torre attiva: matto del corridoio',type:'play',fen:'6k1/p4ppp/2p2r2/5P2/4r3/1P2P2P/P4P1K/3R4 w - - 0 29',line:['d1d8','e4e8','d8e8'],matto:true,libera:true,skill:'torre attiva',
  html:`<p>La Torre sulla colonna aperta dà scacco in fondo. Muove il Bianco: <b>matto in due</b>.</p>`,
  replies:{'e4e8':'1…Te8 Il Nero para.'},
  hints:['Scacco sull\'ultima traversa.','Dopo la parata, prendi la Torre: matto.'],hintSq:'d1',
  ok:'Matto: Txe8#. La Torre attiva e la colonna aperta hanno deciso la partita.'},
 {kind:'Esercizio guidato',title:'La difesa di Philidor',type:'play',orient:'b',fen:'4k3/8/r2P4/4K3/8/8/8/7R b - - 0 1',line:['a6a2','h1h8','e8d7','h8h7','d7c8'],libera:true,skill:'difesa di Philidor',
  html:`<p>Muove il Nero. Il pedone è sulla sesta traversa: Torre in fondo e scacchi dal retro.</p>`,
  replies:{'h1h8':'1.Th8+','h8h7':'2.Th7+'},
  hints:['Torre in a2.','Re in d7.','Re in c8.'],hintSq:'a6',
  ok:'Bene: patta con la difesa di Philidor.'},
 {kind:'Attenzione',title:'La Torre passiva perde',type:'theory',fen:P0,arrows:[['a6','a8']],hl:['a6'],
  html:`<p>L'errore più frequente: <b>una Torre passiva</b>, chiusa a difendere un pedone o a stare davanti al proprio Re. La Torre deve sempre cercare attività: scacchi, colonne aperte, la settima traversa.</p>
  <p>Se il tuo avversario ha una Torre attiva e tu una passiva, anche con il materiale pari sei di solito in difficoltà. Preferisci perdere un pedone ma attivare la Torre.</p>`},
 {kind:'Esempio commentato',title:'Torre attiva e matto',type:'replay',start:'6k1/5ppp/4p3/3r4/R6P/6P1/p3KP2/8 w - - 4 39',
  meta:'Un finale di Torre in cui il Bianco ha una Torre attiva e il Nero ha un pedone avanzato.',
  moves:['Ra8+','Rd8','Rxd8#'],
  note:{1:'La Torre dà scacco sull\'ultima traversa: il Nero è chiuso dai suoi pedoni.',2:'Il Nero interpone la Torre: unica parata.',3:'La Torre prende con scacco: scaccomatto. Il pedone nero in a2 era inutile contro un matto.'},
  segni:{1:'!',3:'#'},
  html:`<p>Una Torre attiva contro un Re chiuso dai suoi pedoni vince in due mosse. È un tema che ricorre anche nei finali: il «matto del corridoio».</p>`},
 {kind:'Giocala tu',title:'Torre attiva: scacco in fondo',type:'play',orient:'b',fen:'8/1R4pp/r3k3/3p4/8/8/5PPP/6K1 b - - 0 31',line:['a6a1','b7b1','a1b1'],matto:true,libera:true,skill:'torre attiva',
  html:`<p>Muove il Nero. Il Re bianco è chiuso dai suoi pedoni: <b>matto in due</b>.</p>`,
  replies:{'b7b1':'1.Tb1 Il Bianco interpone.'},
  hints:['Scacco sulla prima traversa.','Dopo l\'interposizione, prendi la Torre.'],hintSq:'a6',
  ok:'Matto: Txb1#.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'regole dei finali di Torre',q:'Dove va messa la Torre rispetto a un pedone passato?',opts:['Dietro il pedone','Davanti al pedone','Accanto al Re'],answer:0,ok:'Esatto: regola di Tarrasch.',bad:'Dietro il pedone, tuo o avversario.'},
   {type:'click',fen:L0,answer:'e4',casaVuota:true,skill:'tecnica di Lucena',q:'Tocca la casa del ponte di Lucena.',ok:'Giusto.',bad:'Quarta traversa.'},
   {type:'play',fen:'6k1/p4ppp/2p2r2/5P2/4r3/1P2P2P/P4P1K/3R4 w - - 0 29',line:['d1d8','e4e8','d8e8'],matto:true,libera:true,skill:'torre attiva',q:'Muove il Bianco: matto in due.',ok:'Td8+ Te8 Txe8#.',bad:'Scacco sull\'ultima traversa.'},
   {type:'mc',skill:'regole dei finali di Torre',q:'In un finale di Torre, quale posizione è sempre patta con la difesa giusta?',opts:['Philidor','Lucena','Nessuna'],answer:0,ok:'Esatto.',bad:'Philidor.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
