function aportarFecha(){
    let fecha = new Date();

    let transformar = new Intl.DateTimeFormat("es-ES",{ 
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    }).format(fecha);
    
    alert(transformar);
}