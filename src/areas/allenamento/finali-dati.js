/* Finali teorici da giocare contro la difesa perfetta della tablebase.
   Ogni posizione è stata scelta per non ripetere quelle delle lezioni e della Biblioteca
   (matti di Donna e di Torre: lì c'è già la teoria; Re e pedone, Lucena e Philidor sono qui da giocare).
   Esiti controllati con Stockfish 16 (profondità 24-26); durante il gioco giudica la tablebase.

   obiettivo: 'vinci' | 'patta'      (sempre per chi ha la mossa nella posizione iniziale)
   fine:      'matto'                 la vittoria conta solo col matto
              'semplice'              basta arrivare a Re solo contro Donna o Torre (il resto è un matto elementare)
              'promozione'            basta promuovere restando in posizione vinta
              'tieni'                 (patta) basta difendersi per TIENI mosse senza perdere
   livello: 0-6, come nel percorso (nome con nomeLivello). */

export const TIENI = 12;

export const GRUPPI = ['Matti con due pezzi', 'Finali di pedoni', 'Pezzi leggeri', 'Finali di Torre', 'Finali di Donna'];

export const FINALI = [
  {
    id: 'due-alfieri', gruppo: 'Matti con due pezzi', livello: 3,
    titolo: 'Matto con i due Alfieri', fen: '8/8/3k4/8/8/8/8/2B1KB2 w - - 0 1',
    obiettivo: 'vinci', fine: 'matto', compito: 'Dai matto',
    breve: 'Due Alfieri e il Re contro il Re solo: si vince sempre, se si sa come.',
    idea: [
      'Due Alfieri messi uno accanto all’altro tracciano due diagonali vicine: un muro che il Re avversario non riesce ad attraversare.',
      'Il tuo Re è indispensabile. Portalo avanti e usalo per togliere case al Re nero, mentre gli Alfieri spostano il muro un passo alla volta verso il bordo.',
      'Il matto si dà in un angolo qualsiasi. Quando il Re nero è chiuso in pochi quadrati, controlla sempre che gli resti una mossa: lo stallo è l’unico modo di sbagliare.',
    ],
  },
  {
    id: 'alfiere-cavallo', gruppo: 'Matti con due pezzi', livello: 5,
    titolo: 'Matto con Alfiere e Cavallo', fen: '7k/8/5K2/8/8/8/8/1N3B2 w - - 0 1',
    obiettivo: 'vinci', fine: 'matto', compito: 'Dai matto entro 50 mosse',
    breve: 'Il più difficile dei matti elementari: il Re nero è nell’angolo sbagliato.',
    idea: [
      'Con Alfiere e Cavallo il matto si dà solo in un angolo del colore dell’Alfiere. Qui l’Alfiere va su case chiare: gli angoli buoni sono a8 e h1. Il Re nero sta in h8, che è scuro, e da lì non si può dare matto.',
      'Il piano è spingerlo lungo l’ottava traversa fino ad a8. Il Re nero cercherà di tornare verso h8: il Cavallo gli toglie le case scure, l’Alfiere quelle chiare, il tuo Re gli sbarra la strada dal basso.',
      'Il Cavallo si muove a zig-zag per coprire una casa scura dopo l’altra. Hai 50 mosse prima che la partita sia patta: con il gioco perfetto ne bastano circa la metà.',
    ],
  },
  {
    id: 'pedone-re-davanti', gruppo: 'Finali di pedoni', livello: 2,
    titolo: 'Re e pedone: il Re davanti', fen: '4k3/8/8/8/8/4K3/4P3/8 w - - 0 1',
    obiettivo: 'vinci', fine: 'promozione', compito: 'Porta il pedone a Donna',
    breve: 'Re e pedone contro Re: il Re sta davanti al pedone e lo accompagna fino in fondo.',
    idea: [
      'Il pedone da solo non passa: il Re avversario lo ferma. Il tuo Re deve camminare davanti al pedone, non dietro, e conquistare le case davanti a lui.',
      'Muovi il Re di una casa e poi il pedone solo quando il Re nero non può più bloccarlo. Se spingi il pedone troppo presto, il Re nero gli si mette davanti e diventa difficile avanzare.',
      'Quando il tuo Re arriva in sesta traversa, davanti al pedone, la vittoria è sicura: da lì il pedone arriva a promozione qualunque cosa faccia il Nero.',
    ],
    teoria: { nome: 'L’opposizione', href: '#scuola/opposizione' },
  },
  {
    id: 'pedone-sesta', gruppo: 'Finali di pedoni', livello: 2,
    titolo: 'Re e pedone: la sesta traversa', fen: '3k4/8/3K4/3P4/8/8/8/8 w - - 0 1',
    obiettivo: 'vinci', fine: 'promozione', compito: 'Vinci e promuovi',
    breve: 'Re in sesta traversa davanti al pedone in quinta: vinci, ma una mossa sola sbaglia.',
    idea: [
      'Con il Re in sesta davanti al pedone in quinta si vince sempre, anche se il Nero muove e ha l’opposizione. Ma la mossa deve essere quella giusta: spostare il Re in quinta (Re5) rovina tutto e la partita diventa patta.',
      'Il Re deve restare in sesta traversa: va di lato (Re6 o Rc6) e cede il passo al pedone, che avanza in sesta con il Re nero costretto a indietreggiare.',
      'La regola da ricordare: il Re davanti al pedone, sulla sesta traversa, non torna mai indietro.',
    ],
    teoria: { nome: 'L’opposizione', href: '#scuola/opposizione' },
  },
  {
    id: 'pedone-opposizione', gruppo: 'Finali di pedoni', livello: 2,
    titolo: 'Re e pedone: difendi con l’opposizione', fen: '8/8/4k3/8/8/4K3/4P3/8 b - - 0 1',
    obiettivo: 'patta', fine: 'tieni', compito: 'Pareggia col Nero',
    breve: 'Il Bianco ha un pedone in più: col Nero devi tenere il Re di fronte al suo, non lasciarlo passare.',
    idea: [
      'Per pareggiare il Re nero deve restare davanti al pedone e al Re bianco, alla stessa distanza, nella stessa colonna: questa è l’opposizione.',
      'Qui c’è una sola mossa che salva la partita: la prima, Re5. Le altre danno al Bianco il tempo di avanzare e vince.',
      'Poi continua a rispondere a ogni mossa del Re con una mossa che mantiene l’opposizione. Non farti spingere indietro.',
    ],
    teoria: { nome: 'L’opposizione', href: '#scuola/opposizione' },
  },
  {
    id: 'passato-esterno', gruppo: 'Finali di pedoni', livello: 2,
    titolo: 'Il pedone passato esterno', fen: '8/8/8/8/P2k3p/7P/8/3K4 w - - 0 1',
    obiettivo: 'vinci', fine: 'promozione', compito: 'Vinci e promuovi un pedone',
    breve: 'Un pedone lontano dai Re vale come un pezzo in più: fa da esca.',
    idea: [
      'Il pedone a è lontano dagli altri: se avanza, il Re nero deve correre a fermarlo e lascia i pedoni dell’altra ala senza difesa.',
      'Prima porta il tuo Re verso i pedoni h, tenendo il Re nero lontano; spingi il pedone a solo quando il Re nero è costretto ad abbandonarli.',
      'Un pedone passato lontano vale quasi un pezzo in più: attira il Re avversario e lascia al tuo Re il tempo di vincere tutto il resto.',
    ],
    teoria: { nome: 'Creare un passato lontano', href: '#biblioteca/argomenti' },
  },
  {
    id: 'reti', gruppo: 'Finali di pedoni', livello: 4,
    titolo: 'Il Re che insegue due lepri', fen: '7K/8/k1P5/7p/8/8/8/8 w - - 0 1',
    obiettivo: 'patta', fine: 'tieni', compito: 'Salva la partita',
    breve: 'Sembra persa: il pedone h corre e il tuo Re è lontanissimo. Una sola mossa la pareggia.',
    idea: [
      'Il Re si muove in diagonale e una diagonale è lunga quanto una linea retta: andando verso il centro si avvicina nello stesso tempo al pedone h e al proprio pedone c.',
      'Così il Bianco ha due minacce. Se il Nero insegue il pedone c, il Re bianco entra nel quadrato del pedone h e lo ferma. Se il Nero spinge il pedone h, il Re bianco arriva ad aiutare il pedone c a promuovere.',
      'Ogni mossa che non porta il Re verso entrambi gli obiettivi arriva tardi di un tempo.',
    ],
    teoria: { nome: 'Regola del quadrato', href: '#scuola/quadrato' },
  },
  {
    id: 'alfiere-sbagliato', gruppo: 'Pezzi leggeri', livello: 3,
    titolo: 'L’Alfiere sbagliato', fen: '8/4k3/8/8/P1K5/4B3/8/8 b - - 0 1',
    obiettivo: 'patta', fine: 'tieni', compito: 'Pareggia col Nero',
    breve: 'Il pedone di Torre con l’Alfiere che non controlla la casa di promozione è patta, se il Re arriva nell’angolo.',
    idea: [
      'La casa di promozione a8 è chiara, l’Alfiere bianco va su case scure. Se il Re nero si piazza in a8 o in b7, nessuno può più cacciarlo: è patta.',
      'Il problema è arrivarci. L’Alfiere può chiudere alcune case scure lungo la strada (per esempio c7 e b8): scegli un percorso su cui non ti fermi in tempo.',
      'Conta le mosse: il pedone ne fa quattro per promuovere. Muovi subito verso l’angolo, senza giri inutili.',
    ],
  },
  {
    id: 'cavallo-pedone', gruppo: 'Pezzi leggeri', livello: 4,
    titolo: 'Il Cavallo ferma il pedone', fen: '8/8/8/5N2/8/1pk5/8/7K w - - 0 1',
    obiettivo: 'patta', fine: 'tieni', compito: 'Ferma il pedone',
    breve: 'Il tuo Re è troppo lontano: il pedone lo deve fermare il Cavallo, da solo.',
    idea: [
      'Un Cavallo ferma un pedone se raggiunge in tempo una casa da cui controlla la casa davanti a lui o quella di promozione: qui servono b2 e b1.',
      'Le case buone sono poche (d1, d3, a4, c4 per b2; a3, c3, d2 per b1) e il Re nero proverà a togliertele. Cerca la strada più corta che il Re nero non può coprire.',
      'Una volta davanti al pedone, il Cavallo non deve farsi cacciare: se il Re nero lo attacca, spostalo su un’altra casa che controlla le stesse case.',
    ],
  },
  {
    id: 'lucena', gruppo: 'Finali di Torre', livello: 3,
    titolo: 'Torre e pedone: la posizione di Lucena', fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
    obiettivo: 'vinci', fine: 'promozione', compito: 'Costruisci il ponte e promuovi',
    breve: 'Pedone in settima, Re davanti, ma il Re nero ti sbarra la strada: serve il ponte.',
    idea: [
      'Il tuo Re non riesce a uscire dalla casa di promozione perché la Torre nera dà scacco appena può. Prima devi allontanare il Re nero con uno scacco di Torre (Td1+), poi portare la Torre in quarta traversa.',
      'Con la Torre in quarta traversa il Re esce dal riparo verso il lato del Re nero, avanzando traversa dopo traversa. Alla fine la Torre si mette tra il Re e la Torre nera e para l’ultimo scacco: è il ponte.',
      'La vittoria è sempre possibile se il Re nero è tagliato fuori dalla colonna del pedone. Non avere fretta: ogni mossa di Torre ha un compito.',
    ],
    teoria: { nome: 'Posizione di Lucena', href: '#scuola/lucena' },
  },
  {
    id: 'lucena-scacco', gruppo: 'Finali di Torre', livello: 3,
    titolo: 'Torre e pedone: allontana il Re nero', fen: '4K3/4P1k1/8/8/8/8/r7/3R4 w - - 0 1',
    obiettivo: 'vinci', fine: 'promozione', compito: 'Libera il passaggio e promuovi',
    breve: 'Ancora una Lucena, ma il Re nero è più vicino: prima uno scacco di Torre, poi il Re esce.',
    idea: [
      'Il Re nero sta vicino al pedone e controlla le case dove il tuo Re vorrebbe passare. Con uno scacco di Torre lo respingi di un passo (Tg1+).',
      'Appena il Re nero si sposta, il tuo Re ha una casa libera accanto al pedone e può uscire dal riparo senza rischiare altri scacchi.',
      'Il piano resta quello della Lucena: scacco per allontanare, poi Re fuori, poi la Torre che fa da ponte se serve.',
    ],
    teoria: { nome: 'Posizione di Lucena', href: '#scuola/lucena' },
  },
  {
    id: 'philidor', gruppo: 'Finali di Torre', livello: 3,
    titolo: 'Torre e pedone: la difesa di Philidor', fen: '4k3/r7/8/4PK2/8/8/8/1R6 b - - 0 1',
    obiettivo: 'patta', fine: 'tieni', compito: 'Pareggia col Nero',
    breve: 'Pedone in quinta, Re bianco davanti: col Nero la Torre sulla sesta traversa salva la partita.',
    idea: [
      'Metti subito la Torre sulla sesta traversa: così il Re bianco non può avanzare oltre la quinta senza perdere il pedone.',
      'Tieni il Re nero vicino al pedone e non muovere la Torre dalla sesta finché il pedone non avanza.',
      'Quando il Bianco spinge il pedone in sesta, la Torre torna indietro e dà scacchi da lontano, da dietro: il Re bianco non ha riparo.',
    ],
    teoria: { nome: 'Posizione di Philidor', href: '#scuola/philidor' },
  },
  {
    id: 'torre-pedone', gruppo: 'Finali di Torre', livello: 3,
    titolo: 'Torre contro pedone', fen: 'R7/8/8/8/2k5/1p6/8/5K2 w - - 0 1',
    obiettivo: 'vinci', fine: 'semplice', compito: 'Vinci il pedone',
    breve: 'La Torre deve fermare il pedone prima che il suo Re lo accompagni a promozione.',
    idea: [
      'La Torre ferma meglio un pedone da dietro: da lì lo segue mentre avanza e non perde mai il controllo della casa di promozione.',
      'Intanto il tuo Re deve correre verso il pedone. Conta i tempi: ogni mossa di Torre che non serve (uno scacco senza scopo, uno spostamento di lato) è un tempo regalato al Nero.',
      'Quando il tuo Re arriva in tempo, il pedone cade e resta un matto con Torre e Re. Se arriva tardi, il Nero sacrifica il pedone per la Torre o lo promuove: patta.',
    ],
  },
  {
    id: 'vancura', gruppo: 'Finali di Torre', livello: 5,
    titolo: 'La difesa di fianco', fen: 'R7/6k1/P4r2/8/8/8/8/6K1 b - - 0 1',
    obiettivo: 'patta', fine: 'tieni', compito: 'Pareggia col Nero',
    breve: 'Torre e pedone di Torre in sesta: la difesa giusta attacca il pedone di lato.',
    idea: [
      'La Torre nera sta sulla sesta traversa e attacca il pedone di fianco: la Torre bianca resta legata in a8 a difenderlo e non può fare altro.',
      'Il Re nero resta vicino alla Torre, tra g7 e h7. Se si allontana troppo, il Bianco spinge il pedone in a7 e la Torre nera deve correre a fermarlo.',
      'Il Bianco non ha un piano per vincere finché la Torre nera continua a disturbare di lato: aspetta, resta attivo e non farti schiacciare in difesa passiva.',
    ],
    teoria: { nome: 'Finali di Torre teorici', href: '#scuola/finali-torre' },
  },
  {
    id: 'torre-alfiere', gruppo: 'Finali di Torre', livello: 4,
    titolo: 'Torre contro Alfiere', fen: '8/R7/8/4k3/8/4K3/8/5b2 b - - 0 1',
    obiettivo: 'patta', fine: 'tieni', compito: 'Pareggia col Nero',
    breve: 'Con l’Alfiere contro la Torre si pareggia quasi sempre, scegliendo l’angolo giusto.',
    idea: [
      'Torre contro Alfiere è quasi sempre patta: la Torre vince soltanto se riesce a separare il Re debole dal suo Alfiere.',
      'Tieni Re e Alfiere vicini: l’Alfiere ripara il Re dagli scacchi di Torre, il Re protegge l’Alfiere dall’attacco diretto.',
      'Le insidie da vedere sempre sono l’infilata (Re e Alfiere sulla stessa linea della Torre) e il doppio attacco con scacco. Prima di ogni mossa controlla dove può arrivare la Torre.',
    ],
  },
  {
    id: 'donna-pedone', gruppo: 'Finali di Donna', livello: 3,
    titolo: 'Donna contro pedone in settima', fen: 'K7/8/8/8/8/8/6pk/Q7 w - - 0 1',
    obiettivo: 'vinci', fine: 'semplice', compito: 'Vinci il pedone',
    breve: 'Il pedone sta per promuovere e il tuo Re è lontano: la Donna da sola guadagna il tempo che serve.',
    idea: [
      'Con scacchi e inchiodature la Donna si avvicina finché il Re nero è costretto a mettersi davanti al proprio pedone, in g1. In quel momento il pedone non può promuovere: hai un tempo per avvicinare il tuo Re.',
      'Poi si ripete: altri scacchi, il Re nero torna in g1, il tuo Re fa un altro passo. Alla fine il pedone cade.',
      'Questo funziona con un pedone di Cavallo o centrale. Con un pedone di Alfiere o di Torre il difensore ha una via di scampo nello stallo, e spesso è patta. Prima di muovere il Re, controlla sempre che il pedone non possa promuovere.',
    ],
  },
  {
    id: 'donna-torre', gruppo: 'Finali di Donna', livello: 6,
    titolo: 'Donna contro Torre', fen: '8/8/8/2k5/8/5r2/8/1Q2K3 w - - 0 1',
    obiettivo: 'vinci', fine: 'semplice', compito: 'Vinci la Torre',
    breve: 'Vinta in teoria, difficile in pratica: la Torre difende a lungo e cerca lo stallo.',
    idea: [
      'Prima spingi il Re nero verso il bordo, con la Donna e il Re insieme. La Torre nera starà vicino al suo Re: finché sono uniti è difficile prenderla.',
      'Lo scopo è costringere il Nero in zugzwang: quando la Torre deve allontanarsi dal suo Re, la Donna la prende con un attacco doppio (scacco e attacco alla Torre nella stessa mossa).',
      'Attenzione alle trappole: scacchi continui della Torre e sacrifici per lo stallo. Prima di ogni mossa chiediti dove può dare scacco la Torre.',
    ],
    teoria: { nome: 'Finali di Donna', href: '#biblioteca/argomenti' },
  },
];

export const trova = id => FINALI.find(f => f.id === id);
