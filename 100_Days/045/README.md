# 🔎 LeetCode 74 --- Search a 2D Matrix

> **Difficulty:** Medium\
> **Topic:** Binary Search · Matrix\
> **Language:** Python 3

Find whether a target value exists in a 2D matrix. The key observation
is that the matrix is sorted in row-major order, so it can be treated as
one sorted 1D array without actually creating another array.

------------------------------------------------------------------------

## 🧩 Problem Summary

You are given an `m x n` matrix with the following properties:

1.  Each row is sorted in non-decreasing order.
2.  The first integer of each row is greater than the last integer of
    the previous row.

Given `matrix` and `target`, return `True` if the target exists;
otherwise, return `False`.

**Example**

``` text
matrix = [
    [1,  3,  5,  7],
    [10, 11, 16, 20],
    [23, 30, 34, 60]
]
target = 3

Output: True
```

------------------------------------------------------------------------

## 🐢 1. Brute-Force Approach

### Intuition

Visit every element in the matrix and compare it with the target. If a
match is found, return `True`. If the complete matrix is traversed
without finding the target, return `False`.

### Python 3 Solution

``` python
class Solution:
    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:
        for row in matrix:
            for value in row:
                if value == target:
                    return True

        return False
```

### Complexity Analysis

Let `m` be the number of rows and `n` be the number of columns.

-   **Time Complexity:** `O(m × n)` --- in the worst case, every element
    is checked.
-   **Space Complexity:** `O(1)` --- no additional data structure is
    used.

This approach is straightforward, but it does not exploit the sorted
structure of the matrix.

------------------------------------------------------------------------

## ⚡ 2. Optimal Approach --- Binary Search

### 💡 Core Insight

Because every row is sorted and each row starts with a value greater
than the previous row's last value, the entire matrix is sorted when
read row by row.

For example:

``` text
2D matrix:                 Virtual 1D array:

[ 1,  3,  5,  7]          [1, 3, 5, 7, 10, 11, 16, 20, 23, 30, 34, 60]
[10, 11, 16, 20]
[23, 30, 34, 60]
```

Therefore, binary search can be performed over the index range:

``` python
left = 0
right = m * n - 1
```

There is no need to physically flatten the matrix.

### 🔑 The Index Conversion Trick

A virtual 1D index `mid` can be converted into its corresponding 2D
position using:

``` python
row = mid // n
col = mid % n
```

Why does this work?

-   `mid // n` gives the row number.
-   `mid % n` gives the column number.

For a matrix with 4 columns:

    1D index   Row   Column
  ---------- ----- --------
           0     0        0
           1     0        1
           3     0        3
           4     1        0
           5     1        1
           8     2        0

This mapping allows binary search to operate directly on the original
matrix.

### Python 3 --- Optimal Solution

``` python
class Solution:
    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:
        m = len(matrix)
        n = len(matrix[0])

        left, right = 0, m * n - 1

        while left <= right:
            mid = (left + right) // 2

            row = mid // n
            col = mid % n

            mid_value = matrix[row][col]

            if mid_value == target:
                return True

            elif mid_value < target:
                left = mid + 1

            else:
                right = mid - 1

        return False
```

------------------------------------------------------------------------

## 🎬 3. Binary Search --- Animated Walkthrough

The following animation searches for `target = 3`.

![Binary Search Animation](74.gif)

### Step-by-Step Dry Run

Consider:

``` text
matrix = [
    [1,  3,  5,  7],
    [10, 11, 16, 20],
    [23, 30, 34, 60]
]

target = 3
```

    Step   Left   Right   Mid   Matrix value Decision
  ------ ------ ------- ----- -------------- --------------
       1      0      11     5             11 Search left
       2      0       4     2              5 Search left
       3      0       1     0              1 Search right
       4      1       1     1              3 Found!

**Result:** `True`

Notice that the search space is approximately halved at every iteration.
Only four comparisons are required in this example.

------------------------------------------------------------------------

## 🧠 4. Optimization Tips & Interview Tricks

**Tip 1 --- Do not flatten the matrix.**\
Creating a separate 1D array requires `O(m × n)` additional space.
Virtual indexing provides the same access with `O(1)` auxiliary space.

**Tip 2 --- Memorize the conversion.**

``` python
row = mid // n
col = mid % n
```

This is the central trick in this problem.

**Tip 3 --- Initialize the search boundaries correctly.**

``` python
left = 0
right = m * n - 1
```

The final valid virtual index is `m * n - 1`, not `m * n`.

**Tip 4 --- Use the correct loop condition.**

``` python
while left <= right:
```

The equality is important because the final remaining candidate must
still be checked.

**Tip 5 --- Update the boundaries past `mid`.**

``` python
left = mid + 1
right = mid - 1
```

The midpoint has already been checked, so it should not remain in the
next search interval.

**Tip 6 --- Know the sorting condition.**\
This solution relies on the fact that the first element of each row is
greater than the last element of the previous row. If only individual
rows are sorted, this virtual global ordering is not guaranteed.

------------------------------------------------------------------------

## ⏱️ 5. Complexity Comparison

  Approach                            Time Complexity   Auxiliary Space
  ------------------------- ------------------------- -----------------
  Brute Force                              `O(m × n)`            `O(1)`
  Flatten + Binary Search     `O(m × n + log(m × n))`        `O(m × n)`
  Virtual Binary Search               `O(log(m × n))`            `O(1)`

### Why Is the Optimal Approach Faster?

Binary search eliminates half of the remaining search space in each
iteration.

After `k` iterations, the remaining search space is approximately:

``` text
(m × n) / 2^k
```

The search finishes when this value becomes 1, giving:

``` text
2^k ≈ m × n

k ≈ log₂(m × n)
```

Therefore:

-   **Time:** `O(log(m × n))`
-   **Auxiliary Space:** `O(1)`

------------------------------------------------------------------------

## ⚠️ 6. Edge Cases to Remember

  Case                                  Expected Result
  ------------------------------------- ---------------------------
  Target is the first element           `True`
  Target is the last element            `True`
  Target is smaller than all elements   `False`
  Target is greater than all elements   `False`
  Matrix contains one element           Depends on target
  Matrix contains one row               Binary search still works
  Matrix contains one column            Binary search still works

LeetCode 74 guarantees a non-empty matrix, so accessing `matrix[0]` is
valid under the problem constraints.

------------------------------------------------------------------------

## 🏆 7. Final Takeaway

The most important lesson from this problem is:

> **A 2D matrix with globally sorted row-major order can be searched as
> a virtual 1D sorted array.**

Remember these three lines:

``` python
mid = (left + right) // 2
row = mid // n
col = mid % n
```

They are the heart of the optimal solution.

**Optimal Complexity:** `O(log(m × n))` time and `O(1)` auxiliary space.

Happy Coding! 🚀 Keep solving, keep optimizing, and keep growing! 💻
