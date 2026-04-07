let words = [
  'laboratory',
  'experiment',
  'flab',
  'Pans Labyrinth',
  'elaborate',
  'polar bear',
];

const allMatches = (words, pattern) => {
    let matchingWords = [];
    for (let word of words) {
        if (pattern.test(word)) {
            matchingWords.push(word);
        }
    }

    return matchingWords;
}

console.log(allMatches(words, /lab/)); // => ['laboratory', 'flab', 'elaborate']

/*

function allMatches (words, pattern) {
    return words.filter((word) => pattern.test(word));
}


*/