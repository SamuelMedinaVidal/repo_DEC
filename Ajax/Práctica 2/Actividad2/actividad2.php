<?php
// Verificamos si la petición ha llegado por POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    echo "Respuesta del servidor: Fichero PHP cargado correctamente mediante el método POST.";
} else {
    echo "Error: Esta página debe ser consultada mediante una petición POST.";
}
?>