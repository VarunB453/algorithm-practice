/**
 * @param {number[]} preorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var constructFromPrePost = function(preorder, postorder) {
    if (preorder.length === 0) return null;
    const x = new TreeNode(preorder[0]);
    if (preorder.length === 1) return x;
    let i = 0;
    while (postorder[i] !== preorder[1]) i++;
    const a = postorder.slice(0, i + 1);
    const b = preorder.slice(1, i + 2);
    const c = postorder.slice(i + 1, preorder.length - 1);
    const d = preorder.slice(i + 2);
    x.left = constructFromPrePost(b, a);
    x.right = constructFromPrePost(d, c);
    return x;
};
