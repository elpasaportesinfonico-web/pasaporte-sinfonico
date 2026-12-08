#!/usr/bin/env python3
"""Añade ?v=<huella> a los .js y .css propios en todas las páginas.

Hostinger pide a los navegadores guardar los .js y .css durante 7 días. Sin
esta huella, quien ya visitó la web seguiría viendo la versión vieja de la
portada, la configuración o los estilos hasta una semana después de publicar.
La huella cambia solo cuando cambia el archivo, así que lo que no se toca
sigue aprovechando la caché.

Se ejecuta solo con `npm run build`. También a mano:
    python3 herramientas/versionar.py
"""
import hashlib
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PAGINAS = [RAIZ / 'index.html', *sorted((RAIZ / 'guias').glob('*.html')), *sorted((RAIZ / 'legal').glob('*.html'))]
REF = re.compile(r'((?:src|href)=")((?:\./|\.\./)?(?:assets|ds)/[^"?#]+\.(?:js|css))(?:\?v=[0-9a-f]+)?(")')


def huella(ruta: pathlib.Path) -> str:
    return hashlib.sha256(ruta.read_bytes()).hexdigest()[:10]


def main() -> None:
    cambiadas = 0
    for pagina in PAGINAS:
        texto = pagina.read_text(encoding='utf-8')

        def poner(m: re.Match) -> str:
            archivo = (pagina.parent / m.group(2)).resolve()
            if not archivo.is_file():
                return m.group(0)
            return f'{m.group(1)}{m.group(2)}?v={huella(archivo)}{m.group(3)}'

        nuevo = REF.sub(poner, texto)
        if nuevo != texto:
            pagina.write_text(nuevo, encoding='utf-8')
            cambiadas += 1
    print(f'versionar: {cambiadas} página(s) actualizadas de {len(PAGINAS)}')


if __name__ == '__main__':
    main()
