// ─────────────────────────────────────────────────────────────────────────────
// Funciones comunes de la portada y las guías de El Pasaporte Sinfónico.
// Se configura desde assets/eps-config.js, que debe cargarse antes.
//
//  · montarNewsletter(caja, 'portada' | 'guias') — formulario de Hostinger Reach
//  · Aviso de cookies: solo aparece si hay ID de Google Analytics, y la
//    analítica no se carga hasta que el visitante acepta.
// ─────────────────────────────────────────────────────────────────────────────
(function () {
  var C = window.EPS = window.EPS || {};

  // Raíz del sitio calculada desde este archivo (/assets/eps-comun.js), para
  // que los enlaces funcionen igual en el dominio y en el sitio de vista previa.
  var script = document.currentScript;
  var raiz = script ? new URL('../', script.src).href : '/';

  // ── Newsletter (Hostinger Reach) ─────────────────────────────────────────
  var reachSolicitado = false;
  function cargarReach() {
    if (reachSolicitado) return;
    reachSolicitado = true;
    var s = document.createElement('script');
    s.src = 'https://cdn-reach.hostinger.com/js/embed.js';
    s.async = true;
    document.body.appendChild(s);
  }

  // Devuelve false si no hay formulario configurado para ese lugar.
  C.montarNewsletter = function (caja, lugar) {
    var id = lugar === 'portada' ? C.reachFormPortada : C.reachFormGuias;
    if (!caja || !id) return false;
    if (!caja.querySelector('[data-reach-form]')) {
      var marcador = document.createElement('div');
      marcador.setAttribute('data-reach-form', id);
      caja.appendChild(marcador);
    }
    // El script de Reach busca los marcadores al cargarse: va después de ellos.
    cargarReach();
    return true;
  };

  // ── Aviso de cookies y Google Analytics ──────────────────────────────────
  var CLAVE = 'eps-cookies';

  function leerEleccion() {
    try { return localStorage.getItem(CLAVE); } catch (e) { return null; }
  }
  function guardarEleccion(valor) {
    try { localStorage.setItem(CLAVE, valor); } catch (e) { /* modo privado */ }
  }

  var gaCargado = false;
  function cargarAnalitica() {
    if (gaCargado || !C.gaId) return;
    gaCargado = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.gaId);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', C.gaId);
  }

  function mostrarAviso() {
    if (document.querySelector('.eps-cookies')) return;
    var aviso = document.createElement('div');
    aviso.className = 'eps-cookies';
    aviso.setAttribute('role', 'dialog');
    aviso.setAttribute('aria-label', 'Aviso de cookies');
    aviso.innerHTML =
      '<p>Usamos cookies de Google Analytics para saber cuántas personas visitan la web y qué guías leen. ' +
      'Nada más. <a href="' + raiz + 'legal/cookies.html">Más información</a></p>' +
      '<div class="eps-cookies__botones">' +
      '<button type="button" data-eleccion="no">Rechazar</button>' +
      '<button type="button" data-eleccion="si" class="eps-cookies__aceptar">Aceptar</button>' +
      '</div>';
    aviso.addEventListener('click', function (e) {
      var eleccion = e.target.getAttribute && e.target.getAttribute('data-eleccion');
      if (!eleccion) return;
      guardarEleccion(eleccion);
      aviso.parentNode.removeChild(aviso);
      if (eleccion === 'si') cargarAnalitica();
    });
    document.body.appendChild(aviso);
  }

  // Para el enlace "Preferencias de cookies" del pie.
  C.preferenciasCookies = function () {
    if (!C.gaId) return;
    mostrarAviso();
  };

  function iniciarCookies() {
    if (!C.gaId) return;
    var eleccion = leerEleccion();
    if (eleccion === 'si') cargarAnalitica();
    else if (eleccion !== 'no') mostrarAviso();
  }

  // ── Arranque ─────────────────────────────────────────────────────────────
  function iniciar() {
    // Marcadores estáticos de las guías: <div data-eps-newsletter="guias">.
    var cajas = document.querySelectorAll('[data-eps-newsletter]');
    for (var i = 0; i < cajas.length; i++) {
      var caja = cajas[i];
      if (!C.montarNewsletter(caja, caja.getAttribute('data-eps-newsletter'))) {
        var bloque = caja.closest('[data-eps-ocultar-si-vacio]');
        if (bloque) bloque.hidden = true;
      }
    }
    iniciarCookies();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
