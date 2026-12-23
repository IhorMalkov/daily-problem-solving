var calculateScore = function (word, chars, limits) {
  let score = 0;
  let count = Array(chars.length).fill(0);

  for (let i = 0; i < word.length; i++) {
    const index = chars.indexOf(word[i]);

    if (index != -1 && count[index] < limits[index]) {
      score++;
      count[index]++;
    }
  }
  return score;
};

console.log(calculateScore("abc", "aabbcc", [1, 2, 3]));