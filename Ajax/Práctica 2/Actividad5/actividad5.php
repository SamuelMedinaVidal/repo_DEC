<?php
// Leemos el flujo de datos del cuerpo de la petición
$jsonRecibido = file_get_contents('php://input');

// Convertimos el texto JSON en un objeto de PHP
$datos = json_decode($jsonRecibido);

if ($datos) {
    echo "Servidor: Datos JSON recibidos con éxito.<br>";
    echo "Remitente: " . $datos->remitente . "<br>";
    echo "Mensaje: " . $datos->mensaje;
} else {
    echo "Error: El servidor no pudo decodificar el JSON.";
}
?>