let texto = document.getElementById("parrafoDinamico");

function cambia(event){
    switch(event.type) {
        case 'mouseover':
            this.style.fontSize = "16pt";
            break;
        case 'mouseout':
            this.style.fontSize = "12pt";
            break;
    }
}
if (texto.addEventListener){
    texto.addEventListener('mouseover', cambia);
    texto.addEventListener('mouseout', cambia);
}else if (texto.attachEvent){
    texto.attachEvent('onmouseover', cambia);
    texto.attachEvent('onmouseout', cambia);
}