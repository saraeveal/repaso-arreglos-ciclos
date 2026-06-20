let matriz = [
  [1, 2, 3],
  [4, 5, 6]
];

let suma = 0;

for (let fila = 0; fila < matriz.length; fila++) {
    for (let columna = 0; columna <matriz[fila].length; columna++){
        console.log("[" + fila + "][" + columna + "] =", matriz[fila][columna]);
        suma += matriz[fila][columna];     
    }
}

console.log("Suma total:", suma);

