<?php
/**
 * Formulario de contacto de El Pasaporte Sinfónico.
 *
 * Recibe el formulario de la portada (POST) y lo envía por correo desde el
 * servidor de Hostinger. Responde en JSON: {"ok": true} o {"ok": false, "error": "…"}.
 *
 * Para activarlo:
 *   1. Crear el buzón REMITENTE en hPanel, con SPF y DKIM (Bloque A de la guía).
 *   2. En assets/eps-config.js poner contactoEndpoint: '/api/contacto.php'.
 * Mientras siga vacío, la web usa el correo del visitante (mailto), como antes.
 */

// ── Configuración ────────────────────────────────────────────────────────────
const DESTINO   = 'hola@elpasaportesinfonico.com';     // quién recibe los mensajes
const REMITENTE = 'hola@elpasaportesinfonico.com';     // debe existir en el dominio
const MOTIVOS   = ['Colaboración', 'Prensa y medios', 'Auspicio o sponsoreo', 'Sugerencia de episodio', 'Otro'];
const MAX_POR_HORA = 5;                                // envíos por IP y hora

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

function responder(int $codigo, array $datos): void {
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    responder(405, ['ok' => false, 'error' => 'Método no permitido']);
}

// Campo trampa: invisible para las personas; si viene relleno, es un robot.
// Se responde "ok" para no darle pistas.
if (trim($_POST['sitio_web'] ?? '') !== '') {
    responder(200, ['ok' => true]);
}

$nombre  = trim((string)($_POST['nombre'] ?? ''));
$email   = trim((string)($_POST['email'] ?? ''));
$motivo  = trim((string)($_POST['motivo'] ?? ''));
$mensaje = trim((string)($_POST['mensaje'] ?? ''));

// Una sola línea para los campos que van en cabeceras (evita inyección de cabeceras)
$nombre = preg_replace('/[\r\n]+/', ' ', $nombre);

if ($nombre === '' || mb_strlen($nombre) > 100) {
    responder(422, ['ok' => false, 'error' => 'Nombre no válido']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)) {
    responder(422, ['ok' => false, 'error' => 'Correo no válido']);
}
if (!in_array($motivo, MOTIVOS, true)) {
    $motivo = 'Otro';
}
if (mb_strlen($mensaje) < 5 || mb_strlen($mensaje) > 5000) {
    responder(422, ['ok' => false, 'error' => 'El mensaje debe tener entre 5 y 5.000 caracteres']);
}

// Límite de envíos por IP, con un archivo temporal por IP y hora
$ip = $_SERVER['REMOTE_ADDR'] ?? 'desconocida';
$registro = sys_get_temp_dir() . '/eps-contacto-' . hash('sha256', $ip . date('YmdH'));
$envios = (int)@file_get_contents($registro);
if ($envios >= MAX_POR_HORA) {
    responder(429, ['ok' => false, 'error' => 'Demasiados mensajes; inténtalo más tarde']);
}

$asunto = '=?UTF-8?B?' . base64_encode("[$motivo] Contacto desde la web — $nombre") . '?=';
$cuerpo = "Nombre: $nombre\nCorreo: $email\nMotivo: $motivo\n\n$mensaje\n\n—\nEnviado desde el formulario de elpasaportesinfonico.com\n";
$cabeceras = implode("\r\n", [
    'From: =?UTF-8?B?' . base64_encode('El Pasaporte Sinfónico') . '?= <' . REMITENTE . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

if (!mail(DESTINO, $asunto, $cuerpo, $cabeceras, '-f' . REMITENTE)) {
    responder(502, ['ok' => false, 'error' => 'No se pudo enviar el correo']);
}

@file_put_contents($registro, (string)($envios + 1));
responder(200, ['ok' => true]);
