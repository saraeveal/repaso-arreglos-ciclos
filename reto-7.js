let mapa = [
  ["🌿", "🌿", "⭐"],
  ["🌿", "🌿", "🌿"]
];

for (let fila = 0; fila < mapa.length; fila++){
    for (let columna = 0; columna < mapa[fila].length; columna++){
        if (mapa[fila][columna] === "⭐"){
            console.log("⭐ encontrada en fila", fila, "columna", columna);            
        };
    }
}