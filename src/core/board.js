/* Scacchiera condivisa: rendering, trascinamento, tocco, frecce, evidenziazioni. */
import {Chess} from "chess.js";
import {Sound} from "./sound.js";
import {pezzoUrl} from "./pezzi.js";
export const GLYPH={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
export const FILES='abcdefgh';
export function Board(el,opts){
  this.el=el;this.opts=opts||{};this.game=new Chess(this.opts.fen);this.orient=this.opts.orient||'w';
  this.sel=null;this.last=null;this.hl=[];this.arrows=[];this.interactive=false;this.flash=null;this.onMove=null;this.onClick=null;
  this.render();
}
Board.prototype.setFen=function(f){this.game=new Chess(f);this.last=null;this.sel=null;this.render()};
Board.prototype.squares=function(){const out=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const rank=this.orient==='w'?8-r:r+1;const file=this.orient==='w'?c:7-c;out.push(FILES[file]+rank)}return out};
Board.prototype.center=function(sq){const f=FILES.indexOf(sq[0]),r=+sq[1];const x=this.orient==='w'?f:7-f;const y=this.orient==='w'?8-r:r-1;return [x+.5,y+.5]};
Board.prototype.render=function(){
  const g=this.game,self=this;let targets=[];
  if(this.sel&&this.interactive){targets=g.moves({square:this.sel,verbose:true}).map(m=>m.to)}
  let h='<div class="board" role="grid" aria-label="Scacchiera">';
  const sqs=this.squares();
  sqs.forEach((sq,i)=>{
    const f=FILES.indexOf(sq[0]),r=+sq[1];const light=(f+r)%2===1;const p=g.get(sq);
    const cls=['sq',light?'l':'d'];
    if(this.last&&(this.last[0]===sq||this.last[1]===sq))cls.push('last');
    if(this.hl.includes(sq))cls.push('hl');
    if(this.sel===sq)cls.push('sel');
    if(targets.includes(sq)){cls.push('tgt');if(p)cls.push('cap')}
    if(this.flash&&this.flash[0]===sq)cls.push(this.flash[1]);
    const canAct=(this.interactive&&((p&&p.color===g.turn())||targets.includes(sq)))||this.onClick;
    if(canAct)cls.push('can');
    const row=Math.floor(i/8),col=i%8;
    let inner='';
    if(p)inner+=`<span class="pc ${p.color}${this.dragging&&this.dragging.sq===sq?' held':''}" style="background-image:url(&quot;${pezzoUrl(p.color,p.type)}&quot;)"></span>`;
    if(row===7)inner+=`<span class="coord f">${sq[0]}</span>`;
    if(col===0)inner+=`<span class="coord r">${sq[1]}</span>`;
    const label=p?`${sq}, ${p.color==='w'?'bianco':'nero'} ${({k:'Re',q:'Donna',r:'Torre',b:'Alfiere',n:'Cavallo',p:'pedone'})[p.type]}`:sq;
    h+=`<button class="${cls.join(' ')}" data-sq="${sq}" aria-label="${label}" tabindex="${canAct?0:-1}">${inner}</button>`;
  });
  h+='</div>';
  if(this.arrows.length){
    h+='<svg class="arrows" viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--arrow)"/></marker></defs>';
    this.arrows.forEach(([a,b])=>{const[x1,y1]=this.center(a),[x2,y2]=this.center(b);const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);const ex=x2-dx/len*.35,ey=y2-dy/len*.35;
      h+=`<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="var(--arrow)" stroke-width=".16" stroke-linecap="round" opacity=".85" marker-end="url(#ah)"/>`});
    h+='</svg>';
  }
  this.el.innerHTML=h;
  if(this.anim){scivola(this.el,this.anim,this.orient);this.anim=null}
  this.el.querySelectorAll('.sq').forEach(b=>{b.addEventListener('click',()=>self.click(b.dataset.sq));b.addEventListener('pointerdown',e=>self.down(e,b.dataset.sq))});
  if(this.opts.onRender)this.opts.onRender(this);
};
/* trascinamento: il pezzo resta "in mano" finché non si rilascia */
Board.prototype.down=function(e,sq){
  if(!this.interactive||this.onClick||(e.button!==undefined&&e.button!==0))return;
  const p=this.game.get(sq);if(!p||p.color!==this.game.turn())return;
  e.preventDefault();
  const wasSel=this.sel===sq,self=this;
  const size=this.el.clientWidth/8;
  const ghost=document.createElement('div');ghost.className='ghost '+p.color;ghost.style.backgroundImage='url("'+pezzoUrl(p.color,p.type)+'")';
  ghost.style.width=ghost.style.height=(size*.98)+'px';
  const place=(x,y)=>{ghost.style.left=x+'px';ghost.style.top=y+'px'};
  place(e.clientX,e.clientY);document.body.appendChild(ghost);
  this.sel=sq;this.dragging={sq,moved:false,x0:e.clientX,y0:e.clientY};this.render();
  let over=null;
  const sqAt=(x,y)=>{const el=document.elementFromPoint(x,y);const s=el&&el.closest('.sq');return s&&self.el.contains(s)?s:null};
  const move=ev=>{const d=self.dragging;if(!d)return;if(Math.hypot(ev.clientX-d.x0,ev.clientY-d.y0)>4)d.moved=true;place(ev.clientX,ev.clientY);
    const s=sqAt(ev.clientX,ev.clientY);if(s!==over){if(over)over.classList.remove('over');over=s;if(s&&d.moved&&s.dataset.sq!==sq)s.classList.add('over')}};
  const up=ev=>{
    window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    ghost.remove();const d=self.dragging;self.dragging=null;
    self.suppress=true;setTimeout(()=>{self.suppress=false},0);
    const s=ev.type==='pointercancel'?null:sqAt(ev.clientX,ev.clientY);const to=s&&s.dataset.sq;
    if(to&&to!==sq){const mv=self.game.moves({square:sq,verbose:true}).find(m=>m.to===to);
      if(mv){self.sel=null;if(self.onMove){self.onMove(sq,to,mv);return}}
      self.render();return}
    if(!d.moved&&wasSel)self.sel=null;
    self.render();
  };
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
};
Board.prototype.click=function(sq){
  if(this.suppress)return;
  if(this.onClick){this.onClick(sq);return}
  if(!this.interactive)return;
  const g=this.game,p=g.get(sq);
  if(this.sel){
    const mv=g.moves({square:this.sel,verbose:true}).find(m=>m.to===sq);
    if(mv){const from=this.sel;this.sel=null;if(this.onMove)this.onMove(from,sq,mv);return}
  }
  this.sel=(p&&p.color===g.turn()&&this.sel!==sq)?sq:null;this.render();
};
Board.prototype.play=function(uci){const m=this.game.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:'q'});if(m){this.last=[m.from,m.to];if(!this.suppress)this.anim=[m.from,m.to];Sound.play(m.captured?'capture':'move')}this.render();return m};
Board.prototype.flashSq=function(sq,cls){this.flash=[sq,cls];this.render();setTimeout(()=>{this.flash=null;this.render()},600)};


/* Il pezzo mosso scivola dalla casa di partenza (non dopo un trascinamento: lì è già in mano). */
const calmo=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function scivola(el,[from,to],orient){
  if(calmo())return;
  const sq=el.querySelector(`.sq[data-sq="${to}"]`),pc=sq&&sq.querySelector('.pc');
  if(!pc||!pc.animate)return;
  const s=orient==='w'?1:-1;
  const dx=(FILES.indexOf(from[0])-FILES.indexOf(to[0]))*s,dy=(+to[1]-+from[1])*s;
  sq.style.zIndex=3;
  const a=pc.animate([{transform:`translate(${dx*100}%,${dy*100}%)`},{transform:'none'}],{duration:Math.min(260,150+Math.hypot(dx,dy)*18),easing:'cubic-bezier(.25,.8,.35,1)'});
  a.onfinish=a.oncancel=()=>{sq.style.zIndex=''};
}
