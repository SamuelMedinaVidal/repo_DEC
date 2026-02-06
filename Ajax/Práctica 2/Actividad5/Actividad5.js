window.onload = function() {
    document.getElementById("btnCargar").onclick = function() {
        let xhr = new XMLHttpRequest();

        xhr.open("GET", "actividad5.json", true);

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                enviarJsonAlServidor(xhr.responseText);
            }
        }
        xhr.send();
    }
}

function enviarJsonAlServidor(json) {
    let xhr = new XMLHttpRequest();

    xhr.open("POST", "actividad5.php", true);

    // Se establece la cabecera para indicar que se enviarán datos en formato JSON
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            document.getElementById("resultado").innerHTML = xhr.responseText;
        }
    }
    // Se envía la cadena JSON al servidor
    xhr.send(json);
}