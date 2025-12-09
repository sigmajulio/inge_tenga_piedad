import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let objetivo = 50;
let puntaje = 0;
let rechazos = 3;
let rondas = 0;
let estrategia = 1;

function generarNumero(estrategia) {
    let numero;
    
    switch (estrategia) {
        case 1:
            numero = Math.floor(Math.random() * 10) + 1;
            break;
        case 2:
            numero = (Math.floor(Math.random() * 5) + 1) * 2;
            break;
        case 3:
            let primos = [2, 3, 5, 7, 11, 13];
            numero = primos[Math.floor(Math.random() * primos.length)];
            break;
        default:
            numero = Math.floor(Math.random() * 10) + 1;
    }
    
    return numero;
}

function jugar() {
    if (puntaje === objetivo) {
        console.log(`\n¡Ganaste! Llegaste exactamente a ${objetivo}`);
        console.log(`Rondas usadas: ${rondas}`);
        rl.close();
        return;
    }
    
    if (puntaje > objetivo) {
        console.log(`\nPerdiste. Te pasaste del objetivo (${puntaje} > ${objetivo})`);
        rl.close();
        return;
    }
    
    if (rechazos === 0) {
        console.log("\nPerdiste. No tienes más rechazos disponibles");
        rl.close();
        return;
    }
    
    let numero = generarNumero(estrategia);
    console.log(`\nPuntaje actual: ${puntaje}/${objetivo}`);
    console.log(`Número generado: ${numero}`);
    console.log(`Rechazos disponibles: ${rechazos}`);
    
    rl.question("¿Aceptar? (s/n): ", (respuesta) => {
        switch (respuesta.toLowerCase()) {
            case 's':
                puntaje += numero;
                rondas++;
                console.log(`Aceptado. Nuevo puntaje: ${puntaje}`);
                jugar();
                break;
            case 'n':
                rechazos--;
                console.log("Número rechazado");
                jugar();
                break;
            default:
                console.log("Opción no válida");
                jugar();
        }
    });
}

console.log("=== CARRERA DE NÚMEROS ===");
console.log(`Objetivo: Llegar exactamente a ${objetivo}`);
console.log("Estrategia: Números aleatorios (1-10)\n");
jugar();
