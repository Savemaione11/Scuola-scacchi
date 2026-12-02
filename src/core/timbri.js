/* Suoni che seguono il materiale della scacchiera (Profilo › Impostazioni › Scacchiera e pezzi): pietra, vetro, metallo, panno e calcio.
   Tutto sintetizzato con Web Audio, nessun file: gratis, offline e senza licenze. Il legno usa i campioni di sound.js.
   Ogni timbro ha tre suoni: «move» (mossa), «capture» (cattura) e «fine» (fine partita, uguale per ogni risultato). */

/* famiglia di suono per gruppo di scacchiera (core/aspetto.js); quello che non c'è suona come il legno */
export const TIMBRO_GRUPPO = { Marmo: "pietra", Pietra: "pietra", "Panno e vinile": "panno", Calcio: "calcio" };
export const TIMBRO_ID = { cristallo: "vetro", metallo: "metallo" };

let rumoreBuf = null;
function rumore(a) {
  if (!rumoreBuf || rumoreBuf.sampleRate !== a.sampleRate) {
    rumoreBuf = a.createBuffer(1, a.sampleRate, a.sampleRate);
    const d = rumoreBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return rumoreBuf;
}

/* soffio di rumore filtrato: colpo, fruscio, respiro del fischietto */
function soffio(a, out, t, { dur, tipo = "bandpass", f, q = 1, g, att = 0.002 }) {
  const s = a.createBufferSource(); s.buffer = rumore(a); s.playbackRate.value = 0.9 + Math.random() * 0.2;
  const fl = a.createBiquadFilter(); fl.type = tipo; fl.frequency.value = f; fl.Q.value = q;
  const v = a.createGain(); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + att); v.gain.exponentialRampToValueAtTime(0.0005, t + dur);
  s.connect(fl).connect(v).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
}

/* modi di vibrazione: [frequenza, volume, durata]; così suonano vetro, metallo, pietra e campane */
function modi(a, out, t, lista, g, { sale = 0.002, onda = "sine" } = {}) {
  for (const [f, m, dur] of lista) {
    const o = a.createOscillator(); o.type = onda; o.frequency.setValueAtTime(f, t);
    const v = a.createGain(); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g * m, t + sale); v.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    o.connect(v).connect(out); o.start(t); o.stop(t + dur + 0.02);
  }
}

/* tonfo: seno che scende di tono (pallone, pezzo sul panno) */
function tonfo(a, out, t, f0, f1, g, dur) {
  const o = a.createOscillator(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const v = a.createGain(); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + 0.003); v.gain.exponentialRampToValueAtTime(0.0005, t + dur);
  o.connect(v).connect(out); o.start(t); o.stop(t + dur + 0.02);
}

/* fischietto dell'arbitro: tono acuto con il trillo della pallina e un po' di soffio */
function fischio(a, out, t, dur, g) {
  const o = a.createOscillator(); o.type = "triangle"; o.frequency.setValueAtTime(2950, t);
  const trillo = a.createOscillator(); trillo.frequency.value = 26 + Math.random() * 4;
  const prof = a.createGain(); prof.gain.value = 170; trillo.connect(prof).connect(o.frequency);
  const fl = a.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 5200;
  const v = a.createGain(); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + 0.025); v.gain.setValueAtTime(g, t + dur - 0.05); v.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(fl).connect(v).connect(out); o.start(t); o.stop(t + dur + 0.02); trillo.start(t); trillo.stop(t + dur + 0.02);
  soffio(a, out, t, { dur, tipo: "bandpass", f: 3000, q: 2, g: g * 0.25, att: 0.02 });
}

/* rete che si gonfia: colpo morbido del pallone nella rete e fruscio delle maglie che vibrano e si fermano */
function rete(a, out, t, g) {
  tonfo(a, out, t, 110, 70, g * 0.6, 0.07);
  const s = a.createBufferSource(); s.buffer = rumore(a); s.playbackRate.value = 0.8;
  const hp = a.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 600;
  const bp = a.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.1;
  bp.frequency.setValueAtTime(1700, t); bp.frequency.exponentialRampToValueAtTime(900, t + 0.2);
  const v = a.createGain(); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + 0.012);
  v.gain.exponentialRampToValueAtTime(g * 0.25, t + 0.08); v.gain.exponentialRampToValueAtTime(0.0005, t + 0.22);
  /* le maglie che sbattono: il fruscio pulsa veloce e poi più lento */
  const mod = a.createGain(); mod.gain.value = 0.6;
  const lfo = a.createOscillator(); lfo.type = "triangle"; lfo.frequency.setValueAtTime(30, t); lfo.frequency.exponentialRampToValueAtTime(16, t + 0.22);
  const lg = a.createGain(); lg.gain.value = 0.4; lfo.connect(lg).connect(mod.gain);
  s.connect(hp).connect(bp).connect(mod).connect(v).connect(out);
  s.start(t, Math.random() * 0.3); s.stop(t + 0.25); lfo.start(t); lfo.stop(t + 0.25);
}

const r = (x, p = 0.04) => x * (1 + (Math.random() * 2 - 1) * p); // piccola variazione, così due mosse non suonano identiche

export const TIMBRI = {
  /* marmo e pietra: colpo secco e duro, poca coda. Tutte le mosse sono brevi (≤ 0,1 s) e senza risonanze acute: Saverio le vuole secche */
  pietra: {
    move(a, o, t, g) {
      soffio(a, o, t, { dur: 0.025, f: r(1900), q: 1.4, g: g * 0.9, att: 0.003 });
      modi(a, o, t, [[r(1750), 0.4, 0.035], [r(3900), 0.12, 0.02]], g, { sale: 0.003 });
      tonfo(a, o, t, 210, 120, g * 0.55, 0.04);
    },
    capture(a, o, t, g) {
      this.move(a, o, t, g * 0.8);
      g *= 0.85;
      soffio(a, o, t + 0.035, { dur: 0.035, f: r(1400), q: 1.2, g: g * 1.1, att: 0.003 });
      modi(a, o, t + 0.035, [[r(1300), 0.5, 0.05], [r(2950), 0.15, 0.03]], g, { sale: 0.003 });
      tonfo(a, o, t + 0.035, 170, 90, g * 0.65, 0.05);
    },
    fine(a, o, t, g) { // litofono: tre lastre di pietra, l'ultima più grave
      for (const [dt, f, k] of [[0, 523.25, 1], [0.16, 659.25, 1], [0.32, 392, 1.2]])
        modi(a, o, t + dt, [[f, 1, 0.7], [f * 2.76, 0.25, 0.25], [f * 5.4, 0.08, 0.1]], g * 0.55 * k);
    },
  },
  /* cristallo: tocco di vetro con un tintinnio breve; in cattura due bicchieri che si toccano */
  vetro: {
    move(a, o, t, g) {
      soffio(a, o, t, { dur: 0.015, f: 2200, q: 1, g: g * 0.4, att: 0.003 });
      modi(a, o, t, [[r(2100, 0.03), 0.4, 0.06], [r(4850, 0.03), 0.1, 0.03]], g, { sale: 0.003 });
      tonfo(a, o, t, 260, 170, g * 0.35, 0.03);
    },
    capture(a, o, t, g) {
      this.move(a, o, t, g * 0.8);
      const f = r(1700, 0.03);
      modi(a, o, t + 0.04, [[f, 0.5, 0.16], [f * 2.32, 0.18, 0.07]], g * 0.8, { sale: 0.003 });
      soffio(a, o, t + 0.04, { dur: 0.015, f: 2400, q: 1, g: g * 0.35, att: 0.003 });
    },
    fine(a, o, t, g) { // tre calici, l'ultimo con il battimento del vetro che vibra
      for (const [dt, f] of [[0, 1046.5], [0.15, 1318.5], [0.3, 1568]])
        modi(a, o, t + dt, [[f, 0.6, 1.2], [f + 2.5, 0.4, 1.2], [f * 2.32, 0.18, 0.5], [f * 4.25, 0.06, 0.25]], g * 0.5);
    },
  },
  /* argento e bronzo: colpo metallico corto; in cattura risuona di più */
  metallo: {
    move(a, o, t, g) {
      soffio(a, o, t, { dur: 0.018, f: 2600, q: 1.5, g: g * 0.5, att: 0.003 });
      modi(a, o, t, [[r(1520), 0.32, 0.06], [r(3940), 0.12, 0.035]], g, { sale: 0.003 });
      tonfo(a, o, t, 240, 160, g * 0.45, 0.035);
    },
    capture(a, o, t, g) {
      this.move(a, o, t, g * 0.8);
      const f = r(1180, 0.03);
      modi(a, o, t + 0.04, [[f, 0.4, 0.14], [f * 2.61, 0.15, 0.07]], g, { sale: 0.003 });
      soffio(a, o, t + 0.04, { dur: 0.02, f: 2400, q: 1.5, g: g * 0.5, att: 0.003 });
      tonfo(a, o, t + 0.04, 200, 130, g * 0.4, 0.04);
    },
    fine(a, o, t, g) { // campanella: due rintocchi con i parziali di una campana
      for (const [dt, f, k] of [[0, 784, 0.85], [0.42, 523.25, 1]])
        modi(a, o, t + dt, [[f * 0.5, 0.35, 2.2], [f, 0.6, 1.6], [f * 1.19, 0.3, 1.1], [f * 1.5, 0.22, 0.9], [f * 2, 0.25, 0.7], [f * 2.52, 0.1, 0.4]], g * 0.5 * k);
    },
  },
  /* panno e vinile: colpi attutiti */
  panno: {
    move(a, o, t, g) {
      soffio(a, o, t, { dur: 0.04, tipo: "lowpass", f: r(800), q: 0.7, g: g * 1.6, att: 0.003 });
      tonfo(a, o, t, r(170), 100, g * 0.8, 0.045);
    },
    capture(a, o, t, g) {
      this.move(a, o, t, g * 0.9);
      soffio(a, o, t + 0.04, { dur: 0.05, tipo: "lowpass", f: r(650), q: 0.7, g: g * 1.8, att: 0.003 });
      tonfo(a, o, t + 0.04, r(140), 80, g * 1, 0.06);
    },
    fine(a, o, t, g) { // tre note smorzate, come un vibrafono con il feltro
      for (const [dt, f] of [[0, 392], [0.14, 493.88], [0.28, 587.33]]) {
        modi(a, o, t + dt, [[f, 1, 0.45], [f * 4, 0.08, 0.12]], g * 0.6, { sale: 0.012, onda: "triangle" });
      }
    },
  },
  /* calcio: tocco di pallone per la mossa, rete che si gonfia per la cattura, triplice fischio a fine partita */
  calcio: {
    move(a, o, t, g) { // tocco di piatto: schiocco corto del cuoio e un colpo sordo, senza il «pung» che risuonava
      soffio(a, o, t, { dur: 0.022, f: r(1100), q: 1.2, g: g * 1.1, att: 0.003 });
      tonfo(a, o, t, r(190), 110, g * 0.7, 0.04);
    },
    capture(a, o, t, g) { rete(a, o, t, g); }, // gol: la rete che si gonfia, breve
    fine(a, o, t, g) { fischio(a, o, t, 0.22, g * 0.4); fischio(a, o, t + 0.36, 0.22, g * 0.4); fischio(a, o, t + 0.74, 0.9, g * 0.4); },
  },
};
