function findLargest(arr) {
    let largest = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest
}
let arr = [1, 5, 6, 3, 7, 8, 9];
console.log(findLargest(arr));

