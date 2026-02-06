$(document).ready(function() {
    $('#btnCargar').click(function() {
        $.ajax({
            url: 'otrojs.js',
            method: 'GET',
            dataType: 'script',
            success: function(data) {
                $('#resultado').text(data);
            },
            error: function() {
                $('#resultado').text('Error al cargar el archivo.');
            }
        });
    });
});