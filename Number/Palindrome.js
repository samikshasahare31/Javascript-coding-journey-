let n = 12321;
let original = n;
let reverse = 0;
let rem;
while (n != 0) {
    rem = n % 10;
    reverse = reverse * 10 + rem;
    n = Math.floor(n / 10);
};
if (original == reverse) {
    console.log("Palindrome ");
} else {
    console.log("not Palindrome ");

}
