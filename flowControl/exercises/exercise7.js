/*

QUESTION

Write a function that takes a string as an argument and returns an all-caps version of the string 
when the string is longer than 10 characters. Otherwise, it should return the original string. 
Example: change 'hello world' to 'HELLO WORLD', but don't change 'goodbye'.

*/

// ANSWER
// provided a if/else and a ternary

function capitalizeStringLonger10Chars (string) {
    if (string.length > 10) {
        return string.toUpperCase();
    } else {
        return string;
    }
}

function capitalizeStringLonger10CharsTernary (string) {
    return string.length > 10 ? string.toUpperCase() : string;
}

console.log(capitalizeStringLonger10CharsTernary('hello world'));