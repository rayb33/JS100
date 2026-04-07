/*

QUESTION & ANSWER

Without running this code, what will it print?

function show(foo = undefined, bar = null) {
  console.log(`foo is ${foo ?? 3}, bar is ${bar ?? 42}`);
}

show(5, 7);  // foo is 5, bar is 7
show(0, 0);  // foo is 0, bar is 0
show(4);     // foo is 4, bar is 42
show();      // foo is 3, bar is 42

*/

/*

ANSWER EXPLANATION

The foo function accepts two parameters, foo and bar. Each of them are assigned default values, 
undefined and null, respectively. If either argument is not passed when the function is invoked, 
the default value will be used. The function utilizes the nullish coalescing operator to evaluate if the
arguments are null or undefined. 

If the foo argument is null or undefined, 3 will be logged to the console. 
Otherwise, foo will be the logged result.
If bar is null or undefined, 42 will be logged to the console. 
Otherwise, bar will be the logged result.

*/