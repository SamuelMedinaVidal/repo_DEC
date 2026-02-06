window.onload = function() {
    let formulario = document.getElementById("formulario");

    formulario.nombre.focus();

    formulario.aficion.onchange = function() {
        let longitud = this.options.length;
        let indice = this.selectedIndex;
        let valor = this.options[indice].text;

        alert("La longitud de la lista es " + longitud + 
              "\nEl índice seleccionado es el " + indice + 
              "\nEl valor del índice seleccionado es " + valor);
    };

    formulario.observaciones.onkeypress = function(event) {
        if (this.value.length >= 150) {
            return false;
        }
    };

    formulario.onsubmit = function(event) {
        if (formulario.dni.value.trim() === "") {
            alert("El campo Dni es obligatorio.");
            formulario.dni.focus();
            return false;
        }

       let telValue = formulario.telefono.value;

    if (telValue.length !== 9 || isNaN(telValue)) {
        alert("El campo Teléfono debe estar formado por nueve dígitos consecutivos sin espacios.");
        formulario.telefono.focus();
        return false;
    }

        alert("Formulario enviado correctamente.");
        return true; 
    };
};