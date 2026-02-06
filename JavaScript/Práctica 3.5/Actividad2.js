function reinicio(){
    let texto = document.getElementById('cajaTexto');
    texto.value = parseInt('0');
}

function sumar(){
    let texto = document.getElementById('cajaTexto');
    let valor = parseInt(texto.value);
    valor += 10;
    texto.value = valor;
}