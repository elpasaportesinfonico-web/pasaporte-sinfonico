# Rama `preparacion-viernes`: qué revisar antes de fusionar

Esta rama prepara el trabajo técnico de la Sesión 1 (viernes 4 de diciembre de 2026).
**Nada de esto está en vivo**: Hostinger publica solo la rama `main`. Se revisa en el
sitio de vista previa y, si está bien, se fusiona a `main`, que lo publica.

## Qué cambia

| Área | Cambio |
| --- | --- |
| Portada | Precompilada: sin Babel en el navegador y con React de producción servido desde el propio sitio (antes, ~3 MB extra desde unpkg). Se monta en `#app`, porque el paquete del sistema de diseño trae una demo que intentaba pintarse en `#root`. |
| Portada | Formulario de contacto que envía desde el servidor (`api/contacto.php`); si falla, mantiene el respaldo de copiar el mensaje. Apagado hasta activarlo en la configuración. |
| Portada | Sección de newsletter con el formulario de Hostinger Reach. No se muestra hasta pegar el ID del formulario. |
| Portada y guías | Descripción, URL canónica, imagen para compartir (`assets/og/`), favicon e iconos (`assets/icons/`). Datos estructurados de podcast en la portada. |
| Guías | Botón fijo "← El Pasaporte Sinfónico", franja común antes del pie (podcast, más guías, newsletter) y el logo del menú lleva a la portada. |
| Guías | Corregidos enlaces rotos: San Francisco (logo y "← Circuitos" daban 404) y Los Ángeles (iba a la copia de GitHub Pages). |
| Guías | República Dominicana pasa de 3,5 MB a 118 KB (el video del título va aparte y recomprimido: 2,5 MB → 1,1 MB). Australia, de 764 KB a 96 KB. |
| Legal | `legal/privacidad.html` y `legal/cookies.html`, con aviso de cookies: Google Analytics solo se carga si el visitante acepta. |
| SEO | `robots.txt` (bloquea `/constructor/`, `/estudio/`, `/api/`) y `sitemap.xml`. |
| Limpieza | Borradas 11 copias duplicadas de estilos, scripts y logos en la raíz. Las 5 guías viejas de la raíz redirigen a su versión en `/guias/`. |

## Revisión en la vista previa (unos 20 minutos)

- [ ] La portada se ve igual que la actual: 10 destinos, 10 guías y el contador en 17 episodios.
- [ ] En el móvil, la portada aparece más rápido que la actual (comparar con PageSpeed Insights).
- [ ] En 2 o 3 guías: el botón "← El Pasaporte Sinfónico" lleva a la portada y la franja del pie se ve bien.
- [ ] La guía de República Dominicana muestra el video del título.
- [ ] Al compartir el enlace de una guía por WhatsApp aparece su imagen (solo funciona con la vista previa publicada, no en local).
- [ ] `legal/privacidad.html` y `legal/cookies.html` abren y se leen bien.

## Antes de fusionar a `main`

- [ ] Completar en las dos páginas legales los datos marcados en amarillo (titular, país, fechas, plazos) y que alguien del equipo revise el texto.

## Después de fusionar

- [ ] En el Administrador de archivos de hPanel, comprobar si siguen en `public_html` los 11 archivos borrados de la raíz (`_ds_bundle.js`, `base.css`, `colors.css`, `effects.css`, `fonts.css`, `spacing.css`, `styles.css`, `typography.css`, `logo-full.png`, `logo-ink.png`, `logo-white.png`). Si el despliegue no los borró, eliminarlos a mano.
- [ ] Enviar `sitemap.xml` en Google Search Console.

## Activar después, sin tocar código: `assets/eps-config.js`

| Clave | Cuándo | Qué poner |
| --- | --- | --- |
| `contactoEndpoint` | Cuando exista el buzón `hola@` con SPF y DKIM | `'/api/contacto.php'`, y `correoContacto: 'hola@elpasaportesinfonico.com'` |
| `reachFormPortada`, `reachFormGuias` | Al crear los dos formularios en Reach (Forms → Embed) | El ID de cada formulario |
| `gaId` | Al crear la propiedad de Google Analytics 4 | El ID con forma `G-XXXXXXXXXX` |

## Herramientas (carpeta `herramientas/`)

| Script | Para qué |
| --- | --- |
| `actualizar-guias.py` | Aplica a todas las guías la cabecera SEO, la navegación común y los scripts. Para una guía nueva, añadirla a `GUIAS` y ejecutarlo. |
| `optimizar-medios.py` | Saca de una guía las imágenes y videos incrustados y los guarda optimizados en `guias/img/`. Necesita `cwebp` y `ffmpeg`. |
| `imagen-compartir.py` | Genera la imagen de 1200×630 para compartir de cada página. Necesita Pillow. |

Para cambiar la portada: editar `src/portada.jsx`, ejecutar `npm install` (la primera vez) y `npm run build`, y subir también `assets/js/portada.js`. Hostinger no compila nada: publica los archivos tal cual.
