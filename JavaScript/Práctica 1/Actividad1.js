let suma = 0;
let mayorCien = 0;

for (let i = 0; i < 5;i ++){
    let num = parseInt(prompt("Dime un número: "));
    suma += num;
    if (num > 100){
        mayorCien++;
    }
}
alert("Hay " + mayorCien + " mayores que 100.");
alert("La suma de los 5 números es: " + suma);