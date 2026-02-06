$(document).ready(function(){
    $("#btnCargar").click(function(){
        $.ajax({
            url: "texto.txt",
            method: "GET",
            success: function(data){
                $("#resultado").html(data);
            }
        });
    });
});