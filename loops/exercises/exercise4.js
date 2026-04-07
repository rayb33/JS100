/*

QUESTION

Does the following code produce an error? Why or why not? What output does this code send to the console?

for (let i = 0; i < 5;) {
  console.log(i += 1);
}

*/

/*

ANSWER

The code will not produce an error.
The for loop iterates through the values 0 (i = 0) to 4 (once i < 5 is reached)
Each value will be printed to the console after it's assigned and incremented by 1.
Here's what the output will look like:

1
2
3
4
5

*/

for (let i = 0; i < 5;) {
  console.log(i += 1);
}