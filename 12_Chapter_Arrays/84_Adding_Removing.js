let arr = [1, 2, 3];
console.log(arr);

// Adding elements to the end of the array
arr.push(4);
console.log(arr);

// Removing elements from the end of the array
arr.pop();
console.log(arr);

arr.push(5, 6, 7);
console.log(arr);

// Adding elements to the beginning of the array
arr.unshift(0);
console.log(arr);

// Removing elements from the beginning of the array
arr.shift();
console.log(arr);

// Removing an element from the middle of the array
arr.splice(2, 1);
console.log(arr);

// Adding an element to the middle of the array
arr.splice(2, 0, 99);
console.log(arr);

// Replacing elements in the middle of the array
arr.splice(2, 2, 69);
console.log(arr);

// Replacing elements in the middle of the array
arr.splice(1, 2, 10, 20);
console.log(arr);
