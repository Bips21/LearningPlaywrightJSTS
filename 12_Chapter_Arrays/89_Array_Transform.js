let scores = [45, 82, 91, 60, 73];

let grades = scores.map(score => score >= 70 ? "Pass" : "Fail");
console.log(grades);


// Filter
let passing = scores.filter(score => score >= 70);
console.log(passing);
