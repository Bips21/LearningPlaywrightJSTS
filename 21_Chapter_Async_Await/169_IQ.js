// async function sayHello() {
//     return "Hello, QA!";
// }
// sayHello().then(function (msg) {
//     console.log(msg);
// });

// async function getStatus() {
//     let status = await Promise.resolve(200);
//     console.log("Status code:", status);
// }
// getStatus();

async function testflow(){
let step1 = await Promise.resolve("Open the Browser");
console.log(step1);


let step2 = await Promise.resolve("Clicked on Login");
console.log(step2);

let step3 = await Promise.resolve("Verify the Dashboard Page");
console.log(step3);
}

testflow();

