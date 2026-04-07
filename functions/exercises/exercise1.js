/*

QUESTION 

What does this code log to the console? 
Does executing the foo function affect the output? Why or why not?

let bar = 1;
function foo() {
  let bar = 2;
}

foo();
console.log(bar);

*/

/*

FIRST ANSWER

This code...
- defines a variable named bar and set it to the number value 1
- defines a function named foo that has no parameters
- foo() defines a variable called bar and sets it to the number value 2
- when foo() in invoked on line 6, an error will be displayed as bar can not be defined a second time in the foo() function. It already exists and was defined on line 1
- lastly, the number value 1 will be logged on line 7


SECOND ANSWER
- declares a global variable `bar` and initializes it to 1
- declares a function `foo`
- inside `foo` there is a local variable `bar` initilized to 2
- this `bar` variable has a local scope within the `foo` function
- when `foo` is invoked, it creates a new variable `bar` with the value 2
- the local `bar` only exists inside `foo` while it's running
- `foo` doesn't return the `bar` variable, so it goes away after the function finishes
- the global `bar` is logs 1 to the console

This code logs 1 to the console. Exceuting the `foo` function does not 
affect the output because the `bar` inside `foo` is a local variable
scoped only to inside the `foo` function. The global `bar` variable 
does not get changed or updated by `foo`.
*/


let bar = 1;
function foo() {
  let bar = 2;
}

foo();
console.log(bar);