var differenceOfSums = function(n, m) {
    let sum = (n * (n + 1)) / 2; 
    let divisible = Math.floor(n / m);
    let divisibleSum = m * divisible * (divisible + 1) / 2;
    return sum - 2 * divisibleSum;
};

console.log(differenceOfSums(10, 2)); 