window.onload = function() {
    let numImg = 1; // Variable para llevar el número de la imagen actual
    let boton = document.getElementById("cambiarImagen");
    let elementoImagen = document.querySelector("img");

    boton.onclick = function() {
        let nombreArchivo = "img/" + numImg + ".png";

        let xhr = new XMLHttpRequest();
        xhr.open("GET", nombreArchivo, true);

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                elementoImagen.src = nombreArchivo;

                numImg++;
                if (numImg > 3){
                    numImg = 1;
                }
            } else {
                console.error("No se ha encontrado la imágen: " + nombreArchivo)
            }
        }
        xhr.send();
    }
}