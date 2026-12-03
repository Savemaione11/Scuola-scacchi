/* Unità «Attaccare la base della catena» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "attacco-base-catena",
 "livello": 5,
 "titolo": "Attaccare la base della catena",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbq1rk1/ppp2ppp/3p1n2/4p3/1bPP4/2NBP3/PP2NPPP/R1BQK2R w KQ - 0 7",
  "orient": "w",
  "arrows": [
   [
    "e1",
    "g1"
   ]
  ],
  "hl": [
   "g1"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Attaccare la base della catena",
   "type": "theory",
   "fen": "rnbq1rk1/ppp2ppp/3p1n2/3Pp3/2P5/P1bBP3/1P2NPPP/R1BQ1RK1 w - - 0 10",
   "orient": "w",
   "arrows": [
    [
     "e2",
     "c3"
    ]
   ],
   "hl": [
    "c3"
   ],
   "html": "<p>Una catena di pedoni è una diagonale in cui i pedoni si proteggono a vicenda, come d5 ed e4 per il Bianco o d6 ed e5 per il Nero. Il pedone più arretrato, la base, protegge gli altri e nessuno protegge lui. Da qui la regola di Nimzowitsch: attaccare la catena alla base, perché se cade o si scambia il resto perde il sostegno.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1bqn1k1/2p2rpp/1n1p1p2/P2Pp3/4P3/P1NBB3/3Q1PPP/R4RK1 b - - 0 17",
   "orient": "b",
   "arrows": [
    [
     "a8",
     "a5"
    ]
   ],
   "hl": [
    "a5"
   ],
   "html": "<p>In pratica l&#39;attacco non è sempre sulla base esatta, ma su uno dei pedoni che reggono la catena. Con una catena nera d6-e5 contro d5, il Bianco attacca d6 con c4-c5; contro una catena con f6 attacca quel pedone con g4-g5. La rottura costringe l&#39;avversario a catturare o a lasciar catturare, e apre una colonna o una casa ai pezzi.</p><div class=\"callout\">Se cade la base di una catena, il resto perde il sostegno: ma si può anche colpire un pedone che la regge.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbq1rk1/ppp2ppp/3p1n2/4p3/1bPP4/2NBP3/PP2NPPP/R1BQK2R w KQ - 0 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Attaccare la base della catena",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>attaccare la base della catena</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Se cade la base di una catena, il resto perde il sostegno: ma si può anche colpire un pedone che la regge."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rnbq1rk1/ppp2ppp/3p1n2/3Pp3/2P5/P1bBP3/1P2NPPP/R1BQ1RK1 w - - 0 10",
   "orient": "w",
   "line": [
    "e2c3"
   ],
   "skill": "Attaccare la base della catena",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: attaccare la base della catena."
   ],
   "hintSq": "e2",
   "ok": "Esatto: Cxc3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1bqn1k1/2p2rpp/1n1p1p2/P2Pp3/4P3/P1NBB3/3Q1PPP/R4RK1 b - - 0 17",
   "orient": "b",
   "line": [
    "a8a5"
   ],
   "skill": "Attaccare la base della catena",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "a8",
   "ok": "Esatto: Txa5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r1q1n1k1/5r1p/3p1pp1/1BpPp3/n3P3/P3B3/2Q2PPP/RR4K1 b - - 1 23",
   "orient": "b",
   "arrows": [
    [
     "f7",
     "a7"
    ]
   ],
   "hl": [
    "a7"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bqn1k1/2pn1rpp/1p1p1p2/p1PPp3/1P2P3/P1NBB3/3Q1PPP/R4RK1 w - - 0 16",
   "meta": "Botvinnik – Kholmov, 1947. Una partita che mostra bene il tema «Attaccare la base della catena»: se cade la base di una catena, il resto perde il sostegno: ma si può anche colpire un pedone che la regge.",
   "moves": [
    "cxb6",
    "Nxb6",
    "bxa5",
    "Rxa5",
    "Nb5",
    "Ra8",
    "Qc2",
    "Na4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «attaccare la base della catena»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r1q1n1k1/5r1p/3p1pp1/1BpPp3/n3P3/P3B3/2Q2PPP/RR4K1 b - - 1 23",
   "orient": "b",
   "line": [
    "f7a7"
   ],
   "alternative": [
    "f6f5"
   ],
   "skill": "Attaccare la base della catena",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f7",
   "ok": "Esatto: Tfa7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Attaccare la base della catena",
     "q": "Quale frase descrive «Attaccare la base della catena»?",
     "opts": [
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo.",
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.",
      "Se cade la base di una catena, il resto perde il sostegno: ma si può anche colpire un pedone che la regge."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Attaccare la base della catena»: se cade la base di una catena, il resto perde il sostegno: ma si può anche colpire un pedone che la regge."
    },
    {
     "type": "play",
     "fen": "r1q1n1k1/r6p/2Bp2p1/2pPpp2/n3P3/P3B3/2Q2PPP/RR4K1 w - - 0 25",
     "orient": "w",
     "line": [
      "f2f3"
     ],
     "alternative": [
      "c6a8"
     ],
     "skill": "Attaccare la base della catena",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: f3 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "r1q1n1k1/r6p/2Bp4/2pPp3/n3Ppp1/PR3P2/2Q2BPP/R5K1 w - - 0 28",
     "answer": "g4",
     "casaVuota": false,
     "skill": "Attaccare la base della catena",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: fxg4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Attaccare la base della catena",
     "q": "A quale argomento corrisponde: «Se cade la base di una catena, il resto perde il sostegno: ma si può anche colpire un pedone che la regge.»?",
     "opts": [
      "Il pedone passato protetto",
      "Il cuneo di pedone",
      "Attaccare la base della catena"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Attaccare la base della catena»."
    }
   ]
  },
  {
   "kind": "Fine",
   "title": "Lezione completata",
   "type": "summary"
  }
 ]
};
