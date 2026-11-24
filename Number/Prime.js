let n = 7;
let c = 0;
for (let i = 2; i <= n; i++) {
    if (i % 2 == 0) {
        c++;
    }
}
if (c > 2) {
    console.log("prime");

} else {
    console.log("not prime");

}
