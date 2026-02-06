$(document).ready(function() {
    $("#btnResaltarTitulo").click(function() {
        $("h1").resaltarTitulo();
    });
    
    $("#btnDesaparecerParrafo").click(function() {
        $("p").desaparecerParrafos();
    });

    $("#btnNoResaltarTitulo").click(function() {
        $("h1").noResaltarTitulo();
    });

    $("#btnAparecerParrafo").click(function() {
        $("p").aparecerParrafos();
    });
});

(function($) {
    $.fn.resaltarTitulo = function() {
        return this.css('color', 'red');
    };

    $.fn.noResaltarTitulo = function() {
        return this.css('color', '');
    };

    $.fn.desaparecerParrafos = function() {
        return this.fadeOut(1000);
    };

    $.fn.aparecerParrafos = function() {
        return this.fadeIn(1000);
    };
})(jQuery);