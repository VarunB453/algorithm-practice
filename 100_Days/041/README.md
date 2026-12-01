<div align="center">

# 🔎 LeetCode 704 — Binary Search

### Find the target. Halve the search space. Repeat. 🚀

**Language:** Python 3 &nbsp; | &nbsp; **Difficulty:** Easy &nbsp; | &nbsp; **Topic:** Binary Search

</div>

---

## 🧭 Problem Statement

Given an array of integers `nums` sorted in **ascending order** and an integer `target`, return the index of `target` if it exists in `nums`. Otherwise, return `-1`.

The solution must run in **O(log n)** time.

**Example 1**

```text
Input:  nums = [-1, 0, 3, 5, 9, 12], target = 9
Output: 4
Explanation: nums[4] == 9
```

**Example 2**

```text
Input:  nums = [-1, 0, 3, 5, 9, 12], target = 2
Output: -1
Explanation: 2 does not exist in nums.
```

---

## 🐢 1. Brute-Force Approach — Linear Search

### 💡 Intuition

Check every element from left to right. If an element matches `target`, return its index immediately. If the loop finishes without finding it, return `-1`.

### 🧑‍💻 Python 3 Solution

```python
class Solution:
    def search(self, nums: List[int], target: int) -> int:
        for i in range(len(nums)):
            if nums[i] == target:
                return i
        return -1
```

### ⏱️ Complexity Analysis

- **Time Complexity:** `O(n)` — in the worst case, every element is examined.
- **Space Complexity:** `O(1)` — only a constant amount of extra memory is used.

> ⚠️ This approach is correct, but it does not satisfy the problem's required `O(log n)` time complexity.

---

## ⚡ 2. Optimal Approach — Binary Search

### 💡 Core Intuition

The array is already sorted. Therefore, checking the middle element tells us which half can be safely discarded.

At every iteration:

1. Calculate the middle index: `mid = (low + high) // 2`.
2. If `nums[mid] == target`, return `mid`.
3. If `nums[mid] < target`, the target can only be to the right. Set `low = mid + 1`.
4. Otherwise, the target can only be to the left. Set `high = mid - 1`.
5. If `low > high`, the target is absent; return `-1`.

Each comparison eliminates approximately half of the remaining search space. That is why binary search is logarithmic.

### 🧑‍💻 Python 3 — Optimal Solution

```python
class Solution:
    def search(self, nums: List[int], target: int) -> int:
        low, high = 0, len(nums) - 1

        while low <= high:
            mid = (low + high) // 2

            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                low = mid + 1
            else:
                high = mid - 1

        return -1
```

### 🎬 Binary Search Animation

The animation below traces the search for `target = 13` in a sorted array. The middle element is checked first; the search then moves to the right half and finds the target.

![Binary Search animation](704.gif)

### 🔍 Dry Run

For `nums = [1, 3, 5, 7, 9, 11, 13, 15, 17]` and `target = 13`:

| Step | `low` | `high` | `mid` | `nums[mid]` | Decision |
|---:|---:|---:|---:|---:|---|
| 1 | 0 | 8 | 4 | 9 | `9 < 13` → move right |
| 2 | 5 | 8 | 6 | 13 | Match → return `6` |

**Output:** `6`

### ⏱️ Complexity Analysis

- **Time Complexity:** `O(log n)` — the search interval is halved after each iteration.
- **Space Complexity:** `O(1)` — the iterative implementation uses only a few variables.

---

## 🧠 Optimal Tips, Tricks & Interview Hints

- **Exploit sorted order:** Binary search is possible because the array is sorted. It is not generally valid on an arbitrary unsorted array.
- **Use the correct loop condition:** `while low <= high` ensures that a one-element search interval is still checked.
- **Discard the middle element:** Use `low = mid + 1` or `high = mid - 1` after a non-matching comparison. This guarantees progress and prevents an infinite loop.
- **Avoid off-by-one errors:** The initial right boundary is `len(nums) - 1`, not `len(nums)`.
- **Know when to return `-1`:** When `low > high`, no candidate indices remain.
- **Use the iterative version:** It achieves `O(log n)` time with `O(1)` auxiliary space and avoids recursion overhead.

### 🧩 A Useful Mental Model

Think of searching a dictionary: opening near the middle lets the next decision eliminate roughly half the pages. Binary search applies the same principle to array indices.

---

## 📊 Brute Force vs. Optimal

| Approach | Time Complexity | Space Complexity | Meets required time? |
|---|---:|---:|---|
| Linear Search | `O(n)` | `O(1)` | ❌ |
| Binary Search | `O(log n)` | `O(1)` | ✅ |

---

## 🏁 Final Takeaway

The key to LeetCode 704 is recognizing that the input is sorted and using that property to eliminate half of the remaining candidates after each comparison.

**Remember:** sorted input + discard-half decisions = **Binary Search**. 🎯

<div align="center">

**Keep practising. Keep optimising. Happy LeetCoding! 💻✨**

</div>
