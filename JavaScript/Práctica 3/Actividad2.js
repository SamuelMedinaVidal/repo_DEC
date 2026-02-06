function nuevoElemento(){
    let elementoLista = document.createElement('li');
    elementoLista.textContent = "loro";
    
    let ulLista = document.getElementById('lista_animales');

    ulLista.appendChild(elementoLista);
}

function insertarElemento(){
    let elementoLista = document.createElement('li');
    elementoLista.textContent = "tortuga";

    let ulLista = document.getElementById('lista_animales');

    let primerElemento = ulLista.children[1];

    ulLista.insertBefore(elementoLista, primerElemento);
}

function reemplazarElemento(){
    let elementoLista = document.createElement('li');
    elementoLista.textContent = "pez";

    let ulLista = document.getElementById('lista_animales');

    let segundoElemento = ulLista.children[1];

    ulLista.replaceChild(elementoLista, segundoElemento);
}

function borrarElemento(){
    let ulLista = document.getElementById('lista_animales');

    let segundoElemento = ulLista.children[1];

    segundoElemento.remove();
    //ulLista.removeChild(segundoElemento);
}

function clonarLista(){
    let ulLista = document.getElementById('lista_animales');

    let clonLista = ulLista.cloneNode(true);

    document.body.appendChild(clonLista);
}

function subListaDOM(){
    let subLista = document.createElement('ul');

    let subElemento = document.createElement('li');
    subElemento.textContent = "leona";

    subLista.appendChild(subElemento);
    

    let ulLista = document.getElementById('lista_animales');

    let primerElemento = ulLista.children[0];

    primerElemento.appendChild(subLista);
}

function subListaHTML(){
    let ulLista = document.getElementById('lista_animales');

    let primerElemento = ulLista.children[0];

    primerElemento.innerHTML = "<ul><li>león</li></ul>";
}