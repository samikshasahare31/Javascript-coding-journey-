function isArmstrong(number) {
    let original = number;
    let digits = number.toString();  //toString() converts a number into a string example:153->"153"     
    let sum = 0;
    while (number > 0) {
        let digit = number % 10;  //Extract the last digit
        sum += digit ** digits; ///Calculate the power
        number = Math.floor(number / 10); //remove last digit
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
