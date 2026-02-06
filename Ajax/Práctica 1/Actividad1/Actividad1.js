window.onload = function() {
    // 1. Buscamos el botón en el DOM y le asignamos un evento click
    document.getElementById("btnCargar").onclick = function() {
        // 2. Creamos un objeto XMLHttpRequest mensajero para comunicarnos con el servidor
        let xhr = new XMLHttpRequest();
        
        // 3. Configuramos la solicitud: método GET, URL del recurso y modo asíncrono
        xhr.open("GET", "datos.txt", true);

        // 4. Definimos una función que se ejecutará cada vez que cambie el estado de la solicitud
        xhr.onreadystatechange = function() {
            // 5. Verificamos si la solicitud se ha completado (readyState === 4) y si la respuesta es exitosa (status === 200)
            if (xhr.readyState === 4 && xhr.status === 200) 
                // 6. Si todo es correcto, mostramos el contenido de la respuesta en el elemento con id "resultado"
                document.getElementById("resultado").innerText = xhr.responseText;
            };
        
        // 7. Enviamos la solicitud al servidor
        xhr.send();
    };
}