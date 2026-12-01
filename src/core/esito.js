/* Quando nel pannello di un esercizio compare un esito (.fb), lo porta in vista insieme ai pulsanti che lo seguono,
   così su telefono non serve scorrere per leggere «Giusto/Riprova» e trovare «Avanti». Se è già visibile non si muove nulla. */
export function seguiEsito(panel) {
  if (!panel || typeof MutationObserver === 'undefined') return;
  let t = null;
  const mostra = () => {
    t = null;
    const fbs = panel.querySelectorAll('.fb'); if (!fbs.length) return;
    const fine = panel.querySelector('.actions') || fbs[fbs.length - 1];
    const r = fine.getBoundingClientRect();
    if (r.bottom > window.innerHeight - 4 || r.bottom > panel.getBoundingClientRect().bottom + 1) {
      const lento = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      fine.scrollIntoView({ block: 'nearest', behavior: lento ? 'smooth' : 'auto' });
    }
  };
  new MutationObserver(ms => {
    if (t) return;
    const nuovo = ms.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches('.fb') || n.querySelector('.fb'))));
    if (nuovo) t = setTimeout(mostra, 60);
  }).observe(panel, { childList: true, subtree: true });
}
