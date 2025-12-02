// Con el array datos = [2, 5, 7, 8, 0] ordenarlos de una forma que el dado de la posición 0 se vaya al final y los demás avancen una posición
let datos = [2, 5, 7, 8, 0];
let aux;
aux = datos[0];
for(let i = 0; i < datos.length; i++) {
    datos[i] = datos[i+1];
}
datos[4] = aux;
console.log(datos);

// Hacer que el arreglo [5, 7, 8, 0, 2] quede [2, 5, 7, 8, 0]
let datos1 = [5, 7, 8, 0, 2];
let aux1;
aux1 = datos1[4];
for(let i = datos1.length - 1; i > 0; i--) {
    datos1[i] = datos1[i-1];
}
datos1[0] = aux1;
console.log(datos1);


// Lanzar el dado 100 veces y decir cuantas veces cae en cada cara
class Dado1 {
    lanzar() {
        return Math.floor(Math.random() * 6) + 1;
    }
}
let dado = new Dado1();
let numeros = [0, 0, 0, 0, 0, 0]
for(let i = 0; i < 100; i++) {
    let num = dado.lanzar();
    numeros[num - 1]++;
}
console.log(numeros);

// Ordenar un array de forma inversa
let arreglo = [1, 2, 3, 4, 5, 6, 7];
let aux3 = arreglo[0];
for(let i = 1, j = arreglo.length - 1; i <= arreglo.length / 2; i++, j--) {
    aux3 = arreglo[i];
    arreglo[i] = arreglo[j];
    arreglo[j] = aux3;
}
arreglo[6] = aux3;
console.log(arreglo);

// Suma de dos dados
class Dado {
    lanzar() {
        return Math.floor(Math.random() * 6) + 1;
    }
}
let sumas = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
let dado1 = new Dado();
for(let i = 0; i < 100; i++) {
    let num1 = dado1.lanzar();
    let num2 = dado1.lanzar();
    let sum = num1 + num2;
    sumas[sum - 2]++;
}
console.log(sumas);
