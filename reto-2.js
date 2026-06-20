let numeros = [3, 8, 1, 6, 10, 4];

let porDiez = numeros.map(numero => numero * 10);

let mayoresQueCinco = numeros.filter(numero => numero >5);

console.log("Por 10:", porDiez);
console.log("Mayores a 5:", mayoresQueCinco);

