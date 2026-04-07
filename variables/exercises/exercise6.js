/*

Will this program produce an error when run? Why or why not?

const FOO = 'bar';
{
  const FOO = 'qux';
}

console.log(FOO);

*/

/*

This program will not produce an error. On line 4, the FOO constant
is initilized with the value 'bar' outside of the curly brace block.
On line 7, when the second FOO constant is declared and initilized, 
it shadows the first FOO constant. FOO = 'qux' is only scoped to this curly
brace block. When console.log(FOO) expression is reached on line 10,
FOO = 'qux' is out of scope and 'bar' is returned.

*/