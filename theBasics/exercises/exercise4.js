// Explain why this code logs '510' instead of 15

console.log('5' + 10);

/* 
'510' is logged instead of 15 because of string contatenation.
Every `+` expression with a string opperand will always return 
a string result regurdless of what other opperands are provided.
*/