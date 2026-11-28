/* Unità «Colonne aperte» (livello 4). */
const A='2r2rk1/pp3ppp/2p5/8/8/2P5/PP3PPP/2R2RK1 w - - 0 1';
const B='r5k1/pp3ppp/2p5/8/8/2P5/PP3PPP/4R1K1 w - - 0 1';
const C='r4rk1/pp3ppp/8/2p5/8/8/PP3PPP/2RR2K1 w - - 0 1';
export default {id:'colonne-aperte',livello:4,titolo:'Colonne aperte',temi:['advantage','rookEndgame'],
 copertina:{fen:B,arrows:[['e1','e7']],hl:['e7']},
 passi:[
 {kind:'Teoria',title:'Colonne aperte e semiaperte',type:'theory',fen:A,arrows:[['e1','e8'],['d1','d8']],hl:['d1','e1'],
  html:`<p>Una <span class="term">colonna aperta</span> è una colonna senza pedoni. Una <span class="term">semiaperta</span> ha solo i pedoni di un colore. Le Torri sono pezzi che vivono sulle colonne: sulle colonne aperte hanno molto spazio e arrivano in profondità.</p>
  <p>Qui le colonne d ed e sono aperte. Chi controlla la colonna può portare le Torri in settima o in ottava traversa.</p>
  <div class="callout">«Le Torri vanno sulle colonne aperte». Se non ce ne sono, si cerca di aprirne una con le spinte dei pedoni.</div>`},
 {kind:'Teoria',title:'La settima traversa',type:'theory',fen:B,arrows:[['e1','e7']],hl:['e7','b7','f7'],
  html:`<p>Una Torre sulla <b>settima traversa</b> (la seconda dell'avversario) attacca i pedoni non protetti, immobilizza il Re e spesso decide la partita. Qui la Torre bianca arriva in e7 con attacco ai pedoni b7 e f7.</p>
  <p>Due Torri raddoppiate sulla settima sono quasi imbattibili: «porcellini», dice qualcuno.</p>`},
 {kind:'Riconosci',title:'Entra in settima',type:'click',fen:B,answer:'e7',casaVuota:true,skill:'occupare la settima traversa',
  html:`<p>Muove il Bianco. Tocca la casa dove la Torre arriva in <b>settima traversa</b> e attacca i pedoni.</p>`,
  ok:'Esatto: Te7. Attacca b7 e f7 e vincola il Re nero.',hint:'La Torre sale lungo la colonna e fino alla settima.',arrowsAfter:[['e1','e7']]},
 {kind:'Esercizio guidato',title:'La Torre in settima',type:'play',fen:B,line:['e1e7'],skill:'occupare la settima traversa',
  html:`<p>Muove il Bianco. Sali con la Torre sulla colonna aperta, fino in settima.</p>`,
  hints:['La colonna e è aperta.','Torre in e7.'],hintSq:'e1',
  ok:'Bene: Te7. La Torre domina la posizione.'},
 {kind:'Esercizio guidato',title:'Raddoppia e vinci un pedone',type:'play',fen:C,line:['c1c5'],skill:'sfruttare le colonne',
  html:`<p>Hai raddoppiato le Torri sulle colonne c e d. Il pedone in c5 non è protetto abbastanza: <b>catturalo</b> e porta una Torre in settima.</p>`,
  replies:{},
  hints:['Cattura sulla colonna c.','Txc5: poi la Torre può salire.'],hintSq:'c1',
  ok:'Bene: Txc5. Ora la Torre domina la quinta traversa e le Torri sono attive.'},
 {kind:'Attenzione',title:'Una colonna aperta senza ingresso',type:'theory',fen:A,arrows:[['c1','c6']],hl:['c1','c6'],
  html:`<p>Avere la colonna aperta non basta: devi poterci <b>entrare</b>. Se l'avversario ha le sue Torri sulla stessa colonna e le protegge, lo scambio libera la colonna senza vantaggio. Per vincere, la Torre deve poter arrivare in settima o ottava traversa e il Re avversario deve avere poche difese.</p>
  <p>Regola pratica: prima raddoppia le Torri sulla colonna, poi cerca l'ingresso.</p>`},
 {kind:'Esempio commentato',title:'La Torre domina',type:'replay',start:B,
  meta:'Una Torre in settima traversa: la differenza tra le due posizioni.',
  moves:['Re7','Rb8','Kf1','a5','Ke2','a4'],
  note:{1:'La Torre entra in settima: attacca b7 e f7.',2:'Il Nero cerca di difendere con la Torre.',3:'Il Re bianco si mette al sicuro.',4:'Il Nero cerca contro-gioco.',5:'Il Re bianco si avvicina al centro.',6:'Il Nero guadagna spazio ma la sua Torre è passiva.'},
  html:`<p>Il Nero ha pedoni deboli sulla settima e una Torre costretta a difendere. Il Bianco ha una Torre attiva e può migliorare il Re senza fretta.</p>`},
 {kind:'Giocala tu',title:'Raddoppia e domina',type:'play',fen:C,line:['c1c5','b7b6','c5c7','f8c8','d1d7','c8c7','d7c7'],skill:'sfruttare le colonne',
  html:`<p>Raddoppia le Torri in settima: <b>Txc5, Tc7, Tdd7</b>. Il Nero ha poche difese.</p>`,
  replies:{'b7b6':'1…b6','f8c8':'2…Tfc8','c8c7':'3…Txc7'},
  hints:['Prendi il pedone c5.','Torre in c7 in settima.','Raddoppia: l\'altra Torre in d7.','Riprendi in c7.'],
  ok:'Bene: le due Torri in settima attaccano tutto.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'sfruttare le colonne',q:'Che cos\'è una colonna aperta?',opts:['Una colonna senza pedoni','Una colonna con un solo pedone','Una colonna con la Torre'],answer:0,ok:'Esatto.',bad:'Una colonna senza pedoni.'},
   {type:'click',fen:B,answer:'e7',casaVuota:true,skill:'occupare la settima traversa',q:'Tocca la casa dove la Torre arriva in settima.',ok:'Giusto: e7.',bad:'La Torre sale lungo la colonna e.'},
   {type:'play',fen:B,line:['e1e7'],skill:'occupare la settima traversa',q:'Muove il Bianco: porta la Torre in settima.',ok:'Te7.',bad:'Sulla colonna e fino in e7.'},
   {type:'mc',skill:'occupare la settima traversa',q:'Perché è utile una Torre in settima?',opts:['Attacca i pedoni e limita il Re','Difende il Re','Blocca i pedoni'],answer:0,ok:'Esatto.',bad:'Attacca i pedoni dell\'avversario e imprigiona il Re.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
