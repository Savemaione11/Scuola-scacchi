/* Unità «Torre attiva contro Torre passiva» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "torre-attiva-contro-passiva",
 "livello": 5,
 "titolo": "Torre attiva contro Torre passiva",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bq1rk1/pppp1ppp/2n2n2/1B2p3/4P3/2bP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7",
  "orient": "w",
  "arrows": [
   [
    "b2",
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
   "title": "Torre attiva contro Torre passiva",
   "type": "theory",
   "fen": "r1b2rk1/p1p1qpp1/2pp1B1p/4p3/4P3/2PP1N2/P1P2PPP/R1Q2RK1 b - - 0 11",
   "orient": "b",
   "arrows": [
    [
     "e7",
     "f6"
    ]
   ],
   "hl": [
    "f6"
   ],
   "html": "<p>Una Torre è attiva quando attacca: un pedone, il Re o una traversa avversaria. È passiva quando il suo solo compito è difendere. La differenza si vede soprattutto nei finali, ma comincia nel mediogioco, quando una Torre trova la strada nel campo nemico e l&#39;altra resta murata dietro un pedone.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r4rk1/p1pb1pp1/3p1q1p/8/3pP3/4QN2/P1P2PPP/RR4K1 w - - 0 16",
   "orient": "w",
   "arrows": [
    [
     "f3",
     "d4"
    ]
   ],
   "hl": [
    "d4"
   ],
   "html": "<p>Le Torri non arrivano sempre per una colonna aperta: possono salire lungo una traversa, la terza o la quarta, e spostarsi di lato verso l&#39;ala del bersaglio: è il sollevamento della Torre. Una volta dentro, la Torre attiva lega i pezzi nemici alla difesa. Regola pratica: a ogni mossa chiedersi che cosa sta attaccando ciascuna Torre.</p><div class=\"callout\">Una Torre è attiva se attacca qualcosa, passiva se può solo difendere: la differenza decide molti finali.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bq1rk1/pppp1ppp/2n2n2/1B2p3/4P3/2bP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7",
   "answer": "c3",
   "casaVuota": false,
   "skill": "Torre attiva contro Torre passiva",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>Torre attiva contro Torre passiva</b>.</p>",
   "ok": "Esatto: bxc3.",
   "hint": "Una Torre è attiva se attacca qualcosa, passiva se può solo difendere: la differenza decide molti finali."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b2rk1/p1p1qpp1/2pp1B1p/4p3/4P3/2PP1N2/P1P2PPP/R1Q2RK1 b - - 0 11",
   "orient": "b",
   "line": [
    "e7f6"
   ],
   "skill": "Torre attiva contro Torre passiva",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: Torre attiva contro Torre passiva."
   ],
   "hintSq": "e7",
   "ok": "Esatto: Dxf6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r4rk1/p1pb1pp1/3p1q1p/8/3pP3/4QN2/P1P2PPP/RR4K1 w - - 0 16",
   "orient": "w",
   "line": [
    "f3d4"
   ],
   "alternative": [
    "e3d4"
   ],
   "skill": "Torre attiva contro Torre passiva",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Cxd4 è la scelta della partita. Il motore preferisce di poco Dxd4 (vale anche quella)."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "6k1/p1p2pp1/3pbq1p/4r3/3NP3/2P1QP2/r3R1PP/3R2K1 b - - 1 23",
   "orient": "b",
   "arrows": [
    [
     "e5",
     "a5"
    ]
   ],
   "hl": [
    "a5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r4rk1/p1pb1pp1/3p1q1p/2p1p3/3PP3/2P1QN2/P1P2PPP/RR4K1 b - - 0 14",
   "meta": "Trifunovic – Pachman, 1947. Una partita che mostra bene il tema «Torre attiva contro Torre passiva»: una Torre è attiva se attacca qualcosa, passiva se può solo difendere: la differenza decide molti finali.",
   "moves": [
    "cxd4",
    "cxd4",
    "exd4",
    "Nxd4",
    "Rfe8",
    "Re1",
    "Rab8",
    "Nb3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «Torre attiva contro Torre passiva»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "6k1/p1p2pp1/3pbq1p/4r3/3NP3/2P1QP2/r3R1PP/3R2K1 b - - 1 23",
   "orient": "b",
   "line": [
    "e5a5"
   ],
   "alternative": [
    "a2e2"
   ],
   "skill": "Torre attiva contro Torre passiva",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e5",
   "ok": "Esatto: Tea5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Torre attiva contro Torre passiva",
     "q": "Quale frase descrive «Torre attiva contro Torre passiva»?",
     "opts": [
      "Una Torre è attiva se attacca qualcosa, passiva se può solo difendere: la differenza decide molti finali.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Torre attiva contro Torre passiva»: una Torre è attiva se attacca qualcosa, passiva se può solo difendere: la differenza decide molti finali."
    },
    {
     "type": "play",
     "fen": "6k1/p4pp1/3p3p/2p5/4P1P1/1qP1QPK1/r6P/2R5 w - - 10 34",
     "orient": "w",
     "line": [
      "e3g1"
     ],
     "alternative": [
      "c1f1"
     ],
     "skill": "Torre attiva contro Torre passiva",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Dg1 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "6k1/p4pp1/7p/2R1p3/6P1/5PK1/r2q3P/6Q1 b - - 0 38",
     "answer": "f4",
     "casaVuota": true,
     "skill": "Torre attiva contro Torre passiva",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Df4+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Torre attiva contro Torre passiva",
     "q": "A quale argomento corrisponde: «Una Torre è attiva se attacca qualcosa, passiva se può solo difendere: la differenza decide molti finali.»?",
     "opts": [
      "Torre attiva contro Torre passiva",
      "Le catene di pedoni",
      "Le isole di pedoni"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Torre attiva contro Torre passiva»."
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
