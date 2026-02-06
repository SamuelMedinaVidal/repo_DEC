<?php
// Recogemos el parámetro "nombre" enviado por la URL
$nombre = $_GET['nombre'];
echo "¡Hola " . $nombre . "! Este mensaje ha sido procesado por el servidor usando GET.";
?>