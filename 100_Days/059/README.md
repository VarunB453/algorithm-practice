# 🌳 LeetCode 100 — Same Tree

> Determine whether two binary trees are structurally identical and contain the same values.

[![LeetCode](https://img.shields.io/badge/LeetCode-100-orange?logo=leetcode)](https://leetcode.com/problems/same-tree/)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Difficulty](https://img.shields.io/badge/Difficulty-Easy-brightgreen)](https://leetcode.com/problems/same-tree/)

## 🎯 Problem

Given the roots of two binary trees, `p` and `q`, return `true` if the trees are the same. Two trees are the same when:

1. They have the same structure.
2. Corresponding nodes have equal values.

A missing child (`null`) is part of the structure and must match a missing child at the corresponding position.

## 🧠 Key insight

Compare the two trees **at the same time**. At every pair of corresponding nodes:

- If both are `null`, this branch matches.
- If exactly one is `null`, the structures differ.
- If both exist but their values differ, the trees differ.
- Otherwise, compare the left children and right children recursively.

Both subtrees must match, so the recursive results are joined with logical AND (`&&`).

## 🐢 Brute-force approach — serialize, then compare

A straightforward alternative is to serialize each tree in preorder, including explicit null markers, and compare the resulting sequences.

The null markers are essential: without them, different tree structures can produce the same sequence of node values.

```javascript
function serialize(root, result = []) {
    if (!root) {
        result.push("#"); // Preserve missing-child positions
        return result;
    }

    result.push(String(root.val));
    serialize(root.left, result);
    serialize(root.right, result);
    return result;
}

var isSameTreeBruteForce = function(p, q) {
    const first = serialize(p);
    const second = serialize(q);

    if (first.length !== second.length) return false;

    for (let i = 0; i < first.length; i++) {
        if (first[i] !== second[i]) return false;
    }

    return true;
};
```

**Complexity**

- **Time:** `O(n + m)` to serialize both trees and compare the sequences, where `n` and `m` are their node counts.
- **Auxiliary space:** `O(n + m)` for the serialized sequences, plus recursion-stack space during serialization.

This works, but it stores two complete representations even though the trees can be compared directly.

## 🚀 Optimal approach — recursive pairwise comparison

The supplied solution is already optimal: each corresponding node pair is checked once, and no serialized copies are created.

```javascript
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val === undefined ? 0 : val)
 *     this.left = (left === undefined ? null : left)
 *     this.right = (right === undefined ? null : right)
 * }
 */

/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
var isSameTree = function(p, q) {
    if (!p && !q) return true;
    if (!p || !q) return false;

    return p.val === q.val
        && isSameTree(p.left, q.left)
        && isSameTree(p.right, q.right);
};
```

### 🔍 Why this is correct

The function handles all possible states for a corresponding pair:

| State | Result | Reason |
|---|---:|---|
| Both nodes are `null` | `true` | Both positions are empty |
| Exactly one node is `null` | `false` | The structures differ |
| Both exist, values differ | `false` | The node values differ |
| Both exist, values match | Recurse | Both child pairs must also match |

The final `&&` ensures that a mismatch in either subtree makes the complete result `false`.

### ⏱️ Complexity analysis

Let `n` and `m` be the node counts of the two trees, and let `k = min(n, m)`.

- **Time:** `O(k)` in the worst case before a mismatch is found; equivalently `O(n + m)` as a simple upper bound. If the trees match, every node in both trees is visited, so `n = m` and the time is `O(n)`.
- **Auxiliary space:** `O(h)`, where `h` is the maximum recursion depth reached. This is `O(log n)` for a balanced tree and `O(n)` for a completely skewed tree.

The algorithm is optimal in the matching case because every node must be inspected to verify equality.

## 🎞️ Animated walkthrough

The animation illustrates corresponding-node comparisons. The recursion checks the root, then the left subtree, then the right subtree. Matching null positions are successful base cases.

![Same Tree recursive comparison animation](100.gif)

## 💡 Tips, tricks, and interview hints

1. **Check null cases first.** This prevents property access on a missing node.
2. **Use strict equality (`===`).** Node values must match without type coercion in JavaScript.
3. **Compare structure as well as values.** Equal preorder values alone are insufficient unless null markers are included.
4. **Use `&&` for the recursive calls.** Both left and right subtrees must match.
5. **Short-circuiting is useful.** Once a mismatch is found, JavaScript does not evaluate the remaining `&&` expressions.
6. **State the recursion invariant.** `isSameTree(p, q)` returns whether the two subtrees rooted at `p` and `q` are identical.

## 🐍 Python 3 (optional)

```python
class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        if not p and not q:
            return True
        if not p or not q:
            return False

        return (
            p.val == q.val
            and self.isSameTree(p.left, q.left)
            and self.isSameTree(p.right, q.right)
        )
```

**Complexity:** `O(n)` time when the trees are equal; `O(h)` auxiliary recursion-stack space, where `h` is the maximum tree height.

## ✅ Final takeaway

The optimal solution is a direct recursive comparison: **same null structure, same node value, same left subtree, and same right subtree**. The implementation is concise, runs in linear time for equal trees, and uses only the recursion stack.

Happy coding! 🌱
