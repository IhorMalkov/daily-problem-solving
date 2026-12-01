var asteroidCollision = function (asteroids) {
  let res = [];

  for (let i = 0; i < asteroids.length; i++) {
    const last = res[res.length - 1];
    const current = asteroids[i];

    if (!res.length || last < 0 || current > 0) {
      res.push(current);
    } else if (-current == last) {
      res.pop();
    } else if (-current > last) {
      res.pop();
      i--;
    }
  }

  return res;
};

console.log(asteroidCollision([5, 10, -5])); // [5, 10]