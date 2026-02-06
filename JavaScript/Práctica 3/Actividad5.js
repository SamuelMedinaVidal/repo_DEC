function crearElemento(){
    let elementoInput = document.createElement('input');
    let div = document.getElementById('información');

    elementoInput.type = "text";
    elementoInput.name = "nombreUsuario";
    elementoInput.placeholder = "Introduce tu nombre de usuario";
    elementoInput.id = "nombreUsuario";
    elementoInput.className = "input-usuario";

    div.appendChild(elementoInput);
}

crearElemento();