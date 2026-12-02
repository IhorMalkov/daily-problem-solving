var longestSubarray = function (nums) {
  let max = 0;
  let zero = -1;
  let left = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) {
      left = zero + 1;
      zero = right;
    }

    max = Math.max(max, right - left);
  }

  return max;
};

console.log(longestSubarray([1,1,0,1]));