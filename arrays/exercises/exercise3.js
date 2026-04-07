let myArray = [
  [1, 3, 6, 11],
  [4, 2, 4],
  [9, 17, 16, 0],
];

/*
myArray.forEach((nestedElement) => {
    for (let index = 0; index < nestedElement.length; index++) {
        let element = nestedElement[index];
        if (element % 2 === 0) {
            console.log(element);
        }
    }
})

*/

let evenArray = [];
for (let outerIndex = 0; outerIndex < myArray.length; outerIndex++) {
    for (let innerIndex = 0; innerIndex < myArray[outerIndex].length; innerIndex++) {
        let element = myArray[outerIndex][innerIndex];

        if (element % 2 === 0) {
            evenArray.push(element);
        }
    }
}

console.log(evenArray);