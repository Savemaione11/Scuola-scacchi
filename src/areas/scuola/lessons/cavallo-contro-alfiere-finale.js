/* Unità «Finali Cavallo contro Alfiere» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "cavallo-contro-alfiere-finale",
 "livello": 5,
 "titolo": "Finali Cavallo contro Alfiere",
 "temi": [
  "endgame"
 ],
 "copertina": {
  "fen": "5k2/r1p2pp1/4N2p/5b2/8/P4N1P/1P3PP1/2R3K1 b - - 0 32",
  "orient": "b",
  "arrows": [
   [
    "f5",
    "e6"
   ]
  ],
  "hl": [
   "e6"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Finali Cavallo contro Alfiere",
   "type": "theory",
   "fen": "8/r1pbkpp1/7p/8/1P1N1P2/P6P/5KP1/2R5 w - - 3 37",
   "orient": "w",
   "arrows": [
    [
     "c1",
     "c3"
    ]
   ],
   "hl": [
    "c3"
   ],
   "html": "<p>Il Cavallo supera l&#39;Alfiere quando ha case forti dove installarsi, bersagli vicini e pedoni avversari fissi su case del colore dell&#39;Alfiere. L&#39;Alfiere invece preferisce le posizioni aperte, i pedoni su entrambe le ali e i passati da sostenere o fermare da lontano. Nessuna di queste regole decide da sola: si guarda anche quali pezzi pesanti restano, quanti pedoni ci sono e dove stanno i Re.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "8/2pbkpp1/7p/8/rP1N1P2/P2RK2P/6P1/8 w - - 9 40",
   "orient": "w",
   "arrows": [
    [
     "d3",
     "c3"
    ]
   ],
   "hl": [
    "c3"
   ],
   "html": "<p>Chi ha il Cavallo cerca case che nessun pedone avversario attacca, fissa i pedoni nemici sul colore dell&#39;Alfiere e scambia le Torri quando il finale di pezzi leggeri gli conviene. Il Re è spesso decisivo: entra dalle case che l&#39;Alfiere non controlla e passa da un&#39;ala all&#39;altra.</p><div class=\"callout\">Il Cavallo prevale con case forti, bersagli vicini e pedoni nemici fissi sul colore dell&#39;Alfiere; l&#39;Alfiere preferisce posizioni aperte.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "5k2/r1p2pp1/4N2p/5b2/8/P4N1P/1P3PP1/2R3K1 b - - 0 32",
   "answer": "e6",
   "casaVuota": false,
   "skill": "Finali Cavallo contro Alfiere",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>finali Cavallo contro Alfiere</b>.</p>",
   "ok": "Esatto: Axe6.",
   "hint": "Il Cavallo prevale con case forti, bersagli vicini e pedoni nemici fissi sul colore dell&#39;Alfiere; l&#39;Alfiere preferisce posizioni aperte."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "8/r1pbkpp1/7p/8/1P1N1P2/P6P/5KP1/2R5 w - - 3 37",
   "orient": "w",
   "line": [
    "c1c3"
   ],
   "alternative": [
    "c1e1",
    "c1a1"
   ],
   "skill": "Finali Cavallo contro Alfiere",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: finali Cavallo contro Alfiere."
   ],
   "hintSq": "c1",
   "ok": "Esatto: Tc3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "8/2pbkpp1/7p/8/rP1N1P2/P2RK2P/6P1/8 w - - 9 40",
   "orient": "w",
   "line": [
    "d3c3"
   ],
   "alternative": [
    "g2g4",
    "e3e4"
   ],
   "skill": "Finali Cavallo contro Alfiere",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d3",
   "ok": "Esatto: Tc3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "8/2pb1p2/r2k2pp/8/1P1K1P2/P1N1R2P/6P1/8 b - - 7 47",
   "orient": "b",
   "arrows": [
    [
     "f7",
     "f5"
    ]
   ],
   "hl": [
    "f5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "8/r1pb1pp1/3k3p/8/1P1N1P2/P2R3P/5KP1/8 b - - 6 38",
   "meta": "Capablanca – Ragozin, 1936. Una partita che mostra bene il tema «Finali Cavallo contro Alfiere»: il Cavallo prevale con case forti, bersagli vicini e pedoni nemici fissi sul colore dell'Alfiere; l'Alfiere preferisce posizioni aperte.",
   "moves": [
    "Ke7",
    "Ke3",
    "Ra4",
    "Rc3",
    "Kd6",
    "Rd3",
    "Ke7",
    "Rc3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «finali Cavallo contro Alfiere»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "8/2pb1p2/r2k2pp/8/1P1K1P2/P1N1R2P/6P1/8 b - - 7 47",
   "orient": "b",
   "line": [
    "f7f5"
   ],
   "alternative": [
    "a6a8"
   ],
   "skill": "Finali Cavallo contro Alfiere",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f7",
   "ok": "Esatto: f5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Finali Cavallo contro Alfiere",
     "q": "Quale frase descrive «Finali Cavallo contro Alfiere»?",
     "opts": [
      "Nel finale il Re diventa un pezzo d'attacco: si porta al centro e poi dove c'è lavoro da fare.",
      "Il Cavallo prevale con case forti, bersagli vicini e pedoni nemici fissi sul colore dell'Alfiere; l'Alfiere preferisce posizioni aperte.",
      "Opposizione a distanza, triangolazione, case chiave e la regola dello zugzwang nei finali di soli pedoni."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Finali Cavallo contro Alfiere»: il Cavallo prevale con case forti, bersagli vicini e pedoni nemici fissi sul colore dell'Alfiere; l'Alfiere preferisce posizioni aperte."
    },
    {
     "type": "play",
     "fen": "r5b1/8/2k3pp/1N3p2/1K3P2/P2R3P/6P1/8 b - - 1 53",
     "orient": "b",
     "line": [
      "g6g5"
     ],
     "skill": "Finali Cavallo contro Alfiere",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: g5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "2r3b1/1k6/6R1/8/1K1N1p2/P6P/6P1/8 w - - 6 61",
     "answer": "b5",
     "casaVuota": true,
     "skill": "Finali Cavallo contro Alfiere",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cb5.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Finali Cavallo contro Alfiere",
     "q": "A quale argomento corrisponde: «Il Cavallo prevale con case forti, bersagli vicini e pedoni nemici fissi sul colore dell'Alfiere; l'Alfiere preferisce posizioni aperte.»?",
     "opts": [
      "Finali di pedoni avanzati",
      "Finali Cavallo contro Alfiere",
      "Finali di Torre pratici"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Finali Cavallo contro Alfiere»."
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
