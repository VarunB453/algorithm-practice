# 🔗 LeetCode 876 — Middle of the Linked List

> **Language:** Python 3  
> **Topic:** Linked List · Two Pointers  
> **Difficulty:** Easy

Find and return the middle node of a singly linked list. If the list contains an even number of nodes, return the **second** of the two middle nodes.

---

## 🧠 1. Brute-Force Approach — Store the Nodes

### 💡 Idea

Traverse the linked list once and store each node in an array. The middle node is at index `len(nodes) // 2`.

### 🐢 Python 3

```python
class Solution:
    def middleNode(self, head: Optional[ListNode]) -> Optional[ListNode]:
        nodes = []
        current = head

        while current:
            nodes.append(current)
            current = current.next

        return nodes[len(nodes) // 2]
```

### Complexity

- **Time:** `O(n)` — every node is visited once.
- **Auxiliary space:** `O(n)` — the array stores references to all nodes.

This approach is straightforward, but it uses extra memory.

---

## ⚡ 2. Optimal Approach — Slow and Fast Pointers

### 💡 Core intuition

Use two pointers that start at the head:

- 🐢 `slow_pointer` moves **one** node per iteration.
- 🐇 `fast_pointer` moves **two** nodes per iteration.

Because the fast pointer travels twice as quickly, it reaches the end when the slow pointer reaches the middle.

The loop condition checks both `fast_pointer` and `fast_pointer.next`, ensuring that two-step movement is safe.

### ✅ Optimal Python 3 Solution

```python
class Solution:
    def middleNode(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow_pointer = head
        fast_pointer = head

        while fast_pointer is not None and fast_pointer.next is not None:
            slow_pointer = slow_pointer.next
            fast_pointer = fast_pointer.next.next

        return slow_pointer
```

### Complexity

| Measure | Complexity | Reason |
|---|---:|---|
| Time | `O(n)` | The fast pointer advances by two nodes, so the list is traversed in linear time. |
| Auxiliary space | `O(1)` | Only two pointer variables are used. |

<badge>Optimal</badge> The two-pointer solution achieves linear time with constant auxiliary space.

---

## 🎬 3. Pointer Animation

The animated illustration below shows both pointers advancing through a six-node list. The slow pointer advances one node while the fast pointer advances two. The slow pointer therefore lands on node `4`, the second middle node.

![Slow and fast pointer animation](876.svg)

### 🔍 Walkthrough: six nodes

| Iteration | Slow pointer | Fast pointer |
|---:|---:|---:|
| Start | 1 | 1 |
| 1 | 2 | 3 |
| 2 | 3 | 5 |
| 3 | 4 | Beyond the last node |

At the next loop check, `fast_pointer.next` is `None`, so the loop stops. The returned node is `4`.

---

## 🧩 4. Tips, Tricks & Interview Hints

1. **Think in pointer speeds.** A `1×` pointer and a `2×` pointer naturally create a midpoint finder.
2. **Start both pointers at `head`.** This makes the implementation return the second middle node for even-length lists.
3. **Guard the two-step move.** Use `fast_pointer is not None and fast_pointer.next is not None` before accessing `fast_pointer.next.next`.
4. **Do not return `slow_pointer.next`.** The slow pointer is already positioned at the required middle node.
5. **Remember the even-length rule.** For `[1, 2, 3, 4, 5, 6]`, the answer is the node containing `4`, not `3`.

### 🧪 Edge Cases

| Linked list | Returned node |
|---|---:|
| `1` | `1` |
| `1 → 2` | `2` |
| `1 → 2 → 3` | `2` |
| `1 → 2 → 3 → 4` | `3` |
| `1 → 2 → 3 → 4 → 5 → 6` | `4` |

An empty list (`head = None`) is also handled: both pointers remain `None`, and the method returns `None`.

---

## 🏁 5. Final Takeaway

The **slow and fast pointer technique** is the best solution for this problem:

- ⏱️ **Time:** `O(n)`
- 🧠 **Auxiliary space:** `O(1)`
- 🎯 **Returns:** the middle node, or the second middle node when the list length is even.

**Remember:** when the fast pointer moves twice as quickly as the slow pointer, the slow pointer reaches the midpoint as the fast pointer reaches the end. 🚀
