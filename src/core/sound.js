/* Suoni delle mosse: campioni opzionali, altrimenti sintetizzati nel browser. */
import {store} from "./store.js";
export const Sound={ctx:null,on:store.get('scuola.suoni',true),
  ac(){if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{this.ctx=new C()}catch(e){return null}}
    if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return this.ctx},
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
  /* campioni opzionali (mp3 in base64): vuoti qui perché i suoni di Lichess non hanno licenza libera; senza campioni si usano i suoni sintetizzati */
  data:{move:'',capture:''},buf:{},
  load(a){for(const k of ['move','capture']){if(this.buf[k])continue;this.buf[k]='loading';
    if(!this.data[k]){this.buf[k]=null;continue}
    try{const bin=atob(this.data[k]);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
      a.decodeAudioData(u.buffer,b=>{this.buf[k]=b},()=>{this.buf[k]=null})}catch(e){this.buf[k]=null}}},
  play(kind){if(!this.on)return;const a=this.ac();if(!a)return;this.load(a);const b=this.buf[kind];
    if(b&&b!=='loading'){const s=a.createBufferSource();s.buffer=b;const g=a.createGain();g.gain.value=.9;s.connect(g).connect(a.destination);s.start();return}
    const t=a.currentTime+.005;
    if(kind==='capture'){this.knock(t,850,.55,.09,190);this.knock(t+.045,1500,.4,.06,300)}
    else this.knock(t,1150,.4,.07,260)}
};
document.addEventListener('pointerdown',()=>{if(Sound.on){const a=Sound.ac();if(a)Sound.load(a)}},{once:true});

