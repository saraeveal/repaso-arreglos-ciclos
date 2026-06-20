let gastos = [1200, 3400, 800, 2600];

let total = gastos.reduce((acumulador, gasto) => {
    return acumulador +gasto;
}, 0);

let promedio = total / gastos.length;

console.log("Total:", total);
console.log("Promedio:", promedio);


