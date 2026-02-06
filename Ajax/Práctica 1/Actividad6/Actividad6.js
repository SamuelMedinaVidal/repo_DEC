window.onload = function() {
    document.getElementById("btnLlamar").onclick = function() {
        let xhr = new XMLHttpRequest();
        
        xhr.open("GET", "actividad6.php", true);

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                document.getElementById("resultado").innerHTML = xhr.responseText;
            }
        }
        xhr.send();
    }
}