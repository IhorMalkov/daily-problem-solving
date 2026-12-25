var runningSum = function (nums) {
  const n = nums.length;
  const r = new Array(n).fill(0);
  r[0] = nums[0];

  for (let i = 1; i < n; i++) {
    r[i] = r[i - 1] + nums[i];
  }
  return r;
};

console.log(runningSum([1, 2, 3, 4])); 