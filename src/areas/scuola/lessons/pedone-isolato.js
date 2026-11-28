/* Unità «Il pedone isolato» (livello 5). */
const A='r1bq1rk1/pp2bppp/2n2n2/2pp4/3P4/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 5 9';
const B='r1bq1rk1/pp2bppp/2n2n2/3p2B1/3p4/2N2NP1/PP2PPBP/R2Q1RK1 w - - 0 10';
const C='r1bqr1k1/pp2bpp1/2n2n1p/3p4/3N4/2N1B1P1/PP2PPBP/R2Q1RK1 w - - 2 12';
const D='r1bq1rk1/pp2bpp1/2n2n1p/3p2B1/3N4/2N3P1/PP2PPBP/R2Q1RK1 w - - 0 11';
export default {id:'pedone-isolato',livello:5,titolo:'Il pedone isolato',temi:['middlegame','advantage'],
 copertina:{fen:C,hl:['d5','d4']},
 passi:[
 {kind:'Teoria',title:'Il pedone isolato di Donna',type:'theory',fen:C,hl:['d5'],
  html:`<p>Il <span class="term">pedone isolato di Donna</span> (in gergo «IQP») è un pedone in d senza pedoni amici in c ed e. Qui è il pedone d5 del Nero, nato dalla Variante Tarrasch.</p>
  <p>Ha <b>vantaggi</b>: occupa il centro, dà spazio ai pezzi, apre colonne c ed e per le Torri e prepara la spinta d5-d4 o d4-d5. Ha <b>svantaggi</b>: la casa davanti (<b>d4</b>) è un avamposto per l'avversario, il pedone deve essere difeso da pezzi, e nei finali diventa una debolezza.</p>
  <div class="callout">Chi ha l'isolato gioca per l'attacco e tiene i pezzi in gioco. Chi lo affronta gioca per il blocco e gli scambi.</div>`},
 {kind:'Teoria',title:'Il blocco e gli scambi',type:'theory',fen:C,hl:['d4','d5'],arrows:[['d4','d5']],
  html:`<p>Contro un IQP, la tecnica è: <b>1) bloccare</b> la casa davanti al pedone con un Cavallo (qui il Cavallo in d4 è perfetto: è difeso e frena il pedone); <b>2) scambiare i pezzi</b>, specie quelli attivi dell'avversario; <b>3) attaccare il pedone</b> con Donna e Torri sulla colonna d.</p>
  <p>Chi ha il pedone isolato cerca invece di <b>non fare scambi</b>, di spingere d5-d4 o un altro pedone al momento giusto e di attaccare il Re.</p>`},
 {kind:'Riconosci',title:'Trova il blocco',type:'click',fen:D,answer:'d4',skill:'bloccare l\'isolato',
  html:`<p>Tocca il pezzo bianco che <b>blocca</b> il pedone isolato nero.</p>`,
  ok:'Esatto: il Cavallo in d4. È sulla casa di blocco, difeso dalla Donna e sicuro da attacchi di pedone.',hint:'Cerca il pezzo davanti al pedone d5.'},
 {kind:'Esercizio guidato',title:'Occupa la casa di blocco',type:'play',fen:B,line:['f3d4'],skill:'bloccare l\'isolato',
  html:`<p>Il Nero ha catturato in d4. Muove il Bianco: riprendi con il Cavallo e <b>occupa la casa di blocco</b>.</p>`,
  hints:['Il Cavallo riprende il pedone.','Cavallo in d4.'],hintSq:'f3',
  ok:'Bene: Cxd4. Il Cavallo blocca l\'isolato nero ed è protetto.'},
 {kind:'Esercizio guidato',title:'Pressione sul pedone',type:'play',fen:C,line:['d1d3'],skill:'attaccare l\'isolato',
  html:`<p>Muove il Bianco. Porta la Donna sulla colonna d per aumentare la pressione: il pedone d5 è difeso soltanto dai pezzi.</p>`,
  hints:['Dove si può mettere la Donna per mirare al pedone d5?','Donna in d3: prepara anche Tfd1.'],hintSq:'d1',
  ok:'Bene: Dd3. La Donna pressa d5, il Cavallo blocca: il Nero dovrà difendere con i pezzi.'},
 {kind:'Attenzione',title:'Se hai l\'isolato',type:'theory',fen:A,hl:['d5','c5'],arrows:[['d5','d4']],
  html:`<p>Se il pedone isolato è tuo, il pericolo è la <b>passività</b>: se la partita si svolge senza scambi di pezzi e senza che tu possa spingere d4 o preparare un attacco, il pedone cade o resta un peso.</p>
  <p>Quindi tieni i pezzi attivi, evita il cambio della Donna, cerca la spinta liberatoria (qui ...d4) e usa le colonne c ed e. Se hai l'isolato e sei in difficoltà, puoi anche sacrificarlo per aprire il gioco.</p>`},
 {kind:'Esempio commentato',title:'La Tarrasch: l\'isolato in azione',type:'replay',start:A,
  meta:'La linea principale della Tarrasch: il Bianco blocca d4 e il Nero cerca attività.',
  moves:['Bg5','cxd4','Nxd4','h6','Be3','Re8','Qd3','Bg4','h3','Bd7'],
  note:{1:'Il Bianco inchioda il Cavallo f6 e prepara il blocco in d4.',2:'Il Nero libera la tensione: il pedone isolato d5 nasce da qui.',3:'Il Cavallo si installa davanti all\'isolato: il blocco.',4:'Il Nero chiede all\'Alfiere di scegliere.',5:'Il Bianco ritira l\'Alfiere in una casa sicura.',6:'La Torre nera mette pressione sulla colonna e.',7:'La Donna prende di mira il pedone isolato.',8:'Il Nero tenta di inchiodare il Cavallo.',9:'Il Bianco chiede all\'Alfiere di scegliere.',10:'L\'Alfiere si ritira: il Nero ha difeso, ma la posizione resta più comoda per il Bianco.'},
  html:`<p>Il Bianco ottiene un piccolo ma stabile vantaggio: il pedone nero d5 non può avanzare, il Cavallo in d4 domina il centro e i pezzi neri sono passivi.</p>`},
 {kind:'Giocala tu',title:'Blocca l\'isolato',type:'play',fen:A,line:['c1g5','c5d4','f3d4','h7h6','g5e3','f8e8','d1d3'],skill:'bloccare l\'isolato',
  html:`<p>Giochi col Bianco. Inchioda il Cavallo, riprendi in d4 con il Cavallo, ritira l'Alfiere e porta la Donna sulla colonna d.</p>`,
  replies:{'c5d4':'1…cxd4','h7h6':'2…h6','f8e8':'3…Te8'},
  hints:['Alfiere in g5.','Cavallo riprende in d4.','Alfiere in e3.','Donna in d3.'],
  ok:'Bene: hai bloccato e messo pressione.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'bloccare l\'isolato',q:'Qual è la tecnica principale contro un pedone isolato?',opts:['Bloccarlo con un Cavallo e fare scambi','Spingere i pedoni','Evitare gli scambi'],answer:0,ok:'Esatto.',bad:'Si blocca la casa davanti e si scambiano i pezzi.'},
   {type:'click',fen:D,answer:'d4',skill:'bloccare l\'isolato',q:'Tocca il pezzo che blocca l\'isolato.',ok:'Giusto.',bad:'È il Cavallo davanti al pedone.'},
   {type:'play',fen:B,line:['f3d4'],skill:'bloccare l\'isolato',q:'Muove il Bianco: occupa la casa di blocco.',ok:'Cxd4.',bad:'Il Cavallo riprende in d4.'},
   {type:'mc',skill:'giocare con l\'isolato',q:'Chi ha il pedone isolato cerca…',opts:['Scambi di pezzi','Pezzi attivi e attacco','Finali di pedoni'],answer:1,ok:'Esatto.',bad:'Pezzi attivi e attacco: gli scambi favoriscono chi lo affronta.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
