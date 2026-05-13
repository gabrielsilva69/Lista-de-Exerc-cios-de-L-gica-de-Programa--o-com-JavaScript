let salario = parseFloat(prompt("salario"));
let taxa;

if(salario <= 1000) taxa = 0.08;
else if(salario <= 1500) taxa = 0.085;
else taxa = 0.09;

let desc = salario * taxa;
let liquido = salario - desc;

console.log(salario);
console.log(taxa);
console.log(desc);
console.log(liquido);