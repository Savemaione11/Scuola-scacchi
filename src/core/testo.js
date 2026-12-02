/* Dimensione del testo scelta in Profilo › Impostazioni › Schermo e testo. Cambia solo la variabile --k (tokens.css),
   che moltiplica tutte le dimensioni dei caratteri: scacchiere e spazi restano come sono. */
import {store} from "./store.js";
export const DIMENSIONI=[["normale","Normale"],["grande","Grande"],["molto","Molto grande"]];
export function dimensioneTesto(){return store.get("profilo.testo","normale")}
export function applicaTesto(v=dimensioneTesto()){
  if(v==="normale")delete document.documentElement.dataset.testo;
  else document.documentElement.dataset.testo=v;
}
export function impostaTesto(v){store.set("profilo.testo",v);applicaTesto(v)}
