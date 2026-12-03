/* Unità «La scacchiera» (livello 0). */
const INIZIO='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const VUOTA='8/8/8/8/8/8/8/8 w - - 0 1';
const DOPO_E4='rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1';
const DOPO_E4E5='rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2';
export default {id:'scacchiera',livello:0,titolo:'La scacchiera',temi:['opening'],
 copertina:{fen:INIZIO,hl:['a1','h1']},
 passi:[
 {kind:'Teoria',title:'Otto per otto',type:'theory',fen:INIZIO,hl:['a1','h1'],
  html:`<p>La scacchiera ha <b>64 case</b>, otto file per otto, alternate chiare e scure. Ogni giocatore comincia con <b>16 pezzi</b>: un Re, una Donna, due Torri, due Alfieri, due Cavalli e otto pedoni.</p>
  <p>Prima di giocare, controlla sempre che la scacchiera sia orientata bene: <b>la casa d'angolo in basso a destra, davanti a te, deve essere chiara</b>. Qui sono segnate le due case d'angolo del Bianco: a sinistra è scura, a destra è chiara.</p>
  <div class="callout">Regola per ricordare: «chiara a destra». Vale per entrambi i giocatori.</div>`},
 {kind:'Teoria',title:'Colonne, traverse e coordinate',type:'theory',fen:VUOTA,hl:['e4'],
  html:`<p>Le righe verticali si chiamano <span class="term">colonne</span> e hanno le lettere da <b>a</b> a <b>h</b>, da sinistra a destra dal lato del Bianco. Le righe orizzontali si chiamano <span class="term">traverse</span> e hanno i numeri da <b>1</b> a <b>8</b>, dal basso verso l'alto.</p>
  <p>Ogni casa ha un nome fatto da lettera e numero: la casa evidenziata è <b>e4</b>, all'incrocio tra la colonna e e la traversa 4. È il linguaggio con cui si leggono e si scrivono tutte le partite.</p>
  <div class="callout">I pezzi del Bianco partono sulle traverse 1 e 2, quelli del Nero sulle traverse 7 e 8.</div>`},
 {kind:'Riconosci',title:'Trova la casa',type:'click',fen:INIZIO,answer:'d5',casaVuota:true,skill:'leggere le coordinate',
  html:`<p>Tocca la casa <b>d5</b>.</p>`,
  ok:'Esatto: colonna d, traversa 5. Si parte dalla lettera e si sale col numero.',hint:'La colonna d è la quarta da sinistra; poi sali fino alla quinta traversa.',bad:'Non è quella. Prima cerca la colonna d (la quarta da sinistra), poi conta cinque traverse dal basso.'},
 {kind:'Esercizio guidato',title:'Il primo passo',type:'play',fen:INIZIO,line:['e2e4'],libera:true,skill:'muovere un pezzo',
  html:`<p>Il Bianco muove sempre per primo. Porta il pedone di <b>e2</b> in <b>e4</b>: trascinalo, oppure toccalo e poi tocca la casa d'arrivo. I pedoni possono avanzare di due case alla prima mossa.</p>`,
  hints:['Il pedone è davanti al Re bianco.','Tocca il pedone in e2 e poi la casa e4.'],hintSq:'e2',
  ok:'Bene: hai giocato 1.e4, la mossa d\'apertura più popolare.'},
 {kind:'Esercizio guidato',title:'Il Cavallo in f3',type:'play',fen:DOPO_E4E5,line:['g1f3'],libera:true,skill:'muovere un pezzo',
  html:`<p>Il Nero ha risposto con e5. Ora sviluppa il Cavallo del Re bianco: portalo da <b>g1</b> in <b>f3</b>. Il Cavallo è l'unico pezzo che può saltare sopra gli altri.</p>`,
  hints:['Il Cavallo è il pezzo con la testa di cavallo, vicino alla Torre di destra.','Dalla casa g1 va in f3.'],hintSq:'g1',
  ok:'Perfetto: 2.Cf3. Dall\'angolo il Cavallo si è schierato verso il centro.'},
 {kind:'Attenzione',title:'Giocare con il Nero',type:'play',orient:'b',fen:DOPO_E4,line:['e7e5'],libera:true,skill:'orientarsi con il Nero',
  html:`<p>Quando giochi con il Nero la scacchiera ti appare capovolta: i tuoi pezzi sono in basso e le lettere vanno da destra a sinistra. Le case però <b>hanno sempre gli stessi nomi</b>.</p>
  <p>Il Bianco ha giocato 1.e4. Rispondi spingendo il tuo pedone di <b>e7</b> in <b>e5</b>.</p>`,
  hints:['Il tuo pedone davanti al Re nero.','Dalla casa e7 avanza di due case, fino a e5.'],hintSq:'e7',
  ok:'Bene: 1…e5. Il Nero copia il Bianco e occupa a sua volta il centro.'},
 {kind:'Partita storica',title:'Le prime mosse di una partita',type:'replay',
  meta:'Partita Italiana: una delle aperture più antiche, già studiata nel Cinquecento.',
  moves:['e4','e5','Nf3','Nc6','Bc4','Bc5'],
  comments:['Prima mossa: il pedone va in e4. Per i pedoni si scrive solo la casa d\'arrivo.','Il Nero risponde allo stesso modo. Il numero indica la mossa: ogni numero ha una mossa del Bianco e una del Nero.','Per gli altri pezzi si scrive la lettera: C è il Cavallo (Cf3 = il Cavallo va in f3).','Il Cavallo nero difende il pedone e5.','A è l\'Alfiere: Ac4 punta verso f7, il punto debole del Nero.','Il Nero porta l\'Alfiere in c5: la posizione è simmetrica. Hai letto sei mosse in notazione.'],
  html:`<p>Impariamo a leggere la notazione. D'ora in avanti le mosse si scrivono con la <b>lettera del pezzo</b> (R Re, D Donna, T Torre, A Alfiere, C Cavallo; nessuna lettera per il pedone) seguita dalla casa d'arrivo. Premi la freccia → sotto la scacchiera e leggi i commenti.</p>`},
 {kind:'Giocala tu',title:'Le sei mosse a memoria',type:'play',fen:INIZIO,line:['e2e4','e7e5','g1f3','b8c6','f1c4'],libera:true,skill:'muovere un pezzo',
  html:`<p>Rigioca le prime mosse della partita con il Bianco: <b>1.e4, 2.Cf3, 3.Ac4</b>. Il Nero risponderà da solo.</p>`,
  replies:{'e7e5':'1…e5 Il Nero occupa il centro.','b8c6':'2…Cc6 Il Nero difende il pedone.'},
  hints:['Prima mossa: pedone e2 in e4.','Seconda: Cavallo g1 in f3.','Terza: l\'Alfiere di f1 va in c4.'],
  ok:'Ben fatto: hai giocato la Partita Italiana senza errori.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'click',fen:INIZIO,answer:'h1',skill:'orientare la scacchiera',q:'Tocca la casa d\'angolo in basso a destra del Bianco.',ok:'Giusto: è h1, ed è chiara.',bad:'Non è quella: cerca l\'angolo in basso a destra.'},
   {type:'mc',skill:'leggere le coordinate',q:'Come si chiama la casa all\'incrocio tra la colonna e e la traversa 4?',opts:['4e','e4','d5'],answer:1,ok:'Esatto: prima la lettera, poi il numero.',bad:'Si scrive prima la lettera della colonna, poi il numero della traversa: e4.'},
   {type:'play',fen:INIZIO,line:['b1c3'],libera:true,skill:'muovere un pezzo',q:'Sviluppa il Cavallo di Donna bianco in c3.',ok:'Bene: Cc3.',bad:'Il Cavallo del lato di Donna è quello in b1: va in c3.'},
   {type:'mc',skill:'orientare la scacchiera',q:'Prima di giocare, di che colore deve essere la casa d\'angolo in basso a destra?',opts:['Scura','Chiara','Non importa'],answer:1,ok:'Giusto: «chiara a destra».',bad:'Ricorda: chiara a destra.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
