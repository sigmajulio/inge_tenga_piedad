import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa la calificación (0-100): ", (calificacion) => {
    calificacion = parseInt(calificacion);
    let letra;

    if (calificacion >= 90 && calificacion <= 100) {
        letra = "A";
    } else if (calificacion >= 80 && calificacion < 90) {
        letra = "B";
    } else if (calificacion >= 70 && calificacion < 80) {
        letra = "C";
    } else if (calificacion >= 60 && calificacion < 70) {
        letra = "D";
    } else {
        letra = "F";
    }

    switch (letra) {
        case "A":
            console.log("Calificación: A (Excelente)");
            break;
        case "B":
            console.log("Calificación: B (Muy Bien)");
            break;
        case "C":
            console.log("Calificación: C (Bien)");
            break;
        case "D":
            console.log("Calificación: D (Suficiente)");
            break;
        case "F":
            console.log("Calificación: F (Reprobado)");
            break;
    }
    
    rl.close();
});
