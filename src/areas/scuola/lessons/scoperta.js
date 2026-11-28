/* Unità «Scacco di scoperta» (livello 2). */
const EVER='1r2k1r1/pbppnp1p/1bn2P2/7q/Q7/B1PB1N2/P4PPP/3RR1K1 b - - 2 19';
const EVER2='1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20';
export default {id:'scoperta',livello:2,titolo:'Scacco di scoperta',temi:['discoveredAttack'],
 copertina:{fen:'4k3/8/8/8/8/8/4B3/4R1K1 w - - 0 1',arrows:[['e1','e8']],hl:['e2']},
 passi:[
 {kind:'Teoria',title:'Scoprire una linea',type:'theory',fen:'4k3/8/8/8/8/8/4B3/4R1K1 w - - 0 1',arrows:[['e1','e8']],hl:['e2'],
  html:`<p>Un <span class="term">attacco di scoperta</span> è una mossa che libera la linea di un altro pezzo: il pezzo che si muove «scopre» l'attacco di quello dietro di lui.</p>
  <p>Qui l'Alfiere in e2 nasconde la Torre in e1, che guarda il Re nero. Qualunque mossa dell'Alfiere dà <b>scacco di scoperta</b>. Il pezzo che si muove può fare un'altra minaccia nello stesso momento: il Nero deve parare lo scacco e non può difendersi dall'altra.</p>
  <div class="callout">È la mossa più potente della tattica: due minacce con una sola mossa.</div>`},
 {kind:'Teoria',title:'Il doppio scacco',type:'theory',fen:'1r4r1/pbpknp1p/1b3P2/8/8/B1PB1q2/P4PPP/3R2K1 w - - 0 22',arrows:[['d3','f5'],['d1','d7']],hl:['d7','d3'],
  html:`<p>Quando il pezzo che si muove dà <b>scacco</b> anch'esso, si ha un <span class="term">doppio scacco</span>: non si può parare né catturando né interponendo, perché le minacce sono due. L'unica risposta è muovere il Re.</p>
  <p>Qui l'Alfiere in d3 va in f5: dà scacco al Re in d7 e scopre la Torre in d1. È la mossa decisiva della partita «Sempreverde» di Anderssen.</p>`},
 {kind:'Riconosci',title:'Chi nasconde l\'attacco?',type:'click',orient:'b',fen:'3r4/ppk3p1/3bpp1p/8/8/5P1P/PPP2BP1/3R2K1 b - - 2 21',answer:'d6',skill:'riconoscere un attacco di scoperta',
  html:`<p>Muove il Nero. La Torre in d8 e la Torre bianca in d1 si guardano lungo la colonna. Tocca il pezzo nero che le separa.</p>`,
  ok:'Esatto: l\'Alfiere in d6. Se si muove con scacco, la Torre d8 prende la Torre d1.',hint:'Cerca il pezzo nero sulla colonna d.',arrowsAfter:[['d8','d1']]},
 {kind:'Esercizio guidato',title:'Scacco con l\'Alfiere, scoperta della Torre',type:'play',orient:'b',fen:'3r4/ppk3p1/3bpp1p/8/8/5P1P/PPP2BP1/3R2K1 b - - 2 21',line:['d6h2','g1h2','d8d1'],libera:true,skill:'sfruttare uno scacco di scoperta',
  html:`<p>L'Alfiere in d6 può muoversi dando scacco al Re bianco. Poi la Torre cattura. <b>Vinci una Torre.</b></p>`,
  replies:{'g1h2':'Il Re ha preso l\'Alfiere: ora la colonna d è libera.'},
  hints:['L\'Alfiere deve dare scacco: lungo la diagonale verso il Re.','Alfiere in h2 con scacco: il Re deve prenderlo e la Torre prende in d1.'],hintSq:'d6',
  ok:'Bene: Ah2+ Rxh2 e poi Txd1. Ha sacrificato l\'Alfiere per scoprire la Torre.'},
 {kind:'Esercizio guidato',title:'Il Cavallo che scopre',type:'play',orient:'b',fen:'3r4/pp2kpp1/3n2p1/8/5P2/1P4P1/P2R1KBP/8 b - - 4 33',line:['d6e4','g2e4','d8d2'],libera:true,skill:'sfruttare uno scacco di scoperta',
  html:`<p>Muove il Nero. Il Cavallo in d6 nasconde la tua Torre. <b>Muovilo con scacco e vinci la Torre.</b></p>`,
  replies:{'g2e4':'L\'Alfiere ha preso il Cavallo: ora la colonna d è libera.'},
  hints:['Cavallo in e4 con scacco.','Dopo la presa, la Torre prende in d2 con scacco.'],hintSq:'d6',
  ok:'Bene: Ce4+ Axe4 Txd2+.'},
 {kind:'Attenzione',title:'La Torre scopre la Donna',type:'play',orient:'b',fen:'3q4/pp2r2k/2n2Q1p/3p1P2/P1pP4/2P5/2PB3P/R6K b - - 0 30',line:['e7e1','d2e1','d8f6'],libera:true,skill:'sfruttare uno scacco di scoperta',
  html:`<p>La Donna bianca in f6 attacca il tuo Re. Sembra che tu debba difenderti, ma hai una Torre che, muovendosi con scacco, scopre la tua Donna sulla diagonale. <b>Muove il Nero.</b></p>`,
  replies:{'d2e1':'L\'Alfiere ha preso la Torre: ora la diagonale della tua Donna è libera.'},
  hints:['La Torre dà scacco al Re bianco: sulla prima traversa.','Torre in e1 con scacco: il Bianco prende, ma la tua Donna cattura la Donna.'],hintSq:'e7',
  ok:'Bene: Te1+ Axe1 Dxf6. Chi muove con scacco impone la risposta, anche se perde un pezzo, e la Donna scoperta prende la Donna avversaria.'},
 {kind:'Partita storica',title:'La Sempreverde: il finale',type:'replay',start:EVER,
  meta:'Adolf Anderssen contro Jean Dufresne, Berlino 1852. Il finale parte dalla posizione dopo 19.Td1.',
  moves:['Qxf3','Rxe7+','Nxe7','Qxd7+','Kxd7','Bf5+','Ke8','Bd7+','Kf8','Bxe7#'],
  note:{1:'Il Nero prende il Cavallo con la Donna: ha un grande vantaggio di materiale, ma il suo Re è ancora in e8.',2:'La Torre prende in e7 con scacco: il Nero deve riprendere.',3:'Il Cavallo prende la Torre.',4:'Sacrificio di Donna!! con scacco: il Re deve prendere.',5:'Il Re nero è costretto a prendere la Donna.',6:'Doppio scacco: l\'Alfiere dà scacco e scopre la Torre d1. Il Re deve muoversi.',7:'Il Re scappa in e8.',8:'Il Bianco dà scacco con l\'Alfiere: il Re deve andare in f8.',9:'Il Re va in f8.',10:'Scaccomatto con l\'Alfiere in e7: il Nero ha ancora quasi tutti i suoi pezzi, ma non c\'è più rimedio.'},
  segni:{4:'!!',6:'+',10:'#'},
  html:`<p>Il Bianco ha dato via Donna, due Torri e un pezzo. Eppure vince, grazie a uno <b>scacco doppio</b> e a due scacchi in sequenza che lasciano il Re senza scampo.</p>`},
 {kind:'Giocala tu',title:'Dai il matto col doppio scacco',type:'play',fen:EVER2,line:['e1e7','c6e7','a4d7','e8d7','d3f5','d7e8','f5d7','e8f8','a3e7'],matto:true,libera:true,skill:'sfruttare uno scacco di scoperta',
  html:`<p>Siamo alla mossa 20, dopo 19…Dxf3. Gioca come Anderssen: sacrifica e dai il matto in cinque mosse.</p>`,
  replies:{'c6e7':'20…Cxe7','e8d7':'21…Rxd7','d7e8':'22…Re8','e8f8':'23…Rf8'},
  hints:['Torre in e7 con scacco.','Donna in d7 con scacco: sacrificio.','Alfiere in f5: doppio scacco.','Alfiere in d7 con scacco.','Alfiere di a3 in e7: matto.'],
  ok:'Be7#. Hai ripetuto una delle combinazioni più belle della storia.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'riconoscere un attacco di scoperta',q:'In un attacco di scoperta, che cosa fa il pezzo che si muove?',opts:['Libera la linea di un altro pezzo','Cattura sempre un pezzo','Dà sempre scacco matto'],answer:0,ok:'Esatto: scopre l\'attacco del pezzo dietro.',bad:'Libera la linea di un altro pezzo, che attacca al posto suo.'},
   {type:'click',orient:'b',fen:'3r4/ppk3p1/3bpp1p/8/8/5P1P/PPP2BP1/3R2K1 b - - 2 21',answer:'d6',skill:'riconoscere un attacco di scoperta',q:'Tocca il pezzo che nasconde l\'attacco.',ok:'Giusto: l\'Alfiere.',bad:'Cerca il pezzo nero sulla colonna d.'},
   {type:'play',orient:'b',fen:'3r4/pp2kpp1/3n2p1/8/5P2/1P4P1/P2R1KBP/8 b - - 4 33',line:['d6e4','g2e4','d8d2'],libera:true,skill:'sfruttare uno scacco di scoperta',q:'Muove il Nero: vinci una Torre.',ok:'Ce4+ e poi Txd2+.',bad:'Muovi il Cavallo con scacco per scoprire la Torre.'},
   {type:'mc',skill:'sfruttare uno scacco di scoperta',q:'Un doppio scacco si può parare…',opts:['Catturando il pezzo che dà scacco','Interponendo un pezzo','Solo muovendo il Re'],answer:2,ok:'Esatto: due attacchi insieme, solo il Re può muovere.',bad:'Nel doppio scacco solo il Re può rispondere.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
