(function($) {
    $.fn.miEstiloPersonalizado = function(opciones) {
        var configuracion = $.extend({
            color: "black",
            fontSize: "16px",
            backgroundColor: "transparent"
        }, opciones);

        return this.each(function() {
            $(this).css({
                "color": configuracion.color,
                "font-size": configuracion.fontSize,
                "background-color": configuracion.backgroundColor
            });
        });
    };
})(jQuery);

$(document).ready(function() {
    $("#btnResaltarTitulo").click(function() {
        $("h1").miEstiloPersonalizado({
            color: "orange",
            fontSize: "40px",
            backgroundColor: "black"
        });
    });

    $("#btnNoResaltarTitulo").click(function() {
        $("h1").miEstiloPersonalizado({
            color: "black",
            fontSize: "24px",
            backgroundColor: "transparent"
        });
    });

    $("#btnDesaparecerParrafo").click(function() {
        $("p").miEstiloPersonalizado({
            color: "white",
            fontSize: "10px"
        }).fadeOut(1000);
    });

    $("#btnAparecerParrafo").click(function() {
        $("p").fadeIn(1000).miEstiloPersonalizado({
            color: "blue",
            fontSize: "18px"
        });
    });
});