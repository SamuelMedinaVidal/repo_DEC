$(document).ready(function(){
    $("#btnCargar").click(function(){
        $.get("fichero.xml", function(data){
            let resultado = "<ul>";
            $(data).find("alumno").each(function(){
                let nombre = $(this).find("nombre").text();
                let edad = $(this).find("edad").text();
                resultado += "<li>" + nombre + " - " + edad + " años</li>";
            });
            resultado += "</ul>";
            $("#resultado").html(resultado);
        });
    });
});