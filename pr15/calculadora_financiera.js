import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarMenu() {
    console.log("\n=== CALCULADORA FINANCIERA ===");
    console.log("1. Interés Simple");
    console.log("2. Interés Compuesto");
    console.log("3. Simulador de Ahorro");
    console.log("4. Salir");
    
    rl.question("Elige una opción: ", (opcion) => {
        opcion = parseInt(opcion);
        
        switch (opcion) {
            case 1:
                rl.question("Capital inicial: ", (capital) => {
                    rl.question("Tasa anual (%): ", (tasa) => {
                        rl.question("Tiempo (años): ", (tiempo) => {
                            capital = parseFloat(capital);
                            tasa = parseFloat(tasa);
                            tiempo = parseInt(tiempo);
                            
                            let interesSimple = (capital * tasa * tiempo) / 100;
                            let montoFinal = capital + interesSimple;
                            
                            console.log("\n=== INTERÉS SIMPLE ===");
                            console.log(`Capital inicial: $${capital}`);
                            console.log(`Tasa anual: ${tasa}%`);
                            console.log(`Tiempo: ${tiempo} años`);
                            console.log(`Interés generado: $${interesSimple}`);
                            console.log(`Monto final: $${montoFinal}`);
                            
                            mostrarMenu();
                        });
                    });
                });
                break;
                
            case 2:
                rl.question("Capital inicial: ", (capital) => {
                    rl.question("Tasa anual (%): ", (tasa) => {
                        rl.question("Tiempo (años): ", (tiempo) => {
                            capital = parseFloat(capital);
                            tasa = parseFloat(tasa);
                            tiempo = parseInt(tiempo);
                            
                            let montoCompuesto = capital * Math.pow((1 + tasa / 100), tiempo);
                            let interesCompuesto = montoCompuesto - capital;
                            
                            console.log("\n=== INTERÉS COMPUESTO ===");
                            console.log(`Capital inicial: $${capital}`);
                            console.log(`Tasa anual: ${tasa}%`);
                            console.log(`Tiempo: ${tiempo} años`);
                            console.log(`Interés generado: $${interesCompuesto.toFixed(2)}`);
                            console.log(`Monto final: $${montoCompuesto.toFixed(2)}`);
                            
                            mostrarMenu();
                        });
                    });
                });
                break;
                
            case 3:
                rl.question("Ahorro mensual: ", (ahorro) => {
                    rl.question("Meses: ", (meses) => {
                        ahorro = parseFloat(ahorro);
                        meses = parseInt(meses);
                        let totalAhorrado = 0;
                        
                        console.log("\n=== SIMULADOR DE AHORRO ===");
                        for (let mes = 1; mes <= meses; mes++) {
                            totalAhorrado += ahorro;
                            console.log(`Mes ${mes}: $${totalAhorrado.toFixed(2)}`);
                        }
                        console.log(`Total ahorrado: $${totalAhorrado.toFixed(2)}`);
                        
                        mostrarMenu();
                    });
                });
                break;
                
            case 4:
                console.log("Saliendo del programa");
                rl.close();
                break;
                
            default:
                console.log("Opción no válida");
                mostrarMenu();
        }
    });
}

mostrarMenu();
