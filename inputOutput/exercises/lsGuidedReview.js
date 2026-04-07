let rlSync = require('readline-sync');

let name = rlSync.question('What is your name? ');
console.log('Hello, ' + name);

if (name === 'Alice') {
  console.log('Nice to see you again, Alice!');
}