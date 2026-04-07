// Reduce the elements in an argument array to a single value: an array containing only the lengths of the odd elements

let array = ['a', 'abcd', 'abcde', 'abc', 'ab'];

function oddLengths (array) {
    return array.reduce((accumulator, currentValue) => {
        if (currentValue.length % 2 !== 0) {
            accumulator.push(currentValue.length);
            console.log(`Accumulator: ${accumulator}`);
            console.log(`Current Value: ${currentValue}`);
        }
        
        return accumulator
    }, [])
}

console.log(oddLengths(array));