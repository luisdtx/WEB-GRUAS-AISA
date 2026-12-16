<?php
/**
 * PLANTILLA. Con este archivo, los presupuestos del formulario se envían con una cuenta de correo de
 * Hostinger (SMTP): llegan mejor y no caen en spam.
 *
 * Cómo usarlo (lo hacemos juntos al publicar la web):
 * 1. Se usa el buzón info@gruasaisa.es (web@gruasaisa.es es solo un alias de info@ y no tiene contraseña propia).
 * 2. Copia este archivo con el nombre config-correo.php en la carpeta de ENCIMA de public_html
 *    (en el Administrador de archivos de Hostinger, la carpeta de tu dominio que contiene public_html).
 *    Así nadie puede abrirlo desde el navegador.
 * 3. Cambia CONTRASEÑA-DE-ESA-CUENTA por la contraseña de info@gruasaisa.es. Lo demás ya está bien.
 *    Si algún día cambias esa contraseña en Hostinger, cámbiala también aquí o el formulario dejará de enviar.
 *
 * Este archivo de ejemplo NO lleva contraseñas reales. No pongas nunca la contraseña aquí ni la subas a GitHub.
 */
return [
    'servidor'  => 'smtp.hostinger.com',
    'puerto'    => 465,
    'seguridad' => 'ssl',               // 465 → 'ssl'; 587 → 'tls'
    'usuario'   => 'info@gruasaisa.es', // el buzón completo (no un alias)
    'clave'     => 'CONTRASEÑA-DE-ESA-CUENTA',
    'remitente' => 'info@gruasaisa.es', // siempre la misma cuenta que 'usuario'
];
