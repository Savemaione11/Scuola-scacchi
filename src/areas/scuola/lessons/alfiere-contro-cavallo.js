/* Unità «L'Alfiere superiore al Cavallo» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "alfiere-contro-cavallo",
 "livello": 5,
 "titolo": "L'Alfiere superiore al Cavallo",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbq1rk1/p1ppb1pp/1p2pn2/5pB1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 7",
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
   "title": "L'Alfiere superiore al Cavallo",
   "type": "theory",
   "fen": "rn3rk1/p1ppq1pp/1p2p3/5p2/P1PP4/2PBPb2/4QPPP/R4RK1 w - - 0 13",
   "orient": "w",
   "arrows": [
    [
     "e2",
     "f3"
    ]
   ],
   "hl": [
    "f3"
   ],
   "html": "<p>L&#39;Alfiere è superiore al Cavallo quando la posizione è aperta e ci sono pedoni su entrambe le ali. Un pezzo a lungo raggio attraversa la scacchiera in una mossa; il Cavallo ne impiega tre o quattro per passare da un&#39;ala all&#39;altra. Se il gioco si sviluppa su due settori insieme, l&#39;Alfiere arriva sempre per primo.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "4r1k1/p1pq2pp/1p1ppr2/n7/P1PPQP2/2PB4/6PP/R3R1K1 b - - 0 20",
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
   "html": "<p>Chi ha l&#39;Alfiere cerca tre cose: aprire il centro per dargli diagonali; fissare i pedoni avversari sulle case del suo colore, dove diventano bersagli; creare minacce su entrambe le ali, così il Cavallo deve scegliere cosa difendere. Quando il vantaggio ha già cambiato la struttura, conviene spesso scambiarlo per il Cavallo e passare a un finale più semplice.</p><div class=\"callout\">In posizioni aperte con pedoni su entrambe le ali l&#39;Alfiere attraversa la scacchiera in una mossa, il Cavallo ne impiega tre o quattro.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbq1rk1/p1ppb1pp/1p2pn2/5pB1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 7",
   "answer": "d3",
   "casaVuota": true,
   "skill": "L'Alfiere superiore al Cavallo",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>l&#39;alfiere superiore al cavallo</b>.</p>",
   "ok": "Esatto: Ad3.",
   "hint": "In posizioni aperte con pedoni su entrambe le ali l&#39;Alfiere attraversa la scacchiera in una mossa, il Cavallo ne impiega tre o quattro."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rn3rk1/p1ppq1pp/1p2p3/5p2/P1PP4/2PBPb2/4QPPP/R4RK1 w - - 0 13",
   "orient": "w",
   "line": [
    "e2f3"
   ],
   "skill": "L'Alfiere superiore al Cavallo",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: l&#39;alfiere superiore al cavallo."
   ],
   "hintSq": "e2",
   "ok": "Esatto: Dxf3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "4r1k1/p1pq2pp/1p1ppr2/n7/P1PPQP2/2PB4/6PP/R3R1K1 b - - 0 20",
   "orient": "b",
   "line": [
    "g7g6"
   ],
   "skill": "L'Alfiere superiore al Cavallo",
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
   "fen": "4Rk2/p1p2r1p/1p4p1/n2p4/P2P1P1P/2PB2P1/6K1/R7 b - - 0 26",
   "orient": "b",
   "arrows": [
    [
     "f8",
     "e8"
    ]
   ],
   "hl": [
    "e8"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "4r1k1/p1pq2pp/1p1ppr2/n4p2/P1PP1P2/2PBPQ2/6PP/R3R1K1 w - - 2 19",
   "meta": "Capablanca – Tartakower, 1924. Una partita che mostra bene il tema «L'Alfiere superiore al Cavallo»: in posizioni aperte con pedoni su entrambe le ali l'Alfiere attraversa la scacchiera in una mossa, il Cavallo ne impiega tre o quattro.",
   "moves": [
    "e4",
    "fxe4",
    "Qxe4",
    "g6",
    "g3",
    "Kf8",
    "Kg2",
    "Rf7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «l'Alfiere superiore al Cavallo»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "4Rk2/p1p2r1p/1p4p1/n2p4/P2P1P1P/2PB2P1/6K1/R7 b - - 0 26",
   "orient": "b",
   "line": [
    "f8e8"
   ],
   "skill": "L'Alfiere superiore al Cavallo",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f8",
   "ok": "Esatto: Rxe8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "L'Alfiere superiore al Cavallo",
     "q": "Quale frase descrive «L'Alfiere superiore al Cavallo»?",
     "opts": [
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile.",
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "In posizioni aperte con pedoni su entrambe le ali l'Alfiere attraversa la scacchiera in una mossa, il Cavallo ne impiega tre o quattro."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «L'Alfiere superiore al Cavallo»: in posizioni aperte con pedoni su entrambe le ali l'Alfiere attraversa la scacchiera in una mossa, il Cavallo ne impiega tre o quattro."
    },
    {
     "type": "play",
     "fen": "5k2/p1p4R/1pr3p1/3p2P1/P1nP1P2/2PB4/6K1/8 b - - 0 32",
     "orient": "b",
     "line": [
      "c4e3"
     ],
     "skill": "L'Alfiere superiore al Cavallo",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ce3+ è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "6k1/p1p4R/1p3KP1/3p1p2/P2Pr3/8/8/8 w - - 4 40",
     "answer": "g7",
     "casaVuota": true,
     "skill": "L'Alfiere superiore al Cavallo",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Tg7+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "L'Alfiere superiore al Cavallo",
     "q": "A quale argomento corrisponde: «In posizioni aperte con pedoni su entrambe le ali l'Alfiere attraversa la scacchiera in una mossa, il Cavallo ne impiega tre o quattro.»?",
     "opts": [
      "Colonne aperte",
      "Il pedone isolato",
      "L'Alfiere superiore al Cavallo"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «L'Alfiere superiore al Cavallo»."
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
