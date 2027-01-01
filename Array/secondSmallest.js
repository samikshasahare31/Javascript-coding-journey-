let arr = [1, 5, 3, 67, 2, 3, 8];
let smallest = Infinity;
let secondSmallest = Infinity;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
        secondSmallest = smallest;
        smallest = arr[i];
    } else if (arr[i] < secondSmallest && arr[i] !== smallest) {
        secondSmallest = arr[i];
    }
}
console.log("smallest:", smallest);
console.log("secondSmallest:", secondSmallest);

