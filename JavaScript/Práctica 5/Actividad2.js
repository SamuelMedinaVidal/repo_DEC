window.onload = function() {
    let selectorColor = document.getElementById("selectorColor");
    let parrafo = document.getElementById("parrafo");

    parrafo.style.color = selectorColor.value;

    selectorColor.onchange = function() {
        parrafo.style.color = this.value;
    };
}