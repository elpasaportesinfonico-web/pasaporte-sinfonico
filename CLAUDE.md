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

## Próximos pasos (actualizado 24-dic-2026)

1. **Primera newsletter "Boarding Pass": viernes 15-ene-2027.** Decidido el 24-dic: sale una al mes, y Juan Ignacio la aprueba y la envía. **Bloqueada** hasta tener la dirección postal del pie, que exige la ley canadiense antispam; Juan Ignacio la está averiguando.
2. **Ajustar el agente de la newsletter:** prepara dos borradores por semana y hay que pasarlo a uno al mes. La portada ya dice "Una vez al mes" desde el 24-dic-2026.
3. **Correo de bienvenida:** Juan Ignacio lo envía a mano y revisa los suscriptores nuevos cada lunes. El texto en español ya está redactado. La automatización "Single welcome email" queda en borrador por si algún día se sube a Reach 500.
4. **Search Console:** revisar hacia el 7-ene-2027, en Indexación → Páginas, si Google ya muestra `guias/nueva-york-salsa-guide.html`, la única guía que falta. La indexación se solicitó el 24-dic-2026; no hace falta repetirla.
5. **Travelpayouts (en pausa):** la cuenta está activa, pero el 24-dic-2026 rechazó Booking, Viator y GetYourGuide por falta de visitas: piden 1.000 visitantes únicos al mes durante tres meses seguidos. No volver a enviar el proyecto a revisión antes de cumplirlo. Mientras tanto, valorar la inscripción directa en Viator. No conectar "Drive" (script que cambia los enlaces de la web). Hay 24 enlaces normales a esas marcas en 6 guías. Pendiente de aprobación del equipo: quitar del pie de Los Ángeles y San Francisco la frase "Los enlaces de afiliados nos ayudan…", porque todavía no hay afiliados.
6. **Después, orden por elegir:** publicar la guía de Puerto Rico (terminada, fuera de este repositorio), mejoras de diseño y prototipo en AI Builder.

### Hecho y decidido

- **Formularios de newsletter:** en vivo en la portada y en las guías desde el 11-dic-2026. El de las guías lleva también la etiqueta `form:Newsletter - Portada`, heredada de la copia: Reach no deja quitarla (su servidor responde 409). Para saber quién vino de las guías, filtrar por `form:Newsletter - Guías`.
- **Cookies de Reach (11-dic-2026):** Reach no crea cookies en el dominio; solo la clave `reach_imp_<ID>` en el almacenamiento local, ya listada en `legal/cookies.html`.
- **Plan Reach 100 (12-dic-2026):** 100 contactos y 200 correos al mes, sin automatizaciones. Gratis hasta el 11-dic-2027; luego USD 17,88 al año más impuestos.
- **Contactos de prueba (12-dic-2026):** se quedan los dos (el del proyecto y "Prueba") para recibir copias de control de cada newsletter.
- **Search Console (24-dic-2026):** sitemap "Correcto", con 11 páginas; 10 páginas indexadas y 2 sin indexar. Una es la dirección sin www, que ya redirige a www y no necesita nada; la otra, la guía de Nueva York.
- **Google Analytics (12-dic-2026):** GA4 en vivo con el ID `G-PG6E8Y6DKR` en `gaId`, vinculado con Search Console. Solo se carga si el visitante acepta las cookies (`eps-comun.js`).

## Reglas

- Antes de publicar, comprueba el resultado en la vista previa: que la página cargue, que no haya errores en la consola y que los enlaces funcionen.
- No pongas tokens ni claves en el HTML, el JS ni el chat.
- Los datos del titular y los plazos legales están en `legal/privacidad.html`. No los cambies sin confirmarlo con el equipo.
- Al terminar una sesión, actualiza la sección **Próximos pasos** de este archivo.
