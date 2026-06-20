let claveCorrecta = "abc123";
let intentos = ["1234", "hola", "abc123"];
let i = 0;
let acerto = false;

do {
    console.log("Intento:", intentos[i]);
    if(
        intentos[i] === claveCorrecta
    ) {
        console.log("✅");
        acerto = true;
    }
    else {
        console.log("❌");   
    }
    i++;
}
while (
    i < intentos.length && acerto === false
);
if (acerto) {
    console.log("🔓 Acceso concedido");
}
else {
    console.log("⛔ Acceso denegado");
}