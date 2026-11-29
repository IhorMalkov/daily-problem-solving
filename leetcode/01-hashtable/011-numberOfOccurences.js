var uniqueOccurrences = function (arr) {
  let map = new Map();

  for (const num of arr) {
    map.set(num, (map.get(num) || 0) + 1);
  }

  let set = new Set();

  for (const [num, count] of map) {
    if (set.has(count)) {
      return false;
    }

    set.add(count);
  }

  return true;
};

console.log(uniqueOccurrences([1, 2, 2, 1, 1, 3]));
console.log(uniqueOccurrences([1, 2]));
console.log(uniqueOccurrences([-3, 0, 1, -3, 1, 1, 1, -3, 10, 0]));