var isStrictlyPalindromic = function (n) {
  for (let i = 2; i <= n - 2; i++) {
    let temp = n;
    let digits = "";
    while (temp > 0) {
      let rem = temp % i;
      digits = rem.toString() + digits;
      temp = Math.floor(temp / i);
    }
    let rev = digits.split("").reverse().join("");
    if (digits !== rev) return false;
  }
  return true;
};

console.log(isStrictlyPalindromic(9));