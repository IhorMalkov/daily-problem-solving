var permuteUnique = function (nums) {
  let ans = [],
    curr = [];
  let set = new Set();

  nums.sort((a, b) => a - b);

  function solve() {
    if (curr.length === nums.length) {
      ans.push([...curr]);
      return;
    }

    for (let i = 0; i < nums.length; i++) {
      if (set.has(i)) continue;
      if (i > 0 && nums[i] === nums[i - 1] && !set.has(i - 1)) continue;

      curr.push(nums[i]);
      set.add(i);

      solve();

      curr.pop();
      set.delete(i);
    }
  }
  solve();
  return ans;
};

console.log(permuteUnique([1, 1, 2]));