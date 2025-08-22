const leia = require('readline-sync');

let salario;
let abono;
let novoSalario;

salario = leia.questionFloat("\nDigite o valor do seu salario: ");
console.log("O valor do salário é: " + new Intl.NumberFormat('pt-BR',{style:'currency', currency: 'BRL',}).format(salario));

abono = leia.questionFloat("\nDigite o valor do seu abono: ");
console.log("O valor do abono é :" + new Intl.NumberFormat('pt-BR',{style:'currency', currency: 'BRL',}).format(abono));

novoSalario = salario + abono;

console.log("\n A soma do dois fica: " + new Intl.NumberFormat('pt-BR',{style:'currency', currency: 'BRL',}).format(novoSalario));

