function comprobar(){
    let valorAleatorio = Math.floor(Math.random() * 10) + 1;
    
    let valorUsuario = parseInt(document.getElementById('num').value);

    if (valorUsuario >= 1 && valorUsuario <= 10){
        if(valorAleatorio == valorUsuario){
            alert("Enhorabuena, has acertado");
        } else{
            alert("Has fallado");
        }
    } else {
        alert("Introduce un número entre 1 y 10");
        return false;
    }
}