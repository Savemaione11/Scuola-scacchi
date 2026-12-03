/* Unità «Le catene di pedoni» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "catene-di-pedoni",
 "livello": 4,
 "titolo": "Le catene di pedoni",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r3kbnr/pp1b1ppp/1qn1p3/2ppP3/3P4/2PB1N2/PP3PPP/RNBQK2R w KQkq - 5 7",
  "orient": "w",
  "arrows": [
   [
    "d4",
    "c5"
   ]
  ],
  "hl": [
   "c5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Le catene di pedoni",
   "type": "theory",
   "fen": "r3k2r/pp1bb1pp/1q2pn2/3pB3/1P6/2PB4/P4PPP/RN1Q1RK1 w kq - 1 13",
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
   "html": "<p>Una catena è una diagonale di pedoni che si difendono a vicenda, come d4-e5 nella Francese. Il pedone più indietro, la base, non ha difensori; quello più avanzato, la testa, guadagna spazio. La catena punta verso un&#39;ala, che è quella in cui il suo proprietario ha spazio per attaccare.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2r2rk1/pp1b2pp/1q1bpn2/3pB3/1P6/2PB1N2/P3QPPP/R4RK1 w - - 7 16",
   "orient": "w",
   "arrows": [
    [
     "e5",
     "d4"
    ]
   ],
   "hl": [
    "d4"
   ],
   "html": "<p>Da qui due regole classiche. Ognuno attacca sull&#39;ala verso cui puntano i suoi pedoni. L&#39;attacco più efficace contro una catena è sulla base, perché se cade la base cade tutto. Sono punti di partenza: la posizione dei Re, le colonne che si aprono e gli Alfieri chiusi dietro ai pedoni possono cambiare il piano.</p><div class=\"callout\">Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r3kbnr/pp1b1ppp/1qn1p3/2ppP3/3P4/2PB1N2/PP3PPP/RNBQK2R w KQkq - 5 7",
   "answer": "c5",
   "casaVuota": false,
   "skill": "Le catene di pedoni",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le catene di pedoni</b>.</p>",
   "ok": "Esatto: dxc5.",
   "hint": "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r3k2r/pp1bb1pp/1q2pn2/3pB3/1P6/2PB4/P4PPP/RN1Q1RK1 w kq - 1 13",
   "orient": "w",
   "line": [
    "b1d2"
   ],
   "skill": "Le catene di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le catene di pedoni."
   ],
   "hintSq": "b1",
   "ok": "Esatto: Cd2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2r2rk1/pp1b2pp/1q1bpn2/3pB3/1P6/2PB1N2/P3QPPP/R4RK1 w - - 7 16",
   "orient": "w",
   "line": [
    "e5d4"
   ],
   "skill": "Le catene di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e5",
   "ok": "Esatto: Ad4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2r1brk1/ppq3pp/4pn2/3pb3/1P1B4/2PB4/P3QPPP/4RRK1 w - - 0 19",
   "orient": "w",
   "arrows": [
    [
     "d4",
     "e5"
    ]
   ],
   "hl": [
    "e5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r4rk1/pp1bb1pp/1q2pn2/3pB3/1P6/2PB1N2/P4PPP/R2Q1RK1 b - - 4 14",
   "meta": "Nimzowitsch – Salwe, 1911. Una partita che mostra bene il tema «Le catene di pedoni»: una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base.",
   "moves": [
    "Bd6",
    "Qe2",
    "Rac8",
    "Bd4",
    "Qc7",
    "Ne5",
    "Be8",
    "Rae1"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le catene di pedoni»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2r1brk1/ppq3pp/4pn2/3pb3/1P1B4/2PB4/P3QPPP/4RRK1 w - - 0 19",
   "orient": "w",
   "line": [
    "d4e5"
   ],
   "skill": "Le catene di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d4",
   "ok": "Esatto: Axe5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le catene di pedoni",
     "q": "Quale frase descrive «Le catene di pedoni»?",
     "opts": [
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più.",
      "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Le catene di pedoni»: una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base."
    },
    {
     "type": "play",
     "fen": "7k/p2br1p1/1p1q1nB1/4p1B1/1P1p4/2R5/P1Q2PPP/4R1K1 b - - 0 29",
     "orient": "b",
     "line": [
      "d4c3"
     ],
     "skill": "Le catene di pedoni",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: dxc3 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "4bk2/p3r1p1/1p3n2/4pB2/1P1q3B/P1Q5/5PPP/4R1K1 w - - 5 34",
     "answer": "d4",
     "casaVuota": false,
     "skill": "Le catene di pedoni",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dxd4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le catene di pedoni",
     "q": "A quale argomento corrisponde: «Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base.»?",
     "opts": [
      "Case deboli e avamposti",
      "La struttura Carlsbad",
      "Le catene di pedoni"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le catene di pedoni»."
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
