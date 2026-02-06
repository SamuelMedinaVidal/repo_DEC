window.onload = function() {
    document.getElementById("btnLlamar").onclick = function() {
        let xhr = new XMLHttpRequest();
        
        xhr.open("GET", "actividad8.json", true);

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                // Se convierte el texto JSON a un objeto JavaScript
                let datos = JSON.parse(xhr.responseText);

                document.getElementById("resultado").innerHTML = "Archivo: " + datos.titulo + 
                "<br>Formato: " + datos.formato;
            }
        }
        xhr.send(null);
    }
}