let ganho = 0;
let gasto = 0;

for(let i = 1; i <= 12; i++){
    let g1 = parseFloat(prompt("ganho mes " + i));
    let g2 = parseFloat(prompt("gasto mes " + i));

    ganho += g1;
    gasto += g2;
}

let saldo = ganho - gasto;

alert("ganho: " + ganho);
alert("gasto: " + gasto);
alert("saldo: " + saldo);

if(saldo > 0) alert("lucro");
else alert("prejuizo");