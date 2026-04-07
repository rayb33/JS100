/*

QUESTION

What does this code output to the console?

function isArrayEmpty(arr) {
  if (arr) {
    console.log('Not Empty');
  } else {
    console.log('Empty');
  }
}

isArrayEmpty([]);

*/

/*

ANSWER

'Not Empty' will be logged to the console. Arrays themselves are always truthy in JavaScript, even if they have
no elements within the array. 

*/