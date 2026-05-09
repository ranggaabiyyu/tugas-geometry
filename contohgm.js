// sebelumnya install dengan perintah npm install prompt-sync
const prompt = require("prompt-sync")({sigint: true});
// script input dari user
let alas = Number(prompt("Masukkan alas: "));
let tinggi = Number(prompt("Masukkan tinggi: "));

// script perhitungan
let luas = 0.5 * alas * tinggi;
let keliling = alas + tinggi + Math.sqrt(alas**2 + tinggi**2);

// script menampilkan ke layar console
console.log("================================")
console.log("  HASIL ")
console.log("--------------------------------")

console.log(
    `Luas persegi\t\t: ${ luas.toFixed(2) }cm2
    Keliling Persegi\t: ${keliling.toFixed(2)}cm`);



