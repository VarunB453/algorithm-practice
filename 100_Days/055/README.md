# 🌳 LeetCode 226 --- Invert Binary Tree

[![LeetCode](https://img.shields.io/badge/LeetCode-226-orange)](https://leetcode.com/problems/invert-binary-tree/)
[![Difficulty](https://img.shields.io/badge/Difficulty-Easy-brightgreen)](https://leetcode.com/problems/invert-binary-tree/)

> **Goal:** Given the root of a binary tree, invert the tree and return
> its root.

## 🧠 Intuition

Inverting a binary tree means mirroring it around its center. At **every
node**, exchange the left and right child, then repeat the same
operation for both subtrees.

The key observation is that each node needs to be processed exactly
once.

## 🌱 Example

**Input**

``` text
       4
      / \
     2   7
    / \ / \
   1  3 6  9
```

**Output**

``` text
       4
      / \
     7   2
    / \ / \
   9  6 3  1
```

## 1. 🐢 Brute-force / Direct Recursive Approach

A direct recursive method visits each node, recursively processes its
two subtrees, and swaps the children.

There is no useful way to avoid examining the nodes: in the general
case, every node's child pointers may need to change. This direct
traversal is therefore already optimal in time complexity.

### JavaScript

``` javascript
var invertTree = function(root) {
    if (root === null) {
        return null;
    }

    // Invert the left and right subtrees.
    invertTree(root.left);
    invertTree(root.right);

    // Swap the current node's children.
    const temp = root.left;
    root.left = root.right;
    root.right = temp;

    return root;
};
```

### Complexity

-   **Time:** `O(n)` --- each of the `n` nodes is visited once.
-   **Auxiliary space:** `O(h)` --- recursive call stack, where `h` is
    the tree height.
    -   Balanced tree: `O(log n)`
    -   Skewed tree: `O(n)`

## 2. ⚡ Optimal Tips, Tricks & Hints

The recursive approach above is already asymptotically optimal in time.
These observations help derive it:

1.  **Think locally:** Inverting a node means only swapping its two
    child references.
2.  **Use the same operation recursively:** The left and right subtrees
    are themselves binary trees.
3.  **Choose a clear base case:** A `null` node has nothing to invert,
    so return immediately.
4.  **Do not create a new tree:** Swap pointers in place; this avoids
    allocating another tree.
5.  **Return the original root:** The root remains the root after
    inversion.

### The recursive pattern

``` text
invert(node):
    if node is null:
        return

    invert(node.left)
    invert(node.right)

    swap(node.left, node.right)
```

The order of the recursive calls and swap can also be changed: swapping
first and then recursively processing the new children still inverts the
whole tree.

## 3. 🚀 Iterative BFS Alternative

A queue can be used to invert the tree level by level. This avoids
recursion and is useful when a tree may be very deep.

### JavaScript

``` javascript
var invertTree = function(root) {
    if (root === null) {
        return null;
    }

    const queue = [root];
    let head = 0;

    while (head < queue.length) {
        const node = queue[head++];

        // Swap the children.
        [node.left, node.right] = [node.right, node.left];

        if (node.left !== null) {
            queue.push(node.left);
        }

        if (node.right !== null) {
            queue.push(node.right);
        }
    }

    return root;
};
```

### Complexity

-   **Time:** `O(n)` --- every node is removed from the queue and
    processed once.
-   **Auxiliary space:** `O(w)` --- the queue can hold up to `w` nodes,
    where `w` is the maximum tree width. Worst case: `O(n)`.

## 4. 🐍 Python 3 (Optional)

### Recursive DFS

``` python
class Solution:
    def invertTree(self, root):
        if root is None:
            return None

        root.left, root.right = root.right, root.left

        self.invertTree(root.left)
        self.invertTree(root.right)

        return root
```

### Iterative BFS

``` python
from collections import deque

class Solution:
    def invertTree(self, root):
        if root is None:
            return None

        queue = deque([root])

        while queue:
            node = queue.popleft()

            node.left, node.right = node.right, node.left

            if node.left:
                queue.append(node.left)

            if node.right:
                queue.append(node.right)

        return root
```

## 5. 🎬 Step-by-Step Animation

The following frames show how the recursive solution transforms the
example tree. Each frame represents a completed swap at a node; the tree
is modified in place.

**Frame 1 --- Original tree**

``` text
       4
      / \
     2   7
    / \ / \
   1  3 6  9
```

**Frame 2 --- Swap the children of node `4`**

``` text
       4
      / \
     7   2
    / \ / \
   6  9 1  3
```

**Frame 3 --- Finish inverting the subtree rooted at `7`**

``` text
       4
      / \
     7   2
    / \ / \
   9  6 1  3
```

**Frame 4 --- Finish inverting the subtree rooted at `2`**

``` text
       4
      / \
     7   2
    / \ / \
   9  6 3  1
```

```{=html}
<details>
```
```{=html}
<summary>
```
▶️ Final result
```{=html}
</summary>
```
``` text
       4
      / \
     7   2
    / \ / \
   9  6 3  1
```

The tree is now the mirror image of the original tree.
```{=html}
</details>
```
## 6. 📊 Complexity Comparison

  -------------------------------------------------------------------------
  Approach                        Time      Auxiliary Space Main idea
  --------------- -------------------- -------------------- ---------------
  Recursive DFS                 `O(n)`               `O(h)` Recursively
                                                            invert subtrees
                                                            and swap
                                                            children

  Iterative BFS                 `O(n)`               `O(w)` Swap children
                                                            using a queue
  -------------------------------------------------------------------------

Here, `n` is the number of nodes, `h` is the tree height, and `w` is the
maximum width.

## 7. 💡 Important Interview Takeaways

-   A tree traversal is sufficient; no sorting or searching is required.
-   In-place pointer swapping avoids constructing a second tree.
-   Recursive DFS uses stack space proportional to tree height.
-   Iterative BFS uses queue space proportional to tree width.
-   Both approaches have optimal `O(n)` time complexity.

## 🏁 Final Verdict

**Recommended solution:** Recursive DFS.

It is concise, directly expresses the recursive structure of a binary
tree, and matches the submitted JavaScript implementation.

**Complexity:** `O(n)` time and `O(h)` auxiliary space.

Happy coding! Keep growing, one node at a time. 🌱
