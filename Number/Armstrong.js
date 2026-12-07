function isArmstrong(number) {
    let original = number;
    let digits = number.toString();
    let sum = 0;
    while (number > 0) {
        let digit = number % 10;
        sum += digit ** digits;
        number = Math.floor(number / 10);
    }
    return sum === original;
}
let num = 153;
if (isArmstrong(num)) {
    console.log(num + " is a Armstrong");

} else {
    console.log(num + " is not a Armstrong");

}


//method 2

function isArmstrong(n) {
    let original = n;
    let digit = n.toString().length;
    let sum = 0;
    while (n > 0) {
        let rem = n % 10;
        sum = sum + rem ** digit;
        n = Math.floor(n / 10);
    }
    return sum == original
}

let n = 153;
if (isArmstrong(n)) {
    console.log("armstrong");
} else {
    console.log("not armstrong");
}
