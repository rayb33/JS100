/*

QUESTION

Without running the following code, what do you think it will output?

function foo(bar, qux) {
  console.log(bar);
  console.log(qux);
}

foo('Hello');

*/

/*

ANSWER

This code will output 'Hello' and then 'undefined' to the console. The foo function declaration uses two paramters, 
but the invocation only provides one. In this case, the second paramter, qux, will be given a default value of undefined.

*/