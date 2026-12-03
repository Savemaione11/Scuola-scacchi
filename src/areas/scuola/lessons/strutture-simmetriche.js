/* Unità «Le strutture simmetriche» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "strutture-simmetriche",
 "livello": 4,
 "titolo": "Le strutture simmetriche",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbqkb1r/1p3ppp/p3pn2/2p5/2BP4/4PN2/PP3PPP/RNBQ1RK1 w kq c6 0 7",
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
   "title": "Le strutture simmetriche",
   "type": "theory",
   "fen": "r1b1k2r/1p1n1ppp/p3pn2/2b5/8/4PN2/PP2BPPP/RNBR2K1 w kq - 2 10",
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
   "html": "<p>Una struttura è simmetrica quando i pedoni stanno sulle stesse colonne per entrambi. Senza debolezze da attaccare fanno la differenza i pezzi: chi è più sviluppato, chi controlla la colonna aperta, quali pezzi leggeri restano, dove sono i Re. Il vantaggio è di solito piccolo e il piano consiste nel farlo crescere.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r6r/3nkppp/pp2pn2/2bbN3/8/1P2PN2/PB2BPPP/R2R2K1 b - - 4 14",
   "orient": "b",
   "arrows": [
    [
     "d7",
     "e5"
    ]
   ],
   "hl": [
    "e5"
   ],
   "html": "<p>Prima si migliorano i pezzi, poi si cerca una spinta di pedone che rompa la simmetria a proprio favore: guadagnare spazio, togliere case ai pezzi avversari o aprire una linea. La rottura ha un rischio, perché il pedone che avanza lascia case dietro di sé, quindi si fa quando i pezzi sono pronti a sfruttare ciò che si apre.</p><div class=\"callout\">Senza debolezze nei pedoni decidono i pezzi: si migliora la posizione e poi si rompe la simmetria al momento giusto.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqkb1r/1p3ppp/p3pn2/2p5/2BP4/4PN2/PP3PPP/RNBQ1RK1 w kq c6 0 7",
   "answer": "c5",
   "casaVuota": false,
   "skill": "Le strutture simmetriche",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le strutture simmetriche</b>.</p>",
   "ok": "Esatto: dxc5.",
   "hint": "Senza debolezze nei pedoni decidono i pezzi: si migliora la posizione e poi si rompe la simmetria al momento giusto."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b1k2r/1p1n1ppp/p3pn2/2b5/8/4PN2/PP2BPPP/RNBR2K1 w kq - 2 10",
   "orient": "w",
   "line": [
    "b1d2"
   ],
   "alternative": [
    "f3d4",
    "f3d2"
   ],
   "skill": "Le strutture simmetriche",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le strutture simmetriche."
   ],
   "hintSq": "b1",
   "ok": "Esatto: Cbd2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r6r/3nkppp/pp2pn2/2bbN3/8/1P2PN2/PB2BPPP/R2R2K1 b - - 4 14",
   "orient": "b",
   "line": [
    "d7e5"
   ],
   "alternative": [
    "h8g8",
    "h8c8"
   ],
   "skill": "Le strutture simmetriche",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d7",
   "ok": "Esatto: Cxe5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r6r/1b2kppp/pp1bpn2/8/8/1P1NPP2/PB2B1PP/R2R2K1 b - - 0 17",
   "orient": "b",
   "arrows": [
    [
     "h8",
     "c8"
    ]
   ],
   "hl": [
    "c8"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r3k2r/3n1ppp/pp2pn2/2bb4/2N5/1P2PN2/P3BPPP/R1BR2K1 w kq - 1 13",
   "meta": "Malakhov – Narciso Dublan, 2004. Una partita che mostra bene il tema «Le strutture simmetriche»: senza debolezze nei pedoni decidono i pezzi: si migliora la posizione e poi si rompe la simmetria al momento giusto.",
   "moves": [
    "Bb2",
    "Ke7",
    "Nce5",
    "Nxe5",
    "Nxe5",
    "Bb7",
    "Nd3",
    "Bd6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le strutture simmetriche»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r6r/1b2kppp/pp1bpn2/8/8/1P1NPP2/PB2B1PP/R2R2K1 b - - 0 17",
   "orient": "b",
   "line": [
    "h8c8"
   ],
   "alternative": [
    "h8d8"
   ],
   "skill": "Le strutture simmetriche",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "h8",
   "ok": "Esatto: Thc8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le strutture simmetriche",
     "q": "Quale frase descrive «Le strutture simmetriche»?",
     "opts": [
      "Senza debolezze nei pedoni decidono i pezzi: si migliora la posizione e poi si rompe la simmetria al momento giusto.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Le strutture simmetriche»: senza debolezze nei pedoni decidono i pezzi: si migliora la posizione e poi si rompe la simmetria al momento giusto."
    },
    {
     "type": "play",
     "fen": "r1r1k3/5p1p/p1bBpnp1/8/P3P3/5P2/4B1PP/2RR2K1 w - - 3 25",
     "orient": "w",
     "line": [
      "d1d4"
     ],
     "alternative": [
      "c1c4"
     ],
     "skill": "Le strutture simmetriche",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Td4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "b1rk4/1R1n1p1p/p2Bp1p1/P7/B3P3/5P2/6PP/3R2K1 b - - 0 32",
     "answer": "b7",
     "casaVuota": false,
     "skill": "Le strutture simmetriche",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Axb7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le strutture simmetriche",
     "q": "A quale argomento corrisponde: «Senza debolezze nei pedoni decidono i pezzi: si migliora la posizione e poi si rompe la simmetria al momento giusto.»?",
     "opts": [
      "Le strutture simmetriche",
      "Le catene di pedoni",
      "Le isole di pedoni"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le strutture simmetriche»."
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
