"""Trame dei materiali per i pezzi 3D (legno, avorio, ebano, marmo): strumenti/pezzi3d/trame/*.jpg.
Usa le stesse funzioni delle scacchiere (strumenti/scacchiere.py). La venatura corre in verticale,
come nei pezzi torniti. Uso: python3 strumenti/pezzi3d/trame.py"""
import os, sys
import numpy as np
from PIL import Image
QUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(QUI))
import scacchiere as T

OUT = os.path.join(QUI, "trame")
os.makedirs(OUT, exist_ok=True)
def salva(arr, nome, ruota=True):
    arr = T.tenue(arr, .6)  # come sulle scacchiere, venature leggere
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    if ruota: im = im.rotate(90)
    im.save(os.path.join(OUT, nome), quality=88)
salva(T.BOSSO(101), "bosso.jpg")
salva(T.PALISSANDRO(102), "palissandro.jpg")
salva(T.AVORIO(103), "avorio.jpg")
salva(T.EBANO(104), "ebano.jpg")
salva(T.CARRARA(105), "carrara.jpg", False)
salva(T.MARQUINA(106), "marquina.jpg", False)
print("ok")
