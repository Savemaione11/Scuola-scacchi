/* Archivio locale per-utente. Le chiavi hanno il formato «area.nome» (es. «scuola.progress»). */
export const store={
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){if(e&&(e.name==="QuotaExceededError"||e.code===22))try{dispatchEvent(new Event("archivio-pieno"))}catch(x){}}}
};
