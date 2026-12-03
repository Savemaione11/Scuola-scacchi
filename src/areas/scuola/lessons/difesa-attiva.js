/* Unità «Difendersi bene» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "difesa-attiva",
 "livello": 4,
 "titolo": "Difendersi bene",
 "temi": [
  "defensiveMove",
  "quietMove"
 ],
 "copertina": {
  "fen": "rn1qkb1r/ppp2ppp/4pn2/7b/2BP4/4PN1P/PP3PP1/RNBQK2R w KQkq - 1 7",
  "orient": "w",
  "arrows": [
   [
    "b1",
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
   "title": "Difendersi bene",
   "type": "theory",
   "fen": "r2qkb1r/1ppn1pp1/p3pnp1/8/3P2P1/2N1P2P/PP3P2/R1BQKB1R b KQkq - 1 11",
   "orient": "b",
   "arrows": [
    [
     "c7",
     "c6"
    ]
   ],
   "hl": [
    "c6"
   ],
   "html": "<p>Difendersi attivamente significa rispondere a ogni minaccia con una mossa che, oltre a pararla, crea una minaccia propria o elimina un pezzo attaccante. Un attacco ha bisogno di più pezzi, e il difensore vince se riesce a ridurne il numero: scambiando un attaccante, vincendo il pedone che guida l&#39;assalto o attaccando i pezzi che lo sostengono. Il difensore passivo, che accumula pezzi accanto al proprio Re, dà all&#39;avversario tutto il tempo per portare altre forze.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2kr3r/1pqnbpp1/pnp1p1p1/6P1/3P1PQ1/2N1P2P/PP4B1/1RB2RK1 b - - 4 17",
   "orient": "b",
   "arrows": [
    [
     "c8",
     "b8"
    ]
   ],
   "hl": [
    "b8"
   ],
   "html": "<p>Prima di scegliere ci si chiede quale pezzo avversario è indispensabile all&#39;attacco e come attaccarlo o scambiarlo. Anche il Re può partecipare: se le linee d&#39;attacco convergono sul suo rifugio, a volte è più sicuro qualche casa più in là, protetto dai suoi pezzi.</p><div class=\"callout\">Difendere non vuol dire solo ritirarsi: contromosse, mosse tranquille e contrattacchi che risolvono il problema.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rn1qkb1r/ppp2ppp/4pn2/7b/2BP4/4PN1P/PP3PP1/RNBQK2R w KQkq - 1 7",
   "answer": "c3",
   "casaVuota": true,
   "skill": "Difendersi bene",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>difendersi bene</b>.</p>",
   "ok": "Esatto: Cc3.",
   "hint": "Difendere non vuol dire solo ritirarsi: contromosse, mosse tranquille e contrattacchi che risolvono il problema."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2qkb1r/1ppn1pp1/p3pnp1/8/3P2P1/2N1P2P/PP3P2/R1BQKB1R b KQkq - 1 11",
   "orient": "b",
   "line": [
    "c7c6"
   ],
   "alternative": [
    "f6d5",
    "f8e7"
   ],
   "skill": "Difendersi bene",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: difendersi bene."
   ],
   "hintSq": "c7",
   "ok": "Esatto: c6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2kr3r/1pqnbpp1/pnp1p1p1/6P1/3P1PQ1/2N1P2P/PP4B1/1RB2RK1 b - - 4 17",
   "orient": "b",
   "line": [
    "c8b8"
   ],
   "skill": "Difendersi bene",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c8",
   "ok": "Esatto: Rb8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "3r3r/kpqnb1p1/p1p1p1p1/3n1pP1/N2P1P2/4P2P/P2B2B1/1RR1Q1K1 b - - 5 23",
   "orient": "b",
   "arrows": [
    [
     "e7",
     "a3"
    ]
   ],
   "hl": [
    "a3"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r3k2r/1pqnbpp1/pnp1p1p1/6P1/3P1P2/2N1P2P/PP4B1/R1BQ1RK1 w kq - 1 16",
   "meta": "Kasparov – Petrosian, 1981. Una partita che mostra bene il tema «La difesa attiva»: rispondere a ogni minaccia con una mossa che, oltre a pararla, minaccia a sua volta o elimina un attaccante.",
   "moves": [
    "Qg4",
    "O-O-O",
    "Rb1",
    "Kb8",
    "b4",
    "Nd5",
    "Na4",
    "f5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «difendersi bene»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "3r3r/kpqnb1p1/p1p1p1p1/3n1pP1/N2P1P2/4P2P/P2B2B1/1RR1Q1K1 b - - 5 23",
   "orient": "b",
   "line": [
    "e7a3"
   ],
   "alternative": [
    "d8b8"
   ],
   "skill": "Difendersi bene",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e7",
   "ok": "Esatto: Aa3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Difendersi bene",
     "q": "Quale frase descrive «Difendersi bene»?",
     "opts": [
      "Combinazioni con sacrifici che portano al matto in tre: si allena la visione di sequenze forzate.",
      "Un metodo per rivedere le partite: prima da soli, poi con il motore, annotando i temi che tornano.",
      "Difendere non vuol dire solo ritirarsi: contromosse, mosse tranquille e contrattacchi che risolvono il problema."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Difendersi bene»: difendere non vuol dire solo ritirarsi: contromosse, mosse tranquille e contrattacchi che risolvono il problema."
    },
    {
     "type": "play",
     "fen": "1r5r/kp1nq1p1/p1pbp1p1/3n1pP1/N2P1P2/1R1QP2P/P1RB2B1/6K1 w - - 14 28",
     "orient": "w",
     "line": [
      "a4b2"
     ],
     "alternative": [
      "c2c1",
      "b3b1"
     ],
     "skill": "Difendersi bene",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Cb2 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "r1r1q3/2bn2p1/p1kBp1p1/3n1pP1/2pP1P2/R3P2P/R5B1/1Q4K1 w - - 0 37",
     "answer": "a6",
     "casaVuota": false,
     "skill": "Difendersi bene",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Txa6+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Difendersi bene",
     "q": "A quale argomento corrisponde: «Difendere non vuol dire solo ritirarsi: contromosse, mosse tranquille e contrattacchi che risolvono il problema.»?",
     "opts": [
      "Matto in tre mosse",
      "Analizzare le proprie partite",
      "Difendersi bene"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Difendersi bene»."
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
