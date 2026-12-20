function primeFactors(n) {
    let factor = [];
    for (let i = 2; i <= n; i++) {
        while (n % i === 0) {
            factor.push(i);
            n = n / i;
        }
    }
    return factor;
}
let num = 60;
console.log(primeFactors(num));

