/* Unità «Posizione di Philidor» (livello 3). */
const P0='4k3/8/r7/3PK3/8/8/8/7R w - - 0 1';
export default {id:'philidor',livello:3,titolo:'Posizione di Philidor',temi:['rookEndgame','endgame'],
 copertina:{fen:P0,arrows:[['a6','h6']],hl:['a6','e8']},
 passi:[
 {kind:'Teoria',title:'La difesa che salva la partita',type:'theory',fen:P0,arrows:[['a6','h6']],hl:['a6','e8'],
  html:`<p>La <span class="term">posizione di Philidor</span> è la difesa fondamentale dei finali di Torre: il Bianco ha un pedone in più ma il Nero <b>pareggia</b>.</p>
  <p>Il Nero tiene il Re in <b>ottava traversa</b>, davanti al pedone, e la Torre sulla <b>sesta</b>, così il Re bianco non può avanzare. Il Bianco non ha modo di far progredire il pedone senza concedere una contromossa.</p>
  <div class="callout">Si chiama così da François-André Danican Philidor, il grande maestro del Settecento che la studiò.</div>`},
 {kind:'Teoria',title:'Quando il pedone avanza',type:'theory',fen:'4k3/8/r2P4/4K3/8/8/8/7R b - - 0 1',arrows:[['a6','a2']],hl:['a6'],
  html:`<p>Non appena il pedone arriva alla sesta traversa, la Torre nera <b>lascia la sesta</b> e va in fondo (a2 qui). Da lì il Nero dà scacchi continui da dietro, e il Re bianco non ha riparo.</p>
  <p>Il Nero ottiene così la patta: i suoi scacchi non finiscono mai e il Re bianco, anche con la Torre in aiuto, non riesce a ripararsi.</p>
  <div class="callout">Regola: Torre sulla sesta finché il pedone non avanza; poi Torre in fondo, scacchi dal retro.</div>`},
 {kind:'Riconosci',title:'Il pezzo che ferma il Re',type:'click',fen:P0,answer:'a6',skill:'difendere in Philidor',
  html:`<p>Il Bianco vorrebbe portare il Re in sesta traversa. Tocca il pezzo nero che glielo impedisce.</p>`,
  ok:'Esatto: la Torre in a6 controlla tutta la sesta traversa.',hint:'Il pezzo nero sulla sesta traversa.',arrowsAfter:[['a6','h6']]},
 {kind:'Esercizio guidato',title:'La Torre va in fondo',type:'play',orient:'b',fen:'4k3/8/r2P4/4K3/8/8/8/7R b - - 0 1',line:['a6a2','h1h8','e8d7','h8h7','d7c8'],libera:true,skill:'difendere in Philidor',
  html:`<p>Il pedone è arrivato in d6. Muove il Nero: lascia la sesta traversa e dai scacchi dal retro.</p>`,
  replies:{'h1h8':'1.Th8+ Il Bianco dà scacco.','h8h7':'2.Th7+ Scacco.'},
  hints:['La Torre va in fondo: a2.','Muovi il Re di lato quando c\'è scacco.','Il Re si mette al riparo vicino all\'angolo.'],hintSq:'a6',
  ok:'Bene: il Re nero si sposta, la Torre resta in fondo e continua a dare scacco.'},
 {kind:'Esercizio guidato',title:'Scacchi senza fine',type:'play',orient:'b',fen:'2k5/7R/3P4/3K4/8/8/r7/8 b - - 6 4',line:['a2e2','d5c6','e2c2','c6b6','c8d8'],libera:true,skill:'difendere in Philidor',
  html:`<p>Il Re bianco si è avvicinato. Muove il Nero: <b>dai scacchi dal retro</b> e tieni la patta.</p>`,
  replies:{'d5c6':'1.Rc6','c6b6':'2.Rb6'},
  hints:['Torre in e2: cerchi scacchi.','Torre in c2 con scacco.','Re in d8: il pedone d6 non si muove.'],hintSq:'a2',
  ok:'Bene: il pedone in d6 non può avanzare e il Nero ha la patta.'},
 {kind:'Attenzione',title:'Non lasciare la sesta troppo presto',type:'theory',fen:P0,arrows:[['a6','a2']],hl:['a6'],
  html:`<p>L'errore più comune è lasciare la sesta traversa <b>prima</b> che il pedone arrivi in sesta. Se la Torre va in fondo con il pedone ancora in quinta, il Re bianco sale in sesta e la posizione è persa per il Nero.</p>
  <p>Tieni la Torre sulla sesta finché il pedone non avanza di una casa: solo allora, vai in fondo.</p>`},
 {kind:'Esempio commentato',title:'La difesa per intero',type:'replay',start:P0,
  meta:'Una difesa corretta: patta con la Torre in fondo.',
  moves:['d6','Ra2','Rh8+','Kd7','Rh7+','Kc8','Kd5','Re2','Kc6','Rc2+','Kb6','Kd8'],
  note:{1:'Il Bianco spinge il pedone in sesta.',2:'Il Nero lascia la sesta e va in fondo: scacchi dal retro.',3:'Il Bianco dà scacco con la Torre.',4:'Il Re nero si mette al riparo.',5:'Altro scacco.',6:'Il Re nero va in c8.',7:'Il Re bianco si avvicina.',8:'Il Nero cerca scacchi.',9:'Il Re bianco avanza.',10:'Scacco della Torre.',11:'Il Re bianco prova a ripararsi.',12:'Il Re nero torna in d8: il pedone non può avanzare, è patta.'},
  segni:{2:'!',12:'='},
  html:`<p>Osserva l'idea: appena il pedone avanza in sesta, la Torre nera passa in fondo. Gli scacchi dal retro non finiscono: il Bianco non riesce a coprirsi.</p>`},
 {kind:'Giocala tu',title:'Difendi la patta',type:'play',orient:'b',fen:'4k3/8/r2P4/4K3/8/8/8/7R b - - 0 1',line:['a6a2','h1h8','e8d7','h8h7','d7c8','e5d5','a2e2','d5c6','e2c2','c6b6','c8d8'],libera:true,skill:'difendere in Philidor',
  html:`<p>Dopo 1.d6 gioca come il Nero: Torre in fondo, scacchi dal retro e Re al riparo.</p>`,
  replies:{'h1h8':'1.Th8+','h8h7':'2.Th7+','e5d5':'3.Rd5','d5c6':'4.Rc6','c6b6':'5.Rb6'},
  hints:['Torre in a2.','Re in d7.','Re in c8.','Torre in e2.','Torre in c2 con scacco.','Re in d8.'],
  ok:'Patta: il pedone non riesce a muoversi e il Nero ha salvato la partita.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'difendere in Philidor',q:'Dove sta la Torre nera finché il pedone è in quinta traversa?',opts:['In sesta traversa','In prima traversa','Davanti al Re'],answer:0,ok:'Esatto.',bad:'Sulla sesta traversa, per impedire al Re bianco di salire.'},
   {type:'click',fen:P0,answer:'a6',skill:'difendere in Philidor',q:'Tocca il pezzo nero che tiene la sesta traversa.',ok:'Giusto.',bad:'È la Torre.'},
   {type:'play',orient:'b',fen:'4k3/8/r2P4/4K3/8/8/8/7R b - - 0 1',line:['a6a2','h1h8','e8d7','h8h7','d7c8'],libera:true,skill:'difendere in Philidor',q:'Muove il Nero: lascia la sesta traversa e dai scacchi dal retro.',ok:'Bene.',bad:'La Torre va in fondo, a2.'},
   {type:'mc',skill:'difendere in Philidor',q:'Quando la Torre nera lascia la sesta traversa?',opts:['Appena la partita inizia','Quando il pedone avanza in sesta','Mai'],answer:1,ok:'Esatto.',bad:'Solo quando il pedone sale in sesta traversa.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
