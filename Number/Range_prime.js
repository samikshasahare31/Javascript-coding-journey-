let start = 1;
let end = 20;

for (let n = start; n <= end; n++) {
    let c = 0;
    for (let i = 1; i <= n; i++) {
        if (n % i == 0) {
            c++;
        }
    }

    if (c == 2) {
        console.log(n);

    }
}
