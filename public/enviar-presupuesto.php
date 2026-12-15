<?php
/**
 * Grúas AISA · Envío del formulario de presupuesto por email (alojamiento de Hostinger).
 *
 * Recibe los datos del formulario de /contacto, los comprueba y los manda por email.
 *
 * - Los datos de la empresa (email de destino, delegaciones, opciones) salen de formulario/config.php,
 *   que se genera solo al construir la web a partir de src/data/empresa.json.
 * - Si existe el archivo config-correo.php en la carpeta de ENCIMA de public_html, el email se manda por
 *   SMTP con una cuenta de correo de Hostinger (es lo recomendable: llega mejor y no cae en spam).
 *   Si no existe, se usa la función mail() del alojamiento. Hay una plantilla en config-correo.ejemplo.php.
 * - No guarda nada en el servidor: los datos solo viajan en el email.
 *
 * Responde en JSON si el navegador lo pide (envío normal desde la web) y, si no, redirige a la página
 * de "solicitud enviada" o muestra un aviso de error.
 */

declare(strict_types=1);

date_default_timezone_set('Europe/Madrid');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');

$config = require __DIR__ . '/formulario/config.php';
$esAjax = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

/** Termina la petición con el resultado. */
function responder(bool $ok, int $codigo, array $errores = []): void
{
    global $esAjax, $config;
    if ($esAjax) {
        http_response_code($codigo);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'errores' => $errores], JSON_UNESCAPED_UNICODE);
    } elseif ($ok) {
        header('Location: ' . $config['paginaGracias'], true, 303);
    } else {
        http_response_code($codigo);
        header('Content-Type: text/html; charset=utf-8');
        $tel = htmlspecialchars($config['telefono'], ENT_QUOTES, 'UTF-8');
        $volver = htmlspecialchars($config['paginaContacto'], ENT_QUOTES, 'UTF-8');
        echo '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            . '<meta name="robots" content="noindex"><title>No se ha podido enviar la solicitud</title></head>'
            . '<body style="font-family:system-ui,sans-serif;max-width:36rem;margin:3rem auto;padding:0 1rem;line-height:1.5">'
            . '<h1>No hemos podido enviar tu solicitud</h1>'
            . '<p>Revisa que estén rellenos todos los campos obligatorios y vuelve a intentarlo, o llámanos al <strong>' . $tel . '</strong>.</p>'
            . '<p><a href="' . $volver . '">Volver al formulario</a></p></body></html>';
    }
    exit;
}

/** Lee un campo de texto del formulario: sin espacios sobrantes, sin caracteres raros y con un largo máximo. */
function campo(string $nombre, int $maximo, bool $variasLineas = false): string
{
    $valor = $_POST[$nombre] ?? '';
    if (!is_string($valor)) {
        return '';
    }
    $valor = str_replace(["\r\n", "\r"], "\n", $valor);
    if (!$variasLineas) {
        $valor = str_replace(["\n", "\t"], ' ', $valor);
    }
    // Quita caracteres de control (salvo saltos de línea); si el texto no es UTF-8 válido, queda vacío
    $valor = preg_replace('/[^\P{C}\n]/u', '', $valor) ?? '';
    $valor = trim(preg_replace('/[ ]{2,}/u', ' ', $valor) ?? '');
    if (preg_match('/^.{0,' . $maximo . '}/us', $valor, $m)) {
        $valor = $m[0];
    }
    return $valor;
}

/** Codifica un texto para la cabecera de un email (asunto, nombres). */
function cabecera(string $texto): string
{
    return '=?UTF-8?B?' . base64_encode($texto) . '?=';
}

// --- 1. Solo se aceptan envíos del formulario de esta web ---------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: ' . $config['paginaContacto'], true, 303);
    exit;
}

$dominio = strtolower(preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '') ?? '');
$dominio = preg_replace('/^www\./', '', $dominio) ?? '';
if (!preg_match('/^[a-z0-9.-]+$/', $dominio)) {
    $dominio = 'localhost';
}
$origen = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origen !== '') {
    $hostOrigen = preg_replace('/^www\./', '', strtolower((string) parse_url($origen, PHP_URL_HOST))) ?? '';
    if ($hostOrigen !== $dominio) {
        responder(false, 403, ['origen']);
    }
}

// --- 2. Filtros contra robots (se responde "todo bien" para no darles pistas) ---------------------

// Campo trampa: las personas no lo ven; los robots lo rellenan
if (campo('campo-trampa', 200) !== '') {
    responder(true, 200);
}
// Un formulario rellenado en menos de 3 segundos no lo ha escrito una persona
$inicio = $_POST['inicio'] ?? '';
if (is_string($inicio) && ctype_digit($inicio) && (microtime(true) * 1000 - (float) $inicio) < 3000) {
    responder(true, 200);
}
// Como mucho 5 solicitudes cada 10 minutos desde la misma conexión
$huella = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . date('Y-m-d') . '|' . __DIR__);
$archivoLimite = rtrim(sys_get_temp_dir(), '/') . '/gruas-aisa-presupuesto-' . substr($huella, 0, 32);
$ahora = time();
// Borra las huellas de más de un día (no se guardan más de lo necesario)
foreach (glob(rtrim(sys_get_temp_dir(), '/') . '/gruas-aisa-presupuesto-*') ?: [] as $huellaVieja) {
    if ((int) @filemtime($huellaVieja) < $ahora - 86400) {
        @unlink($huellaVieja);
    }
}
$envios = [];
if (is_readable($archivoLimite)) {
    $envios = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($archivoLimite))),
        fn (int $t) => $t > $ahora - 600
    );
}
if (count($envios) >= 5) {
    responder(false, 429, ['limite']);
}

// --- 3. Datos del formulario ------------------------------------------------------------------------

$delegacion = campo('delegacion', 80);
$nombre = campo('nombre', 100);
$empresa = campo('empresa', 120);
$telefono = campo('telefono', 20);
$email = campo('email', 150);
$maquina = campo('tipo-maquina', 80);
$otraMaquina = campo('otra-maquina', 150);
$peso = campo('peso', 40);
$origenViaje = campo('origen', 150);
$destino = campo('destino', 150);
$fecha = campo('fecha', 10);
$comentarios = campo('comentarios', 2000, true);
$privacidad = campo('privacidad', 100);

$errores = [];
if (!array_key_exists($delegacion, $config['delegaciones'])) {
    $errores[] = 'delegacion';
}
if ($nombre === '') {
    $errores[] = 'nombre';
}
if (!preg_match('/^[0-9+()\s.\-]{9,20}$/', $telefono)) {
    $errores[] = 'telefono';
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errores[] = 'email';
}
if (!in_array($maquina, $config['tiposMaquina'], true)) {
    $errores[] = 'tipo-maquina';
}
if (!in_array($peso, $config['pesos'], true)) {
    $errores[] = 'peso';
}
if ($origenViaje === '') {
    $errores[] = 'origen';
}
if ($destino === '') {
    $errores[] = 'destino';
}
$fechaTexto = '';
if ($fecha !== '') {
    if (preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $fecha, $f) && checkdate((int) $f[2], (int) $f[3], (int) $f[1])) {
        $fechaTexto = "$f[3]/$f[2]/$f[1]";
    } else {
        $errores[] = 'fecha';
    }
}
if ($privacidad === '') {
    $errores[] = 'privacidad';
}
if ($errores) {
    responder(false, 422, $errores);
}

$destinatario = $config['delegaciones'][$delegacion] ?: $config['emailEmpresa'];
if (!filter_var($destinatario, FILTER_VALIDATE_EMAIL)) {
    error_log('Formulario de presupuesto: falta el email de destino en src/data/empresa.json');
    responder(false, 500, ['configuracion']);
}

// --- 4. El email ------------------------------------------------------------------------------------

$tipoTexto = $maquina === $config['otra']
    ? 'Otra: ' . ($otraMaquina !== '' ? $otraMaquina : '(sin especificar)')
    : $maquina;

// Enlace para escribirle por WhatsApp (los móviles españoles llevan delante el 34)
$numero = preg_replace('/\D/', '', $telefono) ?? '';
if (strpos($numero, '00') === 0) {
    $numero = substr($numero, 2);
}
if (strlen($numero) === 9) {
    $numero = '34' . $numero;
}

$asunto = "Nueva solicitud de presupuesto ($delegacion) desde la web";
$lineas = [
    "Nueva solicitud de presupuesto desde la web de {$config['empresa']}.",
    '',
    "Delegación: $delegacion",
    '',
    'DATOS DE CONTACTO',
    "Nombre: $nombre",
    'Empresa: ' . ($empresa !== '' ? $empresa : '-'),
    "Teléfono: $telefono",
    'Email: ' . ($email !== '' ? $email : '-'),
    '',
    'LA MÁQUINA',
    "Tipo: $tipoTexto",
    "Peso aproximado: $peso",
    '',
    'EL VIAJE',
    "Origen: $origenViaje",
    "Destino: $destino",
    'Fecha deseada: ' . ($fechaTexto !== '' ? $fechaTexto : 'flexible / sin indicar'),
    '',
    'COMENTARIOS',
    $comentarios !== '' ? $comentarios : '-',
    '',
    '---',
    "Llamar: $telefono",
    "Escribirle por WhatsApp: https://wa.me/$numero",
];
if ($email !== '') {
    $lineas[] = 'Para contestar por email, pulsa "Responder".';
}
$lineas[] = '';
$lineas[] = 'Enviado el ' . date('d/m/Y') . ' a las ' . date('H:i') . " desde el formulario de $dominio.";
$lineas[] = 'Ha aceptado la política de privacidad.';
$cuerpo = implode("\n", $lineas) . "\n";

// --- 5. Envío ---------------------------------------------------------------------------------------

$archivoCorreo = dirname(__DIR__) . '/config-correo.php';
$smtp = is_readable($archivoCorreo) ? require $archivoCorreo : null;
$enviado = false;

if (is_array($smtp) && !empty($smtp['servidor'])) {
    // Por SMTP con la cuenta de correo de Hostinger
    require __DIR__ . '/formulario/PHPMailer/Exception.php';
    require __DIR__ . '/formulario/PHPMailer/PHPMailer.php';
    require __DIR__ . '/formulario/PHPMailer/SMTP.php';
    $correo = new PHPMailer\PHPMailer\PHPMailer(true);
    try {
        $correo->isSMTP();
        $correo->Host = (string) $smtp['servidor'];
        $correo->Port = (int) ($smtp['puerto'] ?? 465);
        $seguridad = (string) ($smtp['seguridad'] ?? 'ssl');
        $correo->SMTPSecure = $seguridad;
        $correo->SMTPAutoTLS = $seguridad !== '';
        $correo->SMTPAuth = ($smtp['usuario'] ?? '') !== '';
        $correo->Username = (string) ($smtp['usuario'] ?? '');
        $correo->Password = (string) ($smtp['clave'] ?? '');
        $correo->Timeout = 20;
        $correo->CharSet = PHPMailer\PHPMailer\PHPMailer::CHARSET_UTF8;
        $correo->setFrom((string) ($smtp['remitente'] ?? $smtp['usuario']), 'Web ' . $config['empresa']);
        $correo->addAddress($destinatario);
        if ($email !== '') {
            $correo->addReplyTo($email, $nombre);
        }
        $correo->Subject = $asunto;
        $correo->Body = $cuerpo;
        $correo->isHTML(false);
        $enviado = $correo->send();
    } catch (Throwable $e) {
        error_log('Formulario de presupuesto: error de SMTP: ' . $correo->ErrorInfo);
    }
} else {
    // Con la función mail() del alojamiento
    $remitente = 'web@' . $dominio;
    $cabeceras = [
        'From: ' . cabecera('Web ' . $config['empresa']) . " <$remitente>",
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ];
    if ($email !== '') {
        $cabeceras[] = 'Reply-To: ' . cabecera($nombre) . " <$email>";
    }
    $enviado = mail($destinatario, cabecera($asunto), $cuerpo, implode("\r\n", $cabeceras));
    if (!$enviado) {
        error_log('Formulario de presupuesto: mail() no ha podido enviar el email');
    }
}

if (!$enviado) {
    responder(false, 500, ['envio']);
}

$envios[] = $ahora;
@file_put_contents($archivoLimite, implode(',', $envios), LOCK_EX);
responder(true, 200);
