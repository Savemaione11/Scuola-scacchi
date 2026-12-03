/* Unità «Il controllo delle lunghe diagonali» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "lunghe-diagonali",
 "livello": 5,
 "titolo": "Il controllo delle lunghe diagonali",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rn1q1rk1/pbpp1ppp/1p2pn2/8/1bPP4/5NP1/PP1NPPBP/R1BQK2R w KQ - 3 7",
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
   "title": "Il controllo delle lunghe diagonali",
   "type": "theory",
   "fen": "1r1q1rk1/pbpn2pp/1p1pp3/5p2/2PPn3/1P2QNP1/PB2PPBP/3R1RK1 w - f6 0 13",
   "orient": "w",
   "arrows": [
    [
     "d4",
     "d5"
    ]
   ],
   "hl": [
    "d5"
   ],
   "html": "<p>Le lunghe diagonali a1-h8 e h1-a8 attraversano il centro e arrivano agli angoli dove di solito sta il Re arroccato. Un Alfiere su di esse, tipicamente in b2 o g2, agisce sul centro e sull&#39;ala opposta insieme. Ma la sua portata si ferma al primo ostacolo, e il lavoro consiste nel rimuoverli.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "1r3rk1/pbpq2pp/1p1p1n2/3P1p2/4n2N/1P2Q1P1/PB2PPBP/3R1RK1 w - - 3 16",
   "orient": "w",
   "arrows": [
    [
     "g2",
     "h3"
    ]
   ],
   "hl": [
    "h3"
   ],
   "html": "<p>Tre modi comuni. Avanzare o scambiare il pedone che chiude la diagonale. Attaccare o scambiare il pezzo che la blocca, anche a costo di materiale. Attaccare attraverso di esso un pezzo più prezioso che sta dietro, così non può muoversi senza perdere materiale.</p><div class=\"callout\">Un Alfiere in b2 o g2 agisce sul centro e sull&#39;ala opposta, ma si ferma al primo ostacolo: va sgomberata la linea.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rn1q1rk1/pbpp1ppp/1p2pn2/8/1bPP4/5NP1/PP1NPPBP/R1BQK2R w KQ - 3 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Il controllo delle lunghe diagonali",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il controllo delle lunghe diagonali</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Un Alfiere in b2 o g2 agisce sul centro e sull&#39;ala opposta, ma si ferma al primo ostacolo: va sgomberata la linea."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "1r1q1rk1/pbpn2pp/1p1pp3/5p2/2PPn3/1P2QNP1/PB2PPBP/3R1RK1 w - f6 0 13",
   "orient": "w",
   "line": [
    "d4d5"
   ],
   "alternative": [
    "f3d2"
   ],
   "skill": "Il controllo delle lunghe diagonali",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il controllo delle lunghe diagonali."
   ],
   "hintSq": "d4",
   "ok": "Esatto: d5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "1r3rk1/pbpq2pp/1p1p1n2/3P1p2/4n2N/1P2Q1P1/PB2PPBP/3R1RK1 w - - 3 16",
   "orient": "w",
   "line": [
    "g2h3"
   ],
   "skill": "Il controllo delle lunghe diagonali",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "g2",
   "ok": "Esatto: Ah3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "1r3rk1/pbpq3p/1p1p1np1/3P1p2/4n2N/1P2QPPB/PB2P2P/3R1RK1 b - - 0 17",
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
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "1r1q1rk1/pbpn2pp/1p1p4/3P1p2/4n3/1P2QNP1/PB2PPBP/3R1RK1 b - - 0 14",
   "meta": "Alekhine – Alexander, 1936. Una partita che mostra bene il tema «Il controllo delle lunghe diagonali»: un Alfiere in b2 o g2 agisce sul centro e sull'ala opposta, ma si ferma al primo ostacolo: va sgomberata la linea.",
   "moves": [
    "Ndf6",
    "Nh4",
    "Qd7",
    "Bh3",
    "g6",
    "f3",
    "Nc5",
    "Qg5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il controllo delle lunghe diagonali»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "1r3rk1/pbpq3p/1p1p1np1/3P1p2/4n2N/1P2QPPB/PB2P2P/3R1RK1 b - - 0 17",
   "orient": "b",
   "line": [
    "e4c5"
   ],
   "skill": "Il controllo delle lunghe diagonali",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e4",
   "ok": "Esatto: Cc5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il controllo delle lunghe diagonali",
     "q": "Quale frase descrive «Il controllo delle lunghe diagonali»?",
     "opts": [
      "Un elenco di fattori (materiale, sicurezza del Re, struttura, attività) per capire chi sta meglio e di quanto.",
      "Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove.",
      "Un Alfiere in b2 o g2 agisce sul centro e sull'ala opposta, ma si ferma al primo ostacolo: va sgomberata la linea."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Il controllo delle lunghe diagonali»: un Alfiere in b2 o g2 agisce sul centro e sull'ala opposta, ma si ferma al primo ostacolo: va sgomberata la linea."
    },
    {
     "type": "play",
     "fen": "1r3rk1/pbp3qp/1p1p1np1/2nP1pQ1/7N/1P3PPB/PB2P2P/3R1RK1 w - - 3 19",
     "orient": "w",
     "line": [
      "b3b4"
     ],
     "skill": "Il controllo delle lunghe diagonali",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: b4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "1r3rk1/pbpn2qp/1p1p1np1/3P1p2/1P5N/5PPB/PB5P/2QR1RK1 w - - 2 22",
     "answer": "f5",
     "casaVuota": false,
     "skill": "Il controllo delle lunghe diagonali",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Axf5.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il controllo delle lunghe diagonali",
     "q": "A quale argomento corrisponde: «Un Alfiere in b2 o g2 agisce sul centro e sull'ala opposta, ma si ferma al primo ostacolo: va sgomberata la linea.»?",
     "opts": [
      "Alfiere buono e cattivo",
      "La coppia degli Alfieri",
      "Il controllo delle lunghe diagonali"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il controllo delle lunghe diagonali»."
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
