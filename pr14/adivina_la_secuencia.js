import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let secreta = [];
let intentosRestantes = 10;

for (let i = 0; i < 4; i++) {
    secreta.push(Math.floor(Math.random() * 9) + 1);
}

function verificarIntento(intento) {
    console.log("\nPistas:");
    
    for (let i = 0; i < secreta.length; i++) {
        let pista;
        
        if (intento[i] === secreta[i]) {
            pista = 1;
        } else if (secreta.includes(intento[i])) {
            pista = 2;
        } else {
            pista = 3;
        }
        
        switch (pista) {
            case 1:
                console.log(`Posición ${i + 1}: ✓ (correcto)`);
                break;
            case 2:
                console.log(`Posición ${i + 1}: ○ (existe en otra posición)`);
                break;
            case 3:
                console.log(`Posición ${i + 1}: ✗ (no existe)`);
                break;
        }
    }
    
    let ganado = true;
    for (let i = 0; i < secreta.length; i++) {
        if (intento[i] !== secreta[i]) {
            ganado = false;
            break;
        }
    }
    
    return ganado;
}

function jugar() {
    rl.question(`\nIntento ${11 - intentosRestantes}/10 - Ingresa 4 números (ej: 1234): `, (respuesta) => {
        let intento = respuesta.split('').map(num => parseInt(num));
        
        if (intento.length !== 4) {
            console.log("Error: Debes ingresar exactamente 4 números");
            jugar();
            return;
        }
        
        let ganado = verificarIntento(intento);
        
        if (ganado) {
            console.log("\n¡Felicidades! Adivinaste la secuencia");
            console.log(`Intentos usados: ${11 - intentosRestantes}`);
            rl.close();
        } else {
            intentosRestantes--;
            
            if (intentosRestantes > 0) {
                console.log(`Intentos restantes: ${intentosRestantes}`);
                jugar();
            } else {
                console.log("\nPerdiste. La secuencia era:", secreta.join(''));
                rl.close();
            }
        }
    });
}

console.log("=== ADIVINA LA SECUENCIA ===");
console.log("Adivina la secuencia de 4 números (1-9)");
jugar();
