window.onload = function() {
    document.getElementById("btnLlamar").onclick = function() {
        let xhr = new XMLHttpRequest();
        let logo = document.getElementById("logo");
        
        xhr.open("GET", "actividad9.php", true);

        xhr.onreadystatechange = function() {
            // Mientras se espera la respuesta, se muestra el logo de carga
            if (xhr.readyState < 4) {
                logo.style.display = "block";
                document.getElementById("resultado").innerHTML = "";
            }

            // Cuando se recibe la respuesta, se oculta el logo de carga y se muestra el resultado
            if (xhr.readyState === 4 && xhr.status === 200) {
                logo.style.display = "none";
                document.getElementById("resultado").innerHTML = xhr.responseText;
            }
        }
        xhr.send(null);
    }
}