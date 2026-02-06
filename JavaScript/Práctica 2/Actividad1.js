function calculo(precio){
    let iva = precio * 0.21;
    let precioTotal = iva + precio;
    alert(precioTotal.toFixed(2));
}

let precio = parseFloat(prompt("Dime el precio del producto: "));
calculo(precio);