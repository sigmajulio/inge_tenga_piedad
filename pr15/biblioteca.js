import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let libros = [];

function mostrarMenu() {
    console.log("\n=== GESTOR DE BIBLIOTECA ===");
    console.log("1. Agregar libro");
    console.log("2. Buscar libro");
    console.log("3. Listar libros");
    console.log("4. Estadísticas");
    console.log("5. Salir");
    
    rl.question("Elige una opción: ", (opcion) => {
        opcion = parseInt(opcion);
        
        switch (opcion) {
            case 1:
                rl.question("Título: ", (titulo) => {
                    rl.question("Autor: ", (autor) => {
                        rl.question("Año: ", (año) => {
                            rl.question("Género: ", (genero) => {
                                libros.push({ titulo, autor, año: parseInt(año), genero });
                                console.log("Libro agregado correctamente");
                                mostrarMenu();
                            });
                        });
                    });
                });
                break;
                
            case 2:
                rl.question("Buscar por título: ", (busqueda) => {
                    let encontrado = false;
                    
                    for (let i = 0; i < libros.length; i++) {
                        if (libros[i].titulo === busqueda) {
                            console.log(`Libro encontrado: ${libros[i].titulo} - ${libros[i].autor}`);
                            encontrado = true;
                            break;
                        }
                    }
                    
                    if (!encontrado) {
                        console.log("Libro no encontrado");
                    }
                    
                    mostrarMenu();
                });
                break;
                
            case 3:
                console.log("\nLista de libros:");
                for (let i = 0; i < libros.length; i++) {
                    console.log(`${i + 1}. ${libros[i].titulo} - ${libros[i].autor} (${libros[i].año})`);
                }
                mostrarMenu();
                break;
                
            case 4:
                console.log(`\nTotal de libros: ${libros.length}`);
                mostrarMenu();
                break;
                
            case 5:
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
