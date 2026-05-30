// Prisma Segitiga

    const prompt = require("prompt-sync")({sigint : true})

        Lalas    = Number(prompt("Masukkan Luas alas : "))
        Kalas    = Number(prompt("Masukkan keliling alas : "))
        t        = Number(prompt("Masukkan tinggi : "))
        v        = Lalas * t
        l        = 2 * Lalas + Kalas * t
    
console.log("Volume = " + v)
console.log("Luas Permukaan = " + l)
