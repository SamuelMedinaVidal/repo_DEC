$(document).ready(function() {
    $("#checkSumar").click(function() {
        // Comprobamos si el checkbox está marcado
        if ($(this).prop("checked")) {
            // Si está marcado, sumamos los valores de los inputs
            let suma = parseFloat($("#n1").val()) + parseFloat($("#n2").val());

            $("#resultado").html("<br>Resultado: <input type='text' value='" + suma + "' />");
            
        } else {
            $("#resultado").empty();
        }
    });
});