<?php
/**
 * PLANTILLA. Con este archivo, los presupuestos del formulario se envían con una cuenta de correo de
 * Hostinger (SMTP): llegan mejor y no caen en spam.
 *
 * Cómo usarlo (lo hacemos juntos al publicar la web):
 * 1. En Hostinger crea la cuenta de correo web@gruasaisa.es (pasos en GUIA.md, apartado 5).
 * 2. Copia este archivo con el nombre config-correo.php en la carpeta de ENCIMA de public_html
 *    (en el Administrador de archivos de Hostinger, la carpeta de tu dominio que contiene public_html).
 *    Así nadie puede abrirlo desde el navegador.
 * 3. Cambia CONTRASEÑA-DE-ESA-CUENTA por la contraseña de web@gruasaisa.es. Lo demás ya está bien.
 *
 * Este archivo de ejemplo NO lleva contraseñas reales. No pongas nunca la contraseña aquí ni la subas a GitHub.
 */
return [
    'servidor'  => 'smtp.hostinger.com',
    'puerto'    => 465,
    'seguridad' => 'ssl',               // 465 → 'ssl'; 587 → 'tls'
    'usuario'   => 'web@gruasaisa.es',  // la cuenta de correo completa
    'clave'     => 'CONTRASEÑA-DE-ESA-CUENTA',
    'remitente' => 'web@gruasaisa.es',  // siempre la misma cuenta que 'usuario'
];
