/* Registro delle unità: ogni file lessons/<id>.js esporta come default un'unità {id,livello,titolo,temi,copertina,passi}.
   Il caricamento è pigro: la mappa sa subito quali unità esistono (dal nome del file), il codice si scarica solo all'apertura. */
const MOD=import.meta.glob('./*.js');
const IDS=Object.keys(MOD).map(k=>k.slice(2,-3)).filter(k=>k!=='index'&&!k.startsWith('_'));
export const disponibile=id=>IDS.includes(id);
export async function carica(id){
  const m=MOD['./'+id+'.js'];
  return m?(await m()).default:null;
}
