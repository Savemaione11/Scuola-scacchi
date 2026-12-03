/* Unità «Le debolezze dell'arrocco» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "debolezze-re-arroccato",
 "livello": 5,
 "titolo": "Le debolezze dell'arrocco",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/pp1n1ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R w KQkq - 3 7",
  "orient": "w",
  "arrows": [
   [
    "e3",
    "e4"
   ]
  ],
  "hl": [
   "e4"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Le debolezze dell'arrocco",
   "type": "theory",
   "fen": "r1bqk2r/pp1n1ppp/2pbpn2/8/2PPN3/3B1N2/PP3PPP/R1BQK2R b KQkq - 0 8",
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
   "html": "<p>Il Re arroccato è protetto da tre pedoni e quasi sempre da un Cavallo in f3 o f6. Ogni avanzata di quei pedoni crea case deboli accanto al Re, e ogni difensore che scompare lascia case senza guardia. Le debolezze dell&#39;arrocco sono le case che i pezzi attaccanti possono raggiungere.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1bqk2r/pp3ppp/2pbpn2/8/2PPB3/5N2/PP3PPP/R1BQK2R w KQkq - 1 10",
   "orient": "w",
   "arrows": [
    [
     "e4",
     "c2"
    ]
   ],
   "hl": [
    "c2"
   ],
   "html": "<p>L&#39;attacco segue un ordine. Prima si aprono linee con i pedoni: con arrocchi opposti l&#39;attaccante può avanzarli senza esporre il proprio Re. Poi si elimina il difensore chiave, spesso il Cavallo in f6, che protegge h7. Infine si portano i pezzi pesanti sulle colonne aperte o con una Torre che sale in terza o quarta traversa.</p><div class=\"callout\">Ogni avanzata dei pedoni davanti al Re crea case deboli: l&#39;attacco apre linee, elimina il difensore chiave e porta i pezzi pesanti.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pp1n1ppp/2pbpn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R w KQkq - 3 7",
   "answer": "e4",
   "casaVuota": true,
   "skill": "Le debolezze dell'arrocco",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le debolezze dell&#39;arrocco</b>.</p>",
   "ok": "Esatto: e4.",
   "hint": "Ogni avanzata dei pedoni davanti al Re crea case deboli: l&#39;attacco apre linee, elimina il difensore chiave e porta i pezzi pesanti."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqk2r/pp1n1ppp/2pbpn2/8/2PPN3/3B1N2/PP3PPP/R1BQK2R b KQkq - 0 8",
   "orient": "b",
   "line": [
    "f6e4"
   ],
   "alternative": [
    "d6e7"
   ],
   "skill": "Le debolezze dell'arrocco",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le debolezze dell&#39;arrocco."
   ],
   "hintSq": "f6",
   "ok": "Esatto: Cxe4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1bqk2r/pp3ppp/2pbpn2/8/2PPB3/5N2/PP3PPP/R1BQK2R w KQkq - 1 10",
   "orient": "w",
   "line": [
    "e4c2"
   ],
   "alternative": [
    "e4b1"
   ],
   "skill": "Le debolezze dell'arrocco",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e4",
   "ok": "Esatto: Ac2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r1b2rk1/p1q2ppp/4pn2/2p1N3/2P3P1/4Q3/PPB2P1P/2KR3R b - g3 0 17",
   "orient": "b",
   "arrows": [
    [
     "a8",
     "b8"
    ]
   ],
   "hl": [
    "b8"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bqk2r/pp1n1ppp/2pbpn2/8/2PPN3/3B1N2/PP3PPP/R1BQK2R b KQkq - 0 8",
   "meta": "Szabó – Bisguier, 1955. Una partita che mostra bene il tema «Le debolezze dell'arrocco»: ogni avanzata dei pedoni davanti al Re crea case deboli: l'attacco apre linee, elimina il difensore chiave e porta i pezzi pesanti.",
   "moves": [
    "Nxe4",
    "Bxe4",
    "Nf6",
    "Bc2",
    "Bb4+",
    "Bd2",
    "Bxd2+",
    "Qxd2"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le debolezze dell'arrocco»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r1b2rk1/p1q2ppp/4pn2/2p1N3/2P3P1/4Q3/PPB2P1P/2KR3R b - g3 0 17",
   "orient": "b",
   "line": [
    "a8b8"
   ],
   "alternative": [
    "f6d7"
   ],
   "skill": "Le debolezze dell'arrocco",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a8",
   "ok": "Esatto: Tb8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le debolezze dell'arrocco",
     "q": "Quale frase descrive «Le debolezze dell'arrocco»?",
     "opts": [
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo.",
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.",
      "Ogni avanzata dei pedoni davanti al Re crea case deboli: l'attacco apre linee, elimina il difensore chiave e porta i pezzi pesanti."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Le debolezze dell'arrocco»: ogni avanzata dei pedoni davanti al Re crea case deboli: l'attacco apre linee, elimina il difensore chiave e porta i pezzi pesanti."
    },
    {
     "type": "play",
     "fen": "1rb2rk1/p4ppp/1q2pn2/2p1N3/2P3P1/4Q3/PPB2P1P/2KR2R1 w - - 3 19",
     "orient": "w",
     "line": [
      "b2b3"
     ],
     "skill": "Le debolezze dell'arrocco",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: b3 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "2b1nr2/pr3ppk/1q2p3/2p1N1P1/2P5/1P2Q3/P4P1P/2KR2R1 w - - 0 22",
     "answer": "h3",
     "casaVuota": true,
     "skill": "Le debolezze dell'arrocco",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dh3+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le debolezze dell'arrocco",
     "q": "A quale argomento corrisponde: «Ogni avanzata dei pedoni davanti al Re crea case deboli: l'attacco apre linee, elimina il difensore chiave e porta i pezzi pesanti.»?",
     "opts": [
      "Il pedone passato protetto",
      "Il cuneo di pedone",
      "Le debolezze dell'arrocco"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le debolezze dell'arrocco»."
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
