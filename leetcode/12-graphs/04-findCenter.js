var findCenter = function (edges) {
  const [a, b] = edges[0];

  return a === edges[1][0] || a === edges[1][1] ? a : b;
};

console.log(findCenter([[1, 2], [2, 3], [4, 2]]));