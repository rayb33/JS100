/*

What does this program log to the console? Why?

let foo = 'bar';
{
  let foo = 'qux';
}

console.log(foo);

*/

// This program will log 'bar' to the console. `let` variables have
// block scope and foo is initilized outside of the block, making it
// accessible in the console.log(foo) expression. 
// `let foo = 'qux'; is shadowing the foo variable inside the block 
// making is only accessible with those curly braces. 
// foo = qux goes out of scope after the closing curly brace.