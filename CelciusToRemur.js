let celsius = 30;
let reamur = celsius * 4 / 5;
let kategori = reamur < 20 ? "Dingin" : reamur <= 28 ? "Normal" : "Panas";

console.log(`${celsius}°C = ${reamur}°R (${kategori})`);
