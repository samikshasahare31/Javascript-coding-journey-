function findLargest(ar) {
    let largest = ar[0];
    for (let i = 0; i < ar.length; i++) {
        if (ar[i] > largest) {
            largest = ar[i];
        }
    }
    return largest;
}
let ar = [1, 3, 3, 6, 2, 6, 1];
console.log("Largest Array:", findLargest(ar));
function findSmallest(ar) {
    let smallest = ar[0];
    for (let i = 0; i < ar.length; i++) {
        if (ar[i] < smallest) {
            smallest = ar[i];
        }
    }
    return smallest;
}
console.log("Smallest Array:", findSmallest(ar));

