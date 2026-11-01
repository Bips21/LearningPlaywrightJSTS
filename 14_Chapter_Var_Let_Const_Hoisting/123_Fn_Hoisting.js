function getUserStatus(){
// var status_code; // hoisted with undefined
console.log(status_code); // undefined!
var status_code = 200;   
console.log(status_code); // 200

}

getUserStatus();
