/* Unità «Il principio delle due debolezze» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "due-debolezze",
 "livello": 5,
 "titolo": "Il principio delle due debolezze",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1b1kbnr/1pqp1ppp/p1n1p3/8/3NP3/2N3P1/PPP2P1P/R1BQKB1R w KQkq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "f1",
    "g2"
   ]
  ],
  "hl": [
   "g2"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il principio delle due debolezze",
   "type": "theory",
   "fen": "r3k2r/1pq2pp1/p2p1n1p/2B1p3/4P1b1/2N3P1/PPPQ1PBP/3R1RK1 b kq - 0 14",
   "orient": "b",
   "arrows": [
    [
     "d6",
     "c5"
    ]
   ],
   "hl": [
    "c5"
   ],
   "html": "<p>Una sola debolezza non basta quasi mai a vincere: il difensore concentra i pezzi su di essa e la tiene. Il principio delle due debolezze dice di crearne una seconda, lontana dalla prima, in modo che i pezzi che difendono una non possano arrivare in tempo all&#39;altra. La prima può essere un pedone debole, una casa o l&#39;obbligo di fermare un passato; la seconda sta di solito sull&#39;altra ala.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "7r/3k1pp1/1p3n1p/p1p1R3/2B2P2/6P1/PPP4P/6K1 b - - 1 26",
   "orient": "b",
   "arrows": [
    [
     "h8",
     "f8"
    ]
   ],
   "hl": [
    "f8"
   ],
   "html": "<p>Il metodo è stirare la difesa. Si attacca un bersaglio finché l&#39;avversario non vi concentra i pezzi, e poi si cambia ala. Il pezzo decisivo è quello che cambia ala più in fretta: un Alfiere, una Torre o, nel finale, un Re attivo.</p><div class=\"callout\">Una debolezza sola raramente basta: ne serve una seconda, lontana, che i difensori non raggiungano in tempo.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1b1kbnr/1pqp1ppp/p1n1p3/8/3NP3/2N3P1/PPP2P1P/R1BQKB1R w KQkq - 0 7",
   "answer": "g2",
   "casaVuota": true,
   "skill": "Il principio delle due debolezze",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il principio delle due debolezze</b>.</p>",
   "ok": "Esatto: Ag2.",
   "hint": "Una debolezza sola raramente basta: ne serve una seconda, lontana, che i difensori non raggiungano in tempo."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r3k2r/1pq2pp1/p2p1n1p/2B1p3/4P1b1/2N3P1/PPPQ1PBP/3R1RK1 b kq - 0 14",
   "orient": "b",
   "line": [
    "d6c5"
   ],
   "skill": "Il principio delle due debolezze",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il principio delle due debolezze."
   ],
   "hintSq": "d6",
   "ok": "Esatto: dxc5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "7r/3k1pp1/1p3n1p/p1p1R3/2B2P2/6P1/PPP4P/6K1 b - - 1 26",
   "orient": "b",
   "line": [
    "h8f8"
   ],
   "skill": "Il principio delle due debolezze",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "h8",
   "ok": "Esatto: Tf8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "5r2/2k3p1/1pn5/p1p2p1p/P1B2P1P/2P2KP1/1P1R4/8 b - - 1 38",
   "orient": "b",
   "arrows": [
    [
     "f8",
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
   "start": "7r/3k1pp1/pp3n1p/2p1R3/5P2/6P1/PPP3BP/6K1 w - - 0 25",
   "meta": "Fischer – Taimanov, 1971. Una partita che mostra bene il tema «Il principio delle due debolezze»: una debolezza sola raramente basta: ne serve una seconda, lontana, che i difensori non raggiungano in tempo.",
   "moves": [
    "Bf1",
    "a5",
    "Bc4",
    "Rf8",
    "Kg2",
    "Kd6",
    "Kf3",
    "Nd7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il principio delle due debolezze»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "5r2/2k3p1/1pn5/p1p2p1p/P1B2P1P/2P2KP1/1P1R4/8 b - - 1 38",
   "orient": "b",
   "line": [
    "f8f6"
   ],
   "skill": "Il principio delle due debolezze",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f8",
   "ok": "Esatto: Tf6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il principio delle due debolezze",
     "q": "Quale frase descrive «Il principio delle due debolezze»?",
     "opts": [
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più.",
      "Una debolezza sola raramente basta: ne serve una seconda, lontana, che i difensori non raggiungano in tempo."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Il principio delle due debolezze»: una debolezza sola raramente basta: ne serve una seconda, lontana, che i difensori non raggiungano in tempo."
    },
    {
     "type": "play",
     "fen": "2n5/2k5/1pB3p1/pKp2p1p/P4P1P/2P3P1/1P6/8 w - - 14 52",
     "orient": "w",
     "line": [
      "c6d5"
     ],
     "skill": "Il principio delle due debolezze",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ad5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "8/3k4/1K4n1/p1p2p1p/P4P1P/2P3P1/1P6/8 w - - 1 64",
     "answer": "c5",
     "casaVuota": false,
     "skill": "Il principio delle due debolezze",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Rxc5.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il principio delle due debolezze",
     "q": "A quale argomento corrisponde: «Una debolezza sola raramente basta: ne serve una seconda, lontana, che i difensori non raggiungano in tempo.»?",
     "opts": [
      "Case deboli e avamposti",
      "La struttura Carlsbad",
      "Il principio delle due debolezze"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il principio delle due debolezze»."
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
