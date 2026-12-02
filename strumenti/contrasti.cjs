/* Controllo automatico dei contrasti tra pezzi e case, per TUTTE le coppie scacchiera × set di pezzi.
   1) misura in un browser la luminosità dei pixel di ogni pezzo (istogramma a 16 fasce, bianchi e neri)
      e la scrive in src/core/pezzi-luce.json (l'app la usa per decidere quando serve un contorno);
   2) stampa la tabella: quota del pezzo che si stacca dalla casa (contrasto ≥ 3:1), senza e con contorno.
   Uso: npx vite --port 5199 &  poi  node strumenti/contrasti.cjs */
const {chromium}=require("playwright");
const fs=require("node:fs");
const SET=[...fs.readFileSync("src/core/pezzi.js","utf8").matchAll(/^\s*\["([a-z]+)","/gm)].map(m=>m[1]);
const SC=[...fs.readFileSync("src/core/aspetto.js","utf8").matchAll(/^\s*\["([a-z]+)","([^"]+)","(#[0-9a-f]{6})","(#[0-9a-f]{6})"/gm)].map(m=>({id:m[1],nome:m[2],l:m[3],d:m[4]}));
(async()=>{
  const {lum,siVede,contorno}=await import("../src/core/contrasti.js");
  const b=await chromium.launch();const p=await b.newPage();
  await p.goto("http://localhost:5199/strumenti/pezzi3d/index.html");
  const luce={};
  for(const s of SET){luce[s]={};
    for(const c of ["w","b"]){
      const urls="KQRBNP".split("").map(t=>s==="cburnett"?`/src/assets/pezzi/${c}${t}.svg`:`/pezzi/${s}/${c}${t}.${["legno","avorio","marmo","metallo","vetro"].includes(s)?"webp":"svg"}`);
      luce[s][c]=await p.evaluate(async urls=>{
        const h=new Array(16).fill(0);let n=0;
        for(const u of urls){const im=new Image();im.src=u;await im.decode();const cv=document.createElement("canvas");cv.width=cv.height=128;const x=cv.getContext("2d");x.drawImage(im,0,0,128,128);
          const d=x.getImageData(0,0,128,128).data;
          for(let i=0;i<d.length;i+=4){if(d[i+3]<128)continue;const v=[d[i],d[i+1],d[i+2]].map(v=>v/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);const L=.2126*v[0]+.7152*v[1]+.0722*v[2];h[Math.min(15,Math.floor(Math.sqrt(L)*16))]++;n++}}
        return h.map(v=>+(v/n).toFixed(3));
      },urls);
    }
  }
  await b.close();
  fs.writeFileSync("src/core/pezzi-luce.json",JSON.stringify(luce));
  /* tabella */
  let male=[],tot=0,corretti=0;
  for(const sc of SC)for(const s of SET)for(const c of ["w","b"]){
    const h=luce[s][c],Ll=lum(sc.l),Ld=lum(sc.d);
    tot++;let ok=true;const an=[];
    /* come in core/aspetto.js: contorno a contrasto fisso per pezzo (scuro intorno ai chiari, chiaro intorno agli scuri), uguale su tutte le case */
    const m=h.reduce((a,v,i)=>a+v*((i+.5)/16)**2,0),x=m>=.2?"scuro":"chiaro";
    for(const L of [Ll,Ld]){const y=siVede(h,L,x==="scuro"?0:1)?x:(contorno(h,L)||x);an.push(y);if(y!==x)corretti++;if(!siVede(h,L,y==="scuro"?0:1))ok=false}
    if(!ok)male.push(`${sc.nome} + ${s} ${c==="w"?"bianchi":"neri"} (contorno chiare/scure ${an.join("/")})`);
  }
  console.log(`${tot} combinazioni (scacchiera × set × colore): contorno di colore diverso dal solito su ${corretti} tipi di casa, illeggibili anche col contorno: ${male.length}`);
  male.forEach(x=>console.log("  "+x));
})();
