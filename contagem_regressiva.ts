const tela = require("readline-sync");

const numero = Number(tela.question("Digite um numero para iniciar a contagem regressiva: "));

for (let i = numero; i >= 1; i--) {
    console.log(i);
}

console.log("acabou a contagem");
