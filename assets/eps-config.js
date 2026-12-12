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
  reachFormPortada: '50f54c19-73a1-4ca7-bdb7-0a5f68f8e5db',
  reachFormGuias: '01209dc1-dacd-4db0-952f-e8dda813cd0a',

  // Google Analytics 4: ID de medición con forma G-XXXXXXXXXX.
  // Vacío = sin analítica y sin aviso de cookies.
  gaId: 'G-PG6E8Y6DKR',

  // Formulario de contacto. Con '/api/contacto.php' el mensaje se envía desde
  // el servidor; vacío = se abre el correo del visitante (mailto), como antes.
  // Activado el 4-dic-2026: buzón hola@ creado y SPF, DKIM y DMARC en PASS.
  contactoEndpoint: '/api/contacto.php',

  // Dirección que se muestra en la web como respaldo del formulario.
  correoContacto: 'hola@elpasaportesinfonico.com'
});
