function validarFormulario(event) {
    let elEvento = event || window.event;
    
    let numero = document.getElementById("num").value;
    let texto = document.getElementById("texto").value.trim();
    let fecha = document.getElementById("fecha").value;

    if (numero === "" || texto === "" || fecha === "") {
        alert("Envío cancelado: Hay campos vacíos.");

        if (elEvento.preventDefault) {
            elEvento.preventDefault();
        } else {
            elEvento.returnValue = false;
        }
        return false; 
    }

    alert("Formulario enviado correctamente.");
    return true;
}