import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Número inicial: ", (inicio) => {
    rl.question("Número final: ", (fin) => {
        inicio = parseInt(inicio);
        fin = parseInt(fin);
        
        console.log("\n1. Solo pares");
        console.log("2. Solo impares");
        console.log("3. Múltiplos de un número");
        console.log("4. Todos");
        
        rl.question("Elige un filtro: ", (filtro) => {
            filtro = parseInt(filtro);
            
            switch (filtro) {
                case 1:
                    console.log("\nNúmeros pares:");
                    for (let i = inicio; i <= fin; i++) {
                        if (i % 2 === 0) {
                            console.log(i);
                        }
                    }
                    break;
                case 2:
                    console.log("\nNúmeros impares:");
                    for (let i = inicio; i <= fin; i++) {
                        if (i % 2 !== 0) {
                            console.log(i);
                        }
                    }
                    break;
                case 3:
                    rl.question("¿Múltiplos de?: ", (multiplo) => {
                        multiplo = parseInt(multiplo);
                        console.log(`\nMúltiplos de ${multiplo}:`);
                        for (let i = inicio; i <= fin; i++) {
                            if (i % multiplo === 0) {
                                console.log(i);
                            }
                        }
                        rl.close();
                    });
                    return;
                case 4:
                    console.log("\nTodos los números:");
                    for (let i = inicio; i <= fin; i++) {
                        console.log(i);
                    }
                    break;
                default:
                    console.log("Filtro no válido");
            }
            
            rl.close();
        });
    });
});
