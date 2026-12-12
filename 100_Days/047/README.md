# 🔍 LeetCode 33 --- Search in Rotated Sorted Array

> Find the target in a rotated, ascending array in **O(log n)** time.
> The key is to identify which half is sorted at every step.

## 🧩 Problem

An integer array `nums` is sorted in ascending order and then rotated at
an unknown pivot. Given `nums` and `target`, return the target's index,
or `-1` if it is not present.

**Example**

``` text
Input:  nums = [4,5,6,7,0,1,2], target = 0
Output: 4
```

## 🐢 Brute-force approach

Scan every element and compare it with `target`. Return the current
index when a match is found; otherwise return `-1` after the scan.

### JavaScript

``` javascript
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var searchBruteForce = function(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === target) return i;
    }
    return -1;
};
```

**Complexity:** Time **O(n)**; auxiliary space **O(1)**.

This is simple and reliable, but it does not use the ordering
information in the rotated array.

## 🚀 Optimal approach --- Modified binary search

A rotated sorted array still has an important property: **at least one
half of the current search interval is sorted**.

At each iteration:

1.  Calculate `mid`. If `nums[mid] === target`, return `mid`.
2.  If `nums[low] <= nums[mid]`, the left half is sorted.
    -   If `nums[low] <= target < nums[mid]`, keep the left half:
        `high = mid - 1`.
    -   Otherwise, discard it: `low = mid + 1`.
3.  Otherwise, the right half is sorted.
    -   If `nums[mid] < target <= nums[high]`, keep the right half:
        `low = mid + 1`.
    -   Otherwise, discard it: `high = mid - 1`.
4.  If the interval becomes empty, return `-1`.

### JavaScript --- optimal solution

``` javascript
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) {
    let low = 0;
    let high = nums.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (nums[mid] === target) {
            return mid;
        }

        // The left half is sorted.
        if (nums[low] <= nums[mid]) {
            if (nums[low] <= target && target < nums[mid]) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        // The right half is sorted.
        else {
            if (nums[mid] < target && target <= nums[high]) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
    }

    return -1;
};
```

### Python 3 --- optimal solution (optional)

``` python
class Solution:
    def search(self, nums: List[int], target: int) -> int:
        low, high = 0, len(nums) - 1

        while low <= high:
            mid = (low + high) // 2

            if nums[mid] == target:
                return mid

            if nums[low] <= nums[mid]:
                if nums[low] <= target < nums[mid]:
                    high = mid - 1
                else:
                    low = mid + 1
            else:
                if nums[mid] < target <= nums[high]:
                    low = mid + 1
                else:
                    high = mid - 1

        return -1
```

## 🎞️ Visual animation

The animation traces the search for `target = 0` in `[4,5,6,7,0,1,2]`.
Blue cells are in the active search interval; the green cell marks the
current midpoint (and, in the final frame, the match).

![Animated modified binary search
walkthrough](33.gif)

## 💡 Tips, tricks, and interview hints

-   **Ask which half is sorted.** Do not try to locate the rotation
    pivot first.
-   **Use inclusive boundaries.** `low <= high` ensures a one-element
    interval is checked.
-   **Use inclusive/exclusive comparisons carefully.** The left range is
    `nums[low] <= target < nums[mid]`; the right range is
    `nums[mid] < target <= nums[high]`.
-   **Check the midpoint first.** This avoids accidentally discarding
    the target when it is exactly at `mid`.
-   **Duplicates matter.** This implementation is for the
    distinct-element version of LeetCode 33. With duplicates,
    sorted-half identification can become ambiguous and may require an
    additional boundary-shrinking case.

## ⏱️ Complexity analysis

  Approach                   Time complexity   Auxiliary space
  ------------------------ ----------------- -----------------
  Brute force                           O(n)              O(1)
  Modified binary search        **O(log n)**          **O(1)**

The optimal solution halves the remaining search interval on each
iteration. It uses only a fixed number of variables, so its auxiliary
space is constant.

## ✅ Key takeaway

**A rotated sorted array is not fully sorted, but one side of every
binary-search interval is sorted.** Identify that side, check whether
the target belongs to it, and discard the other half.

Happy coding! 🎯
