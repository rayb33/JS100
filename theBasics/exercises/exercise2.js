// Using arithmetic operators, get the individual digits of a 4-digit number like 4936

const inputNum = 4936;
console.log(`Input number: ${inputNum}`);

// Find ones place
let num = 4936;
let ones = num % 10;
console.log(`Ones place: ${ones}`);

// Find tens place
num = (num - ones) / 10;
let tens = num % 10;
console.log(`Tens place: ${tens}`);

// Find hundreds place
num = (num - tens) / 10;
let hundreds = num % 10;
console.log(`Hundreds place: ${hundreds}`);

// Find thousands place
let thousands = (num - hundreds) / 10;
console.log(`Thousands place: ${thousands}`);