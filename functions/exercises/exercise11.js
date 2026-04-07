/*

QUESTION

Using the code from Exercise 9, are the left and right variables on lines 1 and 2 the same as the 
left and right variables on lines 10-12? Explain your reasoning.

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

No, these left and right variables are distinctly defined and unique variables.
The left and right variables on line 1 are parameters to the multiply function. These are local variables, only accessible in the multiply function.
The left and right variables on line 2 are the initilized arguments from the parameters when the function is invoked. They are local to the multiply function.
The left and right variables on line 10-12 are global variables declared at the top-level of our program. They get passed into the multiply function as arguments.


IMPROVED ANSWER

No, these left and right variables are different variables with different scopes, but have the same names.

The left and right variables on line 1 are parameters to the multiply function. These are local variables, only accessible in the multiply function.

The left and right variables on line 2 are the same local variables as defined on line 1. Their values come from the passed arguments at time of invocation.

The left and right variables on line 10-12 are global variables declared at the top-level of our program. They get passed into the multiply function as arguments.

Inside the multiply function, the local parameters shadow the global variables of the same name
*/