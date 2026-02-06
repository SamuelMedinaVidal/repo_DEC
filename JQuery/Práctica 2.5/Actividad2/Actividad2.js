$(document).ready(function() {
    $("#btnCargar").click(function() {
        $.ajax({
            url: "fichero.php",
            method: "GET",
            success: function(data) {
                $("#resultado").text(data);
            },
            error: function(xhr) {
                $("#resultado").text("Error producido. Código: " + xhr.status);
            },
            beforeSend: function() {
                $("#logo").show();
            },
            complete: function() {                
                $("#logo").hide();
            }
        });
    });
});