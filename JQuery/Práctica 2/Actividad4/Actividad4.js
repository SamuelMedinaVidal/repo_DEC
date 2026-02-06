$(document).ready(function(){
    $("#btnCargar").click(function(){
        $.post("fichero.php", {nombre: "Juan", ciudad: "Madrid"}, function(data){
            $("#resultado").html(data);
        });
    });
});