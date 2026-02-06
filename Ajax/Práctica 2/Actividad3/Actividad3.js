window.onload = function() {
    document.getElementById("btnCargar").onclick = function() {
        let xhr = new XMLHttpRequest();
        let nombre= "Pedro";
        let localizacion = "Castellón";

        xhr.open("POST", "actividad3.php", true);

        // IMPORTANTE: En una solicitud POST, los datos se envían en el cuerpo de la solicitud, no en la URL. Por lo tanto, no es necesario agregar parámetros a la URL.
        // Se establece la cabecera para indicar que se enviarán datos en formato URL-encoded
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                document.getElementById("resultado").innerHTML = xhr.responseText;
            }
        }
        // En una solicitud POST, los datos se envían en el cuerpo de la solicitud. 
        // Aquí se envían los parámetros "usuario" y "ciudad" con sus respectivos valores.
        xhr.send("usuario=" + nombre + "&ciudad=" + localizacion);
    }
}