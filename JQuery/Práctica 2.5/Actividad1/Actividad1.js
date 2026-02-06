$(document).ready(function() {
    $('#btnCargar').click(function() {
        $.ajax({
            url: 'texto.txt',
            method: 'GET',
            success: function(data) {
                $('#resultado').text(data);
            },
            error: function() {
                $('#resultado').text('Error al cargar el archivo.');
            }
        });
    });
});