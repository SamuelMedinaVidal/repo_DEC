function contarImg(){
    let imagenes = document.getElementsByTagName('img');
    alert("Número de imágenes: " + imagenes.length);
}

function contarEnlaces(){
    let enlaces = document.getElementsByTagName('a');
    alert("Número de enlaces: " + enlaces.length);
}

contarImg();
contarEnlaces();