let a = parseInt(prompt("n1"));
let b = parseInt(prompt("n2"));
let c = parseInt(prompt("n3"));
let d = parseInt(prompt("n4"));

let arr = [a,b,c,d];
arr.sort((x,y)=> y-x);

console.log(arr);