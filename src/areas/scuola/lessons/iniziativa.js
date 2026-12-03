/* Unità «L'iniziativa» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "iniziativa",
 "livello": 5,
 "titolo": "L'iniziativa",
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
   "title": "L'iniziativa",
   "type": "theory",
   "fen": "r1bq1rk1/2ppbppp/p1n2n2/1p2p3/4P3/1B1P1N2/PPP2PPP/RNBQR1K1 b - - 0 8",
   "orient": "b",
   "arrows": [
    [
     "d7",
     "d6"
    ]
   ],
   "hl": [
    "d6"
   ],
   "html": "<p>Avere l&#39;iniziativa significa costringere l&#39;avversario a rispondere ai nostri piani invece di realizzare i suoi. Non coincide sempre con un vantaggio, e non richiede di dare scacco a ogni mossa: a volte il modo migliore di mantenerla è portare un altro pezzo o aprire una linea.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1b1r1k1/2q1bppp/p1np1n2/1pp1p3/3PP3/2P1NN2/PPB2PPP/R1BQR1K1 b - - 0 14",
   "orient": "b",
   "arrows": [
    [
     "e5",
     "d4"
    ]
   ],
   "hl": [
    "d4"
   ],
   "html": "<p>Per conservarla si concatenano minacce che migliorano anche la posizione: ogni risposta obbligata dell&#39;avversario deve dare il tempo di portare un altro pezzo. Per neutralizzarla il difensore cerca di scambiare gli attaccanti, chiudere le linee o creare controgioco. Quando si è dato materiale il tempo è decisivo: se l&#39;avversario riesce a coordinarsi, il materiale in più alla fine si farà sentire.</p><div class=\"callout\">Costringere l&#39;avversario a rispondere ai nostri piani: si mantiene concatenando minacce che migliorano anche la posizione.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq b6 0 7",
   "answer": "b3",
   "casaVuota": true,
   "skill": "L'iniziativa",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>l&#39;iniziativa</b>.</p>",
   "ok": "Esatto: Ab3.",
   "hint": "Costringere l&#39;avversario a rispondere ai nostri piani: si mantiene concatenando minacce che migliorano anche la posizione."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bq1rk1/2ppbppp/p1n2n2/1p2p3/4P3/1B1P1N2/PPP2PPP/RNBQR1K1 b - - 0 8",
   "orient": "b",
   "line": [
    "d7d6"
   ],
   "alternative": [
    "h7h6",
    "c8b7"
   ],
   "skill": "L'iniziativa",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: l&#39;iniziativa."
   ],
   "hintSq": "d7",
   "ok": "Esatto: d6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1b1r1k1/2q1bppp/p1np1n2/1pp1p3/3PP3/2P1NN2/PPB2PPP/R1BQR1K1 b - - 0 14",
   "orient": "b",
   "line": [
    "e5d4"
   ],
   "alternative": [
    "c5d4"
   ],
   "skill": "L'iniziativa",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e5",
   "ok": "Esatto: exd4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r1b1rbk1/2q2ppp/p2p1n2/1pp5/1n1PP3/1P2NN2/P4PPP/RBBQR1K1 b - - 2 17",
   "orient": "b",
   "arrows": [
    [
     "f6",
     "e4"
    ]
   ],
   "hl": [
    "e4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1b2rk1/2q1bppp/p1np1n2/1pp1p3/4P3/2PP1N2/PPB2PPP/R1BQRNK1 w - - 4 13",
   "meta": "Geller – Kotov, 1955. Una partita che mostra bene il tema «L'iniziativa»: costringere l'avversario a rispondere ai nostri piani: si mantiene concatenando minacce che migliorano anche la posizione.",
   "moves": [
    "Ne3",
    "Re8",
    "d4",
    "exd4",
    "cxd4",
    "Bf8",
    "b3",
    "Nb4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «l'iniziativa»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r1b1rbk1/2q2ppp/p2p1n2/1pp5/1n1PP3/1P2NN2/P4PPP/RBBQR1K1 b - - 2 17",
   "orient": "b",
   "line": [
    "f6e4"
   ],
   "alternative": [
    "c5d4",
    "c8b7"
   ],
   "skill": "L'iniziativa",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f6",
   "ok": "Esatto: Cxe4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "L'iniziativa",
     "q": "Quale frase descrive «L'iniziativa»?",
     "opts": [
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla.",
      "Costringere l'avversario a rispondere ai nostri piani: si mantiene concatenando minacce che migliorano anche la posizione."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «L'iniziativa»: costringere l'avversario a rispondere ai nostri piani: si mantiene concatenando minacce che migliorano anche la posizione."
    },
    {
     "type": "play",
     "fen": "r3rbk1/1bq2ppp/p2p4/1p1P4/1nP1n3/4NN2/PB3PPP/RB1QR1K1 b - - 0 20",
     "orient": "b",
     "line": [
      "b5c4"
     ],
     "skill": "L'iniziativa",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: bxc4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "r4bk1/1bq1rppp/p2p4/3P2NQ/1np5/4N3/PB3PPP/R3R1K1 b - - 3 23",
     "answer": "h6",
     "casaVuota": true,
     "skill": "L'iniziativa",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: h6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "L'iniziativa",
     "q": "A quale argomento corrisponde: «Costringere l'avversario a rispondere ai nostri piani: si mantiene concatenando minacce che migliorano anche la posizione.»?",
     "opts": [
      "Le catene di pedoni",
      "Le isole di pedoni",
      "L'iniziativa"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «L'iniziativa»."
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
