const leia = require('readline-sync');

let nota1;
let nota2;
let nota3;
let nota4;

nota1 = leia.questionFloat("\nDigite sua primeira nota: ");
nota2 = leia.questionFloat("\nDigite sua segunda nota: ");
nota3 = leia.questionFloat("\nDigite sua terceira nota: ");
nota4 = leia.questionFloat("\nDigite sua quarta nota: ");

media = (nota1 + nota2 + nota3 + nota4)/4;

console.log("\nSua média é: " + media.toFixed(1));