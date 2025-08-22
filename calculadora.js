let n1 = 5;
let n2 = 5;
let operador = "+";

let resultado;

if (operador === "+") {
    resultado = n1 + n2;
} else if (operador === "-") {
    resultado = n1 - n2;
} else if (operador === "*") {
    resultado = n1 * n2;
} else if (operador === "/") {  
    if (n2 != 0) {
        resultado = n1 / n2;
    } else {
        console.log("Impossivel dividir por zero"); 
    }
} else {
    resultado = "Operador inválido!";
}

console.log("Resultado:", resultado);
