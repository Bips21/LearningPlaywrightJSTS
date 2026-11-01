// Type 3 =  with argument/parameter but no return type. 

function greetByName(name){
    console.log("Hi", name);
}

greetByName("Bipesh");
greetByName("Haya");
greetByName("Jessica");
greetByName("Jennifer");

let name1 = greetByName("Kylie"); // undefined because there is no return type
console.log(name1);