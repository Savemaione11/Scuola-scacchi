/* Unità «Cavallo buono contro Alfiere cattivo» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "cavallo-contro-alfiere-cattivo",
 "livello": 5,
 "titolo": "Cavallo buono contro Alfiere cattivo",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnb1k2r/ppp1qppp/4p3/3pP3/3P4/2PB4/P1P2PPP/R2QK1NR b KQkq - 0 8",
  "orient": "b",
  "arrows": [
   [
    "c7",
    "c5"
   ]
  ],
  "hl": [
   "c5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Cavallo buono contro Alfiere cattivo",
   "type": "theory",
   "fen": "r5k1/3b1ppp/2n1p3/3pP3/2pP1P2/1qP5/3Q2PP/3BNRK1 b - - 2 20",
   "orient": "b",
   "arrows": [
    [
     "a8",
     "a2"
    ]
   ],
   "hl": [
    "a2"
   ],
   "html": "<p>Un Cavallo batte un Alfiere cattivo quando i pedoni avversari sono fissi su case del colore dell&#39;Alfiere. L&#39;Alfiere sbatte contro i propri pedoni e le case dell&#39;altro colore restano al Cavallo e al Re avversario. Il Cavallo, inoltre, attacca case di entrambi i colori: un pedone fisso su casa chiara è un bersaglio per lui, anche se l&#39;Alfiere lo difende.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "8/3k2p1/2b1p2p/1n1pP3/2pP1Pp1/2P1NB2/3K3P/8 w - - 0 34",
   "orient": "w",
   "arrows": [
    [
     "f3",
     "g4"
    ]
   ],
   "hl": [
    "g4"
   ],
   "html": "<p>Il piano ha tre parti. Creare la situazione scambiando l&#39;Alfiere buono dell&#39;avversario e i pezzi che potrebbero occupare o difendere l&#39;avamposto. Trovare una casa stabile per il Cavallo, appoggiata da un pedone e di colore diverso da quello dell&#39;Alfiere. Usare il vantaggio: nel finale con l&#39;entrata del Re e gli attacchi ai pedoni fissi.</p><div class=\"callout\">Se i pedoni avversari sono fissi sul colore dell&#39;Alfiere, il Cavallo ha case sicure e bersagli che l&#39;Alfiere non attacca.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "rnb1k2r/ppp1qppp/4p3/3pP3/3P4/2PB4/P1P2PPP/R2QK1NR b KQkq - 0 8",
   "answer": "c5",
   "casaVuota": true,
   "skill": "Cavallo buono contro Alfiere cattivo",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>Cavallo buono contro Alfiere cattivo</b>.</p>",
   "ok": "Esatto: c5.",
   "hint": "Se i pedoni avversari sono fissi sul colore dell&#39;Alfiere, il Cavallo ha case sicure e bersagli che l&#39;Alfiere non attacca."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r5k1/3b1ppp/2n1p3/3pP3/2pP1P2/1qP5/3Q2PP/3BNRK1 b - - 2 20",
   "orient": "b",
   "line": [
    "a8a2"
   ],
   "skill": "Cavallo buono contro Alfiere cattivo",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: Cavallo buono contro Alfiere cattivo."
   ],
   "hintSq": "a8",
   "ok": "Esatto: Ta2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "8/3k2p1/2b1p2p/1n1pP3/2pP1Pp1/2P1NB2/3K3P/8 w - - 0 34",
   "orient": "w",
   "line": [
    "f3g4"
   ],
   "alternative": [
    "e3g4"
   ],
   "skill": "Cavallo buono contro Alfiere cattivo",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Axg4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "4b3/4k3/4p1p1/3pP2p/1KpP1P2/2P2N2/7P/8 w - - 4 49",
   "orient": "w",
   "arrows": [
    [
     "f3",
     "g5"
    ]
   ],
   "hl": [
    "g5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "8/4k1p1/2b1p2p/1n1pPp2/2pP1P2/2P1NB2/3K2PP/8 b - - 1 32",
   "meta": "Burn – Alekhine, 1911. Una partita che mostra bene il tema «Cavallo buono contro Alfiere cattivo»: se i pedoni avversari sono fissi sul colore dell'Alfiere, il Cavallo ha case sicure e bersagli che l'Alfiere non attacca.",
   "moves": [
    "Kd7",
    "g4",
    "fxg4",
    "Bxg4",
    "g6",
    "Bd1",
    "Ke7",
    "Ng4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «Cavallo buono contro Alfiere cattivo»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "4b3/4k3/4p1p1/3pP2p/1KpP1P2/2P2N2/7P/8 w - - 4 49",
   "orient": "w",
   "line": [
    "f3g5"
   ],
   "alternative": [
    "b4a3",
    "b4a5"
   ],
   "skill": "Cavallo buono contro Alfiere cattivo",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Cg5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Cavallo buono contro Alfiere cattivo",
     "q": "Quale frase descrive «Cavallo buono contro Alfiere cattivo»?",
     "opts": [
      "Se i pedoni avversari sono fissi sul colore dell'Alfiere, il Cavallo ha case sicure e bersagli che l'Alfiere non attacca.",
      "Un elenco di fattori (materiale, sicurezza del Re, struttura, attività) per capire chi sta meglio e di quanto.",
      "Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Cavallo buono contro Alfiere cattivo»: se i pedoni avversari sono fissi sul colore dell'Alfiere, il Cavallo ha case sicure e bersagli che l'Alfiere non attacca."
    },
    {
     "type": "play",
     "fen": "4b3/1k6/4p1p1/K1NpP2p/2pP1P1P/2P5/8/8 b - - 18 65",
     "orient": "b",
     "line": [
      "b7c6"
     ],
     "skill": "Cavallo buono contro Alfiere cattivo",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Rc6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "8/5k2/5N2/3pPpKp/2pP3P/2P4b/8/8 b - - 7 80",
     "answer": "f4",
     "casaVuota": true,
     "skill": "Cavallo buono contro Alfiere cattivo",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: f4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Cavallo buono contro Alfiere cattivo",
     "q": "A quale argomento corrisponde: «Se i pedoni avversari sono fissi sul colore dell'Alfiere, il Cavallo ha case sicure e bersagli che l'Alfiere non attacca.»?",
     "opts": [
      "Cavallo buono contro Alfiere cattivo",
      "Alfiere buono e cattivo",
      "La coppia degli Alfieri"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Cavallo buono contro Alfiere cattivo»."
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
