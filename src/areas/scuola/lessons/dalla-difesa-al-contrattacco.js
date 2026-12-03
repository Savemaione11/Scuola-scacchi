/* Unità «Dalla difesa al contrattacco» (livello 6) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "dalla-difesa-al-contrattacco",
 "livello": 6,
 "titolo": "Dalla difesa al contrattacco",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/p2p1ppp/2p1pn2/8/4P3/3B4/PPP2PPP/RNBQK2R w KQkq - 2 7",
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
   "title": "Dalla difesa al contrattacco",
   "type": "theory",
   "fen": "r1bqk2r/p3bppp/2pp1n2/4p3/4P3/1P1B4/PBP2PPP/RN1Q1RK1 w kq - 0 10",
   "orient": "w",
   "arrows": [
    [
     "b1",
     "d2"
    ]
   ],
   "hl": [
    "d2"
   ],
   "html": "<p>Ogni attacco costa qualcosa: pedoni che avanzano e non tornano, pezzi che si allontanano dal centro, tempi non spesi per la sicurezza del proprio Re. Il difensore che ha retto la prima ondata cerca il momento in cui quelle concessioni si possono punire. Di solito arriva quando l&#39;attaccante esaurisce le minacce forzanti e lascia un pezzo senza difesa.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2qr1k1/p2nbppp/2ppb3/4p3/2N1P3/1P1B4/PBPQ1PPP/3R1RK1 b - - 9 14",
   "orient": "b",
   "arrows": [
    [
     "d7",
     "c5"
    ]
   ],
   "hl": [
    "c5"
   ],
   "html": "<p>Le migliori mosse di transizione fanno due cose insieme: parano la minaccia immediata e aprono una linea, attaccano un pezzo o danno scacco. Prima di contrattaccare ci si assicura che il proprio Re resista al colpo successivo; poi si gioca con guadagno di tempo, così l&#39;avversario deve rispondere invece di continuare ad attaccare.</p><div class=\"callout\">Ogni attacco ha un costo: chi ha retto la prima ondata aspetta il momento in cui quelle concessioni si possono punire.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqkb1r/p2p1ppp/2p1pn2/8/4P3/3B4/PPP2PPP/RNBQK2R w KQkq - 2 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Dalla difesa al contrattacco",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>dalla difesa al contrattacco</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Ogni attacco ha un costo: chi ha retto la prima ondata aspetta il momento in cui quelle concessioni si possono punire."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqk2r/p3bppp/2pp1n2/4p3/4P3/1P1B4/PBP2PPP/RN1Q1RK1 w kq - 0 10",
   "orient": "w",
   "line": [
    "b1d2"
   ],
   "alternative": [
    "b1c3",
    "c2c4"
   ],
   "skill": "Dalla difesa al contrattacco",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: dalla difesa al contrattacco."
   ],
   "hintSq": "b1",
   "ok": "Esatto: Cd2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2qr1k1/p2nbppp/2ppb3/4p3/2N1P3/1P1B4/PBPQ1PPP/3R1RK1 b - - 9 14",
   "orient": "b",
   "line": [
    "d7c5"
   ],
   "alternative": [
    "d8c7",
    "d8b8"
   ],
   "skill": "Dalla difesa al contrattacco",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d7",
   "ok": "Esatto: Cc5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3r1k1/p1q1b1pp/2pp1p2/4p3/2N1n3/1P6/PBPQ1PPP/3RR1K1 w - - 0 19",
   "orient": "w",
   "arrows": [
    [
     "e1",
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
   "start": "r2q1rk1/p2nbppp/2ppb3/4p3/2N1P3/1P1B4/PBP1QPPP/R4RK1 w - - 6 13",
   "meta": "Diez del Corral – Korchnoi, 1968. Una partita che mostra bene il tema «Dalla difesa al contrattacco»: ogni attacco ha un costo: chi ha retto la prima ondata aspetta il momento in cui quelle concessioni si possono punire.",
   "moves": [
    "Rad1",
    "Re8",
    "Qd2",
    "Nc5",
    "Rfe1",
    "f6",
    "Na5",
    "Qc7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «dalla difesa al contrattacco»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3r1k1/p1q1b1pp/2pp1p2/4p3/2N1n3/1P6/PBPQ1PPP/3RR1K1 w - - 0 19",
   "orient": "w",
   "line": [
    "e1e4"
   ],
   "skill": "Dalla difesa al contrattacco",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e1",
   "ok": "Esatto: Txe4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Dalla difesa al contrattacco",
     "q": "Quale frase descrive «Dalla difesa al contrattacco»?",
     "opts": [
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più.",
      "Ogni attacco ha un costo: chi ha retto la prima ondata aspetta il momento in cui quelle concessioni si possono punire."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Dalla difesa al contrattacco»: ogni attacco ha un costo: chi ha retto la prima ondata aspetta il momento in cui quelle concessioni si possono punire."
    },
    {
     "type": "play",
     "fen": "r3r1k1/p1q3pp/2p2p1Q/2b1p3/2p3R1/1P6/PBP2PPP/3R2K1 w - - 2 22",
     "orient": "w",
     "line": [
      "h6f6"
     ],
     "skill": "Dalla difesa al contrattacco",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Dxf6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "5rk1/p2qr1pp/2p5/2b1p1Q1/2R5/1P6/1BP2PPP/5RK1 b - - 6 26",
     "answer": "f2",
     "casaVuota": false,
     "skill": "Dalla difesa al contrattacco",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Axf2+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Dalla difesa al contrattacco",
     "q": "A quale argomento corrisponde: «Ogni attacco ha un costo: chi ha retto la prima ondata aspetta il momento in cui quelle concessioni si possono punire.»?",
     "opts": [
      "Case deboli e avamposti",
      "La struttura Carlsbad",
      "Dalla difesa al contrattacco"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Dalla difesa al contrattacco»."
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
