# 🔎 LeetCode 153 --- Find Minimum in Rotated Sorted Array

![Difficulty](https://img.shields.io/badge/Difficulty-Medium-orange)
![Topic](https://img.shields.io/badge/Topic-Binary%20Search-blue)
![Language](https://img.shields.io/badge/Language-Python%203-yellow)

> Find the smallest element in a rotated, ascending array. The target is
> an **O(log n)** solution. 🚀

## 🧩 Problem intuition

A sorted array may be rotated at an unknown pivot. For example:

``` text
Original: [0, 1, 2, 4, 5, 6, 7]
Rotated:  [4, 5, 6, 7, 0, 1, 2]
Minimum:  0
```

The rotation creates two individually sorted sections. Binary search can
determine which section contains the minimum by comparing the middle
value with the rightmost value.

## 1️⃣ Brute-force approach

Scan the array and keep track of the smallest value.

``` python
class Solution:
    def findMin(self, nums: List[int]) -> int:
        minimum = nums[0]

        for value in nums:
            minimum = min(minimum, value)

        return minimum
```

**How it works:** Every element is inspected once, and the smallest
value seen so far is retained.

-   **Time complexity:** `O(n)` --- one pass through the array.
-   **Space complexity:** `O(1)` --- only one variable is used.

This is straightforward, but it does not exploit the sorted structure.
We can do better! 💡

## 2️⃣ Optimal approach --- Binary Search

### 🔍 Key observation

Compare `nums[mid]` with `nums[right]`:

-   If `nums[mid] > nums[right]`, the minimum must be strictly to the
    right of `mid`. Set `left = mid + 1`.
-   Otherwise, the minimum is at `mid` or to its left. Set
    `right = mid`.

The second branch uses `right = mid`, not `mid - 1`, because `mid`
itself may be the minimum.

### 🧠 Step-by-step example

For `nums = [4, 5, 6, 7, 0, 1, 2]`:

  Step     left   mid   right Comparison      Update
  ------ ------ ----- ------- --------------- ----------------------
  1           0     3       6 `7 > 2`         `left = 4`
  2           4     5       6 `1 < 2`         `right = 5`
  3           4     4       5 `0 < 1`         `right = 4`
  4           4     4       4 Pointers meet   Return `nums[4] = 0`

### 🎞️ Animated walkthrough

![Binary search animation](153.gif)

### 🐍 Optimal Python 3 solution

``` python
class Solution:
    def findMin(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1

        while left < right:
            mid = left + (right - left) // 2

            if nums[mid] > nums[right]:
                left = mid + 1
            else:
                right = mid

        return nums[left]
```

### ⚙️ Complexity analysis

-   **Time complexity: `O(log n)`** --- each iteration discards
    approximately half of the remaining search interval.
-   **Space complexity: `O(1)`** --- the algorithm uses only a fixed
    number of pointers and a midpoint variable.

## 3️⃣ 💎 Tips, tricks, and interview hints

1.  **Use the right boundary as the reference.** Comparing `nums[mid]`
    with `nums[right]` identifies which sorted region contains the
    minimum.
2.  **Do not discard `mid` in the `else` branch.** When
    `nums[mid] <= nums[right]`, `mid` may itself be the minimum.
3.  **Use `while left < right`.** When both pointers meet, the minimum
    has been located.
4.  **Avoid unnecessary sorting.** Sorting takes `O(n log n)` time and
    ignores the useful rotated-array structure.
5.  **Calculate the midpoint safely.** `left + (right - left) // 2` is a
    standard binary-search expression.

## 4️⃣ 🧪 Edge cases

  Input                       Output Reason
  ------------------------- -------- ---------------------------------------------
  `[1]`                          `1` Single element
  `[2, 1]`                       `1` Minimum at the end of the original ordering
  `[3, 4, 5, 1, 2]`              `1` Rotation in the middle
  `[4, 5, 6, 7, 0, 1, 2]`        `0` Minimum in the right sorted section
  `[1, 2, 3, 4, 5]`              `1` No rotation

## 5️⃣ 🏆 Approach comparison

  Approach                    Time   Auxiliary space
  --------------- ---------------- -----------------
  Brute force               `O(n)`            `O(1)`
  Binary search     **`O(log n)`**        **`O(1)`**

## 🎯 Final takeaway

The central insight is that the minimum can be located by comparing the
middle element with the rightmost element. Preserve `mid` when the
minimum may lie at that position, and discard it only when the
comparison proves the minimum is to its right.

**Remember:** `nums[mid] > nums[right]` → move right; otherwise → keep
the left half, including `mid`. 🚀

------------------------------------------------------------------------

*Problem 153 · Find Minimum in Rotated Sorted Array · Python 3*
