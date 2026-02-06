$(document).ready(function() {
    $("#calendario").datepicker({
        dateFormat: "dd-mm-yy",
        showAnim: "slideDown",
        changeMonth: true,
        changeYear: true,
        firstDay: 1
    });
    $("#btnResaltarParrafo").click(function() {
        $("p").resaltarPersonalizado({
            color: "red",
            fontSize: "18px",
            backgroundColor: "yellow"
        });
    });
});

(function($) {
    $.fn.resaltarPersonalizado = function(opciones) {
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