let num = [7, 8, 2, 9, 10];
let suma = 0;

for (let i = 0; i < num.length; i++){
    if (num[i] > 8){
        suma += num[i];
    }    
}

alert("La suma de los números mayores que 8 es de: " + suma);