const tela = require("readline-sync")

const senha = "123"
const usuario = "Angelo"

const nome: string = tela.question("Qual seu nome de usuario? ")
const acesso: string = tela.question("Qual sua senha? ")

if (acesso === senha && nome === usuario) {
  console.log("Acesso liberado")
} else {
  console.log("Acesso negado")
}

