#!/usr/bin/env python3
"""
Aplica a las guías de /guias/ los elementos comunes de El Pasaporte Sinfónico:

  · Cabecera: descripción, URL canónica, Open Graph, favicon y estilos comunes.
  · Navegación: el logo del menú lleva a la portada, un botón fijo "← El Pasaporte
    Sinfónico" y una franja común antes del pie (podcast, más guías, newsletter).
  · Scripts comunes (configuración, newsletter y aviso de cookies).

Es idempotente: se puede ejecutar las veces que haga falta, porque reemplaza lo
que puso la vez anterior (todo va entre comentarios <!-- EPS:... -->).

Uso, desde la raíz del repositorio:
    python3 herramientas/actualizar-guias.py

Para una guía nueva: añadirla a GUIAS (archivo, título para compartir y
descripción), crear su imagen en assets/og/ y volver a ejecutar el script.
"""
import html
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DOMINIO = "https://www.elpasaportesinfonico.com/"

# archivo → descripción para Google y redes (unos 150-160 caracteres).
# Si la guía ya tiene <meta name="description">, se conserva la suya.
GUIAS = {
    "birmingham-guide-3.html": "Guía de viaje de Birmingham, la cuna del heavy metal: los pubs, fábricas y venues donde nació Black Sabbath, cómo llegar, hoteles y un circuito de tres días.",
    "delta-del-blues-guide.html": "Guía de viaje del Delta del Mississippi y el blues: Clarksdale, la Highway 61, Memphis y Nashville. Cómo llegar, hoteles, itinerario y festivales.",
    "liverpool-guide-2.html": "Guía de viaje de Liverpool tras los pasos de The Beatles: Woolton, Allerton, Wavertree, Dingle, Mathew Street y el Cavern Club. Cómo llegar, hoteles e itinerario.",
    "london-guide_1.html": "Guía de viaje de Londres y el rock psicodélico (1966–1970): Notting Hill, Soho y Camden, Pink Floyd, Hendrix y los Rolling Stones. Cómo llegar, hoteles e itinerario.",
    "los-angeles-guide.html": "Guía de viaje de Los Ángeles y el rock psicodélico: Laurel Canyon, el Sunset Strip, The Doors y The Byrds. Cómo llegar, hoteles, itinerario y banda sonora.",
    "san-francisco-guide.html": "",
    "nueva-york-salsa-guide.html": "",
    "republica-dominicana-guide.html": "",
    "cleveland-guide.html": "",
    "guia-australia-acdc-2.html": "Guía de viaje de Australia al ritmo de AC/DC: Sídney, Melbourne, Adelaida y Perth. Vuelos, hoteles, festivales y el circuito completo ciudad por ciudad.",
}

PODCAST = [
    ("Spotify", "https://open.spotify.com/show/0gYgTB6oyizyaaaHxhQORe"),
    ("iVoox", "https://www.ivoox.com/en/podcast-pasaporte-sinfonico_sq_f11594315_1.html"),
    ("Fountain.fm", "https://fountain.fm/show/rX9KQeKnKpXycUfotd0e"),
    ("YouTube", "https://www.youtube.com/@elpasaportesinfonico4071"),
]


def bloque(nombre, contenido):
    return f"<!-- EPS:{nombre}:inicio -->\n{contenido}\n<!-- EPS:{nombre}:fin -->"


def quitar_bloques(h):
    # Quita cada bloque junto con los saltos de línea que se añadieron tras él
    return re.sub(r"<!-- EPS:(\w+):inicio -->.*?<!-- EPS:\1:fin -->\n{0,2}", "", h, flags=re.S)


def cabecera(archivo, titulo, descripcion, tiene_descripcion):
    url = f"{DOMINIO}guias/{archivo}"
    imagen = f"{DOMINIO}assets/og/{archivo.removesuffix('.html')}.jpg"
    t, d = html.escape(titulo, quote=True), html.escape(descripcion, quote=True)
    lineas = []
    if not tiene_descripcion:
        lineas.append(f'<meta name="description" content="{d}">')
    lineas += [
        f'<link rel="canonical" href="{url}">',
        '<link rel="icon" type="image/png" sizes="32x32" href="../assets/icons/favicon-32.png">',
        '<link rel="icon" type="image/png" sizes="192x192" href="../assets/icons/icon-192.png">',
        '<link rel="apple-touch-icon" href="../assets/icons/apple-touch-icon.png">',
        '<meta property="og:type" content="article">',
        '<meta property="og:site_name" content="El Pasaporte Sinfónico">',
        '<meta property="og:locale" content="es_ES">',
        f'<meta property="og:title" content="{t}">',
        f'<meta property="og:description" content="{d}">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{imagen}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<link rel="stylesheet" href="../assets/eps-comun.css">',
    ]
    return bloque("cabecera", "\n".join(lineas))


def franja():
    escuchar = " · ".join(f'<a href="{u}" target="_blank" rel="noopener">{n}</a>' for n, u in PODCAST)
    return bloque("comun", f"""<section class="eps-franja" aria-label="Más de El Pasaporte Sinfónico">
  <div class="eps-franja__inner">
    <div>
      <p class="eps-franja__tag">El podcast</p>
      <p class="eps-franja__titulo">Escucha el episodio de esta guía y el resto del viaje</p>
      <p class="eps-franja__links">{escuchar}</p>
    </div>
    <div>
      <p class="eps-franja__tag">Más destinos</p>
      <p class="eps-franja__titulo">Cada ciudad tiene una banda sonora</p>
      <p class="eps-franja__links"><a href="../#guias">Todas las guías</a> · <a href="../#episodios">Todos los episodios</a> · <a href="../">Portada</a></p>
    </div>
    <div data-eps-ocultar-si-vacio>
      <p class="eps-franja__tag">Newsletter</p>
      <p class="eps-franja__titulo">La guía del mes y los festivales que vienen, en tu correo</p>
      <div data-eps-newsletter="guias"></div>
    </div>
  </div>
  <p class="eps-franja__legal"><a href="../legal/privacidad.html">Privacidad</a> · <a href="../legal/cookies.html">Cookies</a></p>
</section>
<a class="eps-volver" href="../" aria-label="Volver a la portada de El Pasaporte Sinfónico">&larr; El Pasaporte Sinfónico</a>""")


def scripts():
    return bloque("scripts", '<script src="../assets/eps-config.js"></script>\n<script src="../assets/eps-comun.js"></script>')


def procesar(archivo, descripcion_nueva):
    ruta = RAIZ / "guias" / archivo
    h = quitar_bloques(ruta.read_text(encoding="utf-8"))

    titulo = html.unescape(re.search(r"<title>(.*?)</title>", h, re.S).group(1).strip())
    m = re.search(r'<meta name="description" content="([^"]*)"', h)
    descripcion = html.unescape(m.group(1)) if m else descripcion_nueva
    if not descripcion:
        sys.exit(f"{archivo}: no tiene descripción; añádela en GUIAS")

    h = h.replace("</head>", cabecera(archivo, titulo, descripcion, bool(m)) + "\n</head>", 1)

    # La franja va antes del último <footer> de la página (el pie de la guía)
    i = max(x.start() for x in re.finditer(r"<footer[\s>]", h))
    h = h[:i] + franja() + "\n\n" + h[i:]

    i = h.rindex("</body>")
    h = h[:i] + scripts() + "\n" + h[i:]

    # El logo del menú lleva a la portada (antes volvía al inicio de la guía)
    h = re.sub(r'<a href="[^"]*" class="nav-(logo|brand)"', r'<a href="../" class="nav-\1"', h)

    # Enlaces heredados a la portada que apuntaban a sitios viejos o a una
    # index.html inexistente dentro de /guias/ (daban error 404)
    h = re.sub(r'href="(?:\./)?index\.html"', 'href="../"', h)
    h = re.sub(r'href="https://elpasaportesinfonico-web\.github\.io/pasaporte-sinfonico/?"', 'href="../"', h)
    h = h.replace(">← Circuitos<", ">← Todas las guías<").replace(">← Todos los Circuitos<", ">← Todas las guías<")
    h = h.replace('href="../">← Todas las guías<', 'href="../#guias">← Todas las guías<')

    ruta.write_text(h, encoding="utf-8")
    print(f"✓ {archivo}")


if __name__ == "__main__":
    for archivo, descripcion in GUIAS.items():
        procesar(archivo, descripcion)
