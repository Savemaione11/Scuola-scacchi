/* Nomi dei livelli, in tutta l'app. Gli identificativi interni restano numerici (0-6);
   a chi usa l'app si mostra sempre il nome e, dove serve, una fila di pallini che dice quanto è avanzato. */
export const NOMI_LIVELLO = ["Principiante", "Apprendista", "Allievo", "Giocatore di circolo", "Intermedio", "Avanzato", "Esperto"];
export const nomeLivello = (n) => NOMI_LIVELLO[n] ?? "Livello " + n;
export const pips = (n) => `<span class="pips" role="img" aria-label="${nomeLivello(n)}">${NOMI_LIVELLO.map((_, i) => `<i${i <= n ? ' class="on"' : ""}></i>`).join("")}</span>`;
