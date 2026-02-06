window.onload = function() {
    let color = document.getElementsByName("color");
    let parrafo = document.getElementById("parrafo");

    for (let i = 0; i < color.length; i++) {
        color[i].onclick = function() {
            parrafo.style.color = this.value;
        };
    }
}