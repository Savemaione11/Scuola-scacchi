/* Parole di una ricerca: minuscole senza accenti, senza parole vuote («quando», «come», «le»…), ridotte alla radice
   («cambiare», «cambio», «cambi» → «cambi») e allargate con un piccolo dizionario di sinonimi scacchistici.
   Usate dalla ricerca della Biblioteca e dalla raccolta di domande e risposte. */
export const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim();

const VUOTE=new Set(("a ad al alla alle allo agli ai anche che chi ci come con cosa da dal dalla dalle dei del della delle dello degli di dove e ed fa fare gli i il in la le lo ma mi ne nei nel nella nelle non o per perche piu poi quale quali quando quanto se si sia sono su sul sulla sue suo sua tra fra un una uno va vs cos cose significa significato vuol dire spiega spiegami qual cio ce mai sempre bisogna devo posso puo col coi dell dall nell sull all quell ho ha hai abbiamo avere aver essere sto sta stai mio mia miei mie tuo tua").split(" "));
const SUFFISSI=["azioni","azione","amento","amenti","mente","zioni","zione","ando","endo","are","ere","ire","ata","ate","ati","ato","uta","ute","uti","uto","ita","ite","iti","ito","i","e","o","a"];
export const vuota=w=>VUOTE.has(w);
export const radice=w=>{if(w.length<=3)return w;for(const s of SUFFISSI)if(w.endsWith(s)&&w.length-s.length>=4)return w.slice(0,-s.length);return w};
/* radice → altre radici che vogliono dire lo stesso (sempre in tutte e due le direzioni) */
const SINONIMI=[["cambi","scambi","semplific","barat"],["torr"],["donn","regin"],["alfier"],["caval"],["pedon"],["matt","scaccomatt"],["patt","stall"],
  ["final","finalin"],["apertur","debutt"],["inchiod","inchiodatur"],["forchett","doppio attacc"],["sacrific","sacrifici"],["attacc","assalt"],["difes","difend","difens"],
  ["isolat","isolan"],["passat","promozion","promuov"],["arrocc"],["opposizion"],["zugzwang","obblig"],["fortezz"],["minoranz"],["carlsbad","struttur cambi"]];
const ALTRE=new Map();for(const g of SINONIMI)for(const r of g)ALTRE.set(r,g);

export function parole(q){
  return norm(q).split(" ").filter(w=>w.length>1&&!VUOTE.has(w)).map(w=>{const r=radice(w);return [...new Set([r,...(ALTRE.get(r)||[])])]});
}
/* una parola (con le sue varianti) compare nel testo se una parola del testo inizia con una delle radici */
export const contiene=(testo,alt)=>alt.some(r=>(" "+testo).includes(" "+r));

