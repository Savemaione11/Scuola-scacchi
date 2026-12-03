/* Unità «Il piccolo centro» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "centro-ridotto",
 "livello": 5,
 "titolo": "Il piccolo centro",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/ppp1bppp/4pn2/8/3PNB2/P7/1PP2PPP/R2QKB1R w KQkq - 1 10",
  "orient": "w",
  "arrows": [
   [
    "f1",
    "d3"
   ]
  ],
  "hl": [
   "d3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il piccolo centro",
   "type": "theory",
   "fen": "r1b2rk1/ppp2ppp/4pb2/3q4/3P1B2/P1PB4/1P3PPP/R2QK2R w KQ - 1 13",
   "orient": "w",
   "arrows": [
    [
     "d1",
     "e2"
    ]
   ],
   "hl": [
    "e2"
   ],
   "html": "<p>Si parla di piccolo centro quando, dopo gli scambi, un giocatore ha un solo pedone centrale avanzato, d4 o e4, e l&#39;altro ha un pedone più arretrato, e6 o d6. Il pedone avanzato dà più spazio e soprattutto una casa protetta nel campo avversario, e5 o d5, dove i suoi pezzi si installano senza essere cacciati.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r3r1k1/pp1b1ppp/2p1pb2/q7/3P1B2/P1PB4/1PQ2PPP/3RR1K1 b - - 7 17",
   "orient": "b",
   "arrows": [
    [
     "g7",
     "g6"
    ]
   ],
   "hl": [
    "g6"
   ],
   "html": "<p>Chi ha meno spazio ha una posizione solida ma passiva e deve liberarsi con una rottura, di solito ...c5 o ...e5 contro d4, ...d5 o ...f5 contro e4. Se ci riesce in tempo pareggia. Chi ha spazio deve impedirlo e sfruttare le colonne centrali per manovrare: una Torre in colonna e può salire in e3 o e5 e da lì passare sull&#39;ala di Re.</p><div class=\"callout\">Un solo pedone centrale avanzato (d4 o e4) contro uno arretrato: più spazio, ma anche meno libertà per chi lo affronta di liberarsi.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/ppp1bppp/4pn2/8/3PNB2/P7/1PP2PPP/R2QKB1R w KQkq - 1 10",
   "answer": "d3",
   "casaVuota": true,
   "skill": "Il piccolo centro",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il piccolo centro</b>.</p>",
   "ok": "Esatto: Ad3.",
   "hint": "Un solo pedone centrale avanzato (d4 o e4) contro uno arretrato: più spazio, ma anche meno libertà per chi lo affronta di liberarsi."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b2rk1/ppp2ppp/4pb2/3q4/3P1B2/P1PB4/1P3PPP/R2QK2R w KQ - 1 13",
   "orient": "w",
   "line": [
    "d1e2"
   ],
   "alternative": [
    "d1c2",
    "e1g1"
   ],
   "skill": "Il piccolo centro",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il piccolo centro."
   ],
   "hintSq": "d1",
   "ok": "Esatto: De2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r3r1k1/pp1b1ppp/2p1pb2/q7/3P1B2/P1PB4/1PQ2PPP/3RR1K1 b - - 7 17",
   "orient": "b",
   "line": [
    "g7g6"
   ],
   "skill": "Il piccolo centro",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "g7",
   "ok": "Esatto: g6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3r3/pp1b1pkp/2p1p1p1/6qP/3P4/P1PB4/1PQ2PP1/3RR1K1 w - - 0 22",
   "orient": "w",
   "arrows": [
    [
     "e1",
     "e5"
    ]
   ],
   "hl": [
    "e5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r3r1k1/pp1b1ppp/2p1pb2/3q4/3P1B2/P1PB4/1P2QPPP/3R1RK1 w - - 4 16",
   "meta": "Lasker – Capablanca, 1935. Una partita che mostra bene il tema «Il piccolo centro»: un solo pedone centrale avanzato (d4 o e4) contro uno arretrato: più spazio, ma anche meno libertà per chi lo affronta di liberarsi.",
   "moves": [
    "Rfe1",
    "Qa5",
    "Qc2",
    "g6",
    "Be5",
    "Bg7",
    "h4",
    "Qd8"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il piccolo centro»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3r3/pp1b1pkp/2p1p1p1/6qP/3P4/P1PB4/1PQ2PP1/3RR1K1 w - - 0 22",
   "orient": "w",
   "line": [
    "e1e5"
   ],
   "skill": "Il piccolo centro",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e1",
   "ok": "Esatto: Te5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il piccolo centro",
     "q": "Quale frase descrive «Il piccolo centro»?",
     "opts": [
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "Un solo pedone centrale avanzato (d4 o e4) contro uno arretrato: più spazio, ma anche meno libertà per chi lo affronta di liberarsi.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Il piccolo centro»: un solo pedone centrale avanzato (d4 o e4) contro uno arretrato: più spazio, ma anche meno libertà per chi lo affronta di liberarsi."
    },
    {
     "type": "play",
     "fen": "2br1k2/pp2qpr1/2p1p1BQ/4R3/3P4/P1P4R/1P3PP1/6K1 b - - 0 29",
     "orient": "b",
     "line": [
      "e7f6"
     ],
     "skill": "Il piccolo centro",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Df6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "2b3r1/pp2kp2/2p1p1rQ/6R1/3P4/P1P2P2/1P3P2/5K2 w - - 0 34",
     "answer": "g6",
     "casaVuota": false,
     "skill": "Il piccolo centro",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Txg6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il piccolo centro",
     "q": "A quale argomento corrisponde: «Un solo pedone centrale avanzato (d4 o e4) contro uno arretrato: più spazio, ma anche meno libertà per chi lo affronta di liberarsi.»?",
     "opts": [
      "Il blocco del pedone passato",
      "Il piccolo centro",
      "Valutare una posizione"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il piccolo centro»."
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
