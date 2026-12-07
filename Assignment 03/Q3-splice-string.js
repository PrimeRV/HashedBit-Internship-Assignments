let string = 'INDIA';
let strArray = string.split('');
console.log("Original array:", strArray);
strArray.splice(3, 2, 'O', 'N', 'E', 'S', 'I', 'A');
console.log("After splice:", strArray);
let result = strArray.join('');
console.log("Result:", result);
