import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let excelente = 0;
let bueno = 0;
let satisfactorio = 0;
let mejorar = 0;
let estudiantes = [];

rl.question("¿Cuántos estudiantes?: ", (total) => {
    total = parseInt(total);
    
    function ingresarEstudiante(i) {
        if (i > total) {
            console.log("\n=== RESUMEN ===");
            console.log(`Excelente: ${excelente}`);
            console.log(`Bueno: ${bueno}`);
            console.log(`Satisfactorio: ${satisfactorio}`);
            console.log(`Necesita mejorar: ${mejorar}`);
            rl.close();
            return;
        }
        
        rl.question(`Nombre del estudiante ${i}: `, (nombre) => {
            rl.question(`Calificación de ${nombre}: `, (calificacion) => {
                calificacion = parseInt(calificacion);
                
                let categoria;
                if (calificacion >= 90 && calificacion <= 100) {
                    categoria = 1;
                } else if (calificacion >= 80 && calificacion < 90) {
                    categoria = 2;
                } else if (calificacion >= 70 && calificacion < 80) {
                    categoria = 3;
                } else {
                    categoria = 4;
                }
                
                switch (categoria) {
                    case 1:
                        console.log(`${nombre}: Excelente`);
                        excelente++;
                        break;
                    case 2:
                        console.log(`${nombre}: Bueno`);
                        bueno++;
                        break;
                    case 3:
                        console.log(`${nombre}: Satisfactorio`);
                        satisfactorio++;
                        break;
                    case 4:
                        console.log(`${nombre}: Necesita mejorar`);
                        mejorar++;
                        break;
                }
                
                ingresarEstudiante(i + 1);
            });
        });
    }
    
    ingresarEstudiante(1);
});
