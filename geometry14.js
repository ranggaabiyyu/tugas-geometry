 // Kerucut

    const prompt = require("prompt-sync")({sigint : true})

        π = Number(prompt("Masukkan π : "));
        r = Number(prompt("Masukkan jari-jari : "));
        t = Number(prompt("Masukkan tinggi : "));
        s = Math.sqrt(r * r + t * t); // garis pelukis
        v = (1/3) * π * r * r * t;
        l = π * r * (r + s);

console.log("Volume = " + v);
console.log("Luas Permukaan = " + l);