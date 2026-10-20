console.log("Enter name");
const data = require('fs').readFileSync(0, 'utf8');

const name = data.trim();
if (!name) {
    console.error("Please enter a name.");
    process.exitCode = 1;
} else {
    console.log(`Hello, ${name}!`);
}