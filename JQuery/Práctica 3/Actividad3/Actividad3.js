$(document).ready(function() {
    $('#btnIniciar').click(function() {
        $('.cuadarado-peque')
        .animate({left: '+=200px'}, 1000)
        .animate({top: '+=200px'}, 1000)
        .animate({left: '-=200px'}, 1000)
        .animate({top: '-=200px'}, 1000);
    });
    
    $('#btnParar').click(function() {
        $('.cuadarado-peque').stop(true);
    });
});