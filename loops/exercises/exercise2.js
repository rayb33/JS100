function factorial (number) {
    let result = 1;

    for (let counter = 1; counter <= number; counter += 1) {
        result = counter * result;
    }
  
    return result;
}

console.log(factorial(2));