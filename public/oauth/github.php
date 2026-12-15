<?php
/**
 * Grúas AISA · Inicio de sesión del panel del blog (Decap CMS) con GitHub.
 *
 * La web no está en Netlify, así que este archivo hace de intermediario con GitHub en tu propio alojamiento:
 * 1. El panel (/admin/) abre esta página en una ventana pequeña.
 * 2. Esta página te manda a GitHub para que des permiso.
 * 3. GitHub te devuelve aquí, esta página pide la llave de acceso a GitHub y se la pasa al panel.
 *
 * Las claves de la aplicación de GitHub (client_id y client_secret) están en config-github.php, en la carpeta de
 * ENCIMA de public_html, para que nadie pueda verlas. Plantilla: config-github.ejemplo.php. Pasos en GUIA.md.
 */

declare(strict_types=1);

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');

/** @var array{origen: string, vuelta: string} $ajustes */
$ajustes = require __DIR__ . '/config.php';
$origen = $ajustes['origen'];
$vuelta = $ajustes['vuelta'];
const COOKIE_ESTADO = 'panel_blog_estado';

/** Página que entrega el resultado a la ventana del panel y se cierra. */
function responder(string $origen, bool $ok, string $dato): void
{
    $mensaje = $ok
        ? 'authorization:github:success:' . json_encode(['token' => $dato, 'provider' => 'github'])
        : 'authorization:github:error:' . json_encode(['message' => $dato], JSON_UNESCAPED_UNICODE);
    $js = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES;
    header('Content-Type: text/html; charset=utf-8');
    $texto = $ok ? 'Conectado. Esta ventana se cerrará sola.' : 'No se ha podido entrar: ' . $dato;
    echo '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="robots" content="noindex">',
        '<title>Panel del blog · Grúas AISA</title></head>',
        '<body style="font-family:sans-serif;padding:2rem"><p>', htmlspecialchars($texto, ENT_QUOTES, 'UTF-8'), '</p>',
        '<script>(function(){',
        'var origen=', json_encode($origen, $js), ',mensaje=', json_encode($mensaje, $js), ';',
        'if(!window.opener){return;}',
        // El panel contesta al saludo y entonces le mandamos el resultado, solo a nuestra propia web
        'window.addEventListener("message",function(e){',
        'if(e.origin!==origen||e.data!=="authorizing:github"){return;}',
        'window.opener.postMessage(mensaje,origen);},false);',
        'window.opener.postMessage("authorizing:github",origen);',
        '})();</script></body></html>';
    exit;
}

/** Pide a GitHub la llave de acceso a cambio del código que nos ha dado. */
function pedirToken(array $campos): ?array
{
    $url = 'https://github.com/login/oauth/access_token';
    $cuerpo = http_build_query($campos);
    $cabeceras = ['Accept: application/json', 'Content-Type: application/x-www-form-urlencoded', 'User-Agent: panel-blog'];
    if (function_exists('curl_init')) {
        $c = curl_init($url);
        curl_setopt_array($c, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $cuerpo,
            CURLOPT_HTTPHEADER => $cabeceras,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 15,
        ]);
        $respuesta = curl_exec($c);
        curl_close($c);
    } else {
        $contexto = stream_context_create(['http' => [
            'method' => 'POST',
            'header' => implode("\r\n", $cabeceras),
            'content' => $cuerpo,
            'timeout' => 15,
        ]]);
        $respuesta = @file_get_contents($url, false, $contexto);
    }
    if (!is_string($respuesta)) {
        return null;
    }
    $datos = json_decode($respuesta, true);
    return is_array($datos) ? $datos : null;
}

// --- Claves de la aplicación de GitHub ------------------------------------------------------------------
$archivoClaves = dirname(__DIR__, 2) . '/config-github.php';
$claves = is_readable($archivoClaves) ? require $archivoClaves : null;
if (!is_array($claves) || empty($claves['client_id']) || empty($claves['client_secret'])) {
    error_log('Panel del blog: falta config-github.php encima de public_html');
    responder($origen, false, 'falta configurar el acceso con GitHub (config-github.php).');
}

// --- Paso 3: GitHub nos devuelve aquí -------------------------------------------------------------------
if (isset($_GET['code']) || isset($_GET['error'])) {
    $estadoGuardado = (string) ($_COOKIE[COOKIE_ESTADO] ?? '');
    setcookie(COOKIE_ESTADO, '', ['expires' => time() - 3600, 'path' => '/oauth/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);

    if (isset($_GET['error'])) {
        responder($origen, false, 'GitHub no ha dado permiso.');
    }
    $estado = (string) ($_GET['state'] ?? '');
    if ($estadoGuardado === '' || !hash_equals($estadoGuardado, $estado)) {
        responder($origen, false, 'la sesión ha caducado. Cierra esta ventana y vuelve a pulsar «Entrar con GitHub».');
    }
    $datos = pedirToken([
        'client_id' => (string) $claves['client_id'],
        'client_secret' => (string) $claves['client_secret'],
        'code' => (string) $_GET['code'],
        'redirect_uri' => $vuelta,
    ]);
    if (!$datos || empty($datos['access_token']) || !is_string($datos['access_token'])) {
        error_log('Panel del blog: GitHub no ha dado la llave de acceso: ' . (string) ($datos['error'] ?? 'sin respuesta'));
        responder($origen, false, 'GitHub no ha dado la llave de acceso. Inténtalo otra vez.');
    }
    responder($origen, true, $datos['access_token']);
}

// --- Paso 2: el panel nos abre; mandamos a GitHub -------------------------------------------------------
if (($_GET['provider'] ?? 'github') !== 'github') {
    responder($origen, false, 'proveedor no válido.');
}
$permiso = in_array($_GET['scope'] ?? '', ['repo', 'public_repo'], true) ? $_GET['scope'] : 'repo';
$estado = bin2hex(random_bytes(16));
setcookie(COOKIE_ESTADO, $estado, ['expires' => time() + 600, 'path' => '/oauth/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);

header('Location: https://github.com/login/oauth/authorize?' . http_build_query([
    'client_id' => (string) $claves['client_id'],
    'redirect_uri' => $vuelta,
    'scope' => $permiso,
    'state' => $estado,
    'allow_signup' => 'false',
]), true, 302);
exit;
