import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa un número: ", (numero) => {
    numero = parseFloat(numero);
    
    switch (true) {
        case numero > 0:
            console.log("El número es positivo");
            break;
        case numero < 0:
            console.log("El número es negativo");
            break;
        default:
            console.log("El número es cero");
    }
    
    rl.close();
});
