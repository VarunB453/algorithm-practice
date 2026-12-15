# 1004. Max Consecutive Ones III

[![LeetCode](https://img.shields.io/badge/LeetCode-1004-orange?logo=leetcode)](https://leetcode.com/problems/max-consecutive-ones-iii/)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Difficulty](https://img.shields.io/badge/Difficulty-Medium-orange)](https://leetcode.com/problems/max-consecutive-ones-iii/)

Find the longest contiguous subarray containing only `1`s after flipping at most `k` zeroes. 🚀

## 💡 Intuition

A valid window may contain at most `k` zeroes. Use two pointers to maintain a sliding window:

- `j` expands the window by moving right.
- `i` shrinks the window from the left when the number of zeroes exceeds `k`.
- Track the number of zeroes inside the current window.

The key observation: **the answer is the maximum window length whose zero count is at most `k`.**

## 1. 🐢 Brute-force solution

Enumerate every possible subarray. Count its zeroes and update the answer whenever the count is at most `k`.

### JavaScript

```javascript
var longestOnes = function(nums, k) {
    let best = 0;

    for (let i = 0; i < nums.length; i++) {
        let zeros = 0;

        for (let j = i; j < nums.length; j++) {
            if (nums[j] === 0) zeros++;

            if (zeros <= k) {
                best = Math.max(best, j - i + 1);
            } else {
                break;
            }
        }
    }

    return best;
};
```

**Complexity**
- Time: `O(n²)` — in the worst case, all subarrays are explored.
- Auxiliary space: `O(1)` — only a few variables are used.

## 2. ⚡ Optimal solution — Sliding Window

Maintain a window with no more than `k` zeroes. Every time a zero enters, decrement the remaining flip budget. If the budget becomes negative, move the left pointer forward by one position; if the element leaving was zero, restore one flip.

### JavaScript — your solution

```javascript
var longestOnes = function(nums, k) {
    let i = 0;
    let j = 0;

    for (j = 0; j < nums.length; j++) {
        if (nums[j] === 0) {
            k--;
        }

        if (k < 0) {
            if (nums[i] === 0) {
                k++;
            }
            i++;
        }
    }

    return j - i;
};
```

This is a valid **maximum-window-length** variant. It does not explicitly calculate `Math.max` at each iteration; instead, it advances the left boundary only when the zero budget is exceeded. Consequently, the window length never decreases, and its final length equals the maximum valid length encountered.

### Python 3 (optional)

```python
class Solution:
    def longestOnes(self, nums: List[int], k: int) -> int:
        left = 0

        for right in range(len(nums)):
            if nums[right] == 0:
                k -= 1

            if k < 0:
                if nums[left] == 0:
                    k += 1
                left += 1

        return len(nums) - left
```

**Complexity**
- Time: `O(n)` — each pointer moves only from left to right, at most `n` times.
- Auxiliary space: `O(1)` — the algorithm uses a constant number of variables.

## 🎞️ Sliding-window animation

The animation uses `nums = [1,1,0,0,1,1,1,0,1]` and `k = 2`. Green cells are `1`s inside the window; amber cells are zeroes currently consuming flips; grey cells are outside the window.

![Sliding-window animation](1004.gif)

## 🔍 Walkthrough of your implementation

Consider the same input:

```text
nums = [1, 1, 0, 0, 1, 1, 1, 0, 1]
k = 2
```

1. The right pointer expands the window and consumes one flip for each zero.
2. When a third zero enters, `k` becomes `-1`, so the left pointer moves once.
3. If the departing element is zero, the flip budget is restored.
4. The scan finishes with a window length of `7`, which is the maximum valid length.

**Output:** `7`

## 🧠 Tips, tricks, and interview hints

- Translate the condition into a window invariant: `number_of_zeroes <= k`.
- Decrement the budget when a zero enters; increment it when a zero leaves.
- Use `j - i + 1` for the current window length when maintaining a conventional valid window.
- Your implementation uses a useful optimization: when the window becomes invalid, move the left pointer only once per right-pointer step. This preserves the maximum length without a separate `best` variable.
- Test edge cases: `k = 0`, all zeroes, all ones, `k >= number of zeroes`, and an empty array.

## 📌 Complexity comparison

| Approach | Time | Auxiliary space |
|---|---:|---:|
| Brute force | `O(n²)` | `O(1)` |
| Sliding window | `O(n)` | `O(1)` |

## 🏁 Takeaway

Whenever a problem asks for the longest contiguous segment satisfying a constraint, consider a sliding window. If the constraint can be maintained by updating a small amount of state as elements enter and leave, the solution is often linear time. ✨
