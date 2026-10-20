const data = require('fs').readFileSync(0, 'utf8');

const input = data.trim();
const score = Number(input);

if (!input || !Number.isFinite(score) || score < 0 || score > 100) {
    console.error("Please enter a score from 0 to 100.");
    process.exitCode = 1;
} else if (score >= 90) {
    console.log("A");
} else if (score >= 80) {
    console.log("B");
} else if (score >= 70) {
    console.log("C");
} else if (score >= 60) {
    console.log("D");
} else {
    console.log("F");
}