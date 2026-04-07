// greeter.js program

function getName(prompt) {
    let rlSync = require('readline-sync');
    let name = rlSync.question(prompt);
    return name;
}

let firstName = getName('Howdy! What is your first name? ');
let lastName = getName('And what is your last name? ');

console.log(`Well nice to meet you, ${firstName} ${lastName}!`);