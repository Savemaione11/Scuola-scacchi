/* Unità «L'inchiodatura»: dati della lezione (passi). Il motore è in ../lesson.js. */
const RUY='r1bqkbnr/ppp2ppp/2np4/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4';
const QGD='rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4';
const LEGAL_START='rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5';
const PASSI=[
 {kind:'Teoria',title:'Che cos\'è un\'inchiodatura',type:'theory',fen:RUY,arrows:[['b5','e8']],hl:['c6'],
  html:`<p>Un pezzo è <span class="term">inchiodato</span> quando non può muoversi senza esporre un pezzo più importante che sta dietro di lui, sulla stessa linea.</p>
  <p>Qui l'Alfiere in b5 inchioda il Cavallo c6 al Re e8. Se il Cavallo si spostasse, il Re resterebbe sotto scacco: la mossa è <b>illegale</b>. Si parla di <span class="term">inchiodatura assoluta</span>.</p>
  <div class="callout">Possono inchiodare solo i pezzi che agiscono a distanza: Alfiere, Torre e Donna.</div>`},
 {kind:'Teoria',title:'Assoluta o relativa',type:'theory',fen:QGD,arrows:[['g5','d8']],hl:['f6'],
  html:`<p>Nella Difesa Ortodossa del Gambetto di Donna, l'Alfiere g5 inchioda il Cavallo f6 alla <b>Donna</b> d8.</p>
  <p>Il Cavallo <b>può</b> muoversi, ma il Nero perderebbe la Donna. È un'<span class="term">inchiodatura relativa</span>: conviene rispettarla, a meno che rompendola non si ottenga qualcosa di meglio.</p>
  <div class="callout">Ricorda la differenza: dietro c'è il Re, la mossa è vietata. Dietro c'è un altro pezzo, è solo una cattiva idea… di solito.</div>`},
 {kind:'Riconosci',title:'Trova il pezzo inchiodato',skill:'riconoscere un pezzo inchiodato',type:'click',fen:'3r2k1/pp4pp/8/3q4/2B5/1P6/5PPP/6K1 b - - 1 1',answer:'d5',
  html:`<p>Tocca il pezzo nero che è inchiodato.</p>`,
  ok:'Esatto. La Donna d5 è inchiodata al Re g8 dall\'Alfiere c4. Può muoversi solo lungo la diagonale dell\'inchiodatura: anche prendendo in c4 la perde per un Alfiere.',
  hint:'Guarda le linee che partono dai pezzi bianchi a lunga gittata e arrivano fino al Re nero.',arrowsAfter:[['c4','g8']]},
 {kind:'Esercizio guidato',title:'Attacca il pezzo inchiodato',skill:'attaccare il pezzo inchiodato',type:'play',fen:'4k2r/pp3ppp/2n5/1B6/3P4/8/PPP2PPP/6K1 w k - 0 1',line:['d4d5'],
  html:`<p>Il Cavallo c6 è inchiodato al Re. Un pezzo inchiodato è un bersaglio ideale: non può scappare. <b>Muove il Bianco e vince materiale.</b></p>`,
  hints:['Quale pezzo bianco costa poco e può attaccare il Cavallo?','Spingi il pedone d: dopo d5 il Cavallo è attaccato e non può muoversi.'],hintSq:'d4',
  ok:'Perfetto: 1.d5! Il Cavallo non può muoversi e il Bianco lo vince al turno successivo. Regola pratica: attacca il pezzo inchiodato con il pezzo meno prezioso.'},
 {kind:'Esercizio guidato',title:'Crea tu l\'inchiodatura',skill:'creare un\'inchiodatura',type:'play',fen:'5rk1/pp4pp/8/3q4/8/1P6/5PPP/R4BK1 w - - 0 1',line:['f1c4'],
  html:`<p>Questa volta l'inchiodatura non c'è ancora: devi crearla. <b>Muove il Bianco e vince la Donna.</b></p>`,
  hints:['La Donna nera e il Re g8 stanno sulla stessa diagonale.','L\'Alfiere va in c4, protetto dal pedone b3.'],hintSq:'f1',
  ok:'Esatto: 1.Ac4! inchioda la Donna al Re. Il pedone b3 protegge l\'Alfiere, quindi su 1…Dxc4 2.bxc4 il Bianco guadagna la Donna per un Alfiere.'},
 {kind:'Attenzione',title:'La trappola dell\'elefante',skill:'rompere un\'inchiodatura relativa',type:'play',orient:'b',fen:'r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6',
  line:['f6d5','g5d8','f8b4','d1d2','b4d2','e1d2','e8d8'],
  html:`<p>1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Ag5 Cbd7 5.cxd5 exd5 6.Cxd5?? Il Bianco ha preso un pedone convinto che il Cf6 fosse inchiodato alla Donna.</p>
  <p>Ma l'inchiodatura è solo <b>relativa</b>. Giochi con il Nero: punisci l'errore.</p>`,
  replies:{'g5d8':'7.Axd8 Il Bianco prende la Donna. Ora c\'è un colpo intermedio.','d1d2':'8.Dd2 Unica mossa per parare lo scacco.','e1d2':'9.Rxd2 Ora riprendi l\'Alfiere.'},
  hints:['Rompi l\'inchiodatura: prendi in d5 anche se perdi la Donna.','Dopo la presa in d8, cerca uno scacco con l\'Alfiere f8.','Prendi la Donna in d2 con scacco.','Riprendi in d8 con il Re.'],
  ok:'Bravo. Dopo 6…Cxd5! 7.Axd8 Ab4+ 8.Dd2 Axd2+ 9.Rxd2 Rxd8 il Nero ha un pezzo in più. Prima di sfruttare un\'inchiodatura relativa, controlla che l\'avversario non possa romperla con vantaggio.'},
 {kind:'Partita storica',title:'Il matto di Légal',type:'replay',
  meta:'Attribuita a Kermur de Légal, Parigi, circa 1750. Il Café de la Régence era il centro degli scacchi europei.',
  moves:['e4','e5','Nf3','d6','Bc4','Bg4','Nc3','g6','Nxe5','Bxd1','Bxf7+','Ke7','Nd5#'],
  comments:['La partita inizia con la mossa di pedone più popolare.','Il Nero risponde in modo simmetrico.','Il Cavallo sviluppa e attacca e5.','La Difesa Philidor: solida ma passiva.','L\'Alfiere punta su f7, il punto debole del Nero.','L\'Alfiere inchioda il Cf3 alla Donna d1. Inchiodatura relativa!','Il Bianco sviluppa con calma.','Mossa lenta: il Nero non vede il pericolo.','Il colpo! Il Cavallo «inchiodato» si muove lo stesso e lascia la Donna in presa.','Il Nero accetta l\'offerta. Era meglio 5…dxe5 6.Dxg4, perdendo solo un pedone.','Scacco: il Re è costretto ad avanzare.','Unica mossa.','Scacco matto con tre pezzi leggeri. La Donna era un\'esca.'],
  html:`<p>Il tema della partita: un'inchiodatura relativa non ferma un pezzo se rompendola si ottiene di più.</p>`},
 {kind:'Giocala tu',title:'Ripeti la combinazione',type:'play',fen:LEGAL_START,line:['f3e5','g4d1','c4f7','e8e7','c3d5'],
  html:`<p>Ora tocca a te giocare il Bianco nella posizione della partita, dopo 4…g6. Ripeti la combinazione fino al matto.</p>`,
  replies:{'g4d1':'5…Axd1 Il Nero ha preso la Donna.','e8e7':'6…Re7 Il Re è in fuga.'},
  hints:['Ignora l\'inchiodatura: il Cavallo f3 prende in e5.','Scacco con l\'Alfiere su f7.','Il Cavallo c3 dà il matto in d5.'],
  ok:'Scacco matto! Hai giocato la combinazione di Légal.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'click',fen:LEGAL_START,answer:'f3',q:'Tocca il pezzo bianco inchiodato.',ok:'Giusto: il Cf3 è inchiodato alla Donna dall\'Alfiere g4.',bad:'Non è quello. Cerca un pezzo bianco tra un Alfiere nero e la Donna.'},
   {type:'play',fen:'4k3/pp3ppp/3p4/4n3/8/8/PPP2PPP/4R1K1 w - - 0 1',line:['f2f4'],q:'Muove il Bianco e vince materiale.',ok:'1.f4! Il Cavallo, inchiodato dalla Torre al Re, non può scappare.',bad:'C\'è di meglio. Il Ce5 è inchiodato: chi può attaccarlo?'},
   {type:'mc',q:'Un pezzo inchiodato al Re può muoversi?',opts:['No, mai','Sì, ma solo lungo la linea dell\'inchiodatura','Sì, liberamente'],answer:1,ok:'Esatto: per esempio una Torre inchiodata su una colonna può muoversi lungo quella colonna, anche catturando il pezzo che la inchioda.',bad:'Non proprio. Pensa alla Donna d5 dell\'esercizio: poteva andare in c4 o e6.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
];

export default {id:'inchiodatura',livello:2,titolo:"L'inchiodatura",temi:['pin'],
 copertina:{fen:'3r2k1/pp4pp/8/3q4/2B5/1P6/5PPP/6K1 b - - 1 1',arrows:[['c4','g8']],hl:['d5']},
 passi:PASSI};
