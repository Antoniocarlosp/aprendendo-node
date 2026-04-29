const tela = require("readline-sync");

const numero = Number(tela.question("Digite um numero: "));
let fatorial = 1;

for (let i = numero; i >= 1; i--) {
    fatorial *= i;
}

console.log(`O fatorial de ${numero} é ${fatorial}`);
