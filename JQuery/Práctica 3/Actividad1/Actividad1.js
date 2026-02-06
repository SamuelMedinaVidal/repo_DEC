$(document).ready(function() {
    $('#btnHide').click(function() {
        $('#miImagen').hide();
    });
    $('#btnShow').click(function() {
        $('#miImagen').show();
    });
    $('#btnToggle').click(function() {
        $('#miImagen').toggle();
    });
    $('#btnFadeIn').click(function() {
        $('#miImagen').fadeIn();
    });
    $('#btnFadeOut').click(function() {
        $('#miImagen').fadeOut();
    });
    $('#btnSlideDown').click(function() {
        $('#miImagen').slideDown();
    });
    $('#btnSlideUp').click(function() {
        $('#miImagen').slideUp();
    });
    $('#btnAnimate').click(function() {
        $('#miImagen').animate({
            width: '200px',
            opacity: 0.5
        }, 1000);
    });
});