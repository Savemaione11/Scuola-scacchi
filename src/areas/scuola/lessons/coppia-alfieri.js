/* Unità «La coppia degli Alfieri» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "coppia-alfieri",
 "livello": 4,
 "titolo": "La coppia degli Alfieri",
 "temi": [
  "advantage"
 ],
 "copertina": {
  "fen": "r1bqk2r/pppp1pbp/2n2np1/1B6/3NP3/4B3/PPP2PPP/RN1QK2R w KQkq - 3 7",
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
   "title": "La coppia degli Alfieri",
   "type": "theory",
   "fen": "r1b2rk1/ppp2pbp/6p1/3q4/3N2n1/4B3/PPPQBPPP/R4RK1 w - - 2 13",
   "orient": "w",
   "arrows": [
    [
     "e2",
     "g4"
    ]
   ],
   "hl": [
    "g4"
   ],
   "html": "<p>Due Alfieri insieme agiscono su case di entrambi i colori e passano da un&#39;ala all&#39;altra in una sola mossa: nessun&#39;altra coppia di pezzi leggeri lo fa. Ma da soli non vincono: servono diagonali aperte e bersagli, e rendono di più quando i Cavalli avversari restano senza case stabili.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "3rr1k1/ppp2pbp/6p1/8/6b1/1NP1B3/PP3PPP/R4RK1 b - - 2 17",
   "orient": "b",
   "arrows": [
    [
     "b7",
     "b6"
    ]
   ],
   "hl": [
    "b6"
   ],
   "html": "<p>Il piano classico ha tre tempi. Avanzare i pedoni per togliere case ai Cavalli e guadagnare tempi. Aprire la posizione al momento giusto, quando gli Alfieri già puntano su qualcosa. Trasformare: scambiare un Alfiere quando ne risulta un vantaggio più concreto, come un Cavallo senza mosse, un Re attivo o un finale di pedoni vinto.</p><div class=\"callout\">Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pppp1pbp/2n2np1/1B6/3NP3/4B3/PPP2PPP/RN1QK2R w KQkq - 3 7",
   "answer": "c3",
   "casaVuota": true,
   "skill": "La coppia degli Alfieri",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la coppia degli Alfieri</b>.</p>",
   "ok": "Esatto: Cc3.",
   "hint": "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b2rk1/ppp2pbp/6p1/3q4/3N2n1/4B3/PPPQBPPP/R4RK1 w - - 2 13",
   "orient": "w",
   "line": [
    "e2g4"
   ],
   "alternative": [
    "e2f3",
    "c2c4"
   ],
   "skill": "La coppia degli Alfieri",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la coppia degli Alfieri."
   ],
   "hintSq": "e2",
   "ok": "Esatto: Axg4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "3rr1k1/ppp2pbp/6p1/8/6b1/1NP1B3/PP3PPP/R4RK1 b - - 2 17",
   "orient": "b",
   "line": [
    "b7b6"
   ],
   "alternative": [
    "h7h5",
    "g7f8"
   ],
   "skill": "La coppia degli Alfieri",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "b7",
   "ok": "Esatto: b6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "3Rr3/p4kbp/1p2bp2/2p3p1/5B2/1NP2P1P/PP4P1/R5K1 b - - 0 23",
   "orient": "b",
   "arrows": [
    [
     "e8",
     "d8"
    ]
   ],
   "hl": [
    "d8"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "3r1rk1/ppp2pbp/6p1/8/6b1/4B3/PPPN1PPP/R4RK1 w - - 1 16",
   "meta": "Englisch – Steinitz, 1883. Una partita che mostra bene il tema «La coppia degli Alfieri»: due Alfieri agiscono su case di entrambi i colori e cambiano ala in una mossa: servono linee aperte e bersagli.",
   "moves": [
    "c3",
    "Rfe8",
    "Nb3",
    "b6",
    "h3",
    "Be6",
    "Rfd1",
    "c5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la coppia degli Alfieri»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "3Rr3/p4kbp/1p2bp2/2p3p1/5B2/1NP2P1P/PP4P1/R5K1 b - - 0 23",
   "orient": "b",
   "line": [
    "e8d8"
   ],
   "skill": "La coppia degli Alfieri",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e8",
   "ok": "Esatto: Txd8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La coppia degli Alfieri",
     "q": "Quale frase descrive «La coppia degli Alfieri»?",
     "opts": [
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «La coppia degli Alfieri»: quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte."
    },
    {
     "type": "play",
     "fen": "3r4/5k2/1p2bb1p/2p2pp1/p4P2/P1P1B1PP/1P6/2N1R1K1 b - - 0 29",
     "orient": "b",
     "line": [
      "e6c4"
     ],
     "alternative": [
      "f7g6",
      "d8d7"
     ],
     "skill": "La coppia degli Alfieri",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ac4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "3r4/8/1p3k2/2p2pp1/p1b5/P1P3PP/1P2NK2/4R3 w - - 2 34",
     "answer": "h4",
     "casaVuota": true,
     "skill": "La coppia degli Alfieri",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: h4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La coppia degli Alfieri",
     "q": "A quale argomento corrisponde: «Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.»?",
     "opts": [
      "Il blocco del pedone passato",
      "La coppia degli Alfieri",
      "Valutare una posizione"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La coppia degli Alfieri»."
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
