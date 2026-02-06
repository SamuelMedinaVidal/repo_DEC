let contenido = document.getElementById('info-url');

let urlCompleta = window.location.href;
let pathname = window.location.pathname;
let protocolo = window.location.protocol;

contenido.innerHTML = "<p>" + urlCompleta + "</p>" + "<p>" + pathname + "</p>" + "<p>" + protocolo + "</p>";

function enviarGoogle(){
    window.open("https://google.com", "_blank");
}
