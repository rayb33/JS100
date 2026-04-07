/*


Refactor this statement to use an if statement instead.

return foo() ? 'bar' : qux();

*/

// dummy functions for the purpose of testing

function foo() {
    console.log('foo');
}

function qux() {
    console.log('qux');
}

if (foo()) {
    return 'bar';
} else {
    return qux();
}