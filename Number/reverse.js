let n = 12345;
let reverse = 0;
let rem;
while (n != 0) {
    rem = n % 10;
    reverse = reverse * 10 + rem;
    n = Math.floor(n / 10);
};
console.log(reverse);

