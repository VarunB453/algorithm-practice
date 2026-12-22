# 🌳 LeetCode 110 --- Balanced Binary Tree

A tree is **height-balanced** when, at every node, the heights of its
left and right subtrees differ by no more than `1`.

This README presents a straightforward brute-force approach, the key
observation behind the optimal approach, and an efficient bottom-up DFS
implementation in **JavaScript** (with an optional **Python 3**
version).

## 🧩 Problem intuition

For each node, the condition is:

\[ \|height(node.left) - height(node.right)\| `\leq 1`{=tex} \]

The condition must hold for **every node**, not only the root.

## 🐢 Brute-force approach

At each node:

1.  Calculate the height of its left subtree.
2.  Calculate the height of its right subtree.
3.  If the height difference exceeds `1`, return `false`.
4.  Recursively check the left and right children.

### JavaScript

``` javascript
var isBalanced = function(root) {
    if (!root) return true;

    const leftHeight = height(root.left);
    const rightHeight = height(root.right);

    if (Math.abs(leftHeight - rightHeight) > 1) {
        return false;
    }

    return isBalanced(root.left) && isBalanced(root.right);
};

function height(node) {
    if (!node) return 0;

    return 1 + Math.max(height(node.left), height(node.right));
}
```

### Complexity

-   **Time:** `O(n²)` in the worst case. Heights are recalculated for
    overlapping subtrees at many nodes; a skewed tree makes this
    especially expensive.
-   **Auxiliary space:** `O(h)` for recursion, where `h` is the tree
    height (`O(n)` in the worst case).

## 💡 Optimal approach: one postorder DFS

The brute-force version repeatedly computes subtree heights. The
improvement is to calculate each height **once** while checking balance
at the same time.

Use a single DFS that returns:

-   The subtree height, if the subtree is balanced.
-   `-1`, as a sentinel value, if the subtree is unbalanced.

At each node:

1.  Get the left subtree result. If it is `-1`, stop immediately.
2.  Get the right subtree result. If it is `-1`, stop immediately.
3.  If `Math.abs(left - right) > 1`, return `-1`.
4.  Otherwise, return `1 + Math.max(left, right)`.

The public function only needs to check whether the DFS result is
different from `-1`.

### JavaScript --- optimal solution

``` javascript
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isBalanced = function(root) {
    return dfs(root) !== -1;
};

function dfs(node) {
    if (!node) return 0;

    const left = dfs(node.left);
    if (left === -1) return -1;

    const right = dfs(node.right);
    if (right === -1) return -1;

    if (Math.abs(left - right) > 1) return -1;

    return 1 + Math.max(left, right);
}
```

### Python 3 --- optional equivalent

``` python
class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:
        def dfs(node):
            if not node:
                return 0

            left = dfs(node.left)
            if left == -1:
                return -1

            right = dfs(node.right)
            if right == -1:
                return -1

            if abs(left - right) > 1:
                return -1

            return 1 + max(left, right)

        return dfs(root) != -1
```

## ⏱️ Complexity analysis

Let `n` be the number of nodes and `h` be the height of the tree.

  ------------------------------------------------------------------------
  Metric                          Optimal complexity Reason
  --------------------- ---------------------------- ---------------------
  Time                                        `O(n)` Each node is visited
                                                     once; height and
                                                     balance are computed
                                                     together.

  Auxiliary space                             `O(h)` The DFS recursion
                                                     stack holds at most
                                                     one root-to-leaf
                                                     path.

  Worst-case auxiliary                        `O(n)` A completely skewed
  space                                              tree has height `n`.

  Balanced-tree                           `O(log n)` A balanced tree has
  auxiliary space                                    logarithmic height.
  ------------------------------------------------------------------------

## 🎬 Visual walkthrough

The animation below follows a small balanced tree through postorder DFS.
It illustrates how child heights flow upward and how the balance check
is performed at each node.

![Animated bottom-up DFS walkthrough](110.gif)

## 🧠 Interview tips and useful hints

-   **Think bottom-up.** A node cannot determine its balance until the
    heights of both child subtrees are known. This naturally suggests
    postorder DFS.
-   **Return information, not just a boolean.** The recursive helper
    must communicate subtree height to its parent.
-   **Use a sentinel.** Returning `-1` lets one helper communicate
    either "unbalanced" or "valid height" without an extra result
    object.
-   **Propagate failure immediately.** Once a child returns `-1`, there
    is no reason to inspect the other child.
-   **Do not check only the root.** A tree can have balanced root
    subtrees while containing an unbalanced node deeper down.
-   **Remember the null height.** An empty subtree has height `0`; a
    leaf therefore has height `1`.

## 🔍 Brute force vs. optimal

  -------------------------------------------------------------------------
  Approach                        Time      Auxiliary space Main idea
  --------------- -------------------- -------------------- ---------------
  Brute force       `O(n²)` worst case               `O(h)` Recompute
                                                            subtree heights
                                                            at each node.

  Optimal DFS                   `O(n)`               `O(h)` Compute height
                                                            and detect
                                                            imbalance in
                                                            one traversal.
  -------------------------------------------------------------------------

## ✅ Final takeaway

The key optimization is to **combine height calculation and balance
validation in one postorder traversal**. The `-1` sentinel makes the
implementation concise, avoids repeated work, and reduces the worst-case
time complexity from `O(n²)` to `O(n)`.

Keep climbing---one DFS traversal is all this tree needs! 🌱
