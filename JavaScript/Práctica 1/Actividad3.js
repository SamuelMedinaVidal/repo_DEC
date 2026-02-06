let mes = prompt("Dime un mes del año: ").toLowerCase();

switch(mes) {
    case diciembre:
    case enero:
    case febrero:
        alert("Estás en invierno.");
        break;

    case marzo:
    case abril:
    case mayo:
        alert("Estás en primavera.");
        break;

    case junio:
    case julio:
    case agosto:
        alert("Estás en verano.");
        break;
    
    case septiembre:
    case octubre:
    case noviembre:
        alert("Estás en otoño.");
        break;
    
    default:
        alert("No has marcado un mes.");
        break;
}