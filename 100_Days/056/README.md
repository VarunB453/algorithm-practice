# 🌳 LeetCode 104 — Maximum Depth of Binary Tree

Find the **maximum depth** of a binary tree: the number of nodes along the longest path from the root node down to the farthest leaf.

<blockquote>
  ✨ The key idea: the depth of a node is <code>1 + max(leftDepth, rightDepth)</code>. An empty subtree has depth <code>0</code>.
</blockquote>

## 🧩 Problem

Given the root of a binary tree, return its maximum depth.

**Example**

```text
        3
       / \
      9   20
         /  \
        15   7
```

**Output:** `3`

The longest root-to-leaf path is `3 → 20 → 15` (or `3 → 20 → 7`), containing three nodes.

## 🐢 Baseline approach — Level-order traversal (BFS)

A direct way to measure the depth is to visit the tree one level at a time. Every completed level increases the depth by one.

### JavaScript

```javascript
var maxDepth = function(root) {
    if (!root) return 0;

    const queue = [root];
    let depth = 0;

    while (queue.length > 0) {
        const levelSize = queue.length;
        depth++;

        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }

    return depth;
};
```

> **Implementation note:** `Array.prototype.shift()` moves the remaining elements in a JavaScript array. For production-scale inputs, a head index avoids that overhead.

### Complexity

- **Time:** `O(n)` — every node is visited once.
- **Space:** `O(w)` — the queue stores at most one tree frontier, where `w` is the maximum width of the tree. Worst case: `O(n)`.

## 🚀 Optimal approach — Recursive DFS (postorder)

The provided solution uses depth-first search. It solves the left and right subtrees first, then computes the current node's depth from those two results.

### How it works

1. **Base case:** If the node is `null`, return `0`.
2. Recursively calculate the left subtree's maximum depth.
3. Recursively calculate the right subtree's maximum depth.
4. Return `1 + Math.max(leftDepth, rightDepth)`.

The `1` counts the current node. `Math.max` selects the deeper child path.

### JavaScript — submitted solution

```javascript
var maxDepth = function(root) {
    if (!root) {
        return 0;
    }

    const leftDepth = maxDepth(root.left);
    const rightDepth = maxDepth(root.right);

    return 1 + Math.max(leftDepth, rightDepth);
};
```

### Python 3

```python
class Solution:
    def maxDepth(self, root):
        if not root:
            return 0

        left_depth = self.maxDepth(root.left)
        right_depth = self.maxDepth(root.right)

        return 1 + max(left_depth, right_depth)
```

## 🎞️ Recursion animation

The animation follows the sample tree as recursive calls reach the leaves and return their depths to the root.

![Animated DFS walkthrough](104.gif)

**Trace of the final calculations**

| Node | Left depth | Right depth | Result |
|---|---:|---:|---:|
| `9` | 0 | 0 | 1 |
| `15` | 0 | 0 | 1 |
| `7` | 0 | 0 | 1 |
| `20` | 1 | 1 | 2 |
| `3` | 1 | 2 | 3 |

## ⏱️ Complexity analysis

Let `n` be the number of nodes and `h` be the height of the tree.

| Metric | Complexity | Reason |
|---|---|---|
| Time | `O(n)` | Each node is processed exactly once. |
| Auxiliary space | `O(h)` | The recursive call stack can contain at most one root-to-leaf path. |

- **Balanced tree:** `h = O(log n)`, so auxiliary space is `O(log n)`.
- **Skewed tree:** `h = O(n)`, so auxiliary space is `O(n)`.

The DFS solution is asymptotically optimal in time because determining the maximum depth requires inspecting every node in the general case.

## 💡 Tips, tricks, and interview hints

- **Ask what an empty tree returns.** The natural base case is `0`.
- **Define the meaning of the recursive function.** Here, `maxDepth(node)` means “the maximum number of nodes from this node to a leaf.”
- **Count nodes, not edges.** That is why the current node contributes `+1`.
- **Combine child results only after both calls return.** This is a postorder pattern: left, right, node.
- **Use `Math.max`, not addition.** The required path follows one child branch, not both.
- **Watch recursion depth.** A highly skewed tree can create `O(n)` call-stack depth. If stack limits are a concern, use iterative BFS.

## ✅ Key takeaway

The submitted recursive DFS solution is concise and optimal for time: **`O(n)` time and `O(h)` auxiliary space**. Remember the reusable tree-DP pattern:

```javascript
if (!node) return baseValue;
const left = solve(node.left);
const right = solve(node.right);
return combine(node, left, right);
```

Happy coding! Keep growing one node at a time. 🌱
