// An Automorphic Number is a number whose square ends with the same number as the original number.let n = 5;
let square = n * n;
let digits = n.toString().length;
let lastdigit = square % Math.pow(10, digits);
if (lastdigit === n) {
    console.log("Automorphic");
} else {
    console.log("not Automorphic");

}
