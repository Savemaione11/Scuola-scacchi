/* Unità «Attaccare le case di un colore» (livello 6) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "case-di-un-colore",
 "livello": 6,
 "titolo": "Attaccare le case di un colore",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbqk2r/pp3ppp/4pn2/2pp4/2PP4/P1P1P3/5PPP/R1BQKBNR w KQkq c6 0 7",
  "orient": "w",
  "arrows": [
   [
    "c4",
    "d5"
   ]
  ],
  "hl": [
   "d5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Attaccare le case di un colore",
   "type": "theory",
   "fen": "rn1q1rk1/p4ppp/Bp3n2/2pp4/3P4/P1P1P3/4NPPP/R1BQ1RK1 b - - 0 11",
   "orient": "b",
   "arrows": [
    [
     "b8",
     "a6"
    ]
   ],
   "hl": [
    "a6"
   ],
   "html": "<p>Quando un giocatore perde l&#39;Alfiere di un colore, le case di quel colore intorno al suo Re restano affidate ai pedoni e agli altri pezzi. Se quei pedoni avanzano o si scambiano, compaiono case che nessuno contende, e la Donna e i Cavalli avversari vi si installano. Contro un Re arroccato corto senza l&#39;Alfiere scuro, le case chiave sono f6, g7 e h6.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "rn2r1k1/p2q1ppp/1p3n2/3p4/P1pP4/2P1P3/1BQ1NPPP/R4RK1 w - - 2 16",
   "orient": "w",
   "arrows": [
    [
     "a1",
     "e1"
    ]
   ],
   "hl": [
    "e1"
   ],
   "html": "<p>Il piano ha due fasi. Prima si fissa la debolezza: si scambia l&#39;Alfiere che difende quel colore o si provocano i pedoni di copertura ad avanzare. Poi si aprono linee perché i pezzi possano arrivare, perché una casa debole che nessun pezzo occupa non vince partite.</p><div class=\"callout\">Senza l&#39;Alfiere di un colore, le case di quel colore vicino al Re restano a pedoni e pezzi: si fissa la debolezza, poi si aprono linee.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqk2r/pp3ppp/4pn2/2pp4/2PP4/P1P1P3/5PPP/R1BQKBNR w KQkq c6 0 7",
   "answer": "d5",
   "casaVuota": false,
   "skill": "Attaccare le case di un colore",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>attaccare le case di un colore</b>.</p>",
   "ok": "Esatto: cxd5.",
   "hint": "Senza l&#39;Alfiere di un colore, le case di quel colore vicino al Re restano a pedoni e pezzi: si fissa la debolezza, poi si aprono linee."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rn1q1rk1/p4ppp/Bp3n2/2pp4/3P4/P1P1P3/4NPPP/R1BQ1RK1 b - - 0 11",
   "orient": "b",
   "line": [
    "b8a6"
   ],
   "skill": "Attaccare le case di un colore",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: attaccare le case di un colore."
   ],
   "hintSq": "b8",
   "ok": "Esatto: Cxa6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "rn2r1k1/p2q1ppp/1p3n2/3p4/P1pP4/2P1P3/1BQ1NPPP/R4RK1 w - - 2 16",
   "orient": "w",
   "line": [
    "a1e1"
   ],
   "alternative": [
    "e2g3",
    "b2a3"
   ],
   "skill": "Attaccare le case di un colore",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "a1",
   "ok": "Esatto: Tae1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3r1k1/p2n3p/1p3Pp1/3p4/q1pP1P2/1nP3N1/1B3QPP/4RRK1 b - - 0 23",
   "orient": "b",
   "arrows": [
    [
     "d7",
     "f6"
    ]
   ],
   "hl": [
    "f6"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r3r1k1/p2q1ppp/np3n2/2pp4/P2P4/2PQP3/1B2NPPP/R4RK1 b - - 2 14",
   "meta": "Botvinnik – Capablanca, 1938. Una partita che mostra bene il tema «Attaccare le case di un colore»: senza l'Alfiere di un colore, le case di quel colore vicino al Re restano a pedoni e pezzi: si fissa la debolezza, poi si aprono linee.",
   "moves": [
    "c4",
    "Qc2",
    "Nb8",
    "Rae1",
    "Nc6",
    "Ng3",
    "Na5",
    "f3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «attaccare le case di un colore»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3r1k1/p2n3p/1p3Pp1/3p4/q1pP1P2/1nP3N1/1B3QPP/4RRK1 b - - 0 23",
   "orient": "b",
   "line": [
    "d7f6"
   ],
   "alternative": [
    "e8e1"
   ],
   "skill": "Attaccare le case di un colore",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d7",
   "ok": "Esatto: Cxf6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Attaccare le case di un colore",
     "q": "Quale frase descrive «Attaccare le case di un colore»?",
     "opts": [
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "Senza l'Alfiere di un colore, le case di quel colore vicino al Re restano a pedoni e pezzi: si fissa la debolezza, poi si aprono linee.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Attaccare le case di un colore»: senza l'Alfiere di un colore, le case di quel colore vicino al Re restano a pedoni e pezzi: si fissa la debolezza, poi si aprono linee."
    },
    {
     "type": "play",
     "fen": "8/p5kp/1p2Pnp1/3pQ3/2pP4/qnP3N1/6PP/6K1 w - - 0 31",
     "orient": "w",
     "line": [
      "g3h5"
     ],
     "skill": "Attaccare le case di un colore",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ch5+ è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "6k1/p3P2p/1p3Q2/3p3p/2pP4/1nP5/5KPP/2q5 b - - 2 35",
     "answer": "c2",
     "casaVuota": true,
     "skill": "Attaccare le case di un colore",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dc2+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Attaccare le case di un colore",
     "q": "A quale argomento corrisponde: «Senza l'Alfiere di un colore, le case di quel colore vicino al Re restano a pedoni e pezzi: si fissa la debolezza, poi si aprono linee.»?",
     "opts": [
      "Il blocco del pedone passato",
      "Attaccare le case di un colore",
      "Valutare una posizione"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Attaccare le case di un colore»."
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
