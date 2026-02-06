window.onload = function() {
    let negrita = document.getElementById("negrita");
    let cursiva = document.getElementById("cursiva");
    let parrafo = document.getElementById("parrafo");

    negrita.onchange = function() {
        if (this.checked) {
            parrafo.style.fontWeight = negrita.value;
        } else {
            parrafo.style.fontWeight = "normal";
        }
    };

    cursiva.onchange = function() {
        if (this.checked) {
            parrafo.style.fontStyle = cursiva.value;
        } else {
            parrafo.style.fontStyle = "normal";
        }
    };
}