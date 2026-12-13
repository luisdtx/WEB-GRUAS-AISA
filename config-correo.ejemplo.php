<?php
/**
 * PLANTILLA. Con este archivo, los presupuestos del formulario se envían con una cuenta de correo de
 * Hostinger (SMTP): llegan mejor y no caen en spam.
 *
 * Cómo usarlo (lo hacemos juntos al publicar la web):
 * 1. En Hostinger crea una cuenta de correo de tu dominio, por ejemplo web@tudominio.es.
 * 2. Copia este archivo con el nombre config-correo.php en la carpeta de ENCIMA de public_html
 *    (en el Administrador de archivos de Hostinger, la carpeta de tu dominio que contiene public_html).
 *    Así nadie puede abrirlo desde el navegador.
 * 3. Cambia el usuario, la contraseña y el remitente por los de esa cuenta.
 *
 * Este archivo de ejemplo NO lleva contraseñas reales. No pongas nunca la contraseña aquí ni la subas a GitHub.
 */
return [
    'servidor'  => 'smtp.hostinger.com',
    'puerto'    => 465,
    'seguridad' => 'ssl',               // 465 → 'ssl'; 587 → 'tls'
    'usuario'   => 'web@tudominio.es',  // la cuenta de correo completa
    'clave'     => 'CONTRASEÑA-DE-ESA-CUENTA',
    'remitente' => 'web@tudominio.es',  // normalmente, la misma cuenta
];
