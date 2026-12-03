/* Lettura veloce della struttura da una FEN (senza chess.js): pedoni, case, colonne. Usata da verifiche-campo.mjs. */
export const F='abcdefgh';
export const sq=(f,r)=>F[f]+(r+1);
export function tavola(fen){
  const b={};const righe=fen.split(' ')[0].split('/');
  righe.forEach((riga,i)=>{let f=0;for(const c of riga){if(/\d/.test(c))f+=+c;else{b[F[f]+(8-i)]=c;f++}}});
  return b;
}
export const colore=p=>p===p.toUpperCase()?'w':'b';
export function pedoni(b,c){const P=c==='w'?'P':'p';return Object.entries(b).filter(([,p])=>p===P).map(([s])=>({f:F.indexOf(s[0]),r:+s[1]-1,s}))}
const avanti=c=>c==='w'?1:-1;
/* r relativo: 0 = prima traversa di chi gioca con c */
export const rel=(r,c)=>c==='w'?r:7-r;
export function isolati(b,c){const p=pedoni(b,c);return p.filter(x=>!p.some(y=>Math.abs(y.f-x.f)===1))}
export function doppiati(b,c){const p=pedoni(b,c);const per={};p.forEach(x=>(per[x.f]=per[x.f]||[]).push(x));return Object.values(per).filter(a=>a.length>1)}
export function passati(b,c){const mie=pedoni(b,c),loro=pedoni(b,c==='w'?'b':'w'),d=avanti(c);
  return mie.filter(x=>!loro.some(y=>Math.abs(y.f-x.f)<=1&&(y.r-x.r)*d>0))}
export function difeso(b,c,x){const P=c==='w'?'P':'p',d=avanti(c);return [-1,1].some(df=>{const f=x.f+df,r=x.r-d;return f>=0&&f<8&&r>=0&&r<8&&b[sq(f,r)]===P})}
/* pedone arretrato: i pedoni amici sulle colonne vicine sono tutti più avanti, e la casa davanti è presa da un pedone avversario */
export function arretrati(b,c){const mie=pedoni(b,c),loro=pedoni(b,c==='w'?'b':'w'),d=avanti(c);
  return mie.filter(x=>{const vic=mie.filter(y=>Math.abs(y.f-x.f)===1);if(!vic.length)return false;
    if(!vic.every(y=>(y.r-x.r)*d>0))return false;
    const fr=x.r+d;if(b[sq(x.f,fr)])return false;
    return loro.some(y=>Math.abs(y.f-x.f)===1&&y.r===fr+d)})}
export function isole(b,c){const fs=new Set(pedoni(b,c).map(x=>x.f));let n=0;for(let f=0;f<8;f++)if(fs.has(f)&&!fs.has(f-1))n++;return n}
/* casa che nessun pedone di c potrà più attaccare (nel campo di c), protetta da un pedone dell'avversario: avamposto per l'avversario */
export function avamposti(b,c,{colonne=[2,3,4,5],traverse}={}){
  const mie=pedoni(b,c),av=c==='w'?'b':'w',d=avanti(c);
  traverse=traverse||(c==='w'?[2,3]:[4,5]);
  const out=[];
  for(const f of colonne)for(const r of traverse){
    const s=sq(f,r);if(b[s]&&b[s].toLowerCase()==='p')continue;
    /* un pedone di c su colonna vicina che sta "dietro" (dal suo punto di vista) può arrivare ad attaccarla */
    if(mie.some(y=>Math.abs(y.f-f)===1&&(r-y.r)*d>=1))continue;
    if(!difeso(b,av,{f,r}))continue;
    out.push(s)}
  return out}
export function colonneAperte(b){const out=[];for(let f=0;f<8;f++){let p=false;for(let r=0;r<8;r++)if((b[sq(f,r)]||'').toLowerCase()==='p')p=true;if(!p)out.push(f)}return out}
export function semiaperte(b,c){const mie=new Set(pedoni(b,c).map(x=>x.f)),loro=new Set(pedoni(b,c==='w'?'b':'w').map(x=>x.f));return [...Array(8).keys()].filter(f=>!mie.has(f)&&loro.has(f))}
/* catene: pedoni difesi in diagonale da un altro pedone; base = pedone della catena non difeso da pedoni */
export function catene(b,c){const p=pedoni(b,c),d=avanti(c);const k=x=>x.s;const sopra={};
  for(const x of p)for(const y of p)if(Math.abs(y.f-x.f)===1&&y.r===x.r+d)(sopra[k(x)]=sopra[k(x)]||[]).push(y);
  const basi=p.filter(x=>sopra[k(x)]&&!difeso(b,c,x));
  const out=[];for(const base of basi){let lung=1,cur=[base];while(cur.length){const nx=cur.flatMap(x=>sopra[k(x)]||[]);if(!nx.length)break;lung++;cur=nx}out.push({base:base.s,lung})}
  return out}
export function maggioranza(b,c){const n=(col,a,z)=>pedoni(b,col).filter(x=>x.f>=a&&x.f<=z).length;const av=c==='w'?'b':'w';
  return {donna:n(c,0,3)-n(av,0,3),re:n(c,4,7)-n(av,4,7)}}
export function pezzi(b){const n={};for(const p of Object.values(b))n[p]=(n[p]||0)+1;return n}
export const coloreCasa=s=>(F.indexOf(s[0])+ +s[1])%2===0?'chiara':'scura';
