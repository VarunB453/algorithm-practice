# 🧩 LeetCode 19 --- Remove Nth Node From End of List

```{=html}
<p align="center">
```
`<strong>`{=html}Python 3 • Linked List • Two
Pointers`</strong>`{=html}`<br/>`{=html} Remove a node from the end
without losing track of the list.
```{=html}
</p>
```
```{=html}
<p align="center">
```
`<img src="https://img.shields.io/badge/LeetCode-19-orange?logo=leetcode" alt="LeetCode 19"/>`{=html}
`<img src="https://img.shields.io/badge/Language-Python%203-blue?logo=python" alt="Python 3"/>`{=html}
`<img src="https://img.shields.io/badge/Optimal%20Time-O(L)-success" alt="O(L) time"/>`{=html}
`<img src="https://img.shields.io/badge/Extra%20Space-O(1)-brightgreen" alt="O(1) space"/>`{=html}
```{=html}
</p>
```
## 🎯 Problem Statement

Given the `head` of a singly linked list, remove the `n`th node from the
end of the list and return its head.

**Example**

``` text
Input:  head = [1, 2, 3, 4, 5], n = 2
Output: [1, 2, 3, 5]
```

The second node from the end is `4`, so that node must be removed.

## 🧠 Key Observation

The challenge is that a singly linked list can only be traversed
forward. The position counted from the end is not directly known unless
the list length is measured or two pointers are used.

There are two useful approaches:

1.  **Two-pass approach:** count the nodes, then locate and remove the
    target.
2.  **One-pass approach:** keep two pointers exactly `n` nodes apart.
    When the leading pointer reaches the tail, the trailing pointer is
    immediately before the target.

------------------------------------------------------------------------

## 🐢 Approach 1 --- Brute Force / Two Passes

### Intuition

First, traverse the entire list to calculate its length, `L`.

The target node is at position `L - n` when positions are counted from
zero. To unlink it, stop at the node immediately before it, at position
`L - n - 1`, and update that node's `next` pointer.

A dummy node is useful because it gives the head a predecessor. This
makes deleting the head follow the same logic as deleting any other
node.

### Python 3

``` python
class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)

        # Pass 1: calculate the list length.
        length = 0
        current = head
        while current:
            length += 1
            current = current.next

        # Pass 2: stop immediately before the target node.
        current = dummy
        steps = length - n
        for _ in range(steps):
            current = current.next

        # Remove the target node.
        current.next = current.next.next

        return dummy.next
```

### Complexity

  ------------------------------------------------------------------------
  Metric                                  Complexity Reason
  --------------------- ---------------------------- ---------------------
  Time                                        `O(L)` One traversal to
                                                     count nodes and
                                                     another to reach the
                                                     predecessor.

  Extra space                                 `O(1)` Only a fixed number
                                                     of pointers and
                                                     variables are used.
  ------------------------------------------------------------------------

`L` denotes the number of nodes in the linked list.

------------------------------------------------------------------------

## 💡 Hints Before Looking at the Optimal Solution

```{=html}
<details>
```
```{=html}
<summary>
```
Hint 1 --- Think about the distance between two pointers
```{=html}
</summary>
```
Can two pointers move together while maintaining a fixed gap of `n`
nodes?

```{=html}
</details>
```
```{=html}
<details>
```
```{=html}
<summary>
```
Hint 2 --- When should the second pointer stop?
```{=html}
</summary>
```
Advance the leading pointer by `n` nodes first. Then move both pointers
one step at a time until the leading pointer reaches the final node.

```{=html}
</details>
```
```{=html}
<details>
```
```{=html}
<summary>
```
Hint 3 --- What if the head itself must be removed?
```{=html}
</summary>
```
Use a dummy node before `head`. Then the target always has a
predecessor, including when the target is the original head.

```{=html}
</details>
```

------------------------------------------------------------------------

## 🚀 Approach 2 --- Optimal One-Pass Two Pointers

### Intuition

Maintain two pointers:

-   `fast` moves ahead by `n` nodes.
-   `slow` starts at a dummy node before the head.
-   Move both pointers together until `fast` reaches the last node.

At that point, `slow` is exactly one node before the node that must be
deleted.

Finally, bypass the target:

``` python
slow.next = slow.next.next
```

The list is updated in place. No array, stack, or second traversal is
required.

### 🎬 Pointer Animation

The following animation uses the example `[1, 2, 3, 4, 5]`, with
`n = 2`. The leading pointer advances first; both pointers then move
together until the predecessor of `4` is found.

![Two-pointer walkthrough for removing the second node from the
end](assets/remove-nth-from-end.gif)

### Optimal Python 3 Solution

``` python
class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        fast = slow = dummy

        # Create a gap of n nodes.
        for _ in range(n):
            fast = fast.next

        # Move together until fast reaches the last node.
        while fast.next:
            fast = fast.next
            slow = slow.next

        # Delete the Nth node from the end.
        slow.next = slow.next.next

        return dummy.next
```

### Complexity Analysis

  ------------------------------------------------------------------------
  Metric                                  Complexity Explanation
  --------------------- ---------------------------- ---------------------
  Time                                        `O(L)` The pointers traverse
                                                     the list at most
                                                     once.

  Extra space                                 `O(1)` Only two pointers and
                                                     one dummy node are
                                                     used.
  ------------------------------------------------------------------------

```{=html}
<p align="center">
```
`<strong>`{=html}🏆 Optimal: O(L) Time • O(1) Extra
Space`</strong>`{=html}
```{=html}
</p>
```

------------------------------------------------------------------------

## 🔍 Review of the Submitted Solution

The submitted implementation already uses the one-pass two-pointer
technique:

``` python
class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        ptr = temp = head

        for _ in range(n):
            ptr = ptr.next

        if not ptr:
            return head.next

        while ptr.next:
            ptr = ptr.next
            temp = temp.next

        temp.next = temp.next.next
        return head
```

### What is good? ✅

-   `ptr` is advanced by `n` nodes, creating the required gap.
-   `ptr` and `temp` then move together.
-   When `ptr` reaches the last node, `temp` is immediately before the
    target.
-   The special case `if not ptr` correctly handles removal of the
    original head, assuming valid input.

### What can be improved? 🛠️

The implementation handles head deletion separately. A dummy node
removes that special case and makes the pointer logic uniform.

The submitted code and the dummy-node version have the same asymptotic
complexity:

-   **Time:** `O(L)`
-   **Extra space:** `O(1)`

The dummy-node implementation is generally easier to maintain and less
prone to edge-case mistakes.

------------------------------------------------------------------------

## 🧪 Edge Cases to Test

  -----------------------------------------------------------------------
  Input                   Expected output         What it checks
  ----------------------- ----------------------- -----------------------
  `[1]`, `n = 1`          `[]`                    Single-node list

  `[1, 2]`, `n = 1`       `[1]`                   Remove the tail

  `[1, 2]`, `n = 2`       `[2]`                   Remove the head

  `[1, 2, 3, 4, 5]`,      `[1, 2, 3, 5]`          Typical case
  `n = 2`                                         

  `[1, 2, 3, 4, 5]`,      `[2, 3, 4, 5]`          Remove the head of a
  `n = 5`                                         longer list
  -----------------------------------------------------------------------

The standard LeetCode constraints guarantee that `n` is valid:
`1 <= n <= L`.

------------------------------------------------------------------------

## 🧠 Interview Tips & Tricks

1.  **Remember the gap:** The distance between `fast` and `slow` is the
    central invariant. Establish it once, then preserve it.
2.  **Use a dummy node:** Whenever a linked-list operation may change
    the head, a sentinel node often eliminates special-case logic.
3.  **Delete through the predecessor:** In a singly linked list,
    deletion is performed by changing the predecessor's `next`
    reference.
4.  **Do not confuse the tail with the null pointer:** This
    implementation stops when `fast.next` is `None`, so `fast` is on the
    last node and `slow` is on the target's predecessor.
5.  **State the invariant in interviews:** After the initial
    advancement, `fast` remains `n` nodes ahead of `slow`.

## 📌 Final Comparison

  Approach                   Traversals     Time   Extra space
  ------------------------ ------------ -------- -------------
  Brute force / two pass              2   `O(L)`        `O(1)`
  Optimal / two pointers              1   `O(L)`        `O(1)`

## 🎉 Takeaway

The most important lesson from LeetCode 19 is that **two pointers with a
fixed gap can replace a separate length-counting pass**.

A dummy node makes the implementation cleaner, while the pointer-gap
invariant makes the one-pass solution efficient and reliable.

**Keep the gap. Find the predecessor. Skip the node. 🚀**
