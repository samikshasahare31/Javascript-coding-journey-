//A Perfect Square is a number that can be expressed as the product of an integer multiplied by itself. 
//method1 :

let n = 25;
let sqrt = Math.sqrt(n);
if (Number.isInteger(sqrt)) {
    console.log("Perfect number");

} else {
    console.log("not Perfect number");

}

//method 2
let num = 25;
let isPerfectsquare = false;
for (i = 1; i * i <= num; i++) {
    if (i * i === num) {
        isPerfectsquare = true;
        break;
    }
}
if (isPerfectsquare) {
    console.log("perfect square number");

} else {
    console.log("not perfect square number");

}


