let n1 = 12;
let n2 = 18;
let lcm;
for (let i = 1; i <= n1 * n2; i++) {
    if (i % n1 == 0 && i % n2 == 0) {
        lcm = i;
        break;
    }
}
console.log(lcm);

// LCM  is the smallest positive number that is exactly divisible by two or more given numbers.
