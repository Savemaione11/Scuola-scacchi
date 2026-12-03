/* Unità «I complessi di colore» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "complessi-di-colore",
 "livello": 5,
 "titolo": "I complessi di colore",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "2kr2nr/1pp2ppp/p1p5/8/1b2P3/2N1B3/PPP1KPPP/R6R b - - 0 11",
  "orient": "b",
  "arrows": [
   [
    "b4",
    "c3"
   ]
  ],
  "hl": [
   "c3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "I complessi di colore",
   "type": "theory",
   "fen": "2kr3r/2p2ppp/ppp5/4n3/3RP3/2P1BP2/P1P1K1PP/7R w - - 0 16",
   "orient": "w",
   "arrows": [
    [
     "f3",
     "f4"
    ]
   ],
   "hl": [
    "f4"
   ],
   "html": "<p>Un complesso di colore debole è un gruppo di case dello stesso colore che nessun pedone controlla e che l&#39;Alfiere di quel colore non può più difendere. Di solito nasce da due fatti insieme: i pedoni stanno su case di un colore e sparisce l&#39;Alfiere dell&#39;altro colore. Il classico è lo Stonewall: i pedoni stanno su case chiare e le case scure dietro, soprattutto e5 e g5, restano affidate all&#39;Alfiere scuro.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "1nk4r/2p1r1pp/pp3p2/2p2P2/4P1P1/2PRBK2/P1P4P/3R4 w - - 1 22",
   "orient": "w",
   "arrows": [
    [
     "e3",
     "f4"
    ]
   ],
   "hl": [
    "f4"
   ],
   "html": "<p>Il piano è scambiare quell&#39;Alfiere e poi occupare le case del colore debole con i propri pezzi: Cavalli, Alfiere di quel colore e nel finale il Re. I propri pedoni aiutano se stanno sull&#39;altro colore.</p><div class=\"callout\">Un gruppo di case dello stesso colore che nessun pedone controlla e che l&#39;Alfiere di quel colore non difende più.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "2kr2nr/1pp2ppp/p1p5/8/1b2P3/2N1B3/PPP1KPPP/R6R b - - 0 11",
   "answer": "c3",
   "casaVuota": false,
   "skill": "I complessi di colore",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>i complessi di colore</b>.</p>",
   "ok": "Esatto: Axc3.",
   "hint": "Un gruppo di case dello stesso colore che nessun pedone controlla e che l&#39;Alfiere di quel colore non difende più."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "2kr3r/2p2ppp/ppp5/4n3/3RP3/2P1BP2/P1P1K1PP/7R w - - 0 16",
   "orient": "w",
   "line": [
    "f3f4"
   ],
   "alternative": [
    "e3f4",
    "h2h4"
   ],
   "skill": "I complessi di colore",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: i complessi di colore."
   ],
   "hintSq": "f3",
   "ok": "Esatto: f4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "1nk4r/2p1r1pp/pp3p2/2p2P2/4P1P1/2PRBK2/P1P4P/3R4 w - - 1 22",
   "orient": "w",
   "line": [
    "e3f4"
   ],
   "alternative": [
    "d1e1"
   ],
   "skill": "I complessi di colore",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e3",
   "ok": "Esatto: Af4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2k1r3/2p1r1pp/pp3p2/2p2PP1/2n1PB1P/2P2K2/P1P1R3/3R4 b - - 2 26",
   "orient": "b",
   "arrows": [
    [
     "e7",
     "f7"
    ]
   ],
   "hl": [
    "f7"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "1nk1r2r/2p2ppp/pp6/2p2P2/4P3/2PRBK2/P1P3PP/3R4 b - - 0 20",
   "meta": "Lasker – Janowsky, 1909. Una partita che mostra bene il tema «I complessi di colore»: un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più.",
   "moves": [
    "f6",
    "g4",
    "Re7",
    "Bf4",
    "Rhe8",
    "Re3",
    "Nc6",
    "g5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «i complessi di colore»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2k1r3/2p1r1pp/pp3p2/2p2PP1/2n1PB1P/2P2K2/P1P1R3/3R4 b - - 2 26",
   "orient": "b",
   "line": [
    "e7f7"
   ],
   "skill": "I complessi di colore",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e7",
   "ok": "Esatto: Tf7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "I complessi di colore",
     "q": "Quale frase descrive «I complessi di colore»?",
     "opts": [
      "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base.",
      "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «I complessi di colore»: un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più."
    },
    {
     "type": "play",
     "fen": "4r3/2pk1r1p/pp1n2pP/2p2PR1/4PB2/2P2K2/P1P1R3/8 w - - 0 31",
     "orient": "w",
     "line": [
      "f5g6"
     ],
     "skill": "I complessi di colore",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: fxg6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "4n1r1/2p3P1/pp2k3/2p1B3/4P3/2P2K2/P1P3R1/8 w - - 5 37",
     "answer": "f4",
     "casaVuota": true,
     "skill": "I complessi di colore",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Rf4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "I complessi di colore",
     "q": "A quale argomento corrisponde: «Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più.»?",
     "opts": [
      "Le maggioranze di pedoni",
      "Il controllo della settima traversa",
      "I complessi di colore"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «I complessi di colore»."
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
