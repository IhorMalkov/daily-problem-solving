var removeStars = function (s) {
  let stack = [];
  let str = "";

  for (let i = 0; i < s.length; i++) {
    if (s[i] === "*") {
      stack.pop();
    } else {
      stack.push(s[i]);
    }
  }

  for (let i = 0; i < stack.length; i++) {
    str += stack[i];
  }
  return str;
};

console.log(removeStars("leet**cod*e"));
console.log(removeStars("erase*****"));