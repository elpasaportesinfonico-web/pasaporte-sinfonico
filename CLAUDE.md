# El Pasaporte Sinfónico — web

Web pública del podcast El Pasaporte Sinfónico: https://www.elpasaportesinfonico.com

Responde siempre en **español**. El equipo no es técnico: explica paso a paso y en lenguaje sencillo. Si la persona trabaja con capturas de pantalla de Hostinger, guíala clic a clic.

> Este repositorio es **público**. No escribas aquí contraseñas, tokens, claves de API ni correos personales.

## Cómo se publica (léelo antes de tocar nada)

- **Hostinger despliega este repositorio sin intervención:**
  - rama `main` → sitio en vivo (www.elpasaportesinfonico.com), en unos 25 s;
  - rama `preparacion-viernes` → sitio de vista previa (https://cultural-lightgreen-herring-80.hostingersite.com), en unos 5 s.
- **Flujo obligatorio:**
  1. Trabaja en `preparacion-viernes`, haz push y comprueba el cambio en la vista previa.
  2. Pasa el cambio a `main` (fast-forward) **solo con el visto bueno del equipo**.
  3. Comprueba el sitio en vivo.

  Nunca hagas commit ni push directo a `main` sin esa revisión.
- **Cada despliegue sincroniza `public_html` con el repositorio y borra lo que sobra.** Nunca subas archivos a mano al servidor: el siguiente despliegue los borraría.
- **Hostinger no compila nada:** sirve los archivos tal como están en el repositorio.
  - La portada se edita en `src/portada.jsx` y se compila con `npm run build` (esbuild → `assets/js/portada.js`).
  - `npm run build` también ejecuta `herramientas/versionar.py`, que añade `?v=<huella>` a los .js/.css de todas las páginas. Hostinger hace que los navegadores guarden en caché .js y .css durante 7 días, y la huella fuerza la versión nueva. **Ejecuta `npm run build` después de tocar cualquier .js o .css.**
  - Haz commit de los archivos ya compilados.
- **`.htaccess`:**
  - Oculta `src/`, `herramientas/`, `node_modules/`, `package*.json` y los `.md`; este archivo no se ve en la web.
  - Redirige el dominio sin www a www.
  - Sirve el HTML con `no-cache`.

## Estructura

| Ruta | Qué es |
| --- | --- |
| `index.html` + `src/portada.jsx` | Portada (React 18 en archivos locales, precompilada; se monta en `#app`) |
| `assets/eps-config.js` | Ajustes: formulario de contacto, IDs de los formularios de Reach, ID de Google Analytics |
| `assets/eps-comun.js` / `.css` | Código compartido: newsletter de Reach, aviso de cookies, franja del pie de las guías |
| `guias/*.html` | Las 10 guías de viaje (HTML independiente) |
| `*.html` en la raíz (guías) | Direcciones antiguas: redirigen a `/guias/`. No borrarlas, porque hay enlaces compartidos |
| `api/contacto.php` | Formulario de contacto: envía a hola@elpasaportesinfonico.com |
| `legal/` | Privacidad y cookies |
| `herramientas/` | Scripts: `versionar.py`, `actualizar-guias.py`, `imagen-compartir.py`, `optimizar-medios.py` |
| `REVISION-VIERNES.md` | Lista de revisión de la rama de trabajo |

## Correo y DNS (no romper)

- El dominio y el DNS están en Hostinger. Buzones: `hola@` (contacto) y `newsletter@`.
- **No borres ni dupliques:**
  - el registro SPF del dominio principal: solo puede haber uno;
  - el TXT `google-site-verification`, que verifica Search Console.
- Las newsletters salen del subdominio `news.elpasaportesinfonico.com`, que tiene su propio MX y SPF, para no tocar el correo principal.
- El escudo antibots de Hostinger devuelve 403 a quien se hace pasar por Googlebot. Para comprobar la indexación, usa Search Console → Inspección de URLs, no curl.

## Newsletter (Hostinger Reach)

- **Remitente:** El Pasaporte Sinfónico <newsletter@news.elpasaportesinfonico.com>. Reach no tiene campo para "responder a", así que en las plantillas va al pie la línea "¿Quieres escribirnos? hola@elpasaportesinfonico.com".
- **Doble confirmación activada**, con el asunto en español. El cuerpo del correo de confirmación sigue en inglés porque Reach no deja editarlo.
- **Formulario "Newsletter – Portada"** (incrustado): en vivo desde el 11-dic-2026, con el ID en `reachFormPortada`.
  - Campos: correo, nombre (opcional) y consentimiento GDPR.
  - Botón dorado `#D4A93A` con texto `#14110A`. Fondo transparente.
  - El mensaje "¡Casi listo!" aparece sobre `#14121A` con texto `#E6DFD3`.
- **Cómo se monta:** si en `eps-config.js` hay un ID, la portada (y las guías, con `reachFormGuias`) muestran la sección y cargan `https://cdn-reach.hostinger.com/js/embed.js`. Sin ID, la sección queda oculta.
- **No uses "Build with AI" ni "Rewrite" en Reach:** gastan créditos de IA de Hostinger, que son compartidos y limitados. La recarga automática de créditos debe seguir apagada.

## Próximos pasos (actualizado 12-dic-2026)

1. ~~**Formulario "Newsletter – Guías"**~~ en vivo desde el 11-dic-2026 (ID en `reachFormGuias`). Lleva también la etiqueta `form:Newsletter - Portada` heredada de la copia: Reach no deja quitarla (su servidor responde 409). Para saber quién vino de las guías, filtrar por `form:Newsletter - Guías`, que solo tienen ellos.
2. ~~**Cookies de Reach**~~ hecho el 11-dic-2026: Reach no crea cookies en el dominio; solo la clave `reach_imp_<ID>` en el almacenamiento local, ya listada en `legal/cookies.html`.
3. **Correo de bienvenida:** decisión del 12-dic-2026: **se mantiene Reach 100** (gratis hasta el 11-dic-2027; luego USD 17,88 al año), que no permite automatizaciones. No hay correo automático: el texto en español ya está redactado y se envía a mano cuando el equipo lo decida. La automatización "Single welcome email" queda en borrador por si algún día se sube a Reach 500.
4. **Google Analytics (GA4):** propiedad creada el 12-dic-2026 y vinculada con Search Console. ID `G-PG6E8Y6DKR` puesto en `gaId` el 12-dic-2026 (vista previa; pasar a `main` con visto bueno). El aviso de cookies y la carga condicionada ya están programados en `eps-comun.js`, y `_ga` ya figura en `legal/cookies.html`.
5. ~~**Contactos de prueba**~~ decisión del 12-dic-2026: **se quedan los dos** (`elpasaportesinfonico@gmail.com` y "Prueba") para recibir copias de control de cada newsletter.
6. **Después:** nuevas guías (Puerto Rico), mejoras de diseño y prototipo en AI Builder.

## Reglas

- Antes de publicar, comprueba el resultado en la vista previa: que la página cargue, que no haya errores en la consola y que los enlaces funcionen.
- No pongas tokens ni claves en el HTML, el JS ni el chat.
- Los datos del titular y los plazos legales están en `legal/privacidad.html`. No los cambies sin confirmarlo con el equipo.
- Al terminar una sesión, actualiza la sección **Próximos pasos** de este archivo.
