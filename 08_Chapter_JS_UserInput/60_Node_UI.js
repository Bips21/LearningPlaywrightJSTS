const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", (input) => {
    const trimmedInput = input.trim();
    const num = Number(trimmedInput);

    if (!trimmedInput || !Number.isFinite(num)) {
        console.error("Please enter a valid number.");
        process.exitCode = 1;
    } else if (num % 2 === 0) {
        console.log(num + " is Even");
    } else {
        console.log(num + " is Odd");
    }

    rl.close();

});