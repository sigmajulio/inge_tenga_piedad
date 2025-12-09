import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let votosA = 0;
let votosB = 0;
let votosC = 0;

function pedirVoto() {
    rl.question("Ingresa tu voto (A/B/C) o 'fin' para terminar: ", (voto) => {
        voto = voto.toUpperCase();
        
        if (voto === "FIN") {
            console.log("\n=== RESULTADOS ===");
            console.log(`Candidato A: ${votosA} votos`);
            console.log(`Candidato B: ${votosB} votos`);
            console.log(`Candidato C: ${votosC} votos`);
            
            let ganador;
            if (votosA > votosB && votosA > votosC) {
                ganador = "A";
            } else if (votosB > votosA && votosB > votosC) {
                ganador = "B";
            } else {
                ganador = "C";
            }
            
            console.log(`\nGanador: Candidato ${ganador}`);
            rl.close();
            return;
        }
        
        switch (voto) {
            case "A":
                votosA++;
                console.log("Voto para candidato A registrado");
                break;
            case "B":
                votosB++;
                console.log("Voto para candidato B registrado");
                break;
            case "C":
                votosC++;
                console.log("Voto para candidato C registrado");
                break;
            default:
                console.log("Voto inválido");
        }
        
        pedirVoto();
    });
}

console.log("=== SISTEMA DE VOTACIÓN ===");
pedirVoto();
