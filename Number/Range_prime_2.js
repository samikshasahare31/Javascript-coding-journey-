let start = 1;
let end = 20;
for (let n = start; n <= end; n++) {
    let isprime = true;
    if (n <= 1) {
        isprime = false;
    } else {
        for (let i = 2; i < n; i++) {
            if (n % i == 0) {
                isprime = false;
                break;
            }
        }
    }
    if (isprime) {
        console.log(n);

    }
}
