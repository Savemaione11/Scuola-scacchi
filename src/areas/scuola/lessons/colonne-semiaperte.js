/* Unità «Le colonne semiaperte» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "colonne-semiaperte",
 "livello": 5,
 "titolo": "Le colonne semiaperte",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/pppnbppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq - 1 7",
  "orient": "w",
  "arrows": [
   [
    "f1",
    "d3"
   ]
  ],
  "hl": [
   "d3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Le colonne semiaperte",
   "type": "theory",
   "fen": "2rqrnk1/pp2bp1p/5Bp1/3p4/2pP4/2N1PN2/PPQ2PPP/R4RK1 b - - 0 14",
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
   "html": "<p>Una colonna è semiaperta per un giocatore quando non ha pedoni propri su di essa ma ce n&#39;è uno avversario. Quel pedone è il bersaglio naturale delle Torri: lo si attacca frontalmente, si raddoppiano le Torri contro di lui e l&#39;avversario deve difenderlo con i pezzi. Se è anche arretrato o non può avanzare, diventa una debolezza permanente.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "1r1q2k1/rpn1bp1p/6p1/3p4/P1pP4/2N1PN2/1RQ2PPP/1R4K1 w - - 1 25",
   "orient": "w",
   "arrows": [
    [
     "f3",
     "e5"
    ]
   ],
   "hl": [
    "e5"
   ],
   "html": "<p>Il piano ha quattro passi: creare la colonna, di solito con uno scambio o una ripresa verso il centro; fissare il pedone perché non avanzi né si scambi; aumentare la pressione con Torri raddoppiate e Donna o pezzo leggero; e, dato che un solo bersaglio raramente basta, aprire un secondo fronte sull&#39;altra ala.</p><div class=\"callout\">Una colonna senza pedoni propri ma con un pedone avversario: quel pedone è il bersaglio naturale delle Torri.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pppnbppp/5n2/3p2B1/3P4/2N1P3/PP3PPP/R2QKBNR w KQkq - 1 7",
   "answer": "d3",
   "casaVuota": true,
   "skill": "Le colonne semiaperte",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le colonne semiaperte</b>.</p>",
   "ok": "Esatto: Ad3.",
   "hint": "Una colonna senza pedoni propri ma con un pedone avversario: quel pedone è il bersaglio naturale delle Torri."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "2rqrnk1/pp2bp1p/5Bp1/3p4/2pP4/2N1PN2/PPQ2PPP/R4RK1 b - - 0 14",
   "orient": "b",
   "line": [
    "e7f6"
   ],
   "skill": "Le colonne semiaperte",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le colonne semiaperte."
   ],
   "hintSq": "e7",
   "ok": "Esatto: Axf6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "1r1q2k1/rpn1bp1p/6p1/3p4/P1pP4/2N1PN2/1RQ2PPP/1R4K1 w - - 1 25",
   "orient": "w",
   "line": [
    "f3e5"
   ],
   "alternative": [
    "b2b6",
    "g2g3"
   ],
   "skill": "Le colonne semiaperte",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Ce5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "1r6/rpnq2kp/3b2p1/1N1p1p2/P1pP1P2/4P2P/R1Q3P1/1R1N2K1 b - - 1 32",
   "orient": "b",
   "arrows": [
    [
     "a7",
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
   "start": "1r1q2k1/1p2bp1p/r3n1p1/3p4/2pP4/2N1PN2/PRQ2PPP/1R4K1 b - - 3 23",
   "meta": "Reshevsky – Capablanca, 1935. Una partita che mostra bene il tema «Le colonne semiaperte»: una colonna senza pedoni propri ma con un pedone avversario: quel pedone è il bersaglio naturale delle Torri.",
   "moves": [
    "Ra7",
    "a4",
    "Nc7",
    "Ne5",
    "Qe8",
    "f4",
    "f6",
    "Ng4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le colonne semiaperte»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "1r6/rpnq2kp/3b2p1/1N1p1p2/P1pP1P2/4P2P/R1Q3P1/1R1N2K1 b - - 1 32",
   "orient": "b",
   "line": [
    "a7a5"
   ],
   "alternative": [
    "a7a8",
    "a7a6"
   ],
   "skill": "Le colonne semiaperte",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a7",
   "ok": "Esatto: Ta5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le colonne semiaperte",
     "q": "Quale frase descrive «Le colonne semiaperte»?",
     "opts": [
      "Una colonna senza pedoni propri ma con un pedone avversario: quel pedone è il bersaglio naturale delle Torri.",
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Le colonne semiaperte»: una colonna senza pedoni propri ma con un pedone avversario: quel pedone è il bersaglio naturale delle Torri."
    },
    {
     "type": "play",
     "fen": "8/5rkp/1p1q2p1/r2p2b1/PRpP1P2/2N1PQ2/4K3/1R6 w - - 0 46",
     "orient": "w",
     "line": [
      "b4b6"
     ],
     "skill": "Le colonne semiaperte",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Txb6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "8/3Rbrkp/4Q1p1/5r2/3P1P2/1RNKP3/8/q7 w - - 9 55",
     "answer": "e7",
     "casaVuota": false,
     "skill": "Le colonne semiaperte",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Txe7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le colonne semiaperte",
     "q": "A quale argomento corrisponde: «Una colonna senza pedoni propri ma con un pedone avversario: quel pedone è il bersaglio naturale delle Torri.»?",
     "opts": [
      "Le colonne semiaperte",
      "Case deboli e avamposti",
      "La struttura Carlsbad"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le colonne semiaperte»."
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
