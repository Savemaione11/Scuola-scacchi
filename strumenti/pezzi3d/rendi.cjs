/* Rende i pezzi 3D (pezzi3d.js) e li salva in public/pezzi/<set>/<wK…bP>.webp.
   Uso: npx vite --port 5199 &  poi  node strumenti/pezzi3d/rendi.cjs [set…] */
const {chromium}=require("playwright");
const {writeFileSync,mkdirSync}=require("node:fs");
(async()=>{
const ARG=process.argv.slice(2).filter(x=>!x.startsWith("--"));const SET=ARG.length?ARG:["legno","avorio","marmo","metallo","vetro"];
const b=await chromium.launch({args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
const p=await b.newPage();
p.on("console",m=>{if(m.type()==="error")console.log(m.text())});p.on("pageerror",e=>console.log("ERR",e.message));
await p.goto("http://localhost:5199/strumenti/pezzi3d/index.html");
await p.waitForFunction(()=>window.pronto,null,{timeout:60000});
for(const s of SET.filter(x=>!x.startsWith("--"))){mkdirSync(`public/pezzi/${s}`,{recursive:true});
  for(const c of ["w","b"])for(const t of ["k","q","r","b","n","p"]){
    const d=await p.evaluate(([s,c,t])=>window.rendi(s,c,t),[s,c,t]);
    writeFileSync(`public/pezzi/${s}/${c}${t.toUpperCase()}.webp`,Buffer.from(d.split(",")[1],"base64"));
  }
  console.log(s);
}
await b.close();
})();
