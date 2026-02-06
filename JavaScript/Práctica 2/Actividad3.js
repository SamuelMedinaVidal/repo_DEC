function navegador(){
    let userAgent = navigator.userAgent;
    let nombreNavegador = "Navegador Desconocido";
    if (userAgent.indexOf("Chrome") !== -1){
        nombreNavegador = "Google Chrome";
    } else if (userAgent.indexOf("Safari") !== -1){ 
        nombreNavegador = "Apple Safari";
    } else if (userAgent.indexOf("Opera") !== -1){
        nombreNavegador = "Opera";
    } else if (userAgent.indexOf("Firefox") !== -1){
        nombreNavegador = "Mozilla Firefox";
    } else if (userAgent.indexOf("MSIE") !== -1){
        nombreNavegador = "Microsoft Internet Explorer";
    }

    document.write("<p>Estás utilizando: " + nombreNavegador + ".</p>");
}

document.write("<h1>Bienvenido a mi página</h1>");
navegador();

if (window.confirm("¿Quieres continuar?")){
    alert("Continuamos...");
}