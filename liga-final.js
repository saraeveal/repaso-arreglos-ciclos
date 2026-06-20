let equipos = ["Dragones", "Fénix", "Tigres"];
let puntos = [
  [10, 20, 15],   // Dragones
  [30, 20, 25],   // Fénix
  [5, 40, 20]     // Tigres
];

console.log("Equipos:", equipos.length);

let totales = [];

for (let fila = 0; fila < puntos.length; fila++){
    
    let total = 0;

    for (let columna = 0; columna <puntos[fila].length; columna++){
        total += puntos[fila][columna];
    }
    totales.push(total);
    console.log(equipos[fila] + ":" + total);
}
console.log("Totales:", totales);

let suma = 0;

for (let i = 0; i <totales.length; i++){
    suma+= totales[i];
}

let promedio = suma / totales.length;

console.log("Promedio general:", promedio.toFixed(2));

let sobrePromedio = totales.filter(total => total > promedio);

console.log("Sobre el promedio:", sobrePromedio);

let ranking = [...totales];
ranking.sort((a,b) => b - a);
console.log("Ranking;", ranking);

let mejor = Math.max(...totales);

let posicion = totales.indexOf(mejor);
console.log("🏆 Campeón:", equipos[posicion]);

let fondo = 100;
let premios = 0;

while (fondo >= 30) {

    fondo -= 30;

    premios++;

    console.log("Premio entregado, queda $" + fondo);
}

console.log("Premios entregados:", premios,"(sobran $" +fondo +")");





