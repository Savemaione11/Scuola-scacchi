/* Suoni delle mosse: legno registrato (Kenney «Impact Sounds», CC0, in public/suoni/),
   con qualche variante scelta a caso perché non suoni sempre identico.
   Se i file non si caricano si usano suoni sintetizzati nel browser.
   Suoni d'esito (puzzle risolto, mossa sbagliata, fine partita): note sintetizzate qui, nessun file. */
import {store} from "./store.js";
import {TIMBRI} from "./timbri.js";
const BASE=(import.meta.env?.BASE_URL??"/")+"suoni/";
const FILE={move:["mossa-1","mossa-2","mossa-3"],capture:["cattura-1","cattura-2"]};
export const Sound={ctx:null,on:store.get('scuola.suoni',true),volume:store.get('suoni.volume',0.8),
  ac(){if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{this.ctx=new C()}catch(e){return null}}
    if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return this.ctx},
  esiti:store.get('scuola.suoniEsito',true),
  /* suoni come la scacchiera: il timbro lo decide core/aspetto.js (html data-suono); spento = sempre legno */
  materiale:store.get('scuola.suoniScacchiera',true),
  attivaMateriale(on){this.materiale=on;store.set('scuola.suoniScacchiera',on)},
  timbro(){const t=this.materiale&&document.documentElement.dataset.suono;return t&&TIMBRI[t]?t:'legno'},
  attivaEsiti(on){this.esiti=on;store.set('scuola.suoniEsito',on)},
  /* una nota «a campanella»: fondamentale + armonico leggero, attacco rapido e coda morbida */
  nota(t,f,g,dur,tipo='sine'){const a=this.ctx;
    for(const [k,m] of [[1,1],[2.01,.18],[3,.06]]){const o=a.createOscillator();o.type=k===1?tipo:'sine';o.frequency.setValueAtTime(f*k,t);
      const og=a.createGain();og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(g*m,t+.008);og.gain.exponentialRampToValueAtTime(.0008,t+dur/k**.5);
      o.connect(og).connect(a.destination);o.start(t);o.stop(t+dur+.02)}},
  /* kind: 'giusto' (due note che salgono), 'sbagliato' (due note basse che scendono), 'fine' (tre note, uguale per ogni risultato) */
  esito(kind,ritardo=0){if(!this.esiti||this.volume<=0)return;const a=this.ac();if(!a)return;
    const t=a.currentTime+.01+ritardo,v=this.volume*.32;
    if(kind==='giusto'){this.nota(t,880,v,.35);this.nota(t+.09,1318.5,v,.6)}
    else if(kind==='sbagliato'){this.nota(t,311,v*.9,.22,'triangle');this.nota(t+.1,233,v*.9,.32,'triangle')}
    else if(kind==='fine'&&this.timbro()!=='legno')TIMBRI[this.timbro()].fine(a,a.destination,t,this.volume*.6);
    else if(kind==='fine'){this.nota(t,523.25,v,.5);this.nota(t+.13,659.25,v,.5);this.nota(t+.26,783.99,v,.9);this.nota(t+.26,392,v*.5,.9)}},
  attiva(on){this.on=on;store.set('scuola.suoni',on)},
  regola(v){this.volume=Math.max(0,Math.min(1,v));store.set('suoni.volume',this.volume)},
  knock(t,freq,gain,dur,low){const a=this.ctx;
    const n=Math.floor(a.sampleRate*dur),buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,4);
    const src=a.createBufferSource();src.buffer=buf;
    const bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=freq;bp.Q.value=3.5;
    const g=a.createGain();g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
    src.connect(bp).connect(g).connect(a.destination);src.start(t);src.stop(t+dur+.01);
    const o=a.createOscillator();o.type='sine';o.frequency.setValueAtTime(low,t);o.frequency.exponentialRampToValueAtTime(low*.7,t+dur);
    const og=a.createGain();og.gain.setValueAtTime(gain*.6,t);og.gain.exponentialRampToValueAtTime(.001,t+dur*.9);
    o.connect(og).connect(a.destination);o.start(t);o.stop(t+dur);},
  buf:{},caricati:false,
  load(a){if(this.caricati)return;this.caricati=true;
    for(const [k,nomi] of Object.entries(FILE)){this.buf[k]=[];
      for(const n of nomi)fetch(BASE+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})
        .then(ab=>new Promise((ok,ko)=>a.decodeAudioData(ab,ok,ko))).then(b=>{this.buf[k].push(b)}).catch(()=>{})}},
  play(kind){if(!this.on||this.volume<=0)return;const a=this.ac();if(!a)return;
    const tb=this.timbro();if(tb!=='legno'){TIMBRI[tb][kind==='capture'?'capture':'move'](a,a.destination,a.currentTime+.005,this.volume*.5);return}
    this.load(a);
    const lista=this.buf[kind==='capture'?'capture':'move']||[];
    if(lista.length){const s=a.createBufferSource();s.buffer=lista[Math.floor(Math.random()*lista.length)];
      s.playbackRate.value=.97+Math.random()*.06;
      /* più piano e con la coda tagliata: il colpo resta, la risonanza del legno no (cattura ≤ 0,14 s) */
      const t=a.currentTime+.005,v=this.volume*.6,fine=kind==='capture'?.14:.08;
      const g=a.createGain();g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+fine*.45);g.gain.exponentialRampToValueAtTime(.0005,t+fine);
      s.connect(g).connect(a.destination);s.start(t);s.stop(t+fine+.01);return}
    const t=a.currentTime+.005,v=this.volume*.6;
    if(kind==='capture'){this.knock(t,850,.55*v,.09,190);this.knock(t+.045,1500,.4*v,.06,300)}
    else this.knock(t,1150,.4*v,.07,260)}
};
document.addEventListener('pointerdown',()=>{if(Sound.on||Sound.esiti){const a=Sound.ac();if(a)Sound.load(a)}},{once:true});
