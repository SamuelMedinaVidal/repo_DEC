$(document).ready(function() {
    $("#btnMostrar").click(function() {
        $("#miImagen").show(2500);
    });

    $("btnOcultar").click(function() {
        $("#miImagen").hide("slow");
    });
});