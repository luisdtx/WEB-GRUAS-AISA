<?php
/**
 * PLANTILLA. Claves de la aplicación de GitHub para entrar al panel del blog (https://gruasaisa.es/admin/).
 *
 * Cómo usarlo (pasos completos en GUIA.md, apartado 5):
 * 1. En GitHub crea una "OAuth App" con la dirección de vuelta https://gruasaisa.es/oauth/github.php
 * 2. Copia este archivo con el nombre config-github.php en la carpeta de ENCIMA de public_html
 *    (la misma donde va config-correo.php). Así nadie puede abrirlo desde el navegador.
 * 3. Pon ahí el Client ID y el Client secret de esa aplicación.
 *
 * Este archivo de ejemplo NO lleva claves reales. No pongas nunca las claves aquí ni las subas a GitHub.
 */
return [
    'client_id'     => 'CLIENT-ID-DE-LA-APLICACION',
    'client_secret' => 'CLIENT-SECRET-DE-LA-APLICACION',
];
