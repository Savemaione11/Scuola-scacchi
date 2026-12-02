/* Azzeramento dell'allenamento (livello, statistiche, ripassi...). Il pulsante sta in Impostazioni › Salvataggi. */
import { leggiProfilo, salvaProfilo, leggiCarte, salvaCarte, salvaVisti, archivio } from './archivio.js';
import { store } from '../../core/store.js';
import { salvaCopia, annullaCaricamento } from '../../core/backup.js';
import { avviso } from '../../core/avviso.js';
/* ---------- reset ---------- */
const CIECA0 = { n: 3, migliore: 0, giuste: 0, prove: 0, colori: 0 };
export function apriAzzera() {
  const d = document.createElement('dialog');
  d.className = 'al-dlg';
  const voce = (n, t, s, on) => `<label class="al-chk"><input type="checkbox" name="${n}"${on ? ' checked' : ''}><span><b>${t}</b><small>${s}</small></span></label>`;
  d.innerHTML = `<form method="dialog">
    <h2>Che cosa vuoi azzerare?</h2>
    ${voce('livello', 'Il tuo livello', 'Riparti da Principiante e puoi rifare il test d’ingresso.', true)}
    ${voce('temi', 'Le statistiche per tema', 'I punti forti e deboli ripartono da zero.', true)}
    ${voce('visti', 'I puzzle già visti', 'Possono tornare a capitare.', false)}
    ${voce('ripassi', 'I ripassi dei puzzle', 'Gli errori in programma non tornano più.', false)}
    ${voce('finali', 'I finali teorici', 'Tutti tornano «da fare».', false)}
    ${voce('cieca', 'Il calcolo alla cieca', 'Si riparte da 3 mosse.', false)}
    ${voce('aperture', 'Il ripasso delle aperture', 'Le linee restano nei preferiti, ma la memoria riparte da zero.', false)}
    <p class="al-note">Le lezioni della Scuola non si toccano.</p>
    <div class="al-actions"><button class="btn" value="no">Annulla</button><button class="btn al-danger" value="si">Azzera</button></div>
  </form>`;
  document.body.append(d);
  d.addEventListener('click', e => { if (e.target === d) d.close('no'); });
  d.addEventListener('close', () => {
    const f = new FormData(d.querySelector('form'));
    const sel = new Set(f.keys());
    d.remove();
    if (d.returnValue !== 'si' || !sel.size) return;
    salvaCopia();
    const p = leggiProfilo();
    if (sel.has('livello')) { p.gen = { r: 1000, n: 0 }; p.storia = []; archivio.set('ingresso', null); archivio.set('ingressoInCorso', null); }
    if (sel.has('temi')) p.temi = {};
    salvaProfilo(p);
    if (sel.has('visti')) salvaVisti([]);
    if (sel.has('ripassi')) { const cs = leggiCarte(); for (const k of Object.keys(cs)) if (k.startsWith('p:')) delete cs[k]; salvaCarte(cs); }
    if (sel.has('finali')) archivio.set('finali', {});
    if (sel.has('cieca')) archivio.set('cieca', CIECA0);
    if (sel.has('aperture')) store.set('aperture.carte', {});
    avviso('Fatto: l’allenamento è stato azzerato.', 'Annulla', () => { if (annullaCaricamento()) location.reload(); }, 10000);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
  d.showModal();
}

