/* multiply.js first solution

function multiply() {
    let rlSync = require('readline-sync');
    let num1 = rlSync.question('Enter the first number: ');
    let num2 = rlSync.question('Enter the second number: ');
    return `${num1} * ${num2} = ${Number(num1) * Number(num2)}`;
}

console.log(multiply());

*/

// multiply.js second solution

let rlSync = require('readline-sync');

function multiply(num1, num2) {
    return num1 * num2;
}

function getNumber(prompt) {
    return parseFloat(rlSync.question(prompt));
}

let num1 = getNumber('Enter the first number: ');
let num2 = getNumber('Enter the second number: ');

console.log(`${num1} * ${num2} = ${multiply(num1, num2)}`);