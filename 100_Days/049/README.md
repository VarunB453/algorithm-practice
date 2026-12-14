# 🚀 LeetCode 643 --- Maximum Average Subarray I

![LeetCode](https://img.shields.io/badge/LeetCode-643-orange?style=for-the-badge&logo=leetcode)
![Difficulty](https://img.shields.io/badge/Difficulty-Easy-brightgreen?style=for-the-badge)
![Pattern](https://img.shields.io/badge/Pattern-Sliding%20Window-blue?style=for-the-badge)
![Language](https://img.shields.io/badge/JavaScript-ES6-yellow?style=for-the-badge)

> Find the contiguous subarray of length `k` with the maximum average.

## 🧩 Problem

Given an integer array `nums` consisting of `n` elements, and an integer
`k`, find a contiguous subarray whose length is exactly `k` and has the
maximum average value. Return this maximum average.

The answer is accepted if it is within `10^-5` of the actual answer.

**Example**

``` text
Input:  nums = [1, 12, -5, -6, 50, 3], k = 4
Output: 12.75

Explanation:
The subarray [12, -5, -6, 50] has sum 51.
Its average is 51 / 4 = 12.75.
```

## 💡 1. Brute-Force Approach

### Intuition

Generate every possible contiguous subarray of length `k`, calculate its
sum, and keep track of the largest average.

For every possible starting index:

1.  Calculate the sum of the next `k` elements.
2.  Divide the sum by `k` to obtain the average.
3.  Update the maximum average.

### JavaScript --- Brute Force

``` javascript
var findMaxAverage = function(nums, k) {
    let maxAvg = -Infinity;

    for (let i = 0; i <= nums.length - k; i++) {
        let sum = 0;

        for (let j = i; j < i + k; j++) {
            sum += nums[j];
        }

        maxAvg = Math.max(maxAvg, sum / k);
    }

    return maxAvg;
};
```

### Complexity

-   **Time:** `O(n * k)` --- there are `n - k + 1` windows, and each
    window requires `k` additions.
-   **Auxiliary Space:** `O(1)` --- only a few variables are used.

⚠️ **Why optimize?** Adjacent windows overlap. Recalculating their sums
repeats work for elements that are already part of the previous window.

## ⚡ 2. Optimization Clues

Ask these questions before coding:

-   Are all candidate subarrays required to have the same length?
    **Yes.**
-   Are the candidate subarrays contiguous? **Yes.**
-   Do consecutive windows overlap? **Yes.**
-   Can the next window's sum be calculated from the previous window's
    sum? **Yes.**

These clues point to a **Fixed-Size Sliding Window**.

### The key observation

When the window moves one position to the right:

-   Remove the element leaving the window.
-   Add the new element entering the window.

Therefore:

``` text
nextWindowSum = currentWindowSum - outgoingElement + incomingElement
```

This avoids recalculating the entire sum.

## 🪟 3. Optimal Approach --- Fixed-Size Sliding Window

### Algorithm

1.  Initialize `sum = 0` and `maxAvg = -Infinity`.
2.  Expand the window by adding `nums[j]` to `sum`.
3.  Once the window size reaches `k`, calculate its average.
4.  Update `maxAvg`.
5.  Remove the outgoing element `nums[i]` and increment `i`.
6.  Continue until all windows have been evaluated.

### JavaScript --- Optimal Solution

``` javascript
var findMaxAverage = function(nums, k) {
    let i = 0;
    let sum = 0;
    let maxAvg = -Infinity;

    for (let j = 0; j < nums.length; j++) {
        sum += nums[j];

        if (j - i + 1 === k) {
            maxAvg = Math.max(maxAvg, sum / k);
            sum -= nums[i];
            i++;
        }
    }

    return maxAvg;
};
```

### Python 3 --- Optional Equivalent

``` python
class Solution:
    def findMaxAverage(self, nums: List[int], k: int) -> float:
        i = 0
        window_sum = 0
        max_avg = float("-inf")

        for j in range(len(nums)):
            window_sum += nums[j]

            if j - i + 1 == k:
                max_avg = max(max_avg, window_sum / k)
                window_sum -= nums[i]
                i += 1

        return max_avg
```

## 🎬 4. Sliding Window Animation

The animation below shows the fixed-size window moving across the array.
The highlighted elements belong to the current window.

![Fixed-size sliding window
animation](643.gif)

### Dry Run

Input:

``` text
nums = [1, 12, -5, -6, 50, 3]
k = 4
```

  Window   Elements               Sum   Average   Maximum Average
  -------- -------------------- ----- --------- -----------------
  1        `[1, 12, -5, -6]`        2      0.50              0.50
  2        `[12, -5, -6, 50]`      51     12.75             12.75
  3        `[-5, -6, 50, 3]`       42     10.50             12.75

**Final Answer: `12.75`**

### Window Movement Explained

``` text
Initial window:
[1, 12, -5, -6] 50 3
 └──── k = 4 ────┘

Move right:
1 [12, -5, -6, 50] 3
   └──── k = 4 ────┘

Move right again:
1 12 [-5, -6, 50, 3]
      └──── k = 4 ────┘
```

Notice that each movement removes one element from the left and adds one
element on the right.

## 📊 5. Complexity Analysis

  Metric               Brute Force   Sliding Window
  -------------------- ------------- ----------------
  Time                 `O(n * k)`    `O(n)`
  Auxiliary Space      `O(1)`        `O(1)`
  Repeated summation   Yes           No
  Recommended          No            Yes

### Why is the optimal time complexity O(n)?

The right pointer `j` traverses the array exactly once. Each element is
added to the running sum once and removed at most once.

Thus, the total work grows linearly with the input size.

### Why is the auxiliary space O(1)?

Only three variables are maintained:

-   `i` --- left boundary.
-   `sum` --- current window sum.
-   `maxAvg` --- maximum average found so far.

No additional data structure is required.

## 🧠 6. Interview Tips & Tricks

1.  **Recognize fixed window size:** When a problem asks for a
    contiguous subarray of exactly `k` elements, consider fixed-size
    sliding window.
2.  **Maintain a running sum:** Avoid recalculating the sum of every
    window.
3.  **Use the window-size formula:** `j - i + 1` gives the current
    window length.
4.  **Update before removing:** Calculate the current window's average
    before subtracting its outgoing element.
5.  **Initialize with negative infinity:** `-Infinity` correctly handles
    arrays containing only negative values.
6.  **Do not sort:** Sorting destroys the original contiguous-subarray
    relationships.

### Common Mistakes

-   Using `0` as the initial maximum average, which fails when all
    possible averages are negative.
-   Forgetting to remove the outgoing element.
-   Updating the answer before the window reaches exactly `k` elements.
-   Using a variable window when the problem requires an exact fixed
    size.

## 🏁 7. Final Takeaway

The essential pattern is:

``` text
Add incoming element
        ↓
Check whether window size == k
        ↓
Calculate and update maximum average
        ↓
Remove outgoing element
        ↓
Move left boundary
```

```{=html}
<details>
```
```{=html}
<summary>
```
🔑 Pattern to remember
```{=html}
</summary>
```
**Fixed-Size Sliding Window**

Whenever a problem asks for a maximum, minimum, sum, or average over
contiguous subarrays of a fixed length `k`, check whether a
running-window technique can eliminate repeated work.

```{=html}
</details>
```

------------------------------------------------------------------------

**Final Complexity:** `O(n)` Time \| `O(1)` Auxiliary Space

⭐ Keep practising. Recognizing the pattern is the real interview skill!
