$(document).ready(function() {
    $('#btnCargar').click(function() {
        $.getJSON('https://restcountries.com/v3.1/region/europe', function(data) {
            let resultado = '';
            data.forEach(function(pais) {
                resultado += pais.name.common + '<br>';
            });
            $('#resultado').html(resultado);
        })
        .fail(function(xhr) {
            $('#resultado').text('Error: ' + xhr.status +  ' - ' + xhr.statusText);
        });
    });
});