const leia = require('readline-sync');

let salarioBruto;
let addNoturno;
let horaExtra;
let descontos;
let salarioLiquido;

salarioBruto = leia.questionFloat("\nDigite o valor do seu salario bruto: ");
addNoturno = leia.questionFloat("\nDigite o valor do adicional noturno: ");
horaExtra = leia.questionFloat("\nDigite o valor das horas extras: ");
descontos = leia.questionFloat("\nDigite o valor dos descontos: ");

salarioLiquido = salarioBruto + addNoturno + (horaExtra * 5) - descontos;

console.log("\nSeu salário liquido é: " + new Intl.NumberFormat('pt-BR',{style:'currency', currency: 'BRL',}).format(salarioLiquido));  