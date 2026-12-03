#!/usr/bin/env python3
"""
Genera las imágenes para compartir (Open Graph, 1200x630) de la portada y las
guías: foto del destino, velo oscuro, rótulo, título, subtítulo y logo.

Requisitos: Pillow (pip install pillow). La primera vez descarga las
tipografías Playfair Display y Oswald (licencia OFL) en herramientas/.fuentes/.

Uso, desde la raíz del repositorio:
    python3 herramientas/imagen-compartir.py              # todas
    python3 herramientas/imagen-compartir.py cleveland-guide

Para una guía nueva: añadir una línea a PIEZAS con la URL de su foto
(Unsplash o Pexels, de uso libre) y ejecutar el script.
"""
import io
import sys
import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

RAIZ = Path(__file__).resolve().parent.parent
FUENTES = Path(__file__).resolve().parent / ".fuentes"
URL_FUENTES = {
    "Oswald.ttf": "https://github.com/google/fonts/raw/main/ofl/oswald/Oswald%5Bwght%5D.ttf",
    "Playfair.ttf": "https://github.com/google/fonts/raw/main/ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf",
}
FUENTES.mkdir(exist_ok=True)
for nombre, url in URL_FUENTES.items():
    if not (FUENTES / nombre).exists():
        urllib.request.urlretrieve(url, FUENTES / nombre)
OSWALD, PLAYFAIR = str(FUENTES / "Oswald.ttf"), str(FUENTES / "Playfair.ttf")
DORADO, HUESO, HUMO = (212, 169, 58), (239, 231, 218), (205, 198, 186)
U = "?auto=format&fit=crop&w=1200&h=630&q=82"
P = "?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop"

PIEZAS = [
    # archivo, rótulo, título, subtítulo, foto
    ("portada", "PODCAST DE VIAJES Y MÚSICA", "El Pasaporte Sinfónico", "El podcast donde la música viaja", "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg" + P),
    ("birmingham-guide-3", "GUÍA DE VIAJE", "Birmingham", "La cuna del heavy metal", "https://images.pexels.com/photos/167491/pexels-photo-167491.jpeg" + P),
    ("delta-del-blues-guide", "GUÍA DE VIAJE", "El Delta del Blues", "Clarksdale · Memphis · Nashville", "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg" + P),
    ("liverpool-guide-2", "GUÍA DE VIAJE", "Liverpool", "The Beatles y el rock and roll", "https://images.unsplash.com/photo-1780783633142-da524065dd3e" + U),
    ("london-guide_1", "GUÍA DE VIAJE", "Londres", "Rock psicodélico · 1966–1970", "https://images.unsplash.com/photo-1647779134635-85565deeb4bb" + U),
    ("los-angeles-guide", "GUÍA DE VIAJE", "Los Ángeles", "Rock psicodélico · Sunset Strip", "https://images.unsplash.com/photo-1444723121867-7a241cacace9" + U),
    ("san-francisco-guide", "GUÍA DE VIAJE", "San Francisco", "Rock psicodélico · Haight-Ashbury", "https://images.unsplash.com/photo-1501594907352-04cda38ebc29" + U),
    ("nueva-york-salsa-guide", "GUÍA DE VIAJE", "Nueva York", "Salsa brava · El Barrio y el Bronx", "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9" + U),
    ("republica-dominicana-guide", "GUÍA DE VIAJE", "República Dominicana", "Merengue, bachata y raíz afrocaribeña", "https://images.unsplash.com/photo-1592174887344-02ff9373ca55" + U),
    ("cleveland-guide", "GUÍA DE VIAJE", "Cleveland", "La cuna del rock and roll", "https://images.unsplash.com/photo-1610300767236-da52b625326c" + U),
    ("guia-australia-acdc-2", "GUÍA DE VIAJE", "Australia", "Al ritmo de AC/DC", "https://images.pexels.com/photos/1878293/pexels-photo-1878293.jpeg" + P),
]


def fuente(ruta, tam, peso):
    f = ImageFont.truetype(ruta, tam)
    try:
        f.set_variation_by_axes([peso])
    except Exception:
        pass
    return f


def espaciado(draw, xy, texto, f, fill, tracking):
    x, y = xy
    for ch in texto:
        draw.text((x, y), ch, font=f, fill=fill)
        x += draw.textlength(ch, font=f) + tracking


logo = Image.open(RAIZ / "assets/logo-white.png").convert("RGBA").resize((150, 150), Image.LANCZOS)

solo = set(sys.argv[1:])
for archivo, rotulo, titulo, sub, url in PIEZAS:
    if solo and archivo not in solo:
        continue
    peticion = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    foto = Image.open(io.BytesIO(urllib.request.urlopen(peticion).read())).convert("RGB").resize((1200, 630))
    img = foto.convert("RGBA")
    # Velo oscuro de izquierda a derecha para que el texto se lea sobre cualquier foto
    velo = Image.new("RGBA", (1200, 630))
    dv = ImageDraw.Draw(velo)
    for x in range(1200):
        a = int(235 - 170 * min(1, x / 900))
        dv.line([(x, 0), (x, 630)], fill=(10, 9, 14, a))
    img = Image.alpha_composite(img, velo)
    d = ImageDraw.Draw(img)

    # Título: el tamaño mayor que quepa en 1000 px de ancho
    tam = 112
    while tam > 56:
        ft = fuente(PLAYFAIR, tam, 700)
        if d.textlength(titulo, font=ft) <= 1000:
            break
        tam -= 4
    espaciado(d, (72, 196), rotulo, fuente(OSWALD, 28, 600), DORADO, 6)
    d.line([(72, 250), (232, 250)], fill=DORADO, width=2)
    d.text((70, 268), titulo, font=ft, fill=HUESO)
    d.text((72, 268 + int(tam * 1.32)), sub, font=fuente(OSWALD, 36, 400), fill=HUMO)
    if archivo != "portada":
        espaciado(d, (72, 560), "EL PASAPORTE SINFÓNICO", fuente(OSWALD, 22, 600), HUMO, 5)
    img.alpha_composite(logo, (1200 - 150 - 48, 630 - 150 - 36))
    img.convert("RGB").save(RAIZ / f"assets/og/{archivo}.jpg", quality=84, optimize=True, progressive=True)
    print(archivo, tam)
