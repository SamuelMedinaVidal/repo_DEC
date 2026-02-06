window.onload = function() {
    // Asignamos eventos click a los enlaces del menú
    document.getElementById("enlaceInicio").onclick = function(event) {
        event.preventDefault(); // Evita que el enlace navegue a otra página
        cargarContenido("inicio.html");
    };

    // Repetimos el proceso para cada enlace del menú
    document.getElementById("enlaceServicios").onclick = function(event) {
        event.preventDefault();
        cargarContenido("servicios.html");
    };

    function cargarContenido(url) {
        let xhr = new XMLHttpRequest();
        xhr.open("GET", url, true);

        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                document.getElementById("resultado").innerHTML = xhr.responseText;
            }
        };
        xhr.send();
    }
}