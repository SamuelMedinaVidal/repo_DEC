window.onload = function() {
    document.getElementById("btnLlamar").onclick = function() {
        let xhr = new XMLHttpRequest();

        let nombreUsuario = "Pedro";
        
        xhr.open("GET", "actividad7.php?nombre=" + nombreUsuario, true);

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                document.getElementById("resultado").innerHTML = xhr.responseText;
            }
        }
        xhr.send(null);
    }
}