window.onload = function() {
    document.getElementById("btnConsultar").onclick = function() {
        let id = document.getElementById("userId").value
        let xhr = new XMLHttpRequest();

        xhr.open("GET", "actividad1.php?id=" + id, true);

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                document.getElementById("resultado").innerHTML = xhr.responseText;
            }
        }
        xhr.send(null);
    }
}