let rlSync = require('readline-sync');

let number1 = Number(rlSync.question('Enter the first number\n'));
let number2 = Number(rlSync.question('Enter the second number\n'));
let sum = number1 + number2;

console.log(`The numbers ${number1} and ${number2} add to ${sum}`);

/*

Pay attention to what occurs when a user provides input that is not a number!

For example, if a user provides "abc" for both questions.
rlSync.question will return the string "abc"
That string is passed into the Number("abc") function, which tries to
coerce "abc" into a number. It can't do that, so it evaluates to NaN,
meaning Not a Number. 

    The numbers NaN and NaN add to NaN

Another example, if a user provides no input for both questions.
rlSync.question will return the empty string ''
That empty string is passed into the Number('') function, which tries to
coerce '' into a number. An empty string evaluates to 0.
    
     The numbers 0 and 0 add to 0

*/