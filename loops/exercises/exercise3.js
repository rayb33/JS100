/*

QUESTION

The following code causes an infinite loop (a loop that never stops iterating). Why?

let counter = 0;

while (counter = 1) {
  console.log(counter);
  counter += 1;

  if (counter > 2) {
    break;
  }
}

*/

/*

ANSWER

The while loop is doing an assignment (counter = 1) instead of a comparison, so counter keeps being reset 
and the break condition is never satisfied. This creates an infinite loop.

The counter is set to 1 on the first while loop iteration, counter = 1 is true, 
so the while condition is always truthy. counter is then incremented by +1 (to 2). 
We then check if counter is greater than 2, which is false. Unless this expression is true, 
we'll never reach the break keywork, so the next iteration begins and resets the counter back to 1, 
repeating the pattern.

*/
