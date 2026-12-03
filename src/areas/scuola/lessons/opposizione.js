/* Unità «L'opposizione» (livello 2). */
export default {id:'opposizione',livello:2,titolo:"L'opposizione",temi:['pawnEndgame'],
 copertina:{fen:'8/4k3/8/4K3/4P3/8/8/8 b - - 0 1',arrows:[['e5','e7']],hl:['e6']},
 passi:[
 {kind:'Teoria',title:'Re contro Re',type:'theory',fen:'8/4k3/8/4K3/8/8/8/8 w - - 0 1',arrows:[['e5','e7']],hl:['e6'],
  html:`<p>Due Re non possono mai stare vicini. Quando stanno uno di fronte all'altro con <b>una sola casa in mezzo</b>, si dice che c'è <span class="term">opposizione</span>.</p>
  <p>Ha l'opposizione chi <b>non</b> deve muovere: l'altro Re deve cedere terreno. Qui muove il Bianco, quindi è il Nero ad avere l'opposizione.</p>
  <div class="callout">Nei finali di pedone, l'opposizione decide quasi tutto: è la tecnica più importante da conoscere.</div>`},
 {kind:'Teoria',title:'Con il pedone',type:'theory',fen:'8/4k3/8/4K3/4P3/8/8/8 b - - 0 1',arrows:[['e5','e7']],hl:['e6'],
  html:`<p>Qui il Bianco ha un pedone in e4 e il Re in e5, davanti al pedone. Il Nero ha il Re in e7. <b>Muove il Nero</b>: il Bianco ha l'opposizione e vince; il Nero deve cedere una casa e il Re bianco avanza.</p>
  <p>Se invece muovesse il Bianco, sarebbe patta. La stessa posizione, con una mossa di differenza, cambia il risultato.</p>
  <div class="callout">Un Re davanti al suo pedone, sulla quinta traversa o oltre, con l'opposizione, vince. Sulla sesta traversa si vince sempre.</div>`},
 {kind:'Riconosci',title:'Chi ha l\'opposizione?',type:'click',fen:'8/4k3/8/4K3/8/8/8/8 w - - 0 1',answer:'e7',skill:'riconoscere l\'opposizione',
  html:`<p>Muove il Bianco. Tocca il Re che <b>ha l\'opposizione</b>.</p>`,
  ok:'Esatto: il Nero non deve muovere. Il Re bianco dovrà cedere terreno.',hint:'Ha l\'opposizione il Re che non è di turno.'},
 {kind:'Esercizio guidato',title:'Vinci con l\'opposizione',type:'play',fen:'4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',line:['e6f6','e8f8','e5e6','f8e8','e6e7','e8d7','f6f7','d7d6','e7e8q'],libera:true,skill:'vincere con Re e pedone',
  html:`<p>Il Re bianco è sulla sesta traversa, davanti al pedone: posizione vinta. Spingi il pedone con il Re vicino. <b>Muove il Bianco.</b></p>`,
  replies:{'e8f8':'Il Re nero cede la casa.','f8e8':'Il Re nero torna.','e8d7':'Il Re nero attacca il pedone.','d7d6':'Il Re nero cerca la salvezza.'},
  hints:['Il Re si sposta a lato, tenendo il pedone protetto.','Spingi il pedone.','Tieni sempre il Re accanto al pedone.'],hintSq:'e6',
  ok:'Bene: e8=D. Il Re bianco ha scortato il pedone fino in fondo.'},
 {kind:'Esercizio guidato',title:'Difendi con l\'opposizione',type:'play',orient:'b',fen:'8/4k3/8/3K4/4P3/8/8/8 b - - 0 1',line:['e7d7','d5e5','d7e7','e5f5','e7f7','e4e5','f7e7','e5e6','e7e8'],libera:true,skill:'difendere con Re contro pedone',
  html:`<p>Muove il Nero. Hai un solo scopo: <b>mantenere l'opposizione</b>. Ogni volta che il Re bianco si sposta, il tuo deve rispondere sulla stessa colonna di fronte.</p>`,
  replies:{'d5e5':'Il Re bianco avanza.','e5f5':'Il Re bianco si sposta di colonna.','e4e5':'Il pedone avanza.','e5e6':'Il pedone avanza ancora.'},
  hints:['Il Re nero sta davanti al Re bianco: d7.','Poi torna in e7.','Alla fine, davanti al pedone: e8.'],hintSq:'e7',
  ok:'Bene: patta. Il Nero ha mantenuto l\'opposizione e il Bianco non può far avanzare il pedone.'},
 {kind:'Attenzione',title:'Chi muove, perde',type:'click',fen:'8/4k3/8/4K3/4P3/8/8/8 w - - 0 1',answer:'e7',skill:'riconoscere l\'opposizione',
  html:`<p>Questa è la stessa posizione di prima, ma muove il Bianco. Il Bianco non vince più: chi ha l'opposizione? Tocca il Re che la possiede.</p>`,
  ok:'Esatto: il Nero. Se muove il Bianco è patta; se muove il Nero, vince il Bianco. Per questo contano le mosse «perse» (triangolazione) che vedrai più avanti.',hint:'È il Re che non deve muovere.'},
 {kind:'Esempio commentato',title:'Dall\'opposizione alla promozione',type:'replay',start:'4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
  meta:'La sequenza standard: il Re guida il pedone fino alla promozione.',
  moves:['Kf6','Kf8','e6','Ke8','e7','Kd7','Kf7','Kd6','e8=Q'],
  note:{1:'Il Re bianco aggira il pedone e si piazza di fianco, tenendo l\'opposizione.',2:'Il Nero cede la casa e8.',3:'Il pedone avanza con il Re accanto.',4:'Il Nero torna in e8.',5:'Il pedone sale in e7.',6:'Il Re nero attacca il pedone, ma non ha tempo.',7:'Il Re bianco protegge il pedone e blocca la fuga.',8:'Il Nero cerca di sopravvivere.',9:'Promozione: il pedone diventa una Donna. Il Bianco ha vinto la partita.'},
  segni:{9:'+'},
  html:`<p>Osserva la regola d'oro: il Re bianco sta sempre <b>davanti</b> o <b>accanto</b> al pedone e non lo lascia mai solo.</p>`},
 {kind:'Giocala tu',title:'Gioca il finale',type:'play',fen:'4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',line:['e5e6','e8f8','e6d7','f8f7','e4e5','f7f8','e5e6','f8g7','e6e7','g7f7','e7e8q'],libera:true,skill:'vincere con Re e pedone',
  html:`<p>Il Bianco ha il Re in e5 davanti al suo pedone. Muove il Bianco e vince: porta il Re in sesta traversa, poi accompagna il pedone.</p>`,
  replies:{'e8f8':'Il Re nero cede.','f8f7':'Il Re nero tenta di opporsi.','f7f8':'Il Re nero cede.','f8g7':'Il Re nero attacca da lato.','g7f7':'Il Re nero è in fuga.'},
  hints:['Re in e6: sesta traversa.','Re in d7 per prendere spazio.','Spingi il pedone con il Re vicino.'],hintSq:'e5',
  ok:'Promozione: e8=D. Hai vinto con Re e pedone grazie all\'opposizione.'},
 {kind:'Verifica',title:'Verifica finale',type:'verify',items:[
   {type:'mc',skill:'riconoscere l\'opposizione',q:'Ha l\'opposizione il Re…',opts:['Che deve muovere','Che non deve muovere','Che è più vicino al bordo'],answer:1,ok:'Esatto.',bad:'Ha l\'opposizione chi non è di turno.'},
   {type:'click',fen:'8/4k3/8/4K3/8/8/8/8 w - - 0 1',answer:'e7',skill:'riconoscere l\'opposizione',q:'Tocca il Re che ha l\'opposizione.',ok:'Giusto.',bad:'Non muove: è il Re nero.'},
   {type:'play',fen:'4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',line:['e6f6','e8f8','e5e6','f8e8','e6e7','e8d7','f6f7','d7d6','e7e8q'],libera:true,skill:'vincere con Re e pedone',q:'Muove il Bianco: porta il pedone fino a promuovere.',ok:'e8=D.',bad:'Tieni il Re accanto al pedone.'},
   {type:'mc',skill:'vincere con Re e pedone',q:'Il Re davanti al pedone sulla sesta traversa, il pedone dietro di lui: che risultato c\'è?',opts:['Vittoria sicura','Patta','Dipende da chi muove'],answer:0,ok:'Esatto: con il Re sulla sesta traversa si vince sempre.',bad:'Re davanti al pedone sulla sesta traversa: la vittoria è sicura.'}
 ]},
 {kind:'Fine',title:'Lezione completata',type:'summary'}
]};
