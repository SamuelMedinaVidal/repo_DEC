<?php
// En POST usamos la superglobal $_POST en lugar de $_GET
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $usuario = $_POST['usuario'] ?? 'Anónimo';
    $ciudad = $_POST['ciudad'] ?? 'Desconocida';
    
    echo "Hola <strong>$usuario</strong>, sabemos que nos escribes desde <strong>$ciudad</strong> a través de una petición POST con parámetros.";
} else {
    echo "Error: Se esperaba una petición POST.";
}
?>