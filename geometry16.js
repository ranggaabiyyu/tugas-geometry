 // Persegi Panjang

 const prompt = require("prompt-sync")({sigint : true})

        p = Number(prompt("Masukkan panjang persegi panjang: "))
        l = Number(prompt("Masukkan lebar persegi panjang: "))
        k = 2 * (p + l)
        l = p * l
        
    console.log("keliling = " + k)
    console.log("luas = " + l)