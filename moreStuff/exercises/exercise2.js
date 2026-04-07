/*

What do the following error message and stack trace tell you?

$ node exercise2.js
/Users/wolfy/tmp/exercise2.js:4
  console.log(greeting);
              ^

ReferenceError: greeting is not defined
    at hello (/Users/wolfy/tmp/exercise2.js:4:15)
    at Object.<anonymous> (/Users/wolfy/tmp/exercise2.js:13:1)
    at Module._compile (internal/modules/cjs/loader.js:721:30)
    at Object.Module._extensions..js (internal/modules/cjs/loader.js:732:10)
    at Module.load (internal/modules/cjs/loader.js:620:32)
    at tryModuleLoad (internal/modules/cjs/loader.js:560:12)
    at Function.Module._load (internal/modules/cjs/loader.js:552:3)
    at Function.Module.runMain (internal/modules/cjs/loader.js:774:12)
    at executeUserCode (internal/bootstrap/node.js:342:17)
    at startExecution (internal/bootstrap/node.js:276:5)

*/

// This stack trace shows a ReferenceError has been thrown at console.log(greeting). The caret ^ under the g in greeting means JavaScript thinks the problem is here. When JavaScript tries to use the greeting variable, it can't find any declared variables within the scope, so it throws a ReferenceError. We can look to line 7 to rewind the call stack and understand where the error was throw: in the hello function on line 4 character 15. Further rewinding the call stack, line 8 will tell us the hello function was called within Object.<anonymous>, your top-level code in exercise2.js. The remaining call stack lines are related to node and not our exercise2.js program, as they don't mention the file path, so we can put them aside for now.
