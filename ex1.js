let soma = 0;
let cont = true;

while(cont){
    let n = parseFloat(prompt("numero (0 para sair)"));
    if(!isNaN(n)){
        soma += n;
    } else {
        alert("invalido");
    }
    cont = confirm("continuar?");
}

alert("soma: " + soma);