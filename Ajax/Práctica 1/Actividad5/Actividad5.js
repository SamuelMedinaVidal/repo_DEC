window.onload = function() {
    document.getElementById("btnLlamar").onclick = function() {
        let xhr = new XMLHttpRequest();

        xhr.open("GET", "extension.js", true);

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                // Obtener el código JavaScript recibido
                let codigo = xhr.responseText;
                // Ejecutar el código JavaScript recibido
                eval(codigo);
            }
        };
        xhr.send();
    }
}