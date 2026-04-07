function doSomething(string) {
  return string.split(' ').reverse().map((value) => value.length);
}

console.log(doSomething('dawny boy'));

// The doSomething function takes a string, transforms each word in the string into individual elements of an array, reverses the array element order, then returns a new array of each element's lengths. If only a single word is passed into doSomething, then an array of the single word's length will be returned.
