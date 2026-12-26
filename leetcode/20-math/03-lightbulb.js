var toggleLightBulbs = function (bulbs) {
  const count = new Array(101).fill(0);
  for (const b of bulbs) count[b]++;
  const ans = [];
  for (let i = 1; i <= 100; i++) {
    if (count[i] & 1) ans.push(i);
  }
  return ans;
};

console.log(toggleLightBulbs([10, 30, 20, 10]));

