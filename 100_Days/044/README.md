# 367. Valid Perfect Square 🔍✨

> **LeetCode · Python 3**\
> Determine whether a positive integer is a perfect square **without
> using built-in square-root functions**.

------------------------------------------------------------------------

## 🧩 Problem intuition

A perfect square is an integer that can be written as `k × k` for some
integer `k`.

Examples:

-   `16 = 4 × 4` → `True` ✅
-   `14` is not the product of an integer by itself → `False` ❌
-   `1 = 1 × 1` → `True` ✅

The key observation: as `k` increases, `k * k` also increases. This
monotonic property makes **binary search** a natural choice.

## 1️⃣ Brute-force solution

Try every integer starting from `1`. For each candidate `i`, compare
`i * i` with `num`.

-   If `i * i == num`, the number is a perfect square.
-   If `i * i > num`, no larger candidate can work, so stop.
-   Otherwise, test the next integer.

``` python
class Solution:
    def isPerfectSquare(self, num: int) -> bool:
        i = 1

        while i * i < num:
            i += 1

        return i * i == num
```

**Complexity**

-   **Time:** `O(√n)` --- at most approximately `√num` candidates are
    checked.
-   **Space:** `O(1)` --- only one candidate variable is used.

## 2️⃣ Optimal approach: Binary search 🚀

Because the square function is increasing for non-negative integers, the
answer can be found by repeatedly halving the candidate range.

### Hints & useful tricks 💡

1.  Search only among non-negative integers.
2.  Calculate the midpoint as `left + (right - left) // 2`.
3.  Compare `mid * mid` with `num`:
    -   Equal: the exact square root has been found.
    -   Smaller: the candidate is too small; move `left` to `mid + 1`.
    -   Larger: the candidate is too large; move `right` to `mid - 1`.
4.  When `left > right`, no integer square root exists.
5.  In Python, integer multiplication avoids floating-point precision
    problems. Do not use `mid ** 0.5` for this problem.

### Step-by-step example: `num = 16`

    Step   `left`   `right`   `mid`   `mid × mid` Decision
  ------ -------- --------- ------- ------------- -------------------------
       1        0        16       8            64 Too large → `right = 7`
       2        0         7       3             9 Too small → `left = 4`
       3        4         7       5            25 Too large → `right = 4`
       4        4         4       4            16 Exact match → `True` 🎉

### Binary-search animation 🎞️

The accompanying `binary_search_animation.gif` illustrates how the
search interval shrinks for `num = 16`. The highlighted candidate is the
current midpoint; the interval updates after each comparison.

![Binary search animation for num = 16](binary_search_animation.gif)

### Optimal Python 3 solution

``` python
class Solution:
    def isPerfectSquare(self, num: int) -> bool:
        left = 0
        right = num

        while left <= right:
            mid = left + (right - left) // 2
            square = mid * mid

            if square == num:
                return True
            elif square < num:
                left = mid + 1
            else:
                right = mid - 1

        return False
```

This is the same binary-search strategy as the submitted solution. The
local variable `square` simply makes the comparison easier to read.

**Complexity**

-   **Time:** `O(log n)` --- each iteration cuts the remaining search
    interval roughly in half.
-   **Space:** `O(1)` --- the algorithm uses a fixed number of
    variables.

## 🏁 Brute force vs. binary search

  Approach                Time   Auxiliary space
  --------------- ------------ -----------------
  Brute force          `O(√n)`            `O(1)`
  Binary search     `O(log n)`            `O(1)`

## 🌟 Final takeaway

Look for **monotonic relationships** when choosing binary search. Here,
`mid * mid` increases as `mid` increases, so each comparison tells us
which half of the search range can be discarded.

**Pattern to remember:** integer answer + monotonic condition → consider
binary search. 🔍
