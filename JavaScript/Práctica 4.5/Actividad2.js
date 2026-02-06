window.onload = function() {
    document.querySelector('a').addEventListener('click', function(event) {
        event.preventDefault();
        alert('Enlace deshabilitado');
    });
}


/* A través del objeto event 

window.onload = function() {
    let enlace = document.querySelector('a');
    
    enlace.onclick = function(event) {
        let elEvento = event || window.event;

        if (elEvento.preventDefault) {
            elEvento.preventDefault();
        } else {
            elEvento.returnValue = false;
        }
        alert('Enlace deshabilitado');
    }
}
*/