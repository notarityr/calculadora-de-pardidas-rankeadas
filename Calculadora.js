const readline = require("readline");

// cria a interface do usuário para entrada e saída:

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o nome do Herói: ", (nomeDoHeroi) => {
    rl.question("Digite o número de vitórias: ", (vitorias) => {
        rl.question("Digite o número de derrotas: ", (derrotas) => {
            
            // exibe o ranking do herói com base nas vitórias e derrotas:
            console.log(`O ${nomeDoHeroi} está no nível ${ranking(vitorias, derrotas)}!`);
            
            // fecha a interface de entrada e saída para nova execução no Terminal.
            rl.close();
        });
        
        // guarda o número de vitórias e derrotas e retorna o ranking:
        function ranking(vitorias, derrotas) {
            let totalPartidas = vitorias - derrotas;
            
            if (totalPartidas <= 10) {
                return "Ferro";
            } else if (totalPartidas > 10 && totalPartidas <= 20) {
                return "Bronze";
            } else if (totalPartidas > 20 && totalPartidas <= 30) {
                return "Prata";
            } else if (totalPartidas > 30 && totalPartidas <= 40) {
                return "Ouro";
            } else if (totalPartidas > 40 && totalPartidas <= 50) {
                return "Diamante";
            } else if (totalPartidas > 50 && totalPartidas <= 60) {
                return "Lendário";
            } else if (totalPartidas > 60) {
                return "Imortal";
            }
            // tratamento para entradas inválidas, ex: 123t43x, vazio, etc.
            else {
                return "Entrada inválida. Por favor, insira números válidos de vitórias e derrotas.";
            }
        }
    });
});