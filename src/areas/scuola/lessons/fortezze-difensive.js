/* Unità «Le fortezze difensive» (livello 6) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "fortezze-difensive",
 "livello": 6,
 "titolo": "Le fortezze difensive",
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
   "title": "Le fortezze difensive",
   "type": "theory",
   "fen": "r1r3k1/2qbbppp/p7/np2N2n/4P3/7P/PPB1RPP1/R1BQ1NK1 b - - 0 17",
   "orient": "b",
   "arrows": [
    [
     "d7",
     "h3"
    ]
   ],
   "hl": [
    "h3"
   ],
   "html": "<p>Una fortezza è una posizione in cui chi ha più materiale non riesce a far progressi, anche avendo tutto il tempo. Per costruirne una il difensore ha bisogno di tre cose: i pedoni devono essere fissi, così non ci sono rotture; i suoi pezzi devono coprire tutte le case da cui il Re nemico potrebbe entrare; e quei pezzi devono potersi muovere tra case sicure senza abbandonare il compito, per non cadere in zugzwang.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r5k1/4b1pp/p7/1p2q3/2nrP3/5P1N/PPR1Q1P1/R4NK1 b - - 0 26",
   "orient": "b",
   "arrows": [
    [
     "a8",
     "d8"
    ]
   ],
   "hl": [
    "d8"
   ],
   "html": "<p>Un pezzo che blocca un passato dalla casa davanti è alla base di molte fortezze: il pedone smette di essere una minaccia e l&#39;avversario deve cercare un&#39;altra via. E quando si deve scegliere tra tenere il materiale e raggiungere una posizione inespugnabile, a volte conviene restituire materiale.</p><div class=\"callout\">Una posizione in cui chi ha più materiale non può progredire: pedoni fissi, case d&#39;entrata coperte, pezzi che si muovono senza perdere il compito.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq b6 0 7",
   "answer": "b3",
   "casaVuota": true,
   "skill": "Le fortezze difensive",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le fortezze difensive</b>.</p>",
   "ok": "Esatto: Ab3.",
   "hint": "Una posizione in cui chi ha più materiale non può progredire: pedoni fissi, case d&#39;entrata coperte, pezzi che si muovono senza perdere il compito."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1r3k1/2qbbppp/p7/np2N2n/4P3/7P/PPB1RPP1/R1BQ1NK1 b - - 0 17",
   "orient": "b",
   "line": [
    "d7h3"
   ],
   "skill": "Le fortezze difensive",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le fortezze difensive."
   ],
   "hintSq": "d7",
   "ok": "Esatto: Axh3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r5k1/4b1pp/p7/1p2q3/2nrP3/5P1N/PPR1Q1P1/R4NK1 b - - 0 26",
   "orient": "b",
   "line": [
    "a8d8"
   ],
   "alternative": [
    "a6a5",
    "e5f6"
   ],
   "skill": "Le fortezze difensive",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "a8",
   "ok": "Esatto: Tad8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "3r2k1/2b3pp/p7/1p2q3/1P1rnP2/P3N2N/2R1Q1PK/3R4 b - - 1 35",
   "orient": "b",
   "arrows": [
    [
     "d4",
     "d1"
    ]
   ],
   "hl": [
    "d1"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2r2k1/4b1pp/p7/1p2q3/2n1P3/7N/PPR2PP1/R2Q1NK1 w - - 0 25",
   "meta": "Ed. Lasker – Em. Lasker, 1924. Una partita che mostra bene il tema «Le fortezze difensive»: una posizione in cui chi ha più materiale non può progredire: pedoni fissi, case d'entrata coperte, pezzi che si muovono senza perdere il compito.",
   "moves": [
    "Qe2",
    "Rd4",
    "f3",
    "Rad8",
    "Rac1",
    "Bc5",
    "Kh1",
    "Bb4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le fortezze difensive»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "3r2k1/2b3pp/p7/1p2q3/1P1rnP2/P3N2N/2R1Q1PK/3R4 b - - 1 35",
   "orient": "b",
   "line": [
    "d4d1"
   ],
   "alternative": [
    "e4c3"
   ],
   "skill": "Le fortezze difensive",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d4",
   "ok": "Esatto: Txd1 è la scelta della partita. Il motore preferisce di poco Cc3 (vale anche quella)."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le fortezze difensive",
     "q": "Quale frase descrive «Le fortezze difensive»?",
     "opts": [
      "Una posizione in cui chi ha più materiale non può progredire: pedoni fissi, case d'entrata coperte, pezzi che si muovono senza perdere il compito.",
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo.",
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Le fortezze difensive»: una posizione in cui chi ha più materiale non può progredire: pedoni fissi, case d'entrata coperte, pezzi che si muovono senza perdere il compito."
    },
    {
     "type": "play",
     "fen": "6k1/8/p6p/1p1q4/1P3P2/P6N/4r1PK/1Q6 w - - 0 52",
     "orient": "w",
     "line": [
      "b1g6"
     ],
     "skill": "Le fortezze difensive",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Dg6+ è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "8/2k1q3/p7/1p3Q2/1P2NP2/P3r3/6PK/8 w - - 21 64",
     "answer": "f6",
     "casaVuota": true,
     "skill": "Le fortezze difensive",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cf6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le fortezze difensive",
     "q": "A quale argomento corrisponde: «Una posizione in cui chi ha più materiale non può progredire: pedoni fissi, case d'entrata coperte, pezzi che si muovono senza perdere il compito.»?",
     "opts": [
      "Le fortezze difensive",
      "Il pedone passato protetto",
      "Il cuneo di pedone"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le fortezze difensive»."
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
