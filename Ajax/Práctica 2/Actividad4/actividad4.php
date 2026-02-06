<?php
// Recogemos el XML que viene en el cuerpo del POST 
$xmlRecibido = file_get_contents('php://input');
$xml = simplexml_load_string($xmlRecibido);

if ($xml) {
    echo "Servidor: He recibido los datos del fichero XML.<br>";
    echo "Remitente: " . $xml->remitente . "<br>";
    echo "Mensaje: " . $xml->mensaje;
} else {
    echo "Error al procesar el envío del XML.";
}
?>