/* Unità «Regola del quadrato» (livello 2). */
const P0='8/8/7k/8/2P5/8/8/7K w - - 0 1';
const P1='8/8/7k/8/2P5/8/8/7K b - - 0 1';
export default {id:'quadrato',livello:2,titolo:'Regola del quadrato',temi:['pawnEndgame','promotion'],
 copertina:{fen:'7k/8/8/8/2P5/8/8/7K w - - 0 1',arrows:[['c4','g4'],['g4','g8'],['g8','c8'],['c8','c4']],hl:['c4','g4','g8','c8']},
 passi:[
 {kind:'Teoria',title:'Il quadrato del pedone',type:'theory',fen:'7k/8/8/8/2P5/8/8/7K w - - 0 1',arrows:[['c4','g4'],['g4','g8'],['g8','c8'],['c8','c4']],hl:['c4','g4','g8','c8'],
  html:`<p>Un pedone passato corre verso la promozione: il Re avversario riesce a fermarlo? Si risponde senza calcolare nulla con la <span class="term">regola del quadrato</span>.</p>
  <p>Disegna un quadrato che ha come lato la distanza dal pedone alla casa di promozione. Qui il pedone c4 ha davanti c5, c6, c7, c8: il quadrato è c4 – g4 – g8 – c8. <b>Se il Re avversario può entrare nel quadrato con la sua mossa, ferma il pedone; altrimenti il pedone promuove.</b></p>
  <div class="callout">Il Re nero in h8 è fuori dal quadrato (colonna h), quindi se muove il Bianco il pedone promuove. Se il Nero muove per primo e va in g7, entra e lo ferma.</div>`},
 {kind:'Teoria',title:'Quando la regola si applica',type:'theory',fen:'8/8/8/8/8/6k1/3P4/K7 w - - 0 1',arrows:[['d3','h3'],['h3','h7'],['h7','d7'],['d7','d3']],hl:['d3','h3'],
  html:`<p>La regola vale quando il Re del lato del pedone è <b>lontano</b> e non può aiutare. Se invece il Re è vicino al pedone, di solito si vince comunque: è un finale con pedone e Re (vedi «L'opposizione»).</p>
  <p>Se il pedone è sulla <b>seconda traversa</b> può avanzare di due case: si disegna il quadrato come se fosse già sulla terza traversa. Qui il pedone d2 conta come d3: il Re nero in g3 è già dentro.</p>
  <p>Ricorda: ogni mossa del pedone <b>riduce il quadrato</b>, ma ogni mossa del Re lo avvicina.</p>`},
 {kind:'Riconosci',title:'Entra nel quadrato',type:'click',orient:'b',fen:P1,answer:['g5','g6','g7'],casaVuota:true,skill:'applicare la regola del quadrato',
  html:`<p>Muove il Nero. Il pedone c4 ha il suo quadrato c4–g4–g8–c8. Tocca una casa dove il Re nero può entrare nel quadrato <b>con una sola mossa</b>.</p>`,
  ok:'Esatto: da h6 il Re va in g5, g6 o g7, tutte dentro il quadrato. Da lì ferma il pedone.',hint:'Il quadrato arriva fino alla colonna g.'},
 {kind:'Esercizio guidato',title:'Ferma il pedone',type:'play',orient:'b',fen:P1,line:['h6g5','c4c5','g5f5','c5c6','f5e6','c6c7','e6d7','c7c8q','d7c8'],libera:true,skill:'applicare la regola del quadrato',
  html:`<p>Muove il Nero. Entra nel quadrato e avvicinati alla promozione: il pedone verrà preso.</p>`,
  replies:{'c4c5':'Il pedone avanza.','c5c6':'Il pedone avanza.','c6c7':'Il pedone è a un passo dalla promozione.','c7c8q':'Il Bianco promuove con scacco.'},
  hints:['Il Re va verso il quadrato: g5 è già dentro.','Segui il pedone, avvicinati alla casa di promozione.','Quando il Bianco promuove, il Re cattura la nuova Donna.'],hintSq:'h6',
  ok:'Bene: dopo c8=D+ Rxc8 il Bianco ha perso il pedone. Il Nero ottiene la patta: re contro re.'},
 {kind:'Esercizio guidato',title:'Corri e promuovi',type:'play',fen:P0,line:['c4c5','h6g5','c5c6','g5f5','c6c7','f5e5','c7c8q'],libera:true,skill:'applicare la regola del quadrato',
  html:`<p>Muove il Bianco. Il Re nero è fuori dal quadrato: <b>corri con il pedone</b> e promuovi.</p>`,
  replies:{'h6g5':'Il Re nero si avvicina.','g5f5':'Il Re nero si avvicina.','f5e5':'Il Re nero si avvicina ma è troppo tardi.'},
  hints:['Il pedone avanza in colonna c.','Non fermarti: ogni mossa conta.'],hintSq:'c4',
  ok:'Bene: c8=D. Il Re nero era fuori dal quadrato e il pedone promuove senza ostacoli.'},
 {kind:'Attenzione',title:'Il pedone di torre',type:'click',fen:'1k6/8/1K6/P7/8/8/8/8 w - - 0 1',answer:'a8',casaVuota:true,skill:'finali con pedone di torre',
  html:`<p>Un pedone di torre (colonna a o h) ha un problema: il Re avversario può rifugiarsi nell'angolo. Qui il Bianco ha il Re in b6 e il pedone in a5, ma il Nero si salva. Tocca la casa dove il Re nero si rifugia.</p>`,
  ok:'Esatto: il Re nero si rifugia in a8 e il Bianco non riesce a farlo uscire dall\'angolo: è patta. Con un pedone di torre il Re difensore in angolo si salva quasi sempre.',hint:'La casa d\'angolo vicino al pedone.',arrowsAfter:[['b8','a8']]},
 {kind:'Esempio commentato',title:'Il pedone preso al volo',type:'replay',start:P1,
  meta:'Il quadrato in azione: un Re che sembra lontano, ma è entrato in tempo.',
  moves:['Kg5','c5','Kf5','c6','Ke6','c7','Kd7','c8=Q+','Kxc8'],
  note:{1:'Il Re nero entra nel quadrato: è la mossa che salva la partita.',2:'Il pedone avanza.',3:'Il Re si avvicina al pedone.',4:'Il pedone è in c6: il suo quadrato si è ridotto.',5:'Il Re raggiunge la colonna e.',6:'Il pedone è a un passo dalla promozione.',7:'Il Re arriva in d7: controlla c8.',8:'Il Bianco promuove con scacco.',9:'Il Re nero cattura la Donna. Re contro Re: patta.'},
  segni:{1:'!',9:'='},
  html:`<p>Con il Re nero in h6, a un passo fuori dal quadrato, il Nero muove per primo e ci entra. Chi muove per primo cambia il risultato: è la parte fondamentale della regola.</p>`},
 {kind:'Giocala tu',title:'Promuovi',type:'play',fen:P0,line:['c4c5','h6g5','c5c6','g5f5','c6c7','f5e5','c7c8q'],libera:true,skill:'applicare la regola del quadrato',
  html:`<p>Stessa posizione, ma stavolta muove il Bianco. Il Re nero non può entrare in tempo: porta il pedone in fondo.</p>`,
  replies:{'h6g5':'Il Re nero si avvicina.','g5f5':'Il Re nero si avvicina.','f5e5':'Il Re nero si avvicina.'},
  hints:['Avanza in colonna c.'],hintSq:'c4',
  ok:'Promozione! Il Bianco ha una Donna e il Nero un Re solo: partita vinta.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'applicare la regola del quadrato',q:'Il pedone c4 e il Re nero in h6 con il Nero a muovere. Che cosa succede?',opts:['Il Re entra nel quadrato e ferma il pedone','Il pedone promuove comunque','Il Nero è in stallo'],answer:0,ok:'Esatto: g5, g6 e g7 sono dentro il quadrato.',bad:'Il Re può entrare nel quadrato con una mossa, quindi ferma il pedone.'},
   {type:'click',orient:'b',fen:P1,answer:['g5','g6','g7'],casaVuota:true,skill:'applicare la regola del quadrato',q:'Tocca una casa dove il Re nero entra nel quadrato.',ok:'Giusto.',bad:'Cerca le case della colonna g.'},
   {type:'play',fen:P0,line:['c4c5','h6g5','c5c6','g5f5','c6c7','f5e5','c7c8q'],libera:true,skill:'applicare la regola del quadrato',q:'Muove il Bianco: il Re nero è fuori dal quadrato. Promuovi.',ok:'c8=D.',bad:'Avanza sempre il pedone.'},
   {type:'mc',skill:'applicare la regola del quadrato',q:'Con il pedone in seconda traversa, da dove si conta il quadrato?',opts:['Dalla seconda','Dalla terza','Dalla quarta'],answer:1,ok:'Esatto: perché il pedone può fare due passi.',bad:'Il pedone può avanzare di due case: si conta dalla terza.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
