// Eliminar el segundo numero del array
let datos = [1, 8, 4, 6, 7, 8, 9];

function eliminar(a, p) {
    for(let i = 1; i < datos.length; i++) {
        datos[i] = datos[i+1];
    }
    datos.pop();
}
eliminar(datos, 1);
console.log(datos);

// Insertar un valor a una posicion del array
let datos1 = [1, 8, 4, 6, 7, 8, 9];

function insertar(array, posicion, valor) {
    datos1.push(valor);
    for(let i = datos1.length - 1; i > posicion; i--) {
        datos1[i] = datos1[i - 1];
    }
    datos1[posicion] = valor;
}
insertar(datos1, 3, 99);
console.log(datos1);

// Resuelvan lo siguiente Como harian para guardar el 3 y que el arreglo quede ordenado
let datos3 = [2, 4, 6, 7, 8, 9, 12, 14];
let nuevo = 3;
let pos = 0;
datos3.push();
for(let i = 0; i < datos3.length - 1; i++) {
    if(num > this._datos[i]) {
        pos++;
    }
    this._datos3[pos] = nuevo;
}
for(let i = this._datos3[pos]; i < this._datos3.length - 1; i++) {
    this._datos3[i] = this._datos3[i+1];
}
console.log(datos3);