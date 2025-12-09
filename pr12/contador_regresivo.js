import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa un número: ", (n) => {
    n = parseInt(n);

    console.log("\nContador regresivo con for:");
    for (let i = n; i >= 1; i--) {
        console.log(i);
    }

    console.log("\nContador regresivo con while:");
    let j = n;
    while (j >= 1) {
        console.log(j);
        j--;
    }
    
    rl.close();
});
