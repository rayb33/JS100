let array = [3, 5, 7];

function sumOfSquares (array) {
    return array.reduce((accumulator, currentValue) => {
      return (currentValue * currentValue) + accumulator
    }, 0)
};

const total = sumOfSquares(array);
console.log(total);