// A Perfect Number is a positive number that is equal to the sum of its proper divisors (excluding itself).

let n = 6;
let sum = 0;
for (let i = 1; i < n; i++) {
    if (n % i === 0) {
        sum = sum + i;
    }

}
if (sum == n) {
    console.log("perfect number");

} else {
    console.log("not perfect number");

}
