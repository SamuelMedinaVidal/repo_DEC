<?php
// Verificamos que los datos hayan llegado por POST
if (isset($_POST['nombre']) && isset($_POST['ciudad'])) {
    
    // Recogemos los valores enviados desde jQuery
    $nombre = $_POST['nombre'];
    $ciudad = $_POST['ciudad'];

    // Generamos la respuesta que recibirá jQuery en el parámetro 'data'
    echo "¡Hola " . $nombre . "! Gracias por escribirnos desde " . $ciudad . ".";

} else {
    // Respuesta en caso de que no lleguen los datos esperados
    echo "Error: No se han recibido los parámetros necesarios.";
}
?>