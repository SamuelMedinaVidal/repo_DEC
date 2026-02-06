let parrafo = document.getElementById('parrafoDinamico');

function aumentarFuente(){
    parrafo.style.fontSize = "16pt";
}

function reducirFuente(){
    parrafo.style.fontSize = "12pt";
}

parrafo.onmouseover = aumentarFuente;
parrafo.onmouseout = reducirFuente;