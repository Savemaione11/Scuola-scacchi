/* Unità «Le rotture sull'ala» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "rotture-laterali",
 "livello": 5,
 "titolo": "Le rotture sull'ala",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/ppp1npbp/2np2p1/8/2PP4/2N3P1/PP2NPBP/R1BQK2R b KQkq - 0 8",
  "orient": "b",
  "arrows": [
   [
    "e8",
    "g8"
   ]
  ],
  "hl": [
   "g8"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Le rotture sull'ala",
   "type": "theory",
   "fen": "r1bq1rk1/1ppn1pbp/3p2p1/p2P4/1PPn4/PQN3P1/1B2NPBP/R4RK1 w - - 3 16",
   "orient": "w",
   "arrows": [
    [
     "e2",
     "d4"
    ]
   ],
   "hl": [
    "d4"
   ],
   "html": "<p>Una rottura laterale è l&#39;avanzata di un pedone d&#39;ala, sulle colonne a, b, c, f, g o h, contro la struttura avversaria. Si usa soprattutto quando il centro è fisso o chiuso: i pedoni centrali non possono avanzare e la partita si decide su un&#39;ala. Serve ad aprire una colonna, deviare un pedone che ne difende un altro, creare un passato o togliere protezione al Re.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2q1rk1/1pp2pb1/3p1np1/2PP1b1p/1P6/1QN3PP/1B3PB1/3RR1K1 w - - 1 22",
   "orient": "w",
   "arrows": [
    [
     "c3",
     "b5"
    ]
   ],
   "hl": [
    "b5"
   ],
   "html": "<p>Si prepara in due tempi. Prima un&#39;avanzata che guadagna spazio, come b4 o f4. Poi la rottura vera, che entra in contatto con i pedoni avversari, come c5-c6 o f5. Nel mezzo si portano i pezzi che sfrutteranno le linee aperte e si controlla che il centro regga mentre si gioca su un&#39;ala.</p><div class=\"callout\">L&#39;avanzata di un pedone d&#39;ala contro la struttura avversaria, tipica quando il centro è fisso.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r1bqk2r/ppp1npbp/2np2p1/8/2PP4/2N3P1/PP2NPBP/R1BQK2R b KQkq - 0 8",
   "answer": "g8",
   "casaVuota": true,
   "skill": "Le rotture sull'ala",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le rotture sull&#39;ala</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "L&#39;avanzata di un pedone d&#39;ala contro la struttura avversaria, tipica quando il centro è fisso."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bq1rk1/1ppn1pbp/3p2p1/p2P4/1PPn4/PQN3P1/1B2NPBP/R4RK1 w - - 3 16",
   "orient": "w",
   "line": [
    "e2d4"
   ],
   "skill": "Le rotture sull'ala",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le rotture sull&#39;ala."
   ],
   "hintSq": "e2",
   "ok": "Esatto: Cxd4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2q1rk1/1pp2pb1/3p1np1/2PP1b1p/1P6/1QN3PP/1B3PB1/3RR1K1 w - - 1 22",
   "orient": "w",
   "line": [
    "c3b5"
   ],
   "alternative": [
    "c5c6"
   ],
   "skill": "Le rotture sull'ala",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c3",
   "ok": "Esatto: Cb5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r2q1rk1/2p2pb1/2PNRnp1/7p/1P6/1Q4PP/1B3PB1/3R2K1 b - - 0 26",
   "orient": "b",
   "arrows": [
    [
     "f7",
     "e6"
    ]
   ],
   "hl": [
    "e6"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bq1rk1/1pp2pbp/3p1np1/3P4/1PP5/1QN3PP/1B3PB1/3RR1K1 b - - 0 20",
   "meta": "Botvinnik – Reshevsky, 1938. Una partita che mostra bene il tema «Le rotture sull'ala»: l'avanzata di un pedone d'ala contro la struttura avversaria, tipica quando il centro è fisso.",
   "moves": [
    "h5",
    "c5",
    "Bf5",
    "Nb5",
    "Bd7",
    "c6",
    "bxc6",
    "dxc6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le rotture sull'ala»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r2q1rk1/2p2pb1/2PNRnp1/7p/1P6/1Q4PP/1B3PB1/3R2K1 b - - 0 26",
   "orient": "b",
   "line": [
    "f7e6"
   ],
   "skill": "Le rotture sull'ala",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f7",
   "ok": "Esatto: fxe6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le rotture sull'ala",
     "q": "Quale frase descrive «Le rotture sull'ala»?",
     "opts": [
      "Un elenco di fattori (materiale, sicurezza del Re, struttura, attività) per capire chi sta meglio e di quanto.",
      "Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove.",
      "L'avanzata di un pedone d'ala contro la struttura avversaria, tipica quando il centro è fisso."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Le rotture sull'ala»: l'avanzata di un pedone d'ala contro la struttura avversaria, tipica quando il centro è fisso."
    },
    {
     "type": "play",
     "fen": "r3q1k1/2pR1r2/2P1pnp1/4B2p/1P6/1Q4PP/5PB1/6K1 w - - 4 31",
     "orient": "w",
     "line": [
      "d7c7"
     ],
     "skill": "Le rotture sull'ala",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Txc7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "4q1k1/2P2r2/4pnp1/4B2p/1P6/1Q4PP/5PBK/8 b - - 0 35",
     "answer": "d7",
     "casaVuota": true,
     "skill": "Le rotture sull'ala",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cd7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le rotture sull'ala",
     "q": "A quale argomento corrisponde: «L'avanzata di un pedone d'ala contro la struttura avversaria, tipica quando il centro è fisso.»?",
     "opts": [
      "Alfiere buono e cattivo",
      "La coppia degli Alfieri",
      "Le rotture sull'ala"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le rotture sull'ala»."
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
