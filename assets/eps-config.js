// ─────────────────────────────────────────────────────────────────────────────
// Configuración de la web de El Pasaporte Sinfónico
//
// Es el ÚNICO archivo que hay que editar para activar la newsletter, la
// analítica y el formulario de contacto. No hace falta recompilar nada:
// se guarda, se sube a GitHub y Hostinger lo publica.
// ─────────────────────────────────────────────────────────────────────────────
window.EPS = window.EPS || {};
Object.assign(window.EPS, {
  // Formularios de Hostinger Reach: Reach → Forms → (formulario) → Embed.
  // Copiar solo el ID que aparece en data-reach-form="…".
  // Vacío = la newsletter no se muestra (ni en la portada ni en las guías).
  reachFormPortada: '',
  reachFormGuias: '',

  // Google Analytics 4: ID de medición con forma G-XXXXXXXXXX.
  // Vacío = sin analítica y sin aviso de cookies.
  gaId: '',

  // Formulario de contacto. Con '/api/contacto.php' el mensaje se envía desde
  // el servidor; vacío = se abre el correo del visitante (mailto), como antes.
  // Activarlo cuando exista el buzón hola@ con SPF y DKIM (Bloque A).
  contactoEndpoint: '',

  // Dirección que se muestra en la web como respaldo del formulario.
  correoContacto: 'elpasaportesinfonico@gmail.com'
});
