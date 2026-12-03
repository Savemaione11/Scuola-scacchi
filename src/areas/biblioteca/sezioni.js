/* Sezioni della Biblioteca: come si raggruppano gli argomenti di argomenti.json per lo studio.
   Ogni argomento sta in una sola sezione: prima conta l'elenco «ids», poi il filone (FILONE_SEZIONE).
   «c» è il nome della variabile di colore definita in biblioteca.css; «b» = sottotitolo breve (una riga) del riquadro in Panoramica, «d» = descrizione nella testata della sezione. */
/* Le partite dei maestri non sono una sezione: hanno un'area propria (Partite). Gli argomenti del filone
   «Partite magistrali» diventano l'introduzione delle epoche (vedi EPOCHE.arg). */
export const FUORI="maestri";
export const SEZIONI=[
  {id:"fondamenti",nome:"Primi passi",emoji:"🌱",c:"oro",b:"Pezzi, regole e notazione",d:"Scacchiera, pezzi, regole, notazione e il valore dei pezzi.",
   ids:["scacchiera","movimento-pezzi","scacco-matto","mosse-speciali","patta","notazione","valore-pezzi","valore-delle-case","scacchi-come-lotta"]},
  {id:"aperture",nome:"Aperture",emoji:"📖",c:"acqua",b:"Principi, repertori e trappole",d:"I principi dell'apertura, i primi repertori, gambetti e trappole.",ids:[]},
  {id:"tattica",nome:"Tattica",emoji:"⚔️",c:"terra",b:"Colpi e motivi tattici",d:"I motivi tattici: doppio attacco, inchiodatura, deviazione e gli altri colpi.",ids:["risorse-di-patta"]},
  {id:"matti",nome:"Matti",emoji:"👑",c:"rosa",b:"Dare matto in 1, 2 e 3 mosse",d:"Riconoscere e costruire il matto, da una a tre mosse.",
   ids:["matti-miniatura","matto-in-uno","matto-in-due","matto-in-tre","matto-del-corridoio","matto-soffocato","autoblocco","matti-con-un-nome"]},
  {id:"calcolo",nome:"Calcolo e metodo",emoji:"🧠",c:"lavanda",b:"Calcolo, controllo e analisi",d:"Come si calcola, come si controlla una mossa e come si analizza.",
   ids:["tecnica-calcolo","calcolo-profondo","controllo-prima-di-muovere","calcolo-misto","calcolo-a-coppie","analisi-partite","ripasso-dalle-partite"]},
  {id:"pedoni",nome:"Strutture di pedoni",emoji:"♟️",c:"oliva",b:"Isolati, sospesi e catene",d:"Pedoni isolati, sospesi, catene e le strutture tipiche delle aperture.",
   ids:["strutture-pedonali-intro","pedone-isolato","carlsbad","pedoni-sospesi","pedoni-doppiati","pedone-arretrato","pedone-passato-protetto","maggioranze-pedonali","catene-di-pedoni","isole-di-pedoni","strutture-simmetriche","cuneo-di-pedone","morsa-maroczy","struttura-riccio","struttura-stonewall","catena-francese","centro-indiana-di-re","strutture-benoni","struttura-scheveningen","struttura-boleslavsky","centro-spagnola-chiusa","blocco-pedone-passato","trasformazioni-pedonali"]},
  {id:"case",nome:"Case e colori",emoji:"🎯",c:"ruggine",b:"Case deboli e avamposti",d:"Case deboli, avamposti e complessi di colore.",
   ids:["case-deboli","complessi-di-colore","dominio-casa-centrale","buco-in-d5","punti-deboli-e-forti","case-di-un-colore","cavallo-su-avamposto","sovraprotezione"]},
  {id:"pezzi",nome:"I pezzi al lavoro",emoji:"🐴",c:"azzurro",b:"Dove rende ogni pezzo",d:"Alfieri, Cavalli, Torri e Donna: dove rendono di più e come si confrontano.",
   ids:["uso-pratico-dei-pezzi","alfiere-buono-cattivo","coppia-alfieri","cavallo-contro-alfiere-cattivo","alfieri-colore-opposto-mediogioco","alfiere-contro-cavallo","manovre-del-cavallo","scambi-pezzi-leggeri","pezzo-cattivo-avversario","due-pezzi-leggeri-contro-torre","colonne-aperte","colonne-aperte-penetrazione","colonne-semiaperte","settima-traversa","torri-raddoppiate-batterie","lunghe-diagonali","torre-attiva-contro-passiva","donna-al-centro","qualita-in-piu","donna-contro-torre-pezzo","donna-contro-due-torri","scambio-qualita","pezzo-dominato","pezzi-tagliati-fuori","attivita-coordinazione-pezzi","migliorare-pezzo-peggiore"]},
  {id:"centro",nome:"Centro e rotture",emoji:"🏛️",c:"sabbia",b:"Centro e spinte di pedone",d:"Che centro hai, quando aprirlo e con quali spinte di pedone.",
   ids:["centro-classico","centro-ridotto","centro-chiuso","centro-mobile","tensione-centrale","rotture-centrali","rotture-laterali","attacco-base-catena","centro-a-distanza","contrattacco-centrale","attacco-di-minoranza","aprire-o-chiudere","vantaggio-di-spazio"]},
  {id:"piani",nome:"Piani e valutazione",emoji:"🗺️",c:"prugna",b:"Valutare e scegliere il piano",d:"Valutare la posizione, scegliere un piano e convertire il vantaggio.",
   ids:["medio-gioco-piano","valutare","criteri-in-conflitto","dinamica-statica","conversione-vantaggio","pedone-in-piu","profilassi","due-debolezze","fissare-le-debolezze","provocare-debolezze","semplificazione-favorevole","cambiare-piano","quali-pezzi-scambiare","quale-finale-ottenere","gioco-su-due-ali","vantaggio-di-sviluppo","iniziativa","debolezze-permanenti-temporanee","squilibri-posizionali","compensazione","eliminare-il-difensore-strategia","sacrificio-di-pedone"]},
  {id:"attacco",nome:"Attacco e difesa",emoji:"🔥",c:"fuoco",b:"Attaccare il Re e difendersi",d:"Attaccare il Re, sacrificare al momento giusto e difendersi bene.",
   ids:["momento-per-attaccare","sacrificio-difensivo","attacco-re-base","attacco-con-sacrificio","demolizione-arrocco","debolezze-re-arroccato","attacco-arrocchi-opposti","tempesta-di-pedoni","pedone-h-ariete","re-al-centro","sicurezza-del-re","attacco-togliere-ostacoli","tre-condizioni-attacco","difesa-attiva","fortezze-difensive","dalla-difesa-al-contrattacco","difendere-posizione-peggiore"]},
  {id:"finali",nome:"Finali",emoji:"🏁",c:"verde",b:"Pedoni, Torri e pezzi",d:"Matti elementari, finali di pedoni, di Torre e di pezzi.",ids:["zugzwang"]},
  {id:"composizione",nome:"Composizione e studi",emoji:"✒️",c:"lavanda",b:"Problemi e studi di finale",d:"La consegna, le chiavi dei problemi e le idee degli studi di finale.",
   ids:["composizione-consegne","problemistica","composizione-chiave-difese","composizione-confutazioni","composizione-forme-avanzate","studi-artistici","composizione-studio-difesa"]},
  {id:"storia",nome:"Storia degli scacchi",emoji:"🏺",c:"sabbia",b:"Dalle origini a Steinitz",d:"Dalle origini in India e Persia fino a Steinitz: come è nato e cambiato il gioco.",ids:[]},
  {id:"mente",nome:"Mente e torneo",emoji:"🧘",c:"azzurro",b:"Tempo, errori e psicologia",d:"Tempo, errori, regole e psicologia della partita vera.",
   ids:["metodo-di-studio","tempo-ed-errori","psicologia-torneo","regole-di-torneo"]}
];
const FILONE_SEZIONE={"Tutti":"fondamenti","Aperture":"aperture","Tattica":"tattica","Calcolo":"calcolo","Strategia":"piani","Finali":"finali","Partite magistrali":FUORI,"Psicologia":"mente","Storia":"storia"};
const PER_ID={};for(const s of SEZIONI)for(const id of s.ids)PER_ID[id]=s.id;
export const sezioneDi=a=>PER_ID[a.id]||FILONE_SEZIONE[a.filone]||"piani";
export const trovaSezione=id=>SEZIONI.find(s=>s.id===id);

/* Epoche delle partite (sottomenu dell'area Partite); «arg» = argomento che fa da introduzione all'epoca. */
export const EPOCHE=[
  {id:"romantica",nome:"Romantici",emoji:"🎭",da:0,a:1879,arg:"partite-romantiche"},
  {id:"classica",nome:"Classici",emoji:"🏛️",da:1880,a:1945,arg:"partite-classiche"},
  {id:"moderna",nome:"Moderni",emoji:"⚡",da:1946,a:1990,arg:"partite-moderne"},
  {id:"oggi",nome:"Contemporanei",emoji:"🛰️",da:1991,a:9999,arg:"partite-contemporanee"}
];
export const epocaDi=anno=>EPOCHE.find(e=>anno>=e.da&&anno<=e.a);
