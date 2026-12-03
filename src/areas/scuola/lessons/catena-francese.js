/* Unità «La catena francese» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "catena-francese",
 "livello": 5,
 "titolo": "La catena francese",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/3nnpp1/1pp1p2p/p2pP2P/B2P4/P4N2/1PP1NPP1/R1BQK2R b KQkq - 3 11",
  "orient": "b",
  "arrows": [
   [
    "b6",
    "b5"
   ]
  ],
  "hl": [
   "b5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La catena francese",
   "type": "theory",
   "fen": "r1bqkb1r/3nnpp1/4p2p/ppppP2P/3P4/PB3N2/1PP1NPP1/R1BQK2R w KQkq - 0 13",
   "orient": "w",
   "arrows": [
    [
     "c2",
     "c3"
    ]
   ],
   "hl": [
    "c3"
   ],
   "html": "<p>La catena francese contrappone i pedoni bianchi in d4 ed e5 a quelli neri in e6 e d5. Il Bianco ha spazio, soprattutto sull&#39;ala di Re; il Nero deve attaccare la catena prima di restare chiuso. Le rotture sono due: ...c5 colpisce la base, il pedone d4, e ...f6 colpisce la testa, il pedone e5.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1b1kb1r/2q2pp1/1nn1p2p/pp1pP2P/2pP1B2/P1P2N2/1PB1NPP1/R2QR1K1 b kq - 3 17",
   "orient": "b",
   "arrows": [
    [
     "f8",
     "e7"
    ]
   ],
   "hl": [
    "e7"
   ],
   "html": "<p>Una rottura non si giudica dal nome, ma dalla posizione che lascia: quali colonne si aprono, quale Alfiere migliora, quale Re resta esposto. Se la catena sparisce presto, la lotta passa ai pezzi e i pedoni neri rimasti in d5 ed e6 possono diventare bersagli. Se il Nero chiude il centro con ...c4 rinuncia alla pressione su d4, ma guadagna spazio sull&#39;ala di Donna per aprirla più tardi con ...b5 e ...b4.</p><div class=\"callout\">d4-e5 contro e6-d5: il Bianco ha spazio sull&#39;ala di Re, il Nero deve attaccare la catena con ...c5 o ...f6.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r1bqkb1r/3nnpp1/1pp1p2p/p2pP2P/B2P4/P4N2/1PP1NPP1/R1BQK2R b KQkq - 3 11",
   "answer": "b5",
   "casaVuota": true,
   "skill": "La catena francese",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la catena francese</b>.</p>",
   "ok": "Esatto: b5.",
   "hint": "d4-e5 contro e6-d5: il Bianco ha spazio sull&#39;ala di Re, il Nero deve attaccare la catena con ...c5 o ...f6."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqkb1r/3nnpp1/4p2p/ppppP2P/3P4/PB3N2/1PP1NPP1/R1BQK2R w KQkq - 0 13",
   "orient": "w",
   "line": [
    "c2c3"
   ],
   "skill": "La catena francese",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la catena francese."
   ],
   "hintSq": "c2",
   "ok": "Esatto: c3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1b1kb1r/2q2pp1/1nn1p2p/pp1pP2P/2pP1B2/P1P2N2/1PB1NPP1/R2QR1K1 b kq - 3 17",
   "orient": "b",
   "line": [
    "f8e7"
   ],
   "alternative": [
    "c8d7",
    "c8b7"
   ],
   "skill": "La catena francese",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f8",
   "ok": "Esatto: Ae7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "1rbqk2r/4bpp1/1nn1p2p/pp1pP2P/2pP2N1/P1P3B1/1PB1NPP1/R2QR1K1 b k - 9 20",
   "orient": "b",
   "arrows": [
    [
     "b5",
     "b4"
    ]
   ],
   "hl": [
    "b4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1b1kb1r/2qn1pp1/2n1p2p/pp1pP2P/2pP4/PBP2N2/1P2NPP1/R1BQR1K1 w kq - 0 16",
   "meta": "Kasparov – Ivanchuk, 1995. Una partita che mostra bene il tema «La catena francese»: d4-e5 contro e6-d5: il Bianco ha spazio sull'ala di Re, il Nero deve attaccare la catena con ...c5 o ...f6.",
   "moves": [
    "Bc2",
    "Nb6",
    "Bf4",
    "Be7",
    "Bg3",
    "Rb8",
    "Nh2",
    "Qd8"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la catena francese»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "1rbqk2r/4bpp1/1nn1p2p/pp1pP2P/2pP2N1/P1P3B1/1PB1NPP1/R2QR1K1 b k - 9 20",
   "orient": "b",
   "line": [
    "b5b4"
   ],
   "alternative": [
    "b6a4",
    "b8a8"
   ],
   "skill": "La catena francese",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b5",
   "ok": "Esatto: b4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La catena francese",
     "q": "Quale frase descrive «La catena francese»?",
     "opts": [
      "d4-e5 contro e6-d5: il Bianco ha spazio sull'ala di Re, il Nero deve attaccare la catena con ...c5 o ...f6.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «La catena francese»: d4-e5 contro e6-d5: il Bianco ha spazio sull'ala di Re, il Nero deve attaccare la catena con ...c5 o ...f6."
    },
    {
     "type": "play",
     "fen": "r2qk2r/3bbpp1/1n2p2p/3pP2P/1npP2N1/1P4B1/4NPP1/RB1QR1K1 w k - 1 25",
     "orient": "w",
     "line": [
      "a1a8"
     ],
     "skill": "La catena francese",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Txa8 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "4k2r/q3bpp1/4p2p/3pP2P/bnnP4/4N1B1/4QPP1/1BN1R1K1 b k - 5 29",
     "answer": "d4",
     "casaVuota": false,
     "skill": "La catena francese",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dxd4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La catena francese",
     "q": "A quale argomento corrisponde: «d4-e5 contro e6-d5: il Bianco ha spazio sull'ala di Re, il Nero deve attaccare la catena con ...c5 o ...f6.»?",
     "opts": [
      "La catena francese",
      "Valutare una posizione",
      "Il blocco del pedone passato"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La catena francese»."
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
