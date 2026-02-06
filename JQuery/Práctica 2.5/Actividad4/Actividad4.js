$(document).ready(function() {
    $('#btnValidar').click(function() {
        let datos = $('#formLogin').serialize();

        $.get('fichero.php', datos, function(data) {
            $('#resultado').text(data);
        });
    });
});