let altura = 80;
let rebotes = 0;

while (altura >=10) {
    altura = altura / 2;

    rebotes++;

    console.log("Rebote", rebotes + ": altura", altura);
}

console.log("Total de rebotes:", rebotes);

