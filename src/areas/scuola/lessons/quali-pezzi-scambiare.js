/* Unità «Quali pezzi scambiare» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "quali-pezzi-scambiare",
 "livello": 5,
 "titolo": "Quali pezzi scambiare",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq b6 0 7",
  "orient": "w",
  "arrows": [
   [
    "a4",
    "b3"
   ]
  ],
  "hl": [
   "b3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Quali pezzi scambiare",
   "type": "theory",
   "fen": "r2q1rk1/2p1bppp/p2p1n2/1p6/2nPP1b1/4BN2/PPB2PPP/RN1QR1K1 w - - 5 13",
   "orient": "w",
   "arrows": [
    [
     "e3",
     "c1"
    ]
   ],
   "hl": [
    "c1"
   ],
   "html": "<p>Prima di scambiare si confronta la funzione dei pezzi, non solo il valore. Un pezzo passivo può essere un difensore indispensabile, e uno molto attivo può non avere bersagli. La domanda utile è che cosa resterà dopo lo scambio: quali pezzi, quali case, quali pedoni, e chi potrà sfruttarli.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2qr1k1/4bppp/p2p1n2/1ppP4/4P1b1/1P3N2/PBQN1PPP/R3R1K1 w - - 1 19",
   "orient": "w",
   "arrows": [
    [
     "c2",
     "d3"
    ]
   ],
   "hl": [
    "d3"
   ],
   "html": "<p>In generale conviene scambiare i pezzi attivi dell&#39;avversario e i suoi difensori, e tenere i propri pezzi che hanno futuro. Ma nessun pezzo è sacro: un ottimo posto o la coppia degli Alfieri si cedono se in cambio si ottiene qualcosa di meglio, come un passato o l&#39;iniziativa.</p><div class=\"callout\">Prima di scambiare si confronta la funzione dei pezzi, non solo il valore.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq b6 0 7",
   "answer": "b3",
   "casaVuota": true,
   "skill": "Quali pezzi scambiare",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>quali pezzi scambiare</b>.</p>",
   "ok": "Esatto: Ab3.",
   "hint": "Prima di scambiare si confronta la funzione dei pezzi, non solo il valore."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2q1rk1/2p1bppp/p2p1n2/1p6/2nPP1b1/4BN2/PPB2PPP/RN1QR1K1 w - - 5 13",
   "orient": "w",
   "line": [
    "e3c1"
   ],
   "alternative": [
    "h2h3",
    "b1d2"
   ],
   "skill": "Quali pezzi scambiare",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: quali pezzi scambiare."
   ],
   "hintSq": "e3",
   "ok": "Esatto: Ac1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2qr1k1/4bppp/p2p1n2/1ppP4/4P1b1/1P3N2/PBQN1PPP/R3R1K1 w - - 1 19",
   "orient": "w",
   "line": [
    "c2d3"
   ],
   "alternative": [
    "a2a4",
    "h2h3"
   ],
   "skill": "Quali pezzi scambiare",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c2",
   "ok": "Esatto: Dd3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3r1k1/3n1pp1/p2p1q1p/1p1P3b/P1p1P3/1P1Q3P/3N1PP1/R3RNK1 w - - 0 25",
   "orient": "w",
   "arrows": [
    [
     "b3",
     "c4"
    ]
   ],
   "hl": [
    "c4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2q1rk1/4bppp/p2p1n2/1ppP4/1n2P1b1/1P3N2/PBBN1PPP/R2QR1K1 b - - 2 17",
   "meta": "Capablanca – Bogoljubov, 1922. Una partita che mostra bene il tema «Quali pezzi scambiare»: prima di scambiare si confronta la funzione dei pezzi, non solo il valore.",
   "moves": [
    "Nxc2",
    "Qxc2",
    "Re8",
    "Qd3",
    "h6",
    "Nf1",
    "Nd7",
    "h3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «quali pezzi scambiare»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3r1k1/3n1pp1/p2p1q1p/1p1P3b/P1p1P3/1P1Q3P/3N1PP1/R3RNK1 w - - 0 25",
   "orient": "w",
   "line": [
    "b3c4"
   ],
   "skill": "Quali pezzi scambiare",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b3",
   "ok": "Esatto: bxc4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Quali pezzi scambiare",
     "q": "Quale frase descrive «Quali pezzi scambiare»?",
     "opts": [
      "Prima di scambiare si confronta la funzione dei pezzi, non solo il valore.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Quali pezzi scambiare»: prima di scambiare si confronta la funzione dei pezzi, non solo il valore."
    },
    {
     "type": "play",
     "fen": "1r4k1/6pb/p2p1p1p/2nP1P2/p1PNP1P1/2R3NP/6K1/8 b - - 2 38",
     "orient": "b",
     "line": [
      "g8f7"
     ],
     "alternative": [
      "b8b3"
     ],
     "skill": "Quali pezzi scambiare",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Rf7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "6b1/4k1p1/p2P1p1p/2N2P2/4P1P1/p2R3P/1r2N3/1n2K3 b - - 0 47",
     "answer": "d8",
     "casaVuota": true,
     "skill": "Quali pezzi scambiare",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Rd8.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Quali pezzi scambiare",
     "q": "A quale argomento corrisponde: «Prima di scambiare si confronta la funzione dei pezzi, non solo il valore.»?",
     "opts": [
      "Quali pezzi scambiare",
      "Valutare una posizione",
      "Il blocco del pedone passato"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Quali pezzi scambiare»."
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
