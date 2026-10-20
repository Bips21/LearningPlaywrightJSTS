const prompt = require("prompt-sync")();
const input = prompt("Enter a number: ");
const num = Number(input);

if (!input.trim() || !Number.isFinite(num)) {
    console.error("Please enter a valid number.");
    process.exitCode = 1;
} else {
    console.log(num);
}