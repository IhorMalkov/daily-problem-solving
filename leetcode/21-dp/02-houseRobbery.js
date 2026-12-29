var rob = function(nums) {
    let lastProfit = 0;
    let maxProfit = 0; 

    for(let i = 0; i < nums.length; i++){
        const temp = Math.max(maxProfit, lastProfit + nums[i]);
        lastProfit = maxProfit;
        maxProfit = temp;
    }

    return maxProfit;
};

console.log(rob([1,2,3,1])); 