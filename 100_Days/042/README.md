<div align="center">

# 🔎 LeetCode 35 — Search Insert Position

### Find the target, or identify exactly where it belongs. 🎯

**Language:** Python 3 &nbsp; | &nbsp; **Difficulty:** Easy &nbsp; | &nbsp; **Topic:** Binary Search

</div>

---

## 🧭 Problem Overview

Given a **sorted array of distinct integers** `nums` and an integer `target`, return the index if the target is found. If it is not found, return the index where it would be inserted in order.

The solution must run in **\(O(\log n)\)** time.

### Examples

| Input | Output | Explanation |
|---|---:|---|
| `nums = [1,3,5,6], target = 5` | `2` | The target already exists at index `2`. |
| `nums = [1,3,5,6], target = 2` | `1` | Insert `2` before `3`. |
| `nums = [1,3,5,6], target = 7` | `4` | Insert `7` at the end. |

---

## 🐢 1. Brute-Force Approach — Linear Search

### 💡 Intuition

Because the array is sorted, scan from left to right:

1. If the current value is greater than or equal to `target`, its index is the answer.
2. If no such value exists, the target belongs at the end of the array.

### Python 3 Code

```python
class Solution:
    def searchInsert(self, nums: List[int], target: int) -> int:
        for i in range(len(nums)):
            if nums[i] >= target:
                return i

        return len(nums)
```

### Complexity Analysis

- **Time:** \(O(n)\) — in the worst case, every element is inspected.
- **Space:** \(O(1)\) — only a loop variable is used.

This approach is straightforward, but it does not satisfy the problem's required \(O(\log n)\) time complexity.

---

## ⚡ 2. Optimal Approach — Binary Search

### 💡 Key Insight

The array is already sorted. Therefore, each comparison can eliminate half of the remaining search range.

Maintain two boundaries:

- `left`: the smallest index that could still be the answer.
- `right`: the largest index that could still be the answer.

Calculate `mid` and compare `nums[mid]` with `target`:

| Condition | Action |
|---|---|
| `nums[mid] == target` | Return `mid`. |
| `nums[mid] > target` | Search the left half: `right = mid - 1`. |
| `nums[mid] < target` | Search the right half: `left = mid + 1`. |

### 🎬 Binary Search Animation

The animation illustrates the search for `target = 2` in `[1, 3, 5, 6]`. Notice how the search interval shrinks until `left` becomes the insertion position.

![Binary search animation](35.gif)

### 🧠 Hints & Tricks

- **Sorted array?** Consider binary search.
- **Insertion position?** Think about what `left` represents after the loop.
- **Why `while left <= right`?** The current interval is valid even when it contains exactly one element.
- **Why return `left`?** When the loop ends, every index before `left` contains a value smaller than `target`, while `left` is the first possible position for the target.
- **Target larger than every element?** `left` becomes `len(nums)`, correctly indicating insertion at the end.
- **Target smaller than every element?** `left` remains `0`, correctly indicating insertion at the beginning.

### ✅ Optimal Python 3 Solution

```python
class Solution:
    def searchInsert(self, nums: List[int], target: int) -> int:
        left = 0
        right = len(nums) - 1

        while left <= right:
            mid = (left + right) // 2

            if nums[mid] == target:
                return mid
            elif nums[mid] > target:
                right = mid - 1
            else:
                left = mid + 1

        return left
```

### 🔍 Complexity Analysis

Let \(n\) be the number of elements in `nums`.

| Complexity | Cost | Reason |
|---|---|---|
| **Time** | \(O(\log n)\) | The search interval is approximately halved in every iteration. |
| **Space** | \(O(1)\) | Binary search uses only a fixed number of variables. |

---

## 🧪 Dry Run

**Input:** `nums = [1, 3, 5, 6]`, `target = 2`

| Iteration | `left` | `right` | `mid` | `nums[mid]` | Decision |
|---:|---:|---:|---:|---:|---|
| 1 | 0 | 3 | 1 | 3 | `3 > 2` → `right = 0` |
| 2 | 0 | 0 | 0 | 1 | `1 < 2` → `left = 1` |
| Stop | 1 | 0 | — | — | `left > right` |

**Result:** `1` 🎯

The loop stops when the search interval becomes empty. The value of `left` is the correct insertion index.

---

## 🏁 Final Takeaway

The brute-force solution checks elements one by one, requiring \(O(n)\) time. The optimal binary-search solution uses the sorted order to reduce the search space by half at every step, achieving **\(O(\log n)\) time and \(O(1)\) space**.

**Remember:** In this binary-search pattern, `left` is not merely a pointer. When the loop terminates, it is the insertion position.

<div align="center">

### Keep solving. Keep improving. 🚀

</div>
