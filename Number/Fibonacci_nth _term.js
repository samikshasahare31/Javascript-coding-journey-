function fibonacci(n) {
    let a = 0;
    let b = 1;
    for (let i = 1; i < n; i++) {
        let c = a + b;
        a = b;
        b = c;

    }
    return a;

}
let n = 7;
console.log(fibonacci(n));

