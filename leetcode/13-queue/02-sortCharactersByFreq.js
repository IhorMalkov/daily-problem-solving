var frequencySort = function (s) {
  let map = new Map();
  let res = "";

  for (const letter of s) {
    map.set(letter, (map.get(letter) || 0) + 1);
  }

  const pq = Array.from(map.entries());
  pq.sort((a, b) => b[1] - a[1]);

  for (const [char, freq] of pq) {
    res += char.repeat(freq);
  }

  return res;
};

console.log(frequencySort("tree"));