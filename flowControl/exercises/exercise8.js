/*

QUESTION

Write a function that logs whether an integer is 
between 0 and 50 (inclusive), 
between 51 and 100 (inclusive), 
greater than 100, 
or less than 0.

*/

function numberRange (number) {
    switch (true) {
        case number < 0:
            console.log(`${number} is less than 0`);
            break;
        case number >= 0 && number <= 50:
            console.log(`${number} is between 0 and 50`);
            break;
        case number > 50 && number <= 100:
            console.log(`${number} is between 51 and 100`);
            break;
        default:
          console.log(`${number} is greater than 100`);
          break;
    }
}

numberRange(25);
numberRange(75);
numberRange(125);
numberRange(-25);