/* Unità «Due pezzi leggeri contro una Torre» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "due-pezzi-leggeri-contro-torre",
 "livello": 5,
 "titolo": "Due pezzi leggeri contro una Torre",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/1ppp1ppp/p1n5/8/B2pn3/5N2/PPP2PPP/RNBQ1RK1 w kq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "f1",
    "e1"
   ]
  ],
  "hl": [
   "e1"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Due pezzi leggeri contro una Torre",
   "type": "theory",
   "fen": "r1b1k2r/1pp2ppp/p1N5/3p4/B3R2q/8/PPP2PPb/RNBQ3K b kq - 0 11",
   "orient": "b",
   "arrows": [
    [
     "d5",
     "e4"
    ]
   ],
   "hl": [
    "e4"
   ],
   "html": "<p>Due pezzi leggeri valgono un po&#39; più di una Torre, e nel mediogioco sono quasi sempre più forti: si proteggono a vicenda, attaccano case di entrambi i colori e creano doppie minacce. La Torre ha bisogno di colonne aperte e di bersagli fissi; senza, si riduce a dare scacchi. Per questo di solito la Torre porta in dote uno o due pedoni.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1bk3r/1pp2ppp/p7/8/B3p3/8/PPP2PPK/RNB5 b - - 0 14",
   "orient": "b",
   "arrows": [
    [
     "c8",
     "e6"
    ]
   ],
   "hl": [
    "e6"
   ],
   "html": "<p>Chi ha i pezzi leggeri coordina i due pezzi, conquista i pedoni deboli che sono la compensazione avversaria e crea un passato scortato da entrambi. Chi ha la Torre cerca il contrario: passati propri, pezzi avversari separati e, nel finale, la possibilità di scambiare gli ultimi pedoni.</p><div class=\"callout\">Nel mediogioco due pezzi leggeri valgono di solito più di una Torre: si proteggono, attaccano su entrambi i colori e creano doppie minacce.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqkb1r/1ppp1ppp/p1n5/8/B2pn3/5N2/PPP2PPP/RNBQ1RK1 w kq - 0 7",
   "answer": "e1",
   "casaVuota": true,
   "skill": "Due pezzi leggeri contro una Torre",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>due pezzi leggeri contro una Torre</b>.</p>",
   "ok": "Esatto: Te1.",
   "hint": "Nel mediogioco due pezzi leggeri valgono di solito più di una Torre: si proteggono, attaccano su entrambi i colori e creano doppie minacce."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b1k2r/1pp2ppp/p1N5/3p4/B3R2q/8/PPP2PPb/RNBQ3K b kq - 0 11",
   "orient": "b",
   "line": [
    "d5e4"
   ],
   "alternative": [
    "h4e4"
   ],
   "skill": "Due pezzi leggeri contro una Torre",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: due pezzi leggeri contro una Torre."
   ],
   "hintSq": "d5",
   "ok": "Esatto: dxe4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1bk3r/1pp2ppp/p7/8/B3p3/8/PPP2PPK/RNB5 b - - 0 14",
   "orient": "b",
   "line": [
    "c8e6"
   ],
   "skill": "Due pezzi leggeri contro una Torre",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c8",
   "ok": "Esatto: Ae6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r6r/1pp1k3/p3b1p1/5P2/B3p2p/2N1B3/PPP2P1K/R7 b - - 1 20",
   "orient": "b",
   "arrows": [
    [
     "g6",
     "f5"
    ]
   ],
   "hl": [
    "f5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bqk2r/1pp2ppp/p1N5/8/B3p3/8/PPP2PPb/RNB4K w kq - 0 13",
   "meta": "Capablanca – Lasker, 1915. Una partita che mostra bene il tema «Due pezzi leggeri contro una Torre»: nel mediogioco due pezzi leggeri valgono di solito più di una Torre: si proteggono, attaccano su entrambi i colori e creano doppie minacce.",
   "moves": [
    "Nxd8+",
    "Kxd8",
    "Kxh2",
    "Be6",
    "Be3",
    "f5",
    "Nc3",
    "Ke7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «due pezzi leggeri contro una Torre»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r6r/1pp1k3/p3b1p1/5P2/B3p2p/2N1B3/PPP2P1K/R7 b - - 1 20",
   "orient": "b",
   "line": [
    "g6f5"
   ],
   "skill": "Due pezzi leggeri contro una Torre",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "g6",
   "ok": "Esatto: gxf5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Due pezzi leggeri contro una Torre",
     "q": "Quale frase descrive «Due pezzi leggeri contro una Torre»?",
     "opts": [
      "Nel mediogioco due pezzi leggeri valgono di solito più di una Torre: si proteggono, attaccano su entrambi i colori e creano doppie minacce.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Due pezzi leggeri contro una Torre»: nel mediogioco due pezzi leggeri valgono di solito più di una Torre: si proteggono, attaccano su entrambi i colori e creano doppie minacce."
    },
    {
     "type": "play",
     "fen": "r6r/2p1k3/p7/1p3p2/4p2p/1P2B3/1PP1NP1K/R7 b - - 0 23",
     "orient": "b",
     "line": [
      "h8g8"
     ],
     "alternative": [
      "e7f7",
      "h8d8"
     ],
     "skill": "Due pezzi leggeri contro una Torre",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Thg8 è la scelta della partita. Il motore preferisce di poco h3.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "6r1/2pk4/8/pp3N2/4p2p/1P2B3/1PP2P1K/8 w - - 0 28",
     "answer": "h4",
     "casaVuota": false,
     "skill": "Due pezzi leggeri contro una Torre",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cxh4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Due pezzi leggeri contro una Torre",
     "q": "A quale argomento corrisponde: «Nel mediogioco due pezzi leggeri valgono di solito più di una Torre: si proteggono, attaccano su entrambi i colori e creano doppie minacce.»?",
     "opts": [
      "Due pezzi leggeri contro una Torre",
      "Le catene di pedoni",
      "Le isole di pedoni"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Due pezzi leggeri contro una Torre»."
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
