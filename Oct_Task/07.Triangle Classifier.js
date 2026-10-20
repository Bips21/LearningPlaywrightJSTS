const data = require('fs').readFileSync(0, 'utf8');

// Split the input by whitespace to get the three side lengths
const input = data.trim();
const sides = input ? input.split(/\s+/).map(Number) : [];
const [a, b, c] = sides;

if (
    sides.length !== 3 ||
    !sides.every(Number.isFinite) ||
    sides.some(side => side <= 0) ||
    a + b <= c ||
    a + c <= b ||
    b + c <= a
) {
    console.error("Please enter three positive side lengths that form a triangle.");
    process.exitCode = 1;
} else if (a === b && b === c) {
    console.log("Equilateral");
} else if (a === b || b === c || a === c) {
    console.log("Isosceles");
} else {
    console.log("Scalene");
}