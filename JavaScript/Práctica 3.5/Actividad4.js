function numEnlaces(){
    let enlaces = document.getElementsByTagName('a');
    alert("El número de enlaces es: " + enlaces.length);
}
function refEnlaces(){
    let enlaces = document.getElementsByTagName('a');
    let lista = "URLs de los enlaces: ";

    for (let i = 0; i < enlaces.length; i++){
        lista += enlaces[i].href + '\n';
    }

    alert(lista);
}

function refEnlacesParrafo() {
    let parrafos = document.getElementsByTagName('p');
    let info = "Referencias por párrafo:\n\n";

    for (let i = 0; i < parrafos.length; i++) {
        let enlacesEnEsteParrafo = parrafos[i].getElementsByTagName('a');
        
        info += "Párrafo " + (i + 1) + ": ";
        
        for (let j = 0; j < enlacesEnEsteParrafo.length; j++) {
            info += "\n   - " + enlacesEnEsteParrafo[j].href;
        }
        
        info += "\n\n";
    }

    alert(info);
}

function colorP(color){
    let parrafos = document.getElementsByTagName('p');
    
    for (let i = 0; i < parrafos.length; i++){
        parrafos[i].style.color = color;
    }
}