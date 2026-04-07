/*

QUESTION

Using the code from Exercise 9, classify each variable name as either global or local. For our purposes here, 
you may assume that the code from Exercise 9 is the entire program.


function multiply(left, right) {
  let product = left * right;
  return product;
}

function getNumber(prompt) {
  return parseFloat(question(prompt));
}

let left = getNumber('Enter the first number: ');
let right = getNumber('Enter the second number: ');
console.log(`${left} * ${right} = ${multiply(left, right)}`);

*/


/*

ANSWER

multiply (global), left(local), right (local)
product (local), left (local), right (local)
product (local)

getNumber (global), prompt (local)
parseFloat (local), question (local), prompt (local)

left (global), getNumber (global)
right (global), getNumber (global)
console (global), multiply (global), left (global), right (global)


Global Variables: multiply, getNumber, left, right, console, parseFloat, question
Local Variables: left (parameter in multiply), right (parameter in multiply), product, prompt (parameter in getNumber)


*/