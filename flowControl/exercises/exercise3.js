/*

Let's improve our previous implementation of evenOrOdd. 
Add a validation check to ensure that the argument is an integer. 
If it isn't, the function should issue an error message and return.

*/

function evenOrOdd (number) {
    if (!Number.isInteger(number)) {
        console.log(`Error: ${number} is not an integer. Please provide an integer input.`);
        return;
    } 
    
    if (number % 2 === 0) {
        console.log('even');
    } else {
        console.log('odd');
    }
}

evenOrOdd(8);
evenOrOdd(8.2);