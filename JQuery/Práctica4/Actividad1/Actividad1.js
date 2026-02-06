$(document).ready(function() {
    $("#btnCargar").click(function() {
        $('p').desaparecerParrafos();
    });
});

(function($) {
    $.fn.desaparecerParrafos = function() {
        return this.fadeOut(1000);
    };
})(jQuery);
