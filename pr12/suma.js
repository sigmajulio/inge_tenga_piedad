import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa un número: ", (n) => {
    n = parseInt(n);
    let suma = 0;

    for (let i = 1; i <= n; i++) {
        suma += i;
    }

    console.log(`La suma de 1 a ${n} es: ${suma}`);
    rl.close();
});
