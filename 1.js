// a) Sentencia do-while
let sumaA = 0, iA = 1;
do {
    sumaA += iA;
    iA++;
} while (iA <= 100);
console.log("Suma do-while:", sumaA);

// b) Sentencia while
let sumaB = 0, iB = 1;
while (iB <= 100) {
    sumaB += iB;
    iB++;
}
console.log("Suma while:", sumaB);

// c) Sentencia for
let sumaC = 0;
for (let i = 1; i <= 100; i++) {
    sumaC += i;
}
console.log("Suma for:", sumaC);

