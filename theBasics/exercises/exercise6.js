/*

Use the template literal syntax along with the 
expression Number('5') + 10 
to log the following sentence to the console:

The value of 5 + 10 is 15.

*/

// Initial solution
let expression = '5 + 10';
let result = Number('5') + 10;

console.log(`The value of ${expression} is ${result}.`);

// Refactored solution
console.log(`The value of 5 + 10 is ${Number('5') + 10}.`);