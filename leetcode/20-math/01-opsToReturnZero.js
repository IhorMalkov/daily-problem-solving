var countOperations = function (num1, num2) {
  let answ = 0;

  while (num1 && num2) {
    answ += Math.floor(num1 / num2);
    num1 %= num2;

    [num1, num2] = [num2, num1];
  }

  return answ;
};

console.log(countOperations(2, 3));