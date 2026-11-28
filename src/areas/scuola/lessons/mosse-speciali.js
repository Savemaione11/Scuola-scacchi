/* Unità «Arrocco, en passant, promozione» (livello 0). */
export default {id:'mosse-speciali',livello:0,titolo:'Arrocco, en passant, promozione',temi:['promotion'],
 copertina:{fen:'4k3/8/8/3pP3/8/8/8/R3K2R w KQ d6 0 1',arrows:[['e5','d6'],['e1','g1'],['h1','f1']],hl:['d5']},
 passi:[
 {kind:'Teoria',title:'L\'arrocco',type:'theory',fen:'4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1',arrows:[['e1','g1'],['h1','f1'],['e1','c1'],['a1','d1']],hl:['e1'],
  html:`<p>L'<span class="term">arrocco</span> è l'unica mossa in cui si muovono due pezzi insieme: il Re fa due passi verso la Torre, e la Torre gli salta dall'altra parte. Serve a mettere il Re al sicuro e a portare in gioco la Torre.</p>
  <p>Si può fare solo se: il Re e la Torre non si sono mai mossi; tra loro non ci sono pezzi; il Re non è sotto scacco e <b>non passa né arriva su una casa attaccata</b>.</p>
  <div class="callout">Corto (verso la colonna h): Re in g1, Torre in f1. Lungo (verso la a): Re in c1, Torre in d1. Si scrive O-O e O-O-O.</div>`},
 {kind:'Teoria',title:'En passant e promozione',type:'theory',fen:'4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1',arrows:[['e5','d6']],hl:['d5'],
  html:`<p>Se un pedone avversario avanza di due case e finisce <b>accanto</b> al tuo, puoi catturarlo come se avesse fatto un solo passo: il tuo pedone va nella casa che ha saltato. Si chiama <span class="term">en passant</span>, «di passaggio». Qui il Nero ha giocato d7-d5 e il Bianco può prendere in d6. Devi farlo <b>subito</b>: se aspetti un turno, la possibilità sparisce.</p>
  <p>Quando un pedone raggiunge l'ultima traversa, <span class="term">promuove</span>: diventa Donna, Torre, Alfiere o Cavallo, a scelta (quasi sempre la Donna). Nella partita puoi avere più Donne.</p>`},
 {kind:'Riconosci',title:'Perché non si può arroccare?',type:'click',fen:'r4rk1/8/8/8/8/8/8/R3K2R w KQ - 0 1',answer:'f1',casaVuota:true,skill:'condizioni dell\'arrocco',
  html:`<p>Il Bianco vorrebbe arroccare corto, ma non può. Tocca la casa che lo impedisce: quella attraversata dal Re che è attaccata dal Nero.</p>`,
  ok:'Esatto: la Torre nera in f8 controlla f1, e il Re non può passare da una casa attaccata. L\'arrocco lungo invece è possibile.',hint:'Il Re va da e1 a g1 passando per f1: chi controlla f1?',arrowsAfter:[['f8','f1']]},
 {kind:'Esercizio guidato',title:'Arrocca',type:'play',fen:'4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1',line:['e1g1'],libera:true,skill:'arroccare',
  html:`<p>Arrocca corto: sposta il Re da <b>e1</b> a <b>g1</b>. La Torre ti seguirà da sola.</p>`,
  hints:['Si muove il Re, non la Torre.','Il Re va in g1.'],hintSq:'e1',
  ok:'Bene: O-O. Il Re è in g1 e la Torre in f1.'},
 {kind:'Esercizio guidato',title:'Promuovi il pedone',type:'play',fen:'8/P6k/8/8/8/8/8/K7 w - - 0 1',line:['a7a8q'],libera:true,skill:'promuovere',
  html:`<p>Il pedone è a un passo dalla promozione. Portalo in <b>a8</b>: diventerà una Donna.</p>`,
  hints:['Il pedone avanza dritto.','Da a7 va in a8.'],hintSq:'a7',
  ok:'Promozione: a8=D. Ora hai una Donna e il Nero ha il Re da solo.'},
 {kind:'Attenzione',title:'L\'en passant è «ora o mai più»',type:'play',fen:'4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1',line:['e5d6'],libera:true,skill:'en passant',
  html:`<p>Il Nero ha appena giocato d7-d5. Il tuo pedone e5 può catturare «di passaggio»: se muovi un altro pezzo, il diritto decade. Prendi adesso.</p>`,
  hints:['Il pedone cattura in diagonale, ma sulla casa dove il pedone nero «non è».','La casa di arrivo è d6.'],hintSq:'e5',
  ok:'Giusto: exd6 e.p. Il pedone nero è stato tolto dalla scacchiera, anche se non era sulla casa d\'arrivo.'},
 {kind:'Partita storica',title:'La miniatura di Réti',type:'replay',
  meta:'Richard Réti contro Savielly Tartakower, Vienna 1910. È una delle partite brevi più famose.',
  moves:['e4','c6','d4','d5','Nc3','dxe4','Nxe4','Nf6','Qd3','e5','dxe5','Qa5+','Bd2','Qxe5','O-O-O','Nxe4','Qd8+','Kxd8','Bg5+','Kc7','Bd8#'],
  comments:['Il Bianco apre il centro.','Difesa Caro-Kann: il Nero prepara d5.','Il secondo pedone al centro.','Il Nero sfida il centro.','Il Cavallo difende e4.','Il Nero cattura.','Il Cavallo riprende.','Il Nero attacca il Cavallo.','Il Bianco difende e4 con la Donna.','Il Nero spinge il pedone al centro: è una mossa imprudente, perché il suo Re è ancora in e8.','Il Bianco cattura.','Scacco: il Nero cerca di recuperare il pedone.','Il Bianco para lo scacco sviluppando l\'Alfiere.','Il Nero recupera il pedone.','Arrocco lungo: il Re va in c1 e la Torre in d1, che ora punta la colonna d.','Il Nero cattura il Cavallo, sembrando vincere un pezzo.','Il colpo di scena: la Donna sacrifica sé stessa con scacco.','Il Nero deve prenderla: è l\'unica mossa.','Scacco con l\'Alfiere, appoggiato dalla Torre in d1 sulla colonna d.','Il Re nero cerca rifugio.','Scaccomatto con l\'Alfiere e la Torre: tutti i pezzi bianchi hanno collaborato e il Nero ha dato via la Donna senza nemmeno perdere un pezzo.'],
  segni:{17:'!!',21:'#'},
  html:`<p>In questa partita ci sono le mosse speciali: l'arrocco <b>lungo</b> (O-O-O alla mossa 8, il Re in c1) ha preparato il finale, perché la Torre in d1 ha attaccato la colonna d.</p>`},
 {kind:'Giocala tu',title:'Il finale di Réti',type:'play',fen:'rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9',line:['d3d8','e8d8','d2g5','d8c7','g5d8'],matto:true,libera:true,skill:'combinare i pezzi',
  html:`<p>Il Nero ha appena preso il Cavallo in e4. Gioca come Réti: sacrifica la Donna con scacco, poi dai il matto con l'Alfiere e la Torre.</p>`,
  replies:{'e8d8':'9…Rxd8 Il Re nero ha preso la Donna.','d8c7':'10…Rc7 Il Re si sposta.'},
  hints:['La Donna va in d8 con scacco: nessuno può ignorarla.','Dopo aver preso, l\'Alfiere in d2 va in g5 con scacco.','L\'Alfiere va in d8: la Torre in d1 lo protegge.'],
  ok:'Scaccomatto: Ad8#. Hai ripetuto la miniatura di Réti.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'click',fen:'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1',answer:'c1',casaVuota:true,skill:'arroccare',q:'Tocca la casa in cui finisce il Re del Bianco con l\'arrocco lungo.',ok:'Giusto: Re in c1, Torre in d1.',bad:'Nell\'arrocco lungo il Re fa due passi verso la Torre della colonna a.'},
   {type:'mc',skill:'en passant',q:'Quando è possibile prendere en passant?',opts:['In qualunque momento della partita','Solo subito dopo che un pedone avversario ha avanzato di due case accanto al tuo','Solo con i pedoni di Donna'],answer:1,ok:'Esatto: la possibilità vale una sola mossa.',bad:'Si può solo subito dopo la doppia avanzata dell\'avversario.'},
   {type:'play',fen:'8/3P3k/8/8/8/8/8/K7 w - - 0 1',line:['d7d8q'],libera:true,skill:'promuovere',q:'Promuovi il pedone in Donna.',ok:'Bene: d8=D.',bad:'Il pedone avanza di una casa fino all\'ultima traversa.'},
   {type:'mc',skill:'condizioni dell\'arrocco',q:'Quale condizione NON impedisce l\'arrocco?',opts:['Il Re è sotto scacco','La Torre si è già mossa','La Torre dell\'altro lato è attaccata'],answer:2,ok:'Giusto: conta solo il Re (e le case che attraversa) e la Torre con cui arrocchi.',bad:'Se il Re è sotto scacco, o la Torre si è mossa, non si arrocca. L\'altra Torre non c\'entra.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
