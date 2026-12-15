var smallestDivisor = function (nums, threshold) {
  let maxNum = Math.max(...nums);
  let low = 1;
  let high = maxNum;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    let sum = 0;

    for (const num of nums) {
      sum += Math.ceil(num / mid);
      if (sum > threshold) break;
    }

    if (sum <= threshold) {
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  return low;
};

console.log(smallestDivisor([1, 2, 5, 9], 6));