/* Unità «La sovraprotezione» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "sovraprotezione",
 "livello": 5,
 "titolo": "La sovraprotezione",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1b1kb1r/ppq1nppp/2n1p3/1B1pP3/5Q2/5N2/PPP2PPP/RNB2RK1 b kq - 6 8",
  "orient": "b",
  "arrows": [
   [
    "e7",
    "g6"
   ]
  ],
  "hl": [
   "g6"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La sovraprotezione",
   "type": "theory",
   "fen": "r3kb1r/ppqb1ppp/2n1p1n1/1B1pP3/8/5NQ1/PPP2PPP/RNB2RK1 w kq - 9 10",
   "orient": "w",
   "arrows": [
    [
     "f1",
     "e1"
    ]
   ],
   "hl": [
    "e1"
   ],
   "html": "<p>Sovraprotegge un punto strategico chi lo difende con più pezzi del necessario: un pedone avanzato al centro, una casa forte, un passato. Contare attaccanti e difensori non basta a dire se c&#39;è sovraprotezione: contano anche le catture legali e le conseguenze degli scambi.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2k1rb1r/p1qb1ppp/2p1p1n1/3pP1B1/8/5NQ1/PPP2PPP/RN2R1K1 w - - 2 13",
   "orient": "w",
   "arrows": [
    [
     "c2",
     "c4"
    ]
   ],
   "hl": [
    "c4"
   ],
   "html": "<p>Nimzowitsch, che coniò il termine, notò che i pezzi che sovraprotegono un punto forte finiscono, quasi senza volerlo, ben piazzati, perché quel punto è al centro della lotta. Nella Francese una Torre in e1, un Cavallo in f3 e una Donna in g3 difendono il pedone e5 e intanto controllano la colonna e, il centro e l&#39;ala di Re. Il punto non va tenuto per sempre: quando la struttura cambia i pezzi sono già pronti ad agire.</p><div class=\"callout\">Difendere un punto forte con più pezzi del necessario: i pezzi, senza volerlo, finiscono ben piazzati.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r1b1kb1r/ppq1nppp/2n1p3/1B1pP3/5Q2/5N2/PPP2PPP/RNB2RK1 b kq - 6 8",
   "answer": "g6",
   "casaVuota": true,
   "skill": "La sovraprotezione",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la sovraprotezione</b>.</p>",
   "ok": "Esatto: Cg6.",
   "hint": "Difendere un punto forte con più pezzi del necessario: i pezzi, senza volerlo, finiscono ben piazzati."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r3kb1r/ppqb1ppp/2n1p1n1/1B1pP3/8/5NQ1/PPP2PPP/RNB2RK1 w kq - 9 10",
   "orient": "w",
   "line": [
    "f1e1"
   ],
   "alternative": [
    "b5c6"
   ],
   "skill": "La sovraprotezione",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la sovraprotezione."
   ],
   "hintSq": "f1",
   "ok": "Esatto: Te1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2k1rb1r/p1qb1ppp/2p1p1n1/3pP1B1/8/5NQ1/PPP2PPP/RN2R1K1 w - - 2 13",
   "orient": "w",
   "line": [
    "c2c4"
   ],
   "skill": "La sovraprotezione",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c2",
   "ok": "Esatto: c4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2k1rr2/p1q3pp/2b1p3/4n3/1b6/2N2NQ1/PP3PPP/R3R1K1 w - - 0 19",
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
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2kr1b1r/ppqb1ppp/2B1p1n1/3pP3/8/5NQ1/PPP2PPP/RNB1R1K1 b - - 0 11",
   "meta": "Nimzowitsch – Freymann, 1913. Una partita che mostra bene il tema «La sovraprotezione»: difendere un punto forte con più pezzi del necessario: i pezzi, senza volerlo, finiscono ben piazzati.",
   "moves": [
    "bxc6",
    "Bg5",
    "Re8",
    "c4",
    "f6",
    "Bf4",
    "Bb4",
    "Nc3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la sovraprotezione»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2k1rr2/p1q3pp/2b1p3/4n3/1b6/2N2NQ1/PP3PPP/R3R1K1 w - - 0 19",
   "orient": "w",
   "line": [
    "f3e5"
   ],
   "skill": "La sovraprotezione",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Cxe5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La sovraprotezione",
     "q": "Quale frase descrive «La sovraprotezione»?",
     "opts": [
      "Difendere un punto forte con più pezzi del necessario: i pezzi, senza volerlo, finiscono ben piazzati.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «La sovraprotezione»: difendere un punto forte con più pezzi del necessario: i pezzi, senza volerlo, finiscono ben piazzati."
    },
    {
     "type": "play",
     "fen": "2k1rr2/p1q3pp/2b1p3/2b1N3/8/2N3Q1/PP2RPPP/R5K1 b - - 2 20",
     "orient": "b",
     "line": [
      "c6b7"
     ],
     "alternative": [
      "c5f2",
      "f8f2"
     ],
     "skill": "La sovraprotezione",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ab7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "2k1rr2/pb4pp/4p3/1qb1N3/8/6Q1/PPR2PPP/2R3K1 b - - 1 23",
     "answer": "b8",
     "casaVuota": true,
     "skill": "La sovraprotezione",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Rb8.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La sovraprotezione",
     "q": "A quale argomento corrisponde: «Difendere un punto forte con più pezzi del necessario: i pezzi, senza volerlo, finiscono ben piazzati.»?",
     "opts": [
      "La sovraprotezione",
      "Valutare una posizione",
      "Il blocco del pedone passato"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La sovraprotezione»."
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
