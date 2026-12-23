# 🌳 543. Diameter of Binary Tree

> **LeetCode · JavaScript · Optional Python 3**\
> Find the length of the longest path between any two nodes in a binary
> tree. The path does **not** need to pass through the root.

------------------------------------------------------------------------

## 🧠 Key observation

The diameter is measured in **edges**, not nodes.

For any node, the longest path that passes through it has length:

\[ `\text{leftHeight}`{=tex} + `\text{rightHeight}`{=tex} \]

A longest path may pass through any node, so evaluate this quantity at
**every node** and keep the maximum. A postorder depth-first search
(DFS) computes each subtree height once.

## 🐢 1. Brute-force solution

### Idea

For every node:

1.  Recompute the height of its left subtree.
2.  Recompute the height of its right subtree.
3.  Use their sum as a candidate diameter.
4.  Recursively repeat for every node.

This is straightforward, but the same subtree heights are calculated
repeatedly.

### JavaScript

``` javascript
/**
 * @param {TreeNode} root
 * @return {number}
 */
var diameterOfBinaryTree = function(root) {
    const height = (node) => {
        if (node === null) return 0;

        return 1 + Math.max(
            height(node.left),
            height(node.right)
        );
    };

    const findDiameter = (node) => {
        if (node === null) return 0;

        const throughNode =
            height(node.left) + height(node.right);

        return Math.max(
            throughNode,
            findDiameter(node.left),
            findDiameter(node.right)
        );
    };

    return findDiameter(root);
};
```

### Complexity

-   **Time:** (O(n\^2)) in the worst case. For a skewed tree, each node
    can trigger a height traversal over most of the remaining tree.
-   **Auxiliary space:** (O(h)) for the recursion stack, where (h) is
    the tree height. This is (O(n)) in the worst case.

## ⚡ 2. Optimal solution --- one postorder DFS

### Intuition

Instead of returning the diameter from every recursive call, let each
call return only the **height** of its subtree. While returning from
recursion, update a shared maximum diameter.

For each node:

1.  Get the left subtree height.
2.  Get the right subtree height.
3.  Update `answer = max(answer, left + right)`.
4.  Return `1 + max(left, right)` to the parent.

The shared `answer` is stored in a one-element array in JavaScript so
the nested helper can update it.

### JavaScript --- optimal

``` javascript
/**
 * @param {TreeNode} root
 * @return {number}
 */
var diameterOfBinaryTree = function(root) {
    let answer = 0;

    const height = (node) => {
        if (node === null) return 0;

        const left = height(node.left);
        const right = height(node.right);

        // Longest path that passes through this node (in edges).
        answer = Math.max(answer, left + right);

        // Height of this subtree (in nodes).
        return 1 + Math.max(left, right);
    };

    height(root);
    return answer;
};
```

### Python 3 --- optional

``` python
class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        answer = 0

        def height(node):
            nonlocal answer

            if node is None:
                return 0

            left = height(node.left)
            right = height(node.right)

            answer = max(answer, left + right)
            return 1 + max(left, right)

        height(root)
        return answer
```

### Complexity

-   **Time:** (O(n)) --- every node is visited exactly once, and each
    visit performs constant work.
-   **Auxiliary space:** (O(h)) --- recursion stack, where (h) is the
    tree height. Worst case (O(n)) for a skewed tree;
    (O(`\log `{=tex}n)) for a balanced tree.

## 🎞️ Recursion animation

The animation illustrates the postorder process: calculate child
heights, evaluate the path through the current node, update the maximum,
and return the current subtree height.

![Animated postorder DFS
walkthrough](543.gif)

## 🔍 Walkthrough

For this example:

``` text
        1
       / \
      2   3
     / \
    4   5
```

-   Leaves `3`, `4`, and `5` return height `1`.
-   Node `2` receives left height `1` and right height `1`. Its
    candidate diameter is `1 + 1 = 2`; it returns height `2`.
-   Node `1` receives left height `2` and right height `1`. Its
    candidate diameter is `2 + 1 = 3`; it returns height `3`.
-   The maximum diameter is **3 edges** (for example, path
    `4 → 2 → 1 → 3`).

## 💡 Tips, tricks, and interview hints

-   **Clarify the unit:** LeetCode asks for the number of edges. That is
    why the candidate is `left + right`, not `left + right + 1`.
-   **Separate two meanings:** the helper returns height; the shared
    variable stores diameter. Do not return the diameter from the
    helper.
-   **Use postorder:** a parent needs the heights of both children, so
    process children before updating the parent.
-   **The root is not special:** the longest path can pass through any
    node.
-   **Empty tree:** the helper returns height `0`, leaving the diameter
    at `0`.
-   **Avoid repeated work:** computing subtree heights independently at
    every node causes the brute-force solution to degrade to (O(n\^2)).

## 📊 Complexity comparison

  -------------------------------------------------------------------------
  Approach                        Time      Auxiliary space Main idea
  --------------- -------------------- -------------------- ---------------
  Brute force     (O(n\^2)) worst case               (O(h)) Recompute
                                                            subtree heights
                                                            at each node

  Optimal DFS                   (O(n))               (O(h)) Compute height
                                                            once and update
                                                            diameter during
                                                            postorder
  -------------------------------------------------------------------------

## ✅ Final takeaway

**Return height; update diameter.** This is the central pattern: a
recursive function can return the information its parent needs while
updating a separate global answer for the overall problem.

Happy coding! 🚀
