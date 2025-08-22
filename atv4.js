const leia = require('readline-sync');

let n1;
let n2;
let n3;
let n4;
let calculo;

n1 = leia.questionFloat("\nDigite um numero: ");
n2 = leia.questionFloat("\nDigite outro numero: ");
n3 = leia.questionFloat("\nDigite outro numero: ");
n4 = leia.questionFloat("\nDigite outro numero: ");

calculo =(n1*n2) - (n3*n4);

console.log("\n O valor da multiplicacao de n1 e n2 menos a multiplicacao de n3 e n4 é: " + calculo);