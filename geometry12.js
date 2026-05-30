// BALOK
 
 const prompt = require("prompt-sync")({sigint : true})


        p    = Number(prompt("Masukkan panjang : "))
        l    = Number(prompt("Masukkan lebar   : "))
        t    = Number(prompt("Masukkan tinggi  : "))
        v    = p * l * t
        lu   = 2 * (p * l + p * t + l * t)

console.log("Volume = " + v)
console.log("Luas Permukaan = " + lu)