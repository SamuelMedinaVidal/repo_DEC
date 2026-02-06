let art = parseFloat(prompt("Dime el precio del artículo: "));

let iva = art * 0.21;

let precioTotal = art + iva;

alert("El IVA del producto es de: " + iva + ". Por lo tanto el precio total es de: " + precioTotal.toFixed(2));