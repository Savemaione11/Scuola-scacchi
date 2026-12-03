/* Unità «Contrattacco centrale contro l'attacco d'ala» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "contrattacco-centrale",
 "livello": 5,
 "titolo": "Contrattacco centrale contro l'attacco d'ala",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bq1rk1/pp2ppbp/2np1np1/2p5/4PP2/2NP1NP1/PPP3BP/R1BQ1RK1 b - - 4 8",
  "orient": "b",
  "arrows": [
   [
    "a8",
    "b8"
   ]
  ],
  "hl": [
   "b8"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Contrattacco centrale contro l'attacco d'ala",
   "type": "theory",
   "fen": "1rbq1rk1/4ppbp/2np1np1/2p5/1p2PP2/2NPBNPP/1PP3B1/R2Q1RK1 w - - 0 13",
   "orient": "w",
   "arrows": [
    [
     "c3",
     "e2"
    ]
   ],
   "hl": [
    "e2"
   ],
   "html": "<p>Contro un attacco su un&#39;ala la risposta classica è il contrattacco al centro. Se l&#39;attaccante ha ancora il Re al centro, o i suoi pezzi sono andati sull&#39;ala, una rottura centrale apre linee dove è meno preparato. Un attacco d&#39;ala ha bisogno di tempo e di un centro stabile: se il centro si apre, i pezzi attaccanti sono lontani e il Re è esposto.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "5rk1/nb2ppbp/q2p1np1/2p5/1p2PPP1/1P1PBN1P/r1P1NQB1/2R2RK1 w - - 5 19",
   "orient": "w",
   "arrows": [
    [
     "f4",
     "f5"
    ]
   ],
   "hl": [
    "f5"
   ],
   "html": "<p>La regola ha condizioni. La rottura deve arrivare in tempo ed essere sostenuta dai pezzi, e l&#39;attaccante può neutralizzarla mettendo il Re al sicuro prima che le linee si aprano. Chi invece contrattacca sull&#39;ala opposta, invece che al centro, arriva di solito troppo tardi: un attacco al Re pesa più della conquista di un pedone dall&#39;altra parte.</p><div class=\"callout\">Contro un attacco su un&#39;ala la risposta classica è una rottura al centro, prima che il Re avversario si metta al sicuro.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r1bq1rk1/pp2ppbp/2np1np1/2p5/4PP2/2NP1NP1/PPP3BP/R1BQ1RK1 b - - 4 8",
   "answer": "b8",
   "casaVuota": true,
   "skill": "Contrattacco centrale contro l'attacco d'ala",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>contrattacco centrale contro l&#39;attacco d&#39;ala</b>.</p>",
   "ok": "Esatto: Tb8.",
   "hint": "Contro un attacco su un&#39;ala la risposta classica è una rottura al centro, prima che il Re avversario si metta al sicuro."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "1rbq1rk1/4ppbp/2np1np1/2p5/1p2PP2/2NPBNPP/1PP3B1/R2Q1RK1 w - - 0 13",
   "orient": "w",
   "line": [
    "c3e2"
   ],
   "alternative": [
    "c3a4"
   ],
   "skill": "Contrattacco centrale contro l'attacco d'ala",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: contrattacco centrale contro l&#39;attacco d&#39;ala."
   ],
   "hintSq": "c3",
   "ok": "Esatto: Ce2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "5rk1/nb2ppbp/q2p1np1/2p5/1p2PPP1/1P1PBN1P/r1P1NQB1/2R2RK1 w - - 5 19",
   "orient": "w",
   "line": [
    "f4f5"
   ],
   "alternative": [
    "e2g3",
    "f3h2"
   ],
   "skill": "Contrattacco centrale contro l'attacco d'ala",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f4",
   "ok": "Esatto: f5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "5rk1/1b2ppb1/q2p1np1/2p3N1/1p2P1P1/nP1PB2P/r1P1NQB1/2R2RK1 w - - 2 22",
   "orient": "w",
   "arrows": [
    [
     "f2",
     "h4"
    ]
   ],
   "hl": [
    "h4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "q4rk1/1b2ppbp/2np1np1/2p5/1p2PPP1/1P1PBN1P/r1P1N1B1/2R1QRK1 b - - 2 17",
   "meta": "Spassky – Geller, 1968. Una partita che mostra bene il tema «Contrattacco centrale contro l'attacco d'ala»: contro un attacco su un'ala la risposta classica è una rottura al centro, prima che il Re avversario si metta al sicuro.",
   "moves": [
    "Qa6",
    "Qf2",
    "Na7",
    "f5",
    "Nb5",
    "fxg6",
    "hxg6",
    "Ng5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «contrattacco centrale contro l'attacco d'ala»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "5rk1/1b2ppb1/q2p1np1/2p3N1/1p2P1P1/nP1PB2P/r1P1NQB1/2R2RK1 w - - 2 22",
   "orient": "w",
   "line": [
    "f2h4"
   ],
   "skill": "Contrattacco centrale contro l'attacco d'ala",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f2",
   "ok": "Esatto: Dh4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Contrattacco centrale contro l'attacco d'ala",
     "q": "Quale frase descrive «Contrattacco centrale contro l'attacco d'ala»?",
     "opts": [
      "Contro un attacco su un'ala la risposta classica è una rottura al centro, prima che il Re avversario si metta al sicuro.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Contrattacco centrale contro l'attacco d'ala»: contro un attacco su un'ala la risposta classica è una rottura al centro, prima che il Re avversario si metta al sicuro."
    },
    {
     "type": "play",
     "fen": "2r2k2/1b3pbQ/q2p1pp1/2p3N1/1p2P1P1/nP1PB2P/r1P1N1B1/2R3K1 w - - 2 25",
     "orient": "w",
     "line": [
      "g5f7"
     ],
     "skill": "Contrattacco centrale contro l'attacco d'ala",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Cxf7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "2r5/1b3kbQ/q2p1ppB/2p5/1p2P1P1/nP1P3P/6B1/2N3K1 w - - 0 28",
     "answer": "g7",
     "casaVuota": false,
     "skill": "Contrattacco centrale contro l'attacco d'ala",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dxg7+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Contrattacco centrale contro l'attacco d'ala",
     "q": "A quale argomento corrisponde: «Contro un attacco su un'ala la risposta classica è una rottura al centro, prima che il Re avversario si metta al sicuro.»?",
     "opts": [
      "Contrattacco centrale contro l'attacco d'ala",
      "Valutare una posizione",
      "Il blocco del pedone passato"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Contrattacco centrale contro l'attacco d'ala»."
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
