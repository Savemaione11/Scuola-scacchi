/* Unità «Il pedone h come ariete» (livello 6) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "pedone-h-ariete",
 "livello": 6,
 "titolo": "Il pedone h come ariete",
 "temi": [
  "middlegame",
  "exposedKing"
 ],
 "copertina": {
  "fen": "rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq - 2 7",
  "orient": "w",
  "arrows": [
   [
    "f2",
    "f3"
   ]
  ],
  "hl": [
   "f3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il pedone h come ariete",
   "type": "theory",
   "fen": "2rq1rk1/pp1bppbp/2np1np1/8/3NP2P/1BN1BP2/PPPQ2P1/R3K2R b KQ - 2 11",
   "orient": "b",
   "arrows": [
    [
     "c6",
     "e5"
    ]
   ],
   "hl": [
    "e5"
   ],
   "html": "<p>Il pedone h è l&#39;ariete naturale contro il Re arroccato corto: avanza fino a scontrarsi con i pedoni di copertura e, quando si scambia, la colonna h si apre per la Torre che aspetta dietro. Ma il pedone apre solo la porta: l&#39;attacco lo decidono i pezzi che entrano, quindi la Torre deve essere sulla colonna h prima che si apra e la Donna e i pezzi leggeri devono poter arrivare in tempo.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "3q1rk1/pp1bppbp/3p1np1/7P/2rNP3/2N1BP2/PPPQ2P1/2KR3R b - - 0 14",
   "orient": "b",
   "arrows": [
    [
     "f6",
     "h5"
    ]
   ],
   "hl": [
    "h5"
   ],
   "html": "<p>L&#39;ariete si sacrifica spesso: un pedone h perso che apre la colonna vale più di un pedone in più che la tiene chiusa. Non va dimenticato l&#39;ultimo ostacolo, di solito il pedone h7 e il pezzo che lo difende: finché restano in piedi, la colonna h non dà matto.</p><div class=\"callout\">Contro l&#39;arrocco corto il pedone h avanza fino al contatto e, scambiato, apre la colonna per la Torre.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq - 2 7",
   "answer": "f3",
   "casaVuota": true,
   "skill": "Il pedone h come ariete",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il pedone h come ariete</b>.</p>",
   "ok": "Esatto: f3.",
   "hint": "Contro l&#39;arrocco corto il pedone h avanza fino al contatto e, scambiato, apre la colonna per la Torre."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "2rq1rk1/pp1bppbp/2np1np1/8/3NP2P/1BN1BP2/PPPQ2P1/R3K2R b KQ - 2 11",
   "orient": "b",
   "line": [
    "c6e5"
   ],
   "alternative": [
    "h7h5",
    "c6d4"
   ],
   "skill": "Il pedone h come ariete",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il pedone h come ariete."
   ],
   "hintSq": "c6",
   "ok": "Esatto: Ce5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "3q1rk1/pp1bppbp/3p1np1/7P/2rNP3/2N1BP2/PPPQ2P1/2KR3R b - - 0 14",
   "orient": "b",
   "line": [
    "f6h5"
   ],
   "alternative": [
    "d8c8",
    "d8c7"
   ],
   "skill": "Il pedone h come ariete",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f6",
   "ok": "Esatto: Cxh5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2r3k1/pp1bpp1p/3p1npQ/q7/2r1P1P1/2N2P2/PPP1N3/2KR3R w - - 1 19",
   "orient": "w",
   "arrows": [
    [
     "d1",
     "d3"
    ]
   ],
   "hl": [
    "d3"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2rq1rk1/pp1bppbp/3p1np1/8/2nNP2P/1BN1BP2/PPPQ2P1/2KR3R w - - 5 13",
   "meta": "Karpov – Korchnoi, 1974. Una partita che mostra bene il tema «Il pedone h come ariete»: contro l'arrocco corto il pedone h avanza fino al contatto e, scambiato, apre la colonna per la Torre.",
   "moves": [
    "Bxc4",
    "Rxc4",
    "h5",
    "Nxh5",
    "g4",
    "Nf6",
    "Nde2",
    "Qa5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il pedone h come ariete»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2r3k1/pp1bpp1p/3p1npQ/q7/2r1P1P1/2N2P2/PPP1N3/2KR3R w - - 1 19",
   "orient": "w",
   "line": [
    "d1d3"
   ],
   "alternative": [
    "c1b1",
    "d1d5"
   ],
   "skill": "Il pedone h come ariete",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d1",
   "ok": "Esatto: Td3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il pedone h come ariete",
     "q": "Quale frase descrive «Il pedone h come ariete»?",
     "opts": [
      "Contro l'arrocco corto il pedone h avanza fino al contatto e, scambiato, apre la colonna per la Torre.",
      "Un elenco di fattori (materiale, sicurezza del Re, struttura, attività) per capire chi sta meglio e di quanto.",
      "Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Il pedone h come ariete»: contro l'arrocco corto il pedone h avanza fino al contatto e, scambiato, apre la colonna per la Torre."
    },
    {
     "type": "play",
     "fen": "2r3k1/pp1bpp1p/3p1npQ/q2r4/4P3/2N2P2/PPP1N3/2K4R w - - 0 22",
     "orient": "w",
     "line": [
      "c3d5"
     ],
     "skill": "Il pedone h come ariete",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Cxd5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "4r2Q/pp2kp2/3p1pp1/q2b4/5N2/5P2/PPP5/2K4R w - - 3 28",
     "answer": "d5",
     "casaVuota": false,
     "skill": "Il pedone h come ariete",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cxd5+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il pedone h come ariete",
     "q": "A quale argomento corrisponde: «Contro l'arrocco corto il pedone h avanza fino al contatto e, scambiato, apre la colonna per la Torre.»?",
     "opts": [
      "Il pedone h come ariete",
      "Alfiere buono e cattivo",
      "La coppia degli Alfieri"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il pedone h come ariete»."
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
