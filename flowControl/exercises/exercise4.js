/*

QUESTION

What does the following code log to the console, and why?

function barCodeScanner(serial) {
  switch (serial) {
    case '123':
      console.log('Product1');
    case '113':
      console.log('Product2');
    case '142':
      console.log('Product3');
    default:
      console.log('Product not found!');
  }
}

barCodeScanner('113');

*/

/*

ANSWER

The switch matches case '113' so 'Product2' is logged to the console. 
Because there is no break statement, excecution falls through into the next case.
'Product3' is logged to the console. There still is no break statement, so it falls through to the 
default case logging 'Product not found!'

Console output:
Product2
Product3
Product not found!

*/