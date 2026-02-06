window.onload = function() {
    // Asignamos un evento click al botón para cargar el archivo XML
    document.getElementById("btnCargar").onclick = function() {
        let xhr = new XMLHttpRequest();
        xhr.open("GET", "libros.xml", true);

        // Definimos la función que se ejecutará cuando cambie el estado de la solicitud
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                // Procesamos la respuesta XML para extraer los títulos de los libros
                let xml = xhr.responseXML;
                // Obtenemos todos los elementos <titulo> del XML
                let titulos = xml.getElementsByTagName("titulo");
                // Construimos una cadena HTML para mostrar los títulos de los libros
                let resultado = "LIBROS DISPONIBLES:<br>";

                // Iteramos sobre los elementos <titulo> y agregamos su contenido a la cadena resultado
                for (let i = 0; i < titulos.length; i++) {
                    resultado += "- " + titulos[i].textContent + "<br>";
                }

                // Mostramos el resultado en el elemento con id "resultado"
                document.getElementById("resultado").innerHTML = resultado;
            }
        };
        xhr.send();
    };
}