console.log(greeting);
var greeting = "Hello, Bips!!";
console.log(greeting);


// Behind the scenes:
// var greeting;              <-- hoisted with undefined
// console.log(greeting);    <-- undefined
// greeting = "Hello, Bips!!";      <-- assignment stays in place
// console.log(greeting);    <-- "Hello, Bips!!"