const tela = require('readline-sync');
let loop: boolean = true;

while (loop) {
    const idade: number = Number(tela.question("Qual a sua idade? "));

    if (idade < 18) {
        console.log("menor");
    } else if (idade > 18) {
        console.log("maior");
    } else {
        console.log("18");
    }

    const continuar: number = Number(tela.question("Deseja continuar? 1 - sim | 2 - nao "));
    loop = continuar === 1;
}
