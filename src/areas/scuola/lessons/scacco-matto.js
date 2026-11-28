/* Unità «Scacco e scaccomatto» (livello 0). */
export default {id:'scacco-matto',livello:0,titolo:'Scacco e scaccomatto',temi:['mateIn1'],
 copertina:{fen:'R5k1/5ppp/8/8/8/8/8/4K3 b - - 0 1',arrows:[['a8','g8']],hl:['g8']},
 passi:[
 {kind:'Teoria',title:'Lo scacco',type:'theory',fen:'4r2k/8/8/8/8/8/5PPP/4K3 w - - 0 1',arrows:[['e8','e1']],hl:['e1'],
  html:`<p>Il Re è sotto <span class="term">scacco</span> quando un pezzo avversario potrebbe catturarlo alla mossa successiva. Qui la Torre nera in e8 minaccia il Re bianco in e1.</p>
  <p>Chi è sotto scacco <b>deve</b> parare subito, in uno di tre modi:</p>
  <ul><li><b>spostare il Re</b> su una casa non attaccata;</li><li><b>catturare</b> il pezzo che dà scacco;</li><li><b>interporre</b> un pezzo tra il Re e chi attacca (non vale contro Cavallo e pedone).</li></ul>
  <div class="callout">Il Re non si cattura mai: la partita finisce prima. Non puoi nemmeno fare una mossa che lasci il tuo Re sotto scacco.</div>`},
 {kind:'Teoria',title:'Scaccomatto e patta',type:'theory',fen:'R5k1/5ppp/8/8/8/8/8/4K3 b - - 0 1',arrows:[['a8','g8']],hl:['g8'],
  html:`<p>Se non c'è nessuna parata, è <span class="term">scaccomatto</span> e la partita è finita: chi lo dà vince. Qui il Re nero non può muoversi (i suoi pedoni lo chiudono), nessuno può catturare la Torre né interporsi.</p>
  <p>Se invece chi deve muovere <b>non è sotto scacco</b> ma non ha nessuna mossa legale, è <span class="term">stallo</span>: la partita è <b>patta</b>, cioè pari. Si pareggia anche per accordo, per ripetizione tripla della posizione, per la regola delle 50 mosse senza catture né mosse di pedone, o per materiale insufficiente.</p>
  <div class="callout">Lo stallo è la rete di salvataggio di chi sta perdendo, e la trappola di chi sta vincendo.</div>`},
 {kind:'Riconosci',title:'Chi dà scacco?',type:'click',fen:'4k3/8/8/8/1b6/8/8/R3K3 w - - 0 1',answer:'b4',skill:'riconoscere uno scacco',
  html:`<p>Il Re bianco è sotto scacco. Tocca il pezzo nero che lo attacca.</p>`,
  ok:'Esatto: l\'Alfiere in b4 attacca il Re in e1 lungo la diagonale.',hint:'Cerca una linea libera che arrivi fino al Re bianco in e1.',arrowsAfter:[['b4','e1']]},
 {kind:'Esercizio guidato',title:'Pari lo scacco',type:'play',fen:'4k3/8/8/8/1b6/P7/8/4K3 w - - 0 1',line:['a3b4'],libera:true,skill:'parare lo scacco',
  html:`<p>Il tuo Re è sotto scacco dall'Alfiere. Pareggia il conto togliendo l'attaccante: <b>catturalo</b> con il pedone.</p>`,
  hints:['Quale tuo pezzo può prendere l\'Alfiere?','Il pedone a3 cattura in diagonale: va in b4.'],hintSq:'a3',
  ok:'Bene: axb4. Hai parato lo scacco catturando il pezzo che lo dava.'},
 {kind:'Esercizio guidato',title:'Il tuo primo matto',type:'play',fen:'6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1',line:['a1a8'],matto:true,skill:'dare scaccomatto',
  html:`<p>Il Re nero è chiuso dai suoi stessi pedoni. <b>Muove il Bianco e dà matto in una mossa.</b></p>`,
  hints:['Serve uno scacco a cui il Nero non possa rispondere.','La Torre può raggiungere l\'ultima traversa.'],hintSq:'a1',
  ok:'Matto! Ta8#. Con i pedoni davanti al Re questo schema si chiama «matto del corridoio».'},
 {kind:'Attenzione',title:'Attento allo stallo',type:'play',fen:'7k/8/5K2/8/8/8/8/6Q1 w - - 0 1',line:['g1g7'],matto:true,skill:'evitare lo stallo',
  errori:{g1g6:'Stallo! Il Nero non è sotto scacco ma non ha nessuna mossa: la partita è patta. Con tanto vantaggio, un errore di fretta costa un mezzo punto.'},
  html:`<p>Hai Donna e Re contro il solo Re. Vincere è facile, a patto di <b>non togliere tutte le mosse</b> al Nero senza dare scacco. Trova il matto in una mossa.</p>`,
  hints:['Cerca uno scacco con la Donna.','Guarda la casa g7: protetta dal Re in f6.'],hintSq:'g1',
  ok:'Matto: Dg7#. Se avessi giocato Dg6 sarebbe stato stallo e patta.'},
 {kind:'Partita lampo',title:'Il matto del barbiere',type:'replay',
  meta:'Uno dei matti più rapidi: quattro mosse. Molto comune tra i principianti.',
  moves:['e4','e5','Bc4','Nc6','Qh5','Nf6','Qxf7#'],
  comments:['Il Bianco occupa il centro.','Il Nero risponde allo stesso modo.','L\'Alfiere punta il debole pedone f7, difeso soltanto dal Re.','Il Nero sviluppa un Cavallo ma ignora la minaccia.','La Donna attacca subito il pedone e5 e prepara l\'attacco su f7.','Il Nero attacca la Donna, ma non vede il pericolo.','Donna e Alfiere cooperano: il pedone f7 cade e il Re, attaccato dalla Donna protetta dall\'Alfiere, non ha scampo. Scaccomatto.'],
  html:`<p>La partita finisce con un matto in quattro mosse. Contano due cose: <b>f7 è la casa più debole</b> del Nero all'inizio, e la Donna sola raramente basta, mentre con un alleato diventa decisiva.</p>`},
 {kind:'Giocala tu',title:'Dai il matto del barbiere',type:'play',fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',line:['e2e4','e7e5','f1c4','b8c6','d1h5','g8f6','h5f7'],matto:true,libera:true,skill:'dare scaccomatto',
  html:`<p>Gioca col Bianco: <b>1.e4, 2.Ac4, 3.Dh5</b> e poi, se il Nero ti lascia fare, <b>4.Dxf7#</b>.</p>`,
  replies:{'e7e5':'1…e5','b8c6':'2…Cc6','g8f6':'3…Cf6?? Il Nero non ha visto la minaccia.'},
  hints:['Pedone di Re in e4.','L\'Alfiere di f1 va in c4.','La Donna va in h5.','La Donna cattura in f7: è scaccomatto.'],
  ok:'Scaccomatto in quattro mosse. Contro un avversario attento non funziona: dopo 3…g6 la Donna è attaccata. Portarla fuori troppo presto è rischioso.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'click',fen:'4k3/8/8/8/1b6/8/8/R3K3 w - - 0 1',answer:'e1',skill:'riconoscere uno scacco',q:'Tocca il Re che è sotto scacco.',ok:'Giusto: il Re bianco in e1.',bad:'Cerca il Re attaccato dall\'Alfiere.'},
   {type:'mc',skill:'parare lo scacco',q:'Quale di questi NON è un modo per parare uno scacco?',opts:['Spostare il Re','Catturare chi dà scacco','Ignorare lo scacco e muovere un altro pezzo'],answer:2,ok:'Esatto: non si può mai lasciare il Re sotto scacco.',bad:'Il Re deve essere sempre messo al sicuro: ignorare lo scacco non è una mossa legale.'},
   {type:'play',fen:'6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1',line:['d1d8'],matto:true,skill:'dare scaccomatto',q:'Muove il Bianco e dà matto in una mossa.',ok:'Td8#: matto del corridoio.',bad:'Il Re nero è chiuso dai suoi pedoni: serve la Torre sull\'ultima traversa.'},
   {type:'mc',skill:'evitare lo stallo',q:'Il Re non è sotto scacco ma chi muove non ha mosse legali. Che cos\'è?',opts:['Scaccomatto','Stallo, la partita è patta','Una vittoria per chi muove'],answer:1,ok:'Giusto: stallo, e la partita è patta.',bad:'Se il Re non è sotto scacco non è matto: è stallo.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
