/* Percorsi brevi della Biblioteca: poche voci da leggere in ordine su un solo obiettivo.
   Compaiono nella Panoramica e, dentro una voce che ne fa parte, come «prossima voce del percorso». */
export const PERCORSI=[
 {id:"finali",titolo:"Finali essenziali",d:"I finali che tornano in ogni partita, dal Re e pedone alla Torre.",voci:["quadrato-opposizione","case-chiave","pedone-di-torre","lucena","philidor"]},
 {id:"tattica",titolo:"Tattica di base",d:"I colpi più frequenti, uno dopo l'altro.",voci:["pezzi-in-presa","doppio-attacco","inchiodatura","infilata","scacco-scoperta"]},
 {id:"strutture",titolo:"Capire i pedoni",d:"Dal pedone isolato alle trasformazioni della struttura.",voci:["strutture-pedonali-intro","pedone-isolato","pedoni-sospesi","catene-di-pedoni","trasformazioni-pedonali"]},
 {id:"conversione",titolo:"Vincere una posizione migliore",d:"Valutare, scegliere i cambi e portare a casa il vantaggio.",voci:["valutare","conversione-vantaggio","semplificazione-favorevole","quali-pezzi-scambiare","percorso-valutazione-conversione"]},
 {id:"difesa",titolo:"Salvare una posizione peggiore",d:"Difesa attiva, fortezze e un finale difeso fino alla patta.",voci:["difesa-attiva","difendere-posizione-peggiore","fortezze-difensive","torre-contro-pezzo-leggero","percorso-difesa-patta"]},
];
export const percorsiDi=id=>PERCORSI.filter(p=>p.voci.includes(id));
