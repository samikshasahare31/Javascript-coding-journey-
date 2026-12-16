function isArmstrong(number) {
    let original = number;
    let digits = number.toString().length;
    let sum = 0;
    while (number > 0) {
        let digit = number % 10;
        sum = sum + digit ** digits;
        number = Math.floor(number / 10);
    }
    return sum === original;
}
let start = 1;
let end = 1000;
for (let i = start; i <= end; i++) {
    if (isArmstrong(i)) {
        console.log(i);

    }
}

