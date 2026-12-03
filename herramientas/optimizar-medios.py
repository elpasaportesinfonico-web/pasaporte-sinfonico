#!/usr/bin/env python3
"""
Saca de las guías los videos e imágenes incrustados en base64 y los guarda como
archivos optimizados en guias/img/, para que la página cargue mucho antes.

  · Imágenes de más de 20 KB → WebP (cwebp, calidad 82).
  · Videos MP4 → H.264 sin audio, optimizado para web (ffmpeg, CRF 27).
  · Las imágenes pequeñas (sellos, iconos) se quedan incrustadas.

Requisitos: cwebp y ffmpeg (brew install webp ffmpeg).
Uso, desde la raíz del repositorio:
    python3 herramientas/optimizar-medios.py            # todas las guías
    python3 herramientas/optimizar-medios.py guia.html  # una sola
"""
import base64
import hashlib
import re
import subprocess
import sys
import tempfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
GUIAS = RAIZ / "guias"
DESTINO = GUIAS / "img"
MINIMO = 20 * 1024
PATRON = re.compile(r"data:(image/(?:png|jpeg|jpg|gif|webp)|video/mp4);base64,([A-Za-z0-9+/=]+)")


def convertir(tipo, datos, salida):
    with tempfile.TemporaryDirectory() as tmp:
        origen = Path(tmp) / ("origen.mp4" if tipo == "video/mp4" else "origen")
        origen.write_bytes(datos)
        if tipo == "video/mp4":
            cmd = ["ffmpeg", "-v", "error", "-y", "-i", str(origen), "-an", "-c:v", "libx264",
                   "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(salida)]
        else:
            cmd = ["cwebp", "-quiet", "-q", "82", "-metadata", "none", str(origen), "-o", str(salida)]
        subprocess.run(cmd, check=True)


def procesar(ruta):
    h = ruta.read_text(encoding="utf-8")
    base = ruta.stem
    hechos = {}  # hash → nombre de archivo, para no duplicar la misma imagen
    antes = len(h.encode("utf-8"))

    def reemplazar(m):
        tipo, b64 = m.group(1), m.group(2)
        datos = base64.b64decode(b64)
        if tipo != "video/mp4" and len(datos) < MINIMO:
            return m.group(0)
        huella = hashlib.sha1(datos).hexdigest()[:8]
        if huella not in hechos:
            ext = "mp4" if tipo == "video/mp4" else "webp"
            nombre = f"{base}-{huella}.{ext}"
            convertir(tipo, datos, DESTINO / nombre)
            hechos[huella] = nombre
            peso = (DESTINO / nombre).stat().st_size
            print(f"   {nombre}: {len(datos) // 1024} KB → {peso // 1024} KB")
        return f"img/{hechos[huella]}"

    h = PATRON.sub(reemplazar, h)
    if hechos:
        ruta.write_text(h, encoding="utf-8")
        print(f"✓ {ruta.name}: {antes // 1024} KB → {len(h.encode('utf-8')) // 1024} KB")


if __name__ == "__main__":
    DESTINO.mkdir(exist_ok=True)
    archivos = [GUIAS / a for a in sys.argv[1:]] or sorted(GUIAS.glob("*.html"))
    for ruta in archivos:
        procesar(ruta)
