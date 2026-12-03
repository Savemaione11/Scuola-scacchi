/* Unità «L'attività del Re e la centralizzazione» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "re-attivo-centralizzato",
 "livello": 4,
 "titolo": "L'attività del Re e la centralizzazione",
 "temi": [
  "endgame"
 ],
 "copertina": {
  "fen": "8/1k2bppp/pp2p3/4P3/8/4BPP1/PP1rK2P/8 w - - 0 28",
  "orient": "w",
  "arrows": [
   [
    "e2",
    "d2"
   ]
  ],
  "hl": [
   "d2"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "L'attività del Re e la centralizzazione",
   "type": "theory",
   "fen": "8/4bppp/ppk1p3/4P3/5P2/4B1P1/PP1K3P/8 b - - 0 29",
   "orient": "b",
   "arrows": [
    [
     "b6",
     "b5"
    ]
   ],
   "hl": [
    "b5"
   ],
   "html": "<p>Nel mediogioco il Re si nasconde, perché Donne e Torri possono dargli matto. Nel finale, con meno pezzi, il pericolo scompare e il Re diventa un pezzo d&#39;attacco: può bloccare un passato, sostenere l&#39;avanzata dei propri pedoni o attaccare quelli avversari. Perciò, appena le Donne si scambiano, conviene portarlo verso il centro, da dove raggiunge entrambe le ali in tempo.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "8/5p2/p3p1p1/1p1kP2p/1b3P1P/1P1K2P1/P4B2/8 w - - 0 34",
   "orient": "w",
   "arrows": [
    [
     "d3",
     "e2"
    ]
   ],
   "hl": [
    "e2"
   ],
   "html": "<p>Ma la centralizzazione è un mezzo, non il fine. Il Re deve andare dove ha lavoro da fare: a volte al centro, a volte verso i pedoni deboli avversari, anche se sono sul bordo. E in un finale di soli pedoni ogni tempo conta, perché non ci sono pezzi che compensino un Re mal piazzato.</p><div class=\"callout\">Nel finale il Re diventa un pezzo d&#39;attacco: si porta al centro e poi dove c&#39;è lavoro da fare.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "8/1k2bppp/pp2p3/4P3/8/4BPP1/PP1rK2P/8 w - - 0 28",
   "answer": "d2",
   "casaVuota": false,
   "skill": "L'attività del Re e la centralizzazione",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>l&#39;attività del re e la centralizzazione</b>.</p>",
   "ok": "Esatto: Rxd2.",
   "hint": "Nel finale il Re diventa un pezzo d&#39;attacco: si porta al centro e poi dove c&#39;è lavoro da fare."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "8/4bppp/ppk1p3/4P3/5P2/4B1P1/PP1K3P/8 b - - 0 29",
   "orient": "b",
   "line": [
    "b6b5"
   ],
   "alternative": [
    "e7d8",
    "e7c5"
   ],
   "skill": "L'attività del Re e la centralizzazione",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: l&#39;attività del re e la centralizzazione."
   ],
   "hintSq": "b6",
   "ok": "Esatto: b5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "8/5p2/p3p1p1/1p1kP2p/1b3P1P/1P1K2P1/P4B2/8 w - - 0 34",
   "orient": "w",
   "line": [
    "d3e2"
   ],
   "skill": "L'attività del Re e la centralizzazione",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d3",
   "ok": "Esatto: Re2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "8/5p2/p3p1p1/1p2P2p/1k3P1P/1P1K2P1/P7/8 w - - 2 37",
   "orient": "w",
   "arrows": [
    [
     "d3",
     "c2"
    ]
   ],
   "hl": [
    "c2"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "8/4bpp1/p3p3/1p1kP2p/5P1P/3K2P1/PP3B2/8 b - - 1 32",
   "meta": "Sveshnikov – Kasparov, 1979. Una partita che mostra bene il tema «L'attività del Re e la centralizzazione»: nel finale il Re diventa un pezzo d'attacco: si porta al centro e poi dove c'è lavoro da fare.",
   "moves": [
    "Bb4",
    "b3",
    "g6",
    "Ke2",
    "Bc5",
    "Bxc5",
    "Kxc5",
    "Kd3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «l'attività del Re e la centralizzazione»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "8/5p2/p3p1p1/1p2P2p/1k3P1P/1P1K2P1/P7/8 w - - 2 37",
   "orient": "w",
   "line": [
    "d3c2"
   ],
   "skill": "L'attività del Re e la centralizzazione",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d3",
   "ok": "Esatto: Rc2 è la scelta della partita. Il motore preferisce di poco Rd4."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "L'attività del Re e la centralizzazione",
     "q": "Quale frase descrive «L'attività del Re e la centralizzazione»?",
     "opts": [
      "Il Cavallo prevale con case forti, bersagli vicini e pedoni nemici fissi sul colore dell'Alfiere; l'Alfiere preferisce posizioni aperte.",
      "Nel finale il Re diventa un pezzo d'attacco: si porta al centro e poi dove c'è lavoro da fare.",
      "Posizioni di Vancura e di Tarrasch, la terza traversa e le principali eccezioni da sapere a memoria."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «L'attività del Re e la centralizzazione»: nel finale il Re diventa un pezzo d'attacco: si porta al centro e poi dove c'è lavoro da fare."
    },
    {
     "type": "play",
     "fen": "8/5p2/p3p1p1/1p2P2p/5P1P/kP4P1/P7/1K6 b - - 5 38",
     "orient": "b",
     "line": [
      "a6a5"
     ],
     "skill": "L'attività del Re e la centralizzazione",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: a5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "8/5p2/4p1p1/4P2p/1p3P1P/k5P1/P7/K7 w - - 0 43",
     "answer": "b1",
     "casaVuota": true,
     "skill": "L'attività del Re e la centralizzazione",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Rb1.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "L'attività del Re e la centralizzazione",
     "q": "A quale argomento corrisponde: «Nel finale il Re diventa un pezzo d'attacco: si porta al centro e poi dove c'è lavoro da fare.»?",
     "opts": [
      "Finali di Torre teorici",
      "L'attività del Re e la centralizzazione",
      "Finali teorici e tablebase"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «L'attività del Re e la centralizzazione»."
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
