let cadena = prompt("Introduce una cadena: ");

document.write("<h1>Actividad 6</h1>");
document.write("<p>La longitud de la cadena es de" + cadena.length + " caracteres.</p>");
document.write("<p>La cadena en mayúsculas es " + cadena.toUpperCase() + ".</p>");
document.write("<p>La cadena en mínusculas es " + cadena.toLowerCase() + ".</p>");

document.write("<h2>CADENA NORMAL</h2>");
let palabras = cadena.split(" ");
for (let i = 0; i < palabras.length; i++) {
    document.write("<p>" + palabras[i] + "</p>");
}

document.write("<h2>CADENA AL REVÉS</h2>");
let reves = palabras.reverse();
for (let i = 0; i < reves.length; i++) {
    document.write("<p>" + reves[i] + "</p>");
}