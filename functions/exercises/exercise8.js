/*

QUESTION

Without running the following code, what do you think it will output?

function foo(bar, qux) {
  console.log(bar);
  console.log(qux);
}

foo(42, 3.1415, 2.718);

*/


/*

ANSWER

This code will output 42 and 3.1415. The function is invoked with three arguments, yet the function definition only uses two parameters.
The additional argument (2.718) is ignored.

*/