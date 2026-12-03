/* Unità «Le manovre del Cavallo» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "manovre-del-cavallo",
 "livello": 5,
 "titolo": "Le manovre del Cavallo",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P4/2PB4/PP1N1PPP/R1BQK1NR w KQkq - 2 7",
  "orient": "w",
  "arrows": [
   [
    "g1",
    "e2"
   ]
  ],
  "hl": [
   "e2"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Le manovre del Cavallo",
   "type": "theory",
   "fen": "r1bqkb1r/pp4pp/2n1pn2/3p4/3P4/3B4/PP1NNPPP/R1BQK2R w KQkq - 0 10",
   "orient": "w",
   "arrows": [
    [
     "d2",
     "f3"
    ]
   ],
   "hl": [
    "f3"
   ],
   "html": "<p>Il Cavallo è il pezzo più lento: per passare da un&#39;ala all&#39;altra servono tre o quattro mosse. Per questo le sue manovre si pianificano al contrario: prima si sceglie la casa da cui farà il lavoro importante, poi si cerca il percorso, anche lungo il bordo o iniziando con una ritirata.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1b1k2r/1pq3pp/p1nbpn2/3p4/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w kq - 0 13",
   "orient": "w",
   "arrows": [
    [
     "c1",
     "g5"
    ]
   ],
   "hl": [
    "g5"
   ],
   "html": "<p>Tre domande aiutano. Quale casa voglio e cosa farà il Cavallo da lì? Per quali case intermedie può passare senza essere attaccato da pedoni? Può guadagnare tempo lungo la strada attaccando qualcosa? Se all&#39;arrivo l&#39;avversario può scambiarlo, conviene avere un secondo Cavallo pronto a subentrare.</p><div class=\"callout\">Il Cavallo è lento: si pianifica il percorso partendo dalla casa d&#39;arrivo e andando a ritroso.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqkb1r/pp1n1ppp/2n1p3/2ppP3/3P4/2PB4/PP1N1PPP/R1BQK1NR w KQkq - 2 7",
   "answer": "e2",
   "casaVuota": true,
   "skill": "Le manovre del Cavallo",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le manovre del Cavallo</b>.</p>",
   "ok": "Esatto: Ce2.",
   "hint": "Il Cavallo è lento: si pianifica il percorso partendo dalla casa d&#39;arrivo e andando a ritroso."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqkb1r/pp4pp/2n1pn2/3p4/3P4/3B4/PP1NNPPP/R1BQK2R w KQkq - 0 10",
   "orient": "w",
   "line": [
    "d2f3"
   ],
   "alternative": [
    "e1g1"
   ],
   "skill": "Le manovre del Cavallo",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le manovre del Cavallo."
   ],
   "hintSq": "d2",
   "ok": "Esatto: Cf3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1b1k2r/1pq3pp/p1nbpn2/3p4/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w kq - 0 13",
   "orient": "w",
   "line": [
    "c1g5"
   ],
   "alternative": [
    "c1d2",
    "f1e1"
   ],
   "skill": "Le manovre del Cavallo",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c1",
   "ok": "Esatto: Ag5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r4r1k/1pqb2pp/p1nbpn2/3p4/3P3B/2NB1N2/PP3PPP/R2QR1K1 w - - 6 16",
   "orient": "w",
   "arrows": [
    [
     "a1",
     "c1"
    ]
   ],
   "hl": [
    "c1"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bqk2r/pp4pp/2nbpn2/3p4/3P4/3B1N2/PP2NPPP/R1BQ1RK1 b kq - 3 11",
   "meta": "Matulovic – Marjanovic, 1979. Una partita che mostra bene il tema «Le manovre del Cavallo»: il Cavallo è lento: si pianifica il percorso partendo dalla casa d'arrivo e andando a ritroso.",
   "moves": [
    "Qc7",
    "Nc3",
    "a6",
    "Bg5",
    "O-O",
    "Bh4",
    "Bd7",
    "Re1"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le manovre del Cavallo»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r4r1k/1pqb2pp/p1nbpn2/3p4/3P3B/2NB1N2/PP3PPP/R2QR1K1 w - - 6 16",
   "orient": "w",
   "line": [
    "a1c1"
   ],
   "alternative": [
    "a2a3",
    "h4g3"
   ],
   "skill": "Le manovre del Cavallo",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a1",
   "ok": "Esatto: Tc1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le manovre del Cavallo",
     "q": "Quale frase descrive «Le manovre del Cavallo»?",
     "opts": [
      "Un elenco di fattori (materiale, sicurezza del Re, struttura, attività) per capire chi sta meglio e di quanto.",
      "Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove.",
      "Il Cavallo è lento: si pianifica il percorso partendo dalla casa d'arrivo e andando a ritroso."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Le manovre del Cavallo»: il Cavallo è lento: si pianifica il percorso partendo dalla casa d'arrivo e andando a ritroso."
    },
    {
     "type": "play",
     "fen": "r4r1k/1p1b2pp/p1n1p3/3p3n/3P1q2/2NB1N2/PP3PPP/2RQR1K1 w - - 0 19",
     "orient": "w",
     "line": [
      "d3b1"
     ],
     "alternative": [
      "c3e2",
      "d3f1"
     ],
     "skill": "Le manovre del Cavallo",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ab1 è la scelta della partita. Il motore preferisce di poco Af1 (vale anche quella).",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "2b2r1k/1p4pp/p3pr2/3pN1qn/3P4/8/PP3PPP/1BRQR1K1 w - - 1 25",
     "answer": "f3",
     "casaVuota": true,
     "skill": "Le manovre del Cavallo",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: f3.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le manovre del Cavallo",
     "q": "A quale argomento corrisponde: «Il Cavallo è lento: si pianifica il percorso partendo dalla casa d'arrivo e andando a ritroso.»?",
     "opts": [
      "Alfiere buono e cattivo",
      "La coppia degli Alfieri",
      "Le manovre del Cavallo"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le manovre del Cavallo»."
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
