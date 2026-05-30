// Persegi
 
const prompt = require("prompt-sync")({sigint : true})

        s = Number(prompt("Masukkan panjang sisi persegi: "))
        k = 4 * s
        l = s * s
        
    console.log("keliling = " + k)
    console.log("luas = " + l)