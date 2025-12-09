import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let nivel = 1;
let puntosJ1 = 0;
let puntosJ2 = 0;
let preguntaActual = 1;
let turno = 1;

function generarNumero(nivel) {
    switch (nivel) {
        case 1:
            return Math.floor(Math.random() * 10) + 1;
        case 2:
            return Math.floor(Math.random() * 50) + 1;
        case 3:
            return Math.floor(Math.random() * 100) + 1;
        default:
            return Math.floor(Math.random() * 10) + 1;
    }
}

function hacerPregunta() {
    let num1 = generarNumero(nivel);
    let num2 = generarNumero(nivel);
    let operacion = Math.floor(Math.random() * 3) + 1;
    let respuestaCorrecta;
    let preguntaTexto;
    
    switch (operacion) {
        case 1:
            respuestaCorrecta = num1 + num2;
            preguntaTexto = `${num1} + ${num2}`;
            break;
        case 2:
            respuestaCorrecta = num1 - num2;
            preguntaTexto = `${num1} - ${num2}`;
            break;
        case 3:
            respuestaCorrecta = num1 * num2;
            preguntaTexto = `${num1} x ${num2}`;
            break;
    }
    
    rl.question(`Jugador ${turno} - ${preguntaTexto} = `, (respuesta) => {
        let respuestaNum = parseInt(respuesta);
        
        if (respuestaNum === respuestaCorrecta) {
            if (turno === 1) {
                puntosJ1 += 10;
            } else {
                puntosJ2 += 10;
            }
            console.log("¡Correcto! +10 puntos");
        } else {
            console.log(`Incorrecto. La respuesta era ${respuestaCorrecta}`);
        }
        
        console.log(`Puntos J1: ${puntosJ1} | Puntos J2: ${puntosJ2}\n`);
        
        turno = turno === 1 ? 2 : 1;
        preguntaActual++;
        
        if (preguntaActual <= 6) {
            hacerPregunta();
        } else {
            console.log("\n=== RESULTADO FINAL ===");
            console.log(`Jugador 1: ${puntosJ1} puntos`);
            console.log(`Jugador 2: ${puntosJ2} puntos`);
            
            if (puntosJ1 > puntosJ2) {
                console.log("¡Ganador: Jugador 1!");
            } else if (puntosJ2 > puntosJ1) {
                console.log("¡Ganador: Jugador 2!");
            } else {
                console.log("¡Empate!");
            }
            
            rl.close();
        }
    });
}

console.log("=== DUELO DE MATEMÁTICAS ===");
console.log("Nivel: Fácil\n");
hacerPregunta();
