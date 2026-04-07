// What does the following code log to the console?

function scream(words) {
  words = words + '!!!!';
  return;
  console.log(words);
}

scream('Yipeee');

/*

Nothing will be logged to the console. This code declares a scream function
with one paramter, words. The function updates the words variable with a string 
concatenation operation, words (parameter) followed by four explanation points. 
scream then returns and exits the function on line 5.
Therefore, line 6 is never reached to console.log(words). When the function
is invoked on line 9, the 'Yipeee' argument is passed into the scream function,
words is initialized to "Yipeee!!!!" and the function returns undefined and 
exits, logging nothing to the console.

*/