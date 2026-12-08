function TreeNode(val, left, right) {
    this.val = (val===undefined ? 0 : val)
    this.left = (left===undefined ? null : left)
    this.right = (right===undefined ? null : right)
}
function convert(nums, left, right) {
        if (left > right) {
            return null;
        }
        
        const mid = Math.floor((left + right) / 2);
        
        const node = new TreeNode(nums[mid]);
        
        node.left = convert(nums, left, mid - 1);
        node.right = convert(nums, mid + 1, right);
        
        return node;
    }
    
console.log(convert([-10,-3,0,5,9], 0, 4));

