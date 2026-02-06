let userAgent = navigator.userAgent;

if ((userAgent.indexOf('MSIE') !== -1) || (userAgent.indexOf('IE') !== -1)){
    window.resizeTo(500,500);
} else{
    alert("Operación no permitida con este navegador.");
}

