const tela = require("readline-sync");

const peso = Number(tela.question("Informe o seu peso atual: "));
const altura = Number(tela.question("Informe a sua altura atual: "));

const calculo = peso / (altura * altura);

if (calculo < 18.5) {
    console.log("voce ta magrao");
} else if (calculo < 25) {
    console.log("voce ta com o peso normal");
} else {
    console.log("voce ta bem gordinho");
}

