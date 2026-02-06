window.onload = function() {
    document.getElementById("btnCargar").onclick = function() {
        let xhr = new XMLHttpRequest();

        xhr.open("GET", "actividad4.xml", true);

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                enviarAlServidor(xhr.responseText);
            }
        }
        xhr.send();
    }
}

function enviarAlServidor(xml) {
    let xhr = new XMLHttpRequest();
    
    xhr.open("POST", "actividad4.php", true);

    // Se establece la cabecera para indicar que se enviarán datos en formato URL-encoded
    xhr.setRequestHeader("Content-Type", "text/xml");

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            document.getElementById("resultado").innerHTML = xhr.responseText;
        }
    }
    // Se convierte el objeto XML a una cadena para enviarlo al servidor
    xhr.send(xml);
}