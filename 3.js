for (let n = 2; n <= 1000; n++) {
    let esPrimo = true;
    for (let j = 2; j <= Math.sqrt(n); j++) {
        if (n % j === 0) {
            esPrimo = false;
            break;
        }
    }
    if (esPrimo) console.log(n);
}

