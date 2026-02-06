function estacion(mes){
    switch(mes.toLowerCase()){
        case "diciembre":
        case "enero":
        case "febrero":
            alert("Estás en invierno.");
            break;
        case "marzo":
        case "abril":
        case "mayo":
            alert("Estás en primavera.");
            break;
        case "junio":
        case "julio":
        case "agosto":
            alert("Estás en verano.");
            break;
        case "septiembre":
        case "octubre":
        case "noviembre":
            alert("Estás en otoño.");
            break;
        default:
            alert("Mes no válido.");
            break;
    }
}

let mes = prompt("Introduce el mes y te diré a qué estación pertenece: ");
estacion(mes);