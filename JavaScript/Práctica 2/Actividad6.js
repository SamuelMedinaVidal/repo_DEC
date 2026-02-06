function aportarHora(){
    let fecha = new Date();

    let horas = fecha.getHours();
    let minutos = fecha.getMinutes();

    if (horas < 14){
        alert("Buenos días, son las " + horas + ":" + minutos + ".");
    } else if (horas < 20){
        alert("Buenas tardes, son las " + horas + ":" + minutos + ".");
    } else{
        alert("Buenas noches, son las " + horas + ":" + minutos + ".");
    }
}