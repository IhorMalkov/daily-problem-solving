var countMatchingSubarrays = function (nums, pattern) {
  let count = 0;
  let patternLength = pattern.length;

  for (let i = 0; i < nums.length; i++) {
    let matches = true;

    for (let j = 0; j < patternLength; j++) {
      if (!isMatch(nums[i + j], nums[i + j + 1], pattern[j])) {
        matches = false;
        break;
      }
    }
    if (matches) count++;
  }
  return count;
};

function isMatch(a, b, patternVal) {
  if (patternVal === 1) return a < b;
  if (patternVal === 0) return a === b;
  if (patternVal === -1) return a > b;
}

console.log(countMatchingSubarrays([1, 2, 3, 4, 5, 6], [1, 1])); 