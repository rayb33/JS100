let arr = ['a', 'abcd', 'abcde', 'abc', 'ab'];

function oddLengths (array) {
    const lengthsArray = array.map((element) => element.length);
    return lengthsArray.filter((element) => element % 2 !== 0)

    // Can instead use method chaining
    // return array.map((element) => element.length)
    //     .filter((element) => element % 2 !== 0)
}

console.log(oddLengths(arr));