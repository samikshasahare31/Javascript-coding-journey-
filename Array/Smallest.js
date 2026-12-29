function findSmallest(arr) {
    let smallest = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < smallest) {
            smallest = arr[i]
        }
    }
    return smallest;
}
let arr = [4, 8, 26, 74, 19];
console.log(findSmallest(arr));


