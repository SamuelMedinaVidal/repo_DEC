<?php
// Simulamos la base de datos con un array asociativo de PHP
$usuarios = [
    1 => ["nombre" => "Ana Lopez", "email" => "ana@email.com"],
    2 => ["nombre" => "Carlos Ruiz", "email" => "carlos@email.com"],
    3 => ["nombre" => "Maria Garcia", "email" => "maria@email.com"]
];

// Recogemos el ID enviado por AJAX mediante GET 
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if (array_key_exists($id, $usuarios)) {
    $u = $usuarios[$id];
    echo "Usuario encontrado: " . $u["nombre"] . " (" . $u["email"] . ")";
} else {
    echo "Error: Usuario con ID $id no existe en la estructura PHP.";
}
?>