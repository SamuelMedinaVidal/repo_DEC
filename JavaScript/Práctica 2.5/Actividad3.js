let texto = document.getElementById('num');

function sumar(){
    let valorActual = parseInt(texto.value);

    let valorNuevo = valorActual + 10;
    
    texto.value = valorNuevo;
}

function inicializar(){
    texto.value = 0;
}