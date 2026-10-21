// Map and filter create new arrays.
console.log([1, 2, 3].map(n => n * 2));
console.log([1, 2, 3].filter(n => n > 1));

// every — ALL must pass
// console.log([80, 90, 85].every(i => i >= 70));
// console.log([80, 60, 85].every(i => i >= 70));

// some — AT LEAST ONE must pass
console.log([80, 60, 85].some(s => s < 70));
console.log([80, 90, 85].some(s => s < 70)); // false
