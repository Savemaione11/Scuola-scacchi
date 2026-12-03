/* Unità «Il vantaggio di spazio» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "vantaggio-di-spazio",
 "livello": 5,
 "titolo": "Il vantaggio di spazio",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/pp2bppp/2n1pn2/2pp4/4P3/3P1NP1/PPP1QPBP/RNB1K2R w KQkq - 1 7",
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
   "title": "Il vantaggio di spazio",
   "type": "theory",
   "fen": "r1bqrnk1/4bpp1/p1n4p/1pp1p3/3pP3/3P1NP1/PPPBQPBP/R2N2RK w - - 2 16",
   "orient": "w",
   "arrows": [
    [
     "f3",
     "e1"
    ]
   ],
   "hl": [
    "e1"
   ],
   "html": "<p>Il vantaggio di spazio vale ciò che permette ai pezzi: più case dove sistemarli, strade più facili da un&#39;ala all&#39;altra e meno spazio per i pezzi avversari. Non basta contare i pedoni avanzati: si guarda quali case restano disponibili e quali rotture possono cambiare la struttura.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2r1rk2/1b2npp1/p2q1b1p/1p2pP1Q/3pP1NP/3P2P1/PP2B2N/5RRK b - - 4 29",
   "orient": "b",
   "arrows": [
    [
     "e7",
     "g8"
    ]
   ],
   "hl": [
    "g8"
   ],
   "html": "<p>Chi ha meno spazio cerca scambi o una rottura che liberi la posizione. Chi ha più spazio tiene i pezzi che mantengono la restrizione e si prepara ad aprire una linea utilizzabile dalle proprie Torri. Lo spazio è un vantaggio che va convertito in qualcosa di concreto: una colonna aperta, un&#39;invasione, un passato.</p><div class=\"callout\">Lo spazio vale ciò che permette ai pezzi: più case, strade da un&#39;ala all&#39;altra, meno spazio per l&#39;avversario.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pp2bppp/2n1pn2/2pp4/4P3/3P1NP1/PPP1QPBP/RNB1K2R w KQkq - 1 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Il vantaggio di spazio",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il vantaggio di spazio</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Lo spazio vale ciò che permette ai pezzi: più case, strade da un&#39;ala all&#39;altra, meno spazio per l&#39;avversario."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqrnk1/4bpp1/p1n4p/1pp1p3/3pP3/3P1NP1/PPPBQPBP/R2N2RK w - - 2 16",
   "orient": "w",
   "line": [
    "f3e1"
   ],
   "skill": "Il vantaggio di spazio",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il vantaggio di spazio."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Ce1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2r1rk2/1b2npp1/p2q1b1p/1p2pP1Q/3pP1NP/3P2P1/PP2B2N/5RRK b - - 4 29",
   "orient": "b",
   "line": [
    "e7g8"
   ],
   "skill": "Il vantaggio di spazio",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e7",
   "ok": "Esatto: Cg8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2rbbkn1/2r3p1/3q1p1p/1p2pP2/p2pP1PP/3P1N1N/PP5Q/3B1RRK b - - 3 38",
   "orient": "b",
   "arrows": [
    [
     "e8",
     "f7"
    ]
   ],
   "hl": [
    "f7"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2r1rk2/1b3pp1/p1nq1b1p/1p2pP1Q/3pP1NP/3P1NP1/PP2B3/R5RK w - - 1 28",
   "meta": "Chigorin – Tarrasch, 1893. Una partita che mostra bene il tema «Il vantaggio di spazio»: lo spazio vale ciò che permette ai pezzi: più case, strade da un'ala all'altra, meno spazio per l'avversario.",
   "moves": [
    "Nfh2",
    "Ne7",
    "Raf1",
    "Ng8",
    "Bd1",
    "Rc7",
    "Bb3",
    "Rec8"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il vantaggio di spazio»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2rbbkn1/2r3p1/3q1p1p/1p2pP2/p2pP1PP/3P1N1N/PP5Q/3B1RRK b - - 3 38",
   "orient": "b",
   "line": [
    "e8f7"
   ],
   "skill": "Il vantaggio di spazio",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e8",
   "ok": "Esatto: Af7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il vantaggio di spazio",
     "q": "Quale frase descrive «Il vantaggio di spazio»?",
     "opts": [
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "Lo spazio vale ciò che permette ai pezzi: più case, strade da un'ala all'altra, meno spazio per l'avversario."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Il vantaggio di spazio»: lo spazio vale ciò che permette ai pezzi: più case, strade da un'ala all'altra, meno spazio per l'avversario."
    },
    {
     "type": "play",
     "fen": "2rb1kn1/6p1/q4p2/4pPp1/pP1pP2P/3P1NQ1/1r3N2/5RRK w - - 0 46",
     "orient": "w",
     "line": [
      "h4g5"
     ],
     "alternative": [
      "b4b5"
     ],
     "skill": "Il vantaggio di spazio",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: hxg5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "5kn1/8/5p2/4pP2/1P1pP3/2r5/p5K1/Q7 b - - 3 59",
     "answer": "c2",
     "casaVuota": true,
     "skill": "Il vantaggio di spazio",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Tc2+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il vantaggio di spazio",
     "q": "A quale argomento corrisponde: «Lo spazio vale ciò che permette ai pezzi: più case, strade da un'ala all'altra, meno spazio per l'avversario.»?",
     "opts": [
      "Valutare una posizione",
      "Il blocco del pedone passato",
      "Il vantaggio di spazio"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il vantaggio di spazio»."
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
