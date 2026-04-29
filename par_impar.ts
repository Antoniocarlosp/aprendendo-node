const tela = require("readline-sync");

const numero = Number(tela.question("Digite um numero: "));

if (numero % 2 === 0) {
    console.log("O número é PAR");
} else {
    console.log("O número é ÍMPAR");
}
