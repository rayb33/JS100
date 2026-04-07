/* 

What happens when you run the following program? 
Why do we get that result?

{
  let foo = 'bar';
}

console.log(foo);

*/

// The REPL will return an error stating that foo is not defined
// This is because foo is out of scope 
// and is only accessible within the {} block scope

{
  let foo = 'bar';
}

console.log(foo);