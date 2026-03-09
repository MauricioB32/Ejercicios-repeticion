let n4 = 5;
for (let i = 1; i <= n4; i++) {
    console.log(' '.repeat(n4 - i) + '*'.repeat(2 * i - 1));
}
for (let i = n4 - 1; i >= 1; i--) {
    console.log(' '.repeat(n4 - i) + '*'.repeat(2 * i - 1));
}

