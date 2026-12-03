/* Unità «Il pezzo cattivo dell'avversario: non scambiarlo» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "pezzo-cattivo-avversario",
 "livello": 5,
 "titolo": "Il pezzo cattivo dell'avversario: non scambiarlo",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r2qkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/3QPN2/PP3PPP/RNB2RK1 b kq - 0 8",
  "orient": "b",
  "arrows": [
   [
    "f6",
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
   "title": "Il pezzo cattivo dell'avversario: non scambiarlo",
   "type": "theory",
   "fen": "r2qkb1r/pp3ppp/2p1pn2/3p4/2PPn3/3QP3/PP1N1PPP/RNB2RK1 w kq - 3 10",
   "orient": "w",
   "arrows": [
    [
     "b1",
     "c3"
    ]
   ],
   "hl": [
    "c3"
   ],
   "html": "<p>Se un pezzo avversario è cattivo, lo si lascia in scacchiera. Ogni scambio in cui interviene toglie un problema al difensore e restituisce libertà agli altri pezzi. Di solito si fa il contrario: si scambiano i pezzi attivi dell&#39;avversario, si tiene quello cattivo e si gioca dove non può aiutare.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2qk2r/pp2bppp/2p1pn2/8/2PPp3/2NQ4/PP1B1PPP/R4RK1 w kq - 0 13",
   "orient": "w",
   "arrows": [
    [
     "c3",
     "e4"
    ]
   ],
   "hl": [
    "e4"
   ],
   "html": "<p>Non è un divieto assoluto. Se catturarlo vince materiale, o se sta per liberarsi, lo scambio può essere buono. Ma finché resta chiuso, ogni mossa che lo tiene lì è una mossa guadagnata. Il piano ha tre passi: fissare i pedoni che lo chiudono, aprire il gioco sull&#39;altra ala e costringere l&#39;avversario a difendersi con i pezzi che ha.</p><div class=\"callout\">Un pezzo avversario chiuso è un problema suo: ogni scambio che lo coinvolge lo aiuta.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r2qkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/3QPN2/PP3PPP/RNB2RK1 b kq - 0 8",
   "answer": "e4",
   "casaVuota": true,
   "skill": "Il pezzo cattivo dell'avversario: non scambiarlo",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il pezzo cattivo dell&#39;avversario: non scambiarlo</b>.</p>",
   "ok": "Esatto: Ce4.",
   "hint": "Un pezzo avversario chiuso è un problema suo: ogni scambio che lo coinvolge lo aiuta."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2qkb1r/pp3ppp/2p1pn2/3p4/2PPn3/3QP3/PP1N1PPP/RNB2RK1 w kq - 3 10",
   "orient": "w",
   "line": [
    "b1c3"
   ],
   "alternative": [
    "d2e4",
    "c4c5"
   ],
   "skill": "Il pezzo cattivo dell'avversario: non scambiarlo",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il pezzo cattivo dell&#39;avversario: non scambiarlo."
   ],
   "hintSq": "b1",
   "ok": "Esatto: Cc3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2qk2r/pp2bppp/2p1pn2/8/2PPp3/2NQ4/PP1B1PPP/R4RK1 w kq - 0 13",
   "orient": "w",
   "line": [
    "c3e4"
   ],
   "alternative": [
    "d3e3"
   ],
   "skill": "Il pezzo cattivo dell'avversario: non scambiarlo",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c3",
   "ok": "Esatto: Cxe4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "3r2k1/p2r1pp1/2p1pb2/1p3q1p/1PPP1P2/2B2Q2/P2R2PP/3R2K1 b - - 1 23",
   "orient": "b",
   "arrows": [
    [
     "b5",
     "c4"
    ]
   ],
   "hl": [
    "c4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2qkb1r/pp3ppp/2p1pn2/3p4/2PP4/2NQP3/PP1B1PPP/R4RK1 b kq - 0 11",
   "meta": "Kmoch – Alekhine, 1927. Una partita che mostra bene il tema «Il pezzo cattivo dell'avversario: non scambiarlo»: un pezzo avversario chiuso è un problema suo: ogni scambio che lo coinvolge lo aiuta.",
   "moves": [
    "Be7",
    "e4",
    "dxe4",
    "Nxe4",
    "O-O",
    "Bc3",
    "Qc7",
    "Rad1"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il pezzo cattivo dell'avversario: non scambiarlo»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "3r2k1/p2r1pp1/2p1pb2/1p3q1p/1PPP1P2/2B2Q2/P2R2PP/3R2K1 b - - 1 23",
   "orient": "b",
   "line": [
    "b5c4"
   ],
   "skill": "Il pezzo cattivo dell'avversario: non scambiarlo",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b5",
   "ok": "Esatto: bxc4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il pezzo cattivo dell'avversario: non scambiarlo",
     "q": "Quale frase descrive «Il pezzo cattivo dell'avversario: non scambiarlo»?",
     "opts": [
      "Un pezzo avversario chiuso è un problema suo: ogni scambio che lo coinvolge lo aiuta.",
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Il pezzo cattivo dell'avversario: non scambiarlo»: un pezzo avversario chiuso è un problema suo: ogni scambio che lo coinvolge lo aiuta."
    },
    {
     "type": "play",
     "fen": "3r2k1/p2r1pp1/5b2/4p2p/1P1P1q2/2B5/P2RQ1PP/3R2K1 b - - 1 26",
     "orient": "b",
     "line": [
      "e5d4"
     ],
     "alternative": [
      "f6g5"
     ],
     "skill": "Il pezzo cattivo dell'avversario: non scambiarlo",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: exd4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "6k1/p2R1pp1/5b2/7p/1P3q2/2p5/P3Q1PP/6K1 b - - 0 29",
     "answer": "d4",
     "casaVuota": true,
     "skill": "Il pezzo cattivo dell'avversario: non scambiarlo",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Ad4+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il pezzo cattivo dell'avversario: non scambiarlo",
     "q": "A quale argomento corrisponde: «Un pezzo avversario chiuso è un problema suo: ogni scambio che lo coinvolge lo aiuta.»?",
     "opts": [
      "Il pezzo cattivo dell'avversario: non scambiarlo",
      "Case deboli e avamposti",
      "La struttura Carlsbad"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il pezzo cattivo dell'avversario: non scambiarlo»."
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
