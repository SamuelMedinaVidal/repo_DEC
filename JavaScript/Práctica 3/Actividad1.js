function añadirParrafo(){
    let elementoParrafo = document.createElement('p');
    elementoParrafo.textContent = "Párrafo añadido.";
    
    let divContenedor = document.getElementById('div_parrafo');

    divContenedor.appendChild(elementoParrafo);
}

function insertarParrafo(){
    let elementoParrafo = document.createElement('p');
    elementoParrafo.textContent = "Párrafo insertado.";

    let divContenedor = document.getElementById('div_parrafo');
    
    let primerParrafo = divContenedor.children[0];

    let nodoSiguiente = primerParrafo.nextElementSibling;

    divContenedor.insertBefore(elementoParrafo, nodoSiguiente);
}

function reemplazarParrafo(){
    let elementoParrafo = document.createElement('p');
    elementoParrafo.textContent = "Párrafo reemplazado.";

    let divContenedor = document.getElementById('div_parrafo');

    let segundoParrafo = divContenedor.children[1];

    divContenedor.replaceChild(elementoParrafo, segundoParrafo);
}

function borrarParrafo(){
    let divContenedor = document.getElementById('div_parrafo');

    let segundoParrafo = divContenedor.children[1];

    segundoParrafo.remove();
    //divContenedor.removeChild(segundoParrafo);
}

function clonarDiv(){
    let primerDiv = document.getElementById('div_parrafo');

    let clonDiv = primerDiv.cloneNode(true);

    document.body.appendChild(clonDiv);
}