var countWords = function (words1, words2) {
  let map1 = new Map();
  let map2 = new Map();
  let count = 0;

  for (let word of words1) {
    map1.set(word, (map1.get(word) || 0) + 1);
  }

  for (let word of words2) {
    map2.set(word, (map2.get(word) || 0) + 1);
  }

  for (let word of words1) {
    if (map1.get(word) === 1 && map2.get(word) === 1) count++;
  }

  return count;
};

console.log(countWords(["leetcode", "is", "amazing", "as", "is"], ["amazing", "leetcode", "is"]));