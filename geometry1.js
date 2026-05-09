//npm install prompt-sync
// PERSEGI
const prompt = require("prompt-sync")({ sigint: true });

let panjang, lebar, luas, keliling;

panjang = parseInt(prompt('Panjang : '));
lebar = parseInt(prompt('Lebar : '));

luas = panjang * lebar;
keliling = 2 * (panjang + lebar);

console.log(`luas     : ${luas} cm2`);
console.log(`keliling : ${keliling} cm2`);
