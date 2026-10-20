const input = prompt("Enter a number:");

if (input === null || input.trim() === "") {
    console.log("No number entered.");
} else {
    const num = Number(input);

    if (!Number.isFinite(num)) {
        console.log("Please enter a valid number.");
    } else if (num % 2 === 0) {
        console.log(num + " is Even");
    } else {
        console.log(num + " is Odd");
    }
}