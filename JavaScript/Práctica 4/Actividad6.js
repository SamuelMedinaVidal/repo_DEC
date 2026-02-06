window.onload = function() {
    let botones = document.getElementsByTagName('button');

    for (let i = 0; i < botones.length; i++) {
        botones[i].onclick = function() {
            alert('Has pulsado sobre un botón');
        }
    }
}


/*
OPCIÓN DE GEMINI
window.onload = function() {
    document.body.onclick = function(event) {
        let e = event || window.event;
        if (e.target.tagName === 'BUTTON') {
            alert('Has pulsado sobre un botón');
        }
    }
}

*/