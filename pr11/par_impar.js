import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa un número: ", (numero) => {
    numero = parseInt(numero);
    let resultado = (numero % 2 === 0) ? "El número es par" : "El número es impar";

    console.log(resultado);
    rl.close();
});
