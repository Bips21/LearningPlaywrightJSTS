const data = require('fs').readFileSync(0, 'utf8');
const n = Number(data.trim());

if (!Number.isSafeInteger(n) || n < 1) {
    console.error("Please enter a positive integer.");
    process.exitCode = 1;
} else {
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}
