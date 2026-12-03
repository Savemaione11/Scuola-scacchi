/* Unità «Il sacrificio posizionale di pedone» (livello 6) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "sacrificio-di-pedone",
 "livello": 6,
 "titolo": "Il sacrificio posizionale di pedone",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rn1qkb1r/pp3ppp/2p1pn2/8/3PN3/3B1Q1P/PPP2PP1/R1B1K2R b KQkq - 0 8",
  "orient": "b",
  "arrows": [
   [
    "d8",
    "d4"
   ]
  ],
  "hl": [
   "d4"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il sacrificio posizionale di pedone",
   "type": "theory",
   "fen": "rn1qkb1r/pp3ppp/2p1pn2/8/4N3/3BBQ1P/PPP2PP1/R3K2R w KQkq - 2 10",
   "orient": "w",
   "arrows": [
    [
     "e1",
     "c1"
    ]
   ],
   "hl": [
    "c1"
   ],
   "html": "<p>Un pedone ceduto può comprare tempi di sviluppo, una colonna aperta o una casa per un pezzo. La compensazione non si misura in punti ma in quanto tempo serve all&#39;avversario per neutralizzarla: se riesce ad arroccare, scambiare i pezzi attivi e consolidare, il pedone in più alla fine si farà sentire. Per questo chi sacrifica ha fretta e ogni mossa deve creare una minaccia o migliorare un pezzo.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r3kb1r/pp1n1ppp/1qp1pn2/8/2B1N3/5Q1P/PPPB1PP1/2KR3R w kq - 8 13",
   "orient": "w",
   "arrows": [
    [
     "h1",
     "e1"
    ]
   ],
   "hl": [
    "e1"
   ],
   "html": "<p>Ci sono due tipi di compensazione. Quella dinamica, basata su sviluppo e iniziativa, si esaurisce se non la si usa presto, quindi bisogna aprire linee mentre il Re avversario è ancora al centro. Quella duratura, come un passato avanzato o una casa forte, non ha fretta: lavora da sola mossa dopo mossa.</p><div class=\"callout\">Un pedone dato compra tempi, una colonna o una casa: conta quanto tempo serve all&#39;avversario per neutralizzare la compensazione.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "rn1qkb1r/pp3ppp/2p1pn2/8/3PN3/3B1Q1P/PPP2PP1/R1B1K2R b KQkq - 0 8",
   "answer": "d4",
   "casaVuota": false,
   "skill": "Il sacrificio posizionale di pedone",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il sacrificio posizionale di pedone</b>.</p>",
   "ok": "Esatto: Dxd4.",
   "hint": "Un pedone dato compra tempi, una colonna o una casa: conta quanto tempo serve all&#39;avversario per neutralizzare la compensazione."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rn1qkb1r/pp3ppp/2p1pn2/8/4N3/3BBQ1P/PPP2PP1/R3K2R w KQkq - 2 10",
   "orient": "w",
   "line": [
    "e1c1"
   ],
   "alternative": [
    "a1d1",
    "e1g1"
   ],
   "skill": "Il sacrificio posizionale di pedone",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il sacrificio posizionale di pedone."
   ],
   "hintSq": "e1",
   "ok": "Esatto: O-O-O è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r3kb1r/pp1n1ppp/1qp1pn2/8/2B1N3/5Q1P/PPPB1PP1/2KR3R w kq - 8 13",
   "orient": "w",
   "line": [
    "h1e1"
   ],
   "alternative": [
    "d2c3"
   ],
   "skill": "Il sacrificio posizionale di pedone",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "h1",
   "ok": "Esatto: The1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3kb1r/pp4pp/1qp1pn2/8/4R3/5Q1P/PPPB1PP1/2KR4 w kq - 0 16",
   "orient": "w",
   "arrows": [
    [
     "e4",
     "e6"
    ]
   ],
   "hl": [
    "e6"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2qkb1r/pp1n1ppp/2p1pn2/8/2B1N3/4BQ1P/PPP2PP1/2KR3R b kq - 5 11",
   "meta": "Boleslavsky – Flohr, 1950. Una partita che mostra bene il tema «Il sacrificio posizionale di pedone»: un pedone dato compra tempi, una colonna o una casa: conta quanto tempo serve all'avversario per neutralizzare la compensazione.",
   "moves": [
    "Qa5",
    "Bd2",
    "Qb6",
    "Rhe1",
    "Nxe4",
    "Rxe4",
    "Nf6",
    "Bxe6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il sacrificio posizionale di pedone»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3kb1r/pp4pp/1qp1pn2/8/4R3/5Q1P/PPPB1PP1/2KR4 w kq - 0 16",
   "orient": "w",
   "line": [
    "e4e6"
   ],
   "skill": "Il sacrificio posizionale di pedone",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e4",
   "ok": "Esatto: Txe6+ è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il sacrificio posizionale di pedone",
     "q": "Quale frase descrive «Il sacrificio posizionale di pedone»?",
     "opts": [
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.",
      "Un pedone dato compra tempi, una colonna o una casa: conta quanto tempo serve all'avversario per neutralizzare la compensazione.",
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Il sacrificio posizionale di pedone»: un pedone dato compra tempi, una colonna o una casa: conta quanto tempo serve all'avversario per neutralizzare la compensazione."
    },
    {
     "type": "play",
     "fen": "2kr3r/pp2R1pp/1qp5/8/8/5Q1P/PPP2PP1/2K1R3 b - - 0 20",
     "orient": "b",
     "line": [
      "h8f8"
     ],
     "alternative": [
      "h7h5",
      "g7g5"
     ],
     "skill": "Il sacrificio posizionale di pedone",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Thf8 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "k2r4/4R2Q/2p5/p1q5/7P/1P6/P1P3r1/2K1R3 w - a6 0 28",
     "answer": "e8",
     "casaVuota": true,
     "skill": "Il sacrificio posizionale di pedone",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Te8.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il sacrificio posizionale di pedone",
     "q": "A quale argomento corrisponde: «Un pedone dato compra tempi, una colonna o una casa: conta quanto tempo serve all'avversario per neutralizzare la compensazione.»?",
     "opts": [
      "Il cuneo di pedone",
      "Il sacrificio posizionale di pedone",
      "Il pedone passato protetto"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il sacrificio posizionale di pedone»."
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
