let n1 = 12;
let n2 = 18;
let hcf = 1;
for (let i = 1; i <= n1 && i <= n2; i++) {
    if (n1 % i == 0 && n2 % i == 0) {
        hcf = i;
    }
}
console.log(hcf);


//HCF (Highest Common Factor) is the largest number that divides two or more numbers completely without leaving a remainder.
