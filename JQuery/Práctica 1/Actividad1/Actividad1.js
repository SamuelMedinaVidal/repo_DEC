// Se utiliza esto en vez de window.onload para asegurarnos de que el DOM esté completamente cargado antes de ejecutar el código
$(document).ready(function() {
    $("#btnEjecutar").click(function() {

        let numeroCapas = $("div").size();
        
        alert("Número de capas (divs) en el documento: " + numeroCapas);

        $("div").css("color", "green");
    });
});