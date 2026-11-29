#!/usr/bin/env python3
"""Toglie i doppioni: posizioni con la stessa disposizione (resta la prima), partite ripetute con un altro argomento
(restano come esempio dell'altro argomento) e paragrafi/sezioni ripetuti dentro una voce della Biblioteca.
Ripetibile. Uso: python3 strumenti/correzioni/02-doppioni.py   (dalla radice del repository)"""
import json,re,pathlib
R=pathlib.Path(__file__).resolve().parents[2]
B=R/"public/dati/biblioteca"
def leggi(n):return json.loads((B/n).read_text())
def scrivi(n,d,**k):(B/n).write_text(json.dumps(d,ensure_ascii=False,**k)+("\n" if k.get("indent") else ""))
n={"posizioni":0,"partite":0,"paragrafi":0}

# 1. posizioni duplicate: stessa disposizione e stesso tratto → resta la prima
P=leggi("posizioni.json");visti={};tolte={}
for p in P:
    k=" ".join(p["fen"].split()[:2])
    if k in visti and not p["id"].startswith(("finale-","ill-")):tolte[p["id"]]=visti[k]
    else:visti.setdefault(k,p["id"])
P=[p for p in P if p["id"] not in tolte];n["posizioni"]=len(tolte)

# 2. partite duplicate (stesse mosse): resta la prima
G=leggi("partite.json");viste={};ptolte={}
for g in G:
    k=g["mosse"].strip()
    if k in viste:ptolte[g["id"]]=viste[k]
    else:viste[k]=g["id"]
G=[g for g in G if g["id"] not in ptolte];n["partite"]=len(ptolte)

# anteprime: sostituisce gli id tolti con quelli rimasti (senza ripetizioni)
AN=json.loads((B/"anteprime.json").read_text())
for v in AN["arg"].values():
    for campo,mappa in (("pos",tolte),("par",ptolte)):
        if campo in v:
            out=[]
            for i in v[campo]:
                i=mappa.get(i,i)
                if i not in out:out.append(i)
            v[campo]=out
for i in ptolte:AN["par"].pop(i,None)
for i in tolte:AN.get("pos",{}).pop(i,None)

# 3. paragrafi e sezioni ripetuti nella stessa voce: (id, inizio del paragrafo da togliere) — se il paragrafo è
# preceduto da un titolo di sezione che resterebbe vuoto, si toglie anche il titolo.
A=leggi("argomenti.json");D={a["id"]:a for a in A}
TOGLI=[
 ("medio-gioco-piano",["Per rispondere si guarda la struttura dei pedoni","Un buon piano si scrive in poche parole","Si cambia piano quando la posizione cambia: dopo uno scambio"]),
 ("profilassi",["Tre forme comuni: piazzare un pezzo","La profilassi comincia con una domanda: che cosa farebbe l'avversario se toccasse a lui? Prima di proseguire con il proprio"]),
 ("maggioranze-pedonali",["La maggioranza serve a fabbricare un passato.","Una maggioranza serve a un solo scopo"]),
 ("centro-classico",["Ma un centro di pedoni è forte solo se sostenuto dai pezzi."]),
 ("colonne-semiaperte",["Il piano ha quattro passi: creare la colonna","Una colonna semiaperta è una colonna su cui un solo giocatore ha un pedone.","Una colonna è semiaperta per il colore che non vi ha pedoni"]),
 ("vantaggio-di-sviluppo",["Un vantaggio di sviluppo significa avere più pezzi in grado di partecipare, prima dell'avversario. Il suo valore dipende dalle linee aperte e dalla sicurezza dei Re: tre pezzi sviluppati dietro un centro bloccato non sono la stessa"]),
 ("iniziativa",["Per conservarla si concatenano minacce","Avere l'iniziativa significa costringere l'avversario a rispondere ai nostri piani invece di realizzare i suoi. Non coincide sempre con un vantaggio: si può"]),
]
for id,inizi in TOGLI:
    blocchi=re.split(r"\n\s*\n",D[id]["spiegazione"].strip())
    for ini in inizi:
        for i,b in enumerate(blocchi):
            if b.startswith(ini):
                del blocchi[i];n["paragrafi"]+=1
                # titolo rimasto senza testo (seguito da un altro titolo, da un diagramma o dalla fine)
                if i>0 and blocchi[i-1].startswith("## ") and (i>=len(blocchi) or blocchi[i].startswith(("## ","!> ","> "))):del blocchi[i-1]
                break
    D[id]["spiegazione"]="\n\n".join(blocchi)

# nel testo di «colonne-semiaperte» il titolo «Dalla colonna al bersaglio» è attaccato a un paragrafo che ripete l'inizio della voce
t=D["colonne-semiaperte"]["spiegazione"];m=re.search(r"(## Dalla colonna al bersaglio)\nUna colonna è semiaperta per il colore.*?altre manovre\.\n+",t,re.S)
if m:D["colonne-semiaperte"]["spiegazione"]=t[:m.start()]+m.group(1)+"\n\n"+t[m.end():];n["paragrafi"]+=1

# la sezione aggiunta in coda a «colonne-semiaperte» va prima degli errori tipici e del riquadro finale
b=re.split(r"\n\s*\n",D["colonne-semiaperte"]["spiegazione"].strip())
if b[-2].startswith("## Dalla colonna al bersaglio"):
    coda=b[-2:];b=b[:-2];i=next(i for i,x in enumerate(b) if x.startswith("!> "));b[i:i]=coda
    D["colonne-semiaperte"]["spiegazione"]="\n\n".join(b)

# 4. due voci con lo stesso titolo ma contenuto diverso: la più semplice prende il suo vero argomento
if D["finali-cavallo-alfiere"]["titolo"]==D["cavallo-contro-alfiere-finale"]["titolo"]:
    D["finali-cavallo-alfiere"]["titolo"]="Pezzi leggeri e pedoni nel finale"

scrivi("posizioni.json",P,indent=1);scrivi("partite.json",G,indent=1);scrivi("argomenti.json",A,indent=1)
scrivi("anteprime.json",AN,separators=(",",":"))
print(", ".join(f"{v} {k}" for k,v in n.items()),"corretti")
