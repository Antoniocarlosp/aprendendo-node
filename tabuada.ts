const tela = require("readline-sync")

const numero1:number = Number(tela.question("Informe um numero: "))
const numero2:number = Number(tela.question("Informe outro numero: "))

const operador:string = tela.question("Tipo de operação: (+) Somar | (-) Subtrair | (*) Multiplicar | (/) Dividir? ")

let tipoOperador:string
let resultado:number = 0
let operadorInvalidor:boolean = false

switch(operador) {
	case "+":
	 tipoOperador = "soma"
	 resultado = numero1 + numero2
	 break 
	 case "-"
	  tipoOperador = "subtrair"
	  resultado = numero1 - numero2
	  break
	  case "*":
	  tipoOperador = "Multiplicação"
	  resultado = numero1 * numero2
	  break
	  case "/":
	  tipoOperador = "divisão"
	  resultado = numero1 / numero2
	  break
	  default:
	   operadorInvalidor = true
	  console.log("Operador desconhecido")
}

if(!operadorInvalido) {
	console.log(`Resultado da ${tipoOperador} é ${resultado}`)
