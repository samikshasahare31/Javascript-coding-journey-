function isStrong(number) {
    let original = number;
    let sum = 0;
    while (number > 0) {
        let rem = number % 10;
        let fact = 1;
        for (let i = 1; i <= rem; i++) {
            fact = fact * i;
        }
        sum = sum + fact;
        number = Math.floor(number / 10);
    }
    if (original == sum) {
        return ("strong");

    } else {
        return ("not strong");

    }
}

let n = 145;
console.log(isStrong(n));

