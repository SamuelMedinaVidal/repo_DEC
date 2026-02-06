$(document).ready(function() {
    $("btnIniciarCola").click(function() {
        $(".cuadrado-peque")
        .animate({width: '+=100px'}, 1000)
        .delay(1000)
        .queue(function(next) {
            $(this).css('background-color', 'green');
            next();
        })
        .delay(1000)
        .animate({height: '+=200px'}, 1000);
    });

    $("btnParar").click(function() {
        $(".cuadrado-peque").stop(true, true);
    });
});