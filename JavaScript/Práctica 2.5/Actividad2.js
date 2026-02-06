function comprobar(){
    let dni = document.getElementById('dni');
    if (dni.value.trim() === ''){
        alert("El campo no tiene datos");
        return false;
    }
}