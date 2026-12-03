/* Unità «Provocare debolezze» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "provocare-debolezze",
 "livello": 5,
 "titolo": "Provocare debolezze",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bq1rk1/pp1p1ppp/4pn2/2n5/1bP5/2N1PN2/PPQB1PPP/R3KB1R b KQ - 1 8",
  "orient": "b",
  "arrows": [
   [
    "b7",
    "b6"
   ]
  ],
  "hl": [
   "b6"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Provocare debolezze",
   "type": "theory",
   "fen": "r2q1rk1/pb3ppp/1p1p1n2/2n1p3/2P5/PPB1PN2/2Q1BPPP/R3K2R w KQ - 0 13",
   "orient": "w",
   "arrows": [
    [
     "e1",
     "g1"
    ]
   ],
   "hl": [
    "g1"
   ],
   "html": "<p>Provocare una debolezza significa porre una minaccia che l&#39;avversario può parare solo avanzando un pedone, scambiando un pezzo o abbandonando una casa. La concessione non si prende con la forza: la si induce. Un pedone che avanza non torna indietro, e la casa che lascia può restare per sempre in mano all&#39;avversario.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2r3k1/pbrn1pp1/1p1pq2p/PP2p3/2P1n3/4P2P/1Q1NBPP1/R2RB1K1 b - - 2 23",
   "orient": "b",
   "arrows": [
    [
     "e4",
     "c5"
    ]
   ],
   "hl": [
    "c5"
   ],
   "html": "<p>La provocazione funziona quando la difesa più comoda crea un bersaglio. Prima di ogni minaccia ci si chiede che cosa dovrà fare l&#39;avversario per fermarla e che cosa resterà debole dopo. Poi serve pazienza: prima si fissa il bersaglio e si coordinano i pezzi, e solo dopo si attacca.</p><div class=\"callout\">Una minaccia che l&#39;avversario può parare solo avanzando un pedone o cedendo una casa: la concessione è indotta, non forzata.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r1bq1rk1/pp1p1ppp/4pn2/2n5/1bP5/2N1PN2/PPQB1PPP/R3KB1R b KQ - 1 8",
   "answer": "b6",
   "casaVuota": true,
   "skill": "Provocare debolezze",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>provocare debolezze</b>.</p>",
   "ok": "Esatto: b6.",
   "hint": "Una minaccia che l&#39;avversario può parare solo avanzando un pedone o cedendo una casa: la concessione è indotta, non forzata."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2q1rk1/pb3ppp/1p1p1n2/2n1p3/2P5/PPB1PN2/2Q1BPPP/R3K2R w KQ - 0 13",
   "orient": "w",
   "line": [
    "e1g1"
   ],
   "alternative": [
    "a1d1",
    "c3b2"
   ],
   "skill": "Provocare debolezze",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: provocare debolezze."
   ],
   "hintSq": "e1",
   "ok": "Esatto: O-O è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2r3k1/pbrn1pp1/1p1pq2p/PP2p3/2P1n3/4P2P/1Q1NBPP1/R2RB1K1 b - - 2 23",
   "orient": "b",
   "line": [
    "e4c5"
   ],
   "alternative": [
    "e4g5"
   ],
   "skill": "Provocare debolezze",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e4",
   "ok": "Esatto: Cec5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2r3k1/2rn1pp1/1p1p2qp/1P6/2P1b3/4P1BP/1Q2B1PK/R2R4 b - - 3 29",
   "orient": "b",
   "arrows": [
    [
     "d6",
     "d5"
    ]
   ],
   "hl": [
    "d5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2r3k1/pbr2pp1/1p1pqn1p/PP2p3/2P1n3/4PN2/1Q2BPPP/R2RB1K1 w - - 2 22",
   "meta": "Hertneck – Karpov, 1994. Una partita che mostra bene il tema «Provocare debolezze»: una minaccia che l'avversario può parare solo avanzando un pedone o cedendo una casa: la concessione è indotta, non forzata.",
   "moves": [
    "h3",
    "Nd7",
    "Nd2",
    "Nec5",
    "axb6",
    "axb6",
    "f3",
    "e4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «provocare debolezze»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2r3k1/2rn1pp1/1p1p2qp/1P6/2P1b3/4P1BP/1Q2B1PK/R2R4 b - - 3 29",
   "orient": "b",
   "line": [
    "d6d5"
   ],
   "alternative": [
    "d7e5"
   ],
   "skill": "Provocare debolezze",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d6",
   "ok": "Esatto: d5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Provocare debolezze",
     "q": "Quale frase descrive «Provocare debolezze»?",
     "opts": [
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile.",
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "Una minaccia che l'avversario può parare solo avanzando un pedone o cedendo una casa: la concessione è indotta, non forzata."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Provocare debolezze»: una minaccia che l'avversario può parare solo avanzando un pedone o cedendo una casa: la concessione è indotta, non forzata."
    },
    {
     "type": "play",
     "fen": "8/6pk/1p3pq1/1Pr4p/3Qb3/2n1P1BP/5RPK/5B2 b - - 3 38",
     "orient": "b",
     "line": [
      "c3d5"
     ],
     "alternative": [
      "g6e8",
      "f6f5"
     ],
     "skill": "Provocare debolezze",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Cd5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "8/6pk/1p4q1/4Qp2/4b2p/4P1PP/5R1K/2r2B2 w - - 2 46",
     "answer": "f4",
     "casaVuota": true,
     "skill": "Provocare debolezze",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Df4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Provocare debolezze",
     "q": "A quale argomento corrisponde: «Una minaccia che l'avversario può parare solo avanzando un pedone o cedendo una casa: la concessione è indotta, non forzata.»?",
     "opts": [
      "Colonne aperte",
      "Il pedone isolato",
      "Provocare debolezze"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Provocare debolezze»."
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
