# 🌳 LeetCode 101 --- Symmetric Tree

> **Problem:** Determine whether a binary tree is a mirror of itself
> around its center.\
> **Language:** JavaScript (primary) · Python 3 (optional)\
> **Difficulty:** Easy 🟢

A tree is symmetric when its left and right subtrees are mirror images:
corresponding nodes have equal values, and their children match in the
opposite direction.

------------------------------------------------------------------------

## 👀 Quick intuition

For every pair of nodes `(left, right)`, check:

1.  Both are `null` → this pair is symmetric.
2.  Only one is `null` → not symmetric.
3.  Their values differ → not symmetric.
4.  Otherwise, compare **outer** children (`left.left`, `right.right`)
    and **inner** children (`left.right`, `right.left`).

That mirrored order is the whole trick! ✨

## 🐢 Brute-force approach --- level-order palindrome check

Visit the tree one level at a time, keeping `null` placeholders. Each
level must read the same forwards and backwards.

### JavaScript

``` javascript
var isSymmetric = function(root) {
    if (!root) return true;

    let queue = [root];

    while (queue.length) {
        const levelSize = queue.length;
        const level = [];

        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            level.push(node ? node.val : null);

            if (node) {
                queue.push(node.left);
                queue.push(node.right);
            }
        }

        for (let left = 0, right = level.length - 1;
             left < right; left++, right--) {
            if (level[left] !== level[right]) return false;
        }
    }

    return true;
};
```

### Why it works

A symmetric tree has mirrored values and mirrored missing-child
positions on every level. The `null` placeholders matter: without them,
a tree with a missing left child could look like one with a missing
right child.

**Complexity:** `O(n)` time and `O(n)` space in the worst case, where
`n` is the number of nodes. The queue and level representation can hold
a whole level.

------------------------------------------------------------------------

## ⚡ Optimal approach --- recursive mirror comparison

Instead of constructing complete levels, compare mirrored node pairs
directly. This is the cleanest approach for this problem and matches the
submitted solution.

### JavaScript

``` javascript
var isSymmetric = function(root) {
    function isMirror(p, q) {
        if (!p && !q) return true;
        if (!p || !q) return false;

        return p.val === q.val &&
               isMirror(p.left, q.right) &&
               isMirror(p.right, q.left);
    }

    if (!root) return true;
    return isMirror(root.left, root.right);
};
```

### Python 3 (optional)

``` python
class Solution:
    def isSymmetric(self, root):
        def is_mirror(left, right):
            if not left and not right:
                return True
            if not left or not right:
                return False

            return (
                left.val == right.val
                and is_mirror(left.left, right.right)
                and is_mirror(left.right, right.left)
            )

        return is_mirror(root.left, root.right) if root else True
```

### ⏱️ Complexity

-   **Time: `O(n)`** --- each node is visited at most once.
-   **Auxiliary space: `O(h)`** --- recursion stack follows the tree
    height `h`; worst case `O(n)` for a skewed tree, and `O(log n)` for
    a balanced tree.

## 🎯 Tips, tricks & interview hints

-   **Think in pairs, not individual nodes.** The recursive helper
    always receives two positions that should mirror each other.
-   **Cross the children.** Compare left-left with right-right, and
    left-right with right-left.
-   **Check `null` before reading `.val`.** This prevents errors and
    handles different tree shapes.
-   **The empty tree is symmetric.** Return `true` when `root` is
    `null`.
-   **Use short-circuiting `&&`.** Stop as soon as one mirrored
    condition fails.
-   **Common pitfall:** comparing `p.left` with `q.left` (and right with
    right). That checks matching shapes, not mirror symmetry.

## 🎬 Visual walkthrough

The animation checks mirrored pairs from the top down. Yellow lines show
the pair currently being compared.

![Animated walkthrough of mirrored node
comparisons](101.gif)

## 🧪 Tiny test checklist

  Tree                      Expected
  ------------------------- ----------
  `[]` (empty tree)         `true`
  `[1,2,2,3,4,4,3]`         `true`
  `[1,2,2,null,3,null,3]`   `false`
  `[1,2,2,2,null,2]`        `false`

------------------------------------------------------------------------

**One-line takeaway:** A binary tree is symmetric if
`mirror(root.left, root.right)` is true, where each recursive call
compares the children in crossed order. 🌟
