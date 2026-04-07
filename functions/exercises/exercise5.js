/*

QUESTION

What does the following code log to the console?

function scream(words) {
  return words + '!!!!';
}

scream('Yipeee');

*/

/*

ANSWER

Nothing will be logged to the console. The scream function accepts one parameter, words. 
The function then returns the words argument concatenated with four explanation points. 
However, there's no use of console.log(), either in the function body or in the function invocation, so nothing is logged to the console.

*/

function scream(words) {
  return words + '!!!!';
}

scream('Yipeee');
