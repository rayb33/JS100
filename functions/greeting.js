// Global scope variable examples

let greetingMessageGlobal = "Good Morning!";

// Global variables can be logged to the console
console.log(greetingMessageGlobal);

// Global variables can be used in function bodies
function greetPeopleGlobal() {
  console.log(greetingMessageGlobal);
}

greetPeopleGlobal();



// Local scope variable examples

function greetPeopleLocal() {
  let greetingMessageLocal = "Good Morning!";
  console.log(greetingMessageLocal);
}

greetPeopleLocal();
console.log(greetingMessage); // raises ReferenceError