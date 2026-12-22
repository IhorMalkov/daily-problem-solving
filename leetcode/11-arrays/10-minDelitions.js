var minDeletion = function (s, k) {
  const count = new Array(26).fill(0);

  for (const char of s) {
    count[char.charCodeAt(0) - 97]++;
  }

  count.sort((a, b) => a - b);
  let sum = 0;

  for (let i = 0; i < 26 - k; i++) {
    sum += count[i];
  }

  return sum;
};

console.log(minDeletion("aaabbbcc", 2));