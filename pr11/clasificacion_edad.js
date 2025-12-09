import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa tu edad: ", (edad) => {
    edad = parseInt(edad);
    let categoria;

    if (edad < 18) {
        categoria = 1;
    } else if (edad >= 18 && edad <= 64) {
        categoria = 2;
    } else {
        categoria = 3;
    }

    switch (categoria) {
        case 1:
            console.log("Menor de edad");
            break;
        case 2:
            console.log("Adulto");
            break;
        case 3:
            console.log("Adulto mayor");
            break;
    }
    
    rl.close();
});
