# 209. Minimum Size Subarray Sum

[![LeetCode](https://img.shields.io/badge/LeetCode-209-orange?logo=leetcode)](https://leetcode.com/problems/minimum-size-subarray-sum/)
![Difficulty](https://img.shields.io/badge/Difficulty-Medium-yellow)
![Topic](https://img.shields.io/badge/Topic-Sliding%20Window-blue)

Find the **minimum length** of a contiguous subarray whose sum is
greater than or equal to `target`. Return `0` if no such subarray
exists.

> ✨ The main technique is **Sliding Window**. Since every number is
> positive, expanding the window increases its sum and shrinking the
> window decreases it.

## 🧩 Example

``` text
Input:  target = 7, nums = [2,3,1,2,4,3]
Output: 2
Explanation: [4,3] has sum 7 and length 2.
```

## 🐢 1. Brute-Force Approach

### Idea

Start a subarray at every index. Extend its right boundary while
accumulating the sum. Whenever the sum reaches `target`, update the
minimum length.

### JavaScript

``` javascript
var minSubArrayLen = function(target, nums) {
    let ans = Infinity;

    for (let i = 0; i < nums.length; i++) {
        let sum = 0;

        for (let j = i; j < nums.length; j++) {
            sum += nums[j];

            if (sum >= target) {
                ans = Math.min(ans, j - i + 1);
                break; // Further extensions only increase the length.
            }
        }
    }

    return ans === Infinity ? 0 : ans;
};
```

### Complexity

-   **Time:** `O(n²)` in the worst case --- each starting index may scan
    the remaining array.
-   **Auxiliary space:** `O(1)` --- only a few variables are used.

### Why optimize?

The brute-force approach repeatedly examines overlapping subarrays. The
same information can be reused by maintaining a moving window instead of
restarting every search.

## 💡 2. Hints and Optimization

1.  **Contiguous subarray:** The selected elements must be next to one
    another.
2.  **Positive numbers:** Adding an element on the right increases the
    sum.
3.  **Shrink when valid:** Once `sum >= target`, record the current
    length and move the left pointer rightward.
4.  **Keep shrinking:** Continue while the sum remains at least the
    target. This finds the shortest valid window ending at the current
    right boundary.
5.  **Move each pointer forward only:** Neither pointer needs to move
    backwards.

🎯 **Recognition tip:** When an array contains positive numbers and the
task asks for a shortest or longest contiguous range satisfying a sum
condition, consider a variable-size sliding window.

## 🚀 3. Optimal Approach --- Sliding Window

### Intuition

Maintain a window from index `left` to index `right`, along with its
running sum.

-   Expand: add `nums[right]` to the sum.
-   Contract: while `sum >= target`, update the answer, subtract
    `nums[left]`, and increment `left`.
-   Repeat until `right` reaches the end.

Each element enters the window once and leaves it at most once. This
avoids repeatedly calculating subarray sums.

### JavaScript --- Submitted Solution

``` javascript
var minSubArrayLen = function(target, nums) {
    let i = 0, j = 0, sum = 0;
    let ans = Infinity;

    while (j < nums.length) {
        sum += nums[j];

        while (sum >= target) {
            ans = Math.min(ans, j - i + 1);
            sum -= nums[i];
            i++;
        }

        j++;
    }

    return ans === Infinity ? 0 : ans;
};
```

### Python 3 --- Optional

``` python
class Solution:
    def minSubArrayLen(self, target: int, nums: list[int]) -> int:
        left = 0
        total = 0
        ans = float('inf')

        for right in range(len(nums)):
            total += nums[right]

            while total >= target:
                ans = min(ans, right - left + 1)
                total -= nums[left]
                left += 1

        return 0 if ans == float('inf') else ans
```

## 🎬 4. Sliding Window Animation

The green cells represent the current window. Watch the right pointer
expand the window and the left pointer shrink it whenever the sum
reaches the target.

![Sliding Window Animation](sliding_window_animation.gif)

### Step-by-step walkthrough

For `target = 7` and `nums = [2, 3, 1, 2, 4, 3]`:

  Window          Sum   Length Action
  ------------- ----- -------- -----------------
  `[2,3,1,2]`       8        4 Valid; record 4
  `[3,1,2]`         6        3 Invalid; expand
  `[3,1,2,4]`      10        4 Valid; shrink
  `[1,2,4]`         7        3 Valid; record 3
  `[2,4,3]`         9        3 Valid; shrink
  `[4,3]`           7        2 Valid; record 2

**Final answer: `2`**, corresponding to `[4, 3]`.

## ⏱️ 5. Complexity Analysis

  -----------------------------------------------------------------------
  Metric                  Complexity              Reason
  ----------------------- ----------------------- -----------------------
  Time                    `O(n)`                  Both pointers move
                                                  forward at most `n`
                                                  times.

  Auxiliary space         `O(1)`                  Only pointers, sum, and
                                                  answer are stored.
  -----------------------------------------------------------------------

### Why is the nested `while` still O(n)?

Although the solution contains a `while` loop inside another `while`
loop, the inner loop does not restart from the beginning. The left
pointer moves forward throughout the algorithm and can increment at most
`n` times. The right pointer also increments at most `n` times.

Therefore, the total number of pointer movements is bounded by
approximately `2n`, giving **O(n)** time.

## 🧠 6. Important Interview Takeaways

-   Use a **variable-size sliding window** when the window must grow and
    shrink.
-   Use a running sum to avoid recalculating the sum of every window.
-   Update the answer before removing the leftmost element.
-   Use `while (sum >= target)`, not `if`, because multiple contractions
    may be necessary.
-   The positive-number constraint is essential: with negative numbers,
    expanding or shrinking does not change the sum predictably, so this
    sliding-window method is not generally valid.

## 🏆 Final Comparison

  Approach              Time   Auxiliary Space
  ---------------- --------- -----------------
  Brute Force        `O(n²)`            `O(1)`
  Sliding Window      `O(n)`            `O(1)`

**Final recommendation:** Recognize the positive-number constraint,
maintain a running sum, expand with the right pointer, and contract with
the left pointer. This reduces the solution from quadratic to linear
time.

------------------------------------------------------------------------

⭐ Keep practising. One optimized pattern at a time builds strong
problem-solving intuition!
