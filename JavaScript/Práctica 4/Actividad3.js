let parrafo = document.getElementById('parrafoDinamico');

function gestionarTamaño(event){
    if (event.type === 'mouseover'){
        parrafo.style.fontSize = "16pt";
    } else if (event.type === 'mouseout'){
        parrafo.style.fontSize = "12pt";
    }
}


parrafo.addEventListener('mouseover', gestionarTamaño);
parrafo.addEventListener('mouseout', gestionarTamaño);