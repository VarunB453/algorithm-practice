# 🚦 LeetCode 278 — First Bad Version

Find the **first bad version** in a sequence of versions using the version-checking API.

> **Language:** Python 3  
> **Topic:** Binary Search  
> **Difficulty:** Easy

---

## 🧩 Problem Intuition

Versions are released in order: `1, 2, 3, ..., n`. At some point, a version becomes bad. Every version after it is also bad.

The API `isBadVersion(version)` tells whether a particular version is bad:

- `False` → the version is good.
- `True` → the version is bad.

The task is to return the **smallest version number** for which the API returns `True`.

---

## 🐢 Brute-Force Approach

Check every version from `1` to `n`. Return immediately when the first bad version is found.

```python
class Solution:
    def firstBadVersion(self, n):
        for version in range(1, n + 1):
            if isBadVersion(version):
                return version

        return -1
```

### Complexity

- **Time:** `O(n)` — in the worst case, every version is checked.
- **Space:** `O(1)` — only a constant amount of extra memory is used.

This works, but it may make too many API calls when `n` is large.

---

## 💡 Hints Before the Optimal Solution

1. The versions are ordered, and once a version is bad, all later versions are bad.
2. This creates a monotonic pattern: `GOOD GOOD ... GOOD BAD BAD ... BAD`.
3. If the middle version is bad, the first bad version cannot be to its right.
4. If the middle version is good, the first bad version must be to its right.
5. Therefore, discard half of the remaining search range after each API call.

That is the key idea behind **Binary Search**. 🎯

---

## ⚡ Optimal Approach — Binary Search

Maintain a search interval `[start, end]`.

- Calculate `mid` without using `(start + end) // 2` to avoid potential integer overflow in languages with fixed-width integers.
- If `isBadVersion(mid)` is `True`, save `mid` as a candidate and search the left half.
- Otherwise, search the right half.
- When the interval becomes empty, `ans` contains the first bad version.

### Python 3 Solution

```python
class Solution:
    def firstBadVersion(self, n):
        start, end = 1, n
        ans = -1

        while start <= end:
            mid = start + (end - start) // 2

            if isBadVersion(mid):
                ans = mid
                end = mid - 1
            else:
                start = mid + 1

        return ans
```

### Complexity Analysis

| Complexity | Cost | Explanation |
|---|---:|---|
| Time | `O(log n)` | The search interval is approximately halved in every iteration. |
| Space | `O(1)` | The algorithm uses only a fixed number of variables. |

The algorithm performs at most `O(log n)` calls to `isBadVersion`.

---

## 🎞️ Binary Search Animation

The animation uses `n = 16` and assumes version `11` is the first bad version. The highlighted search interval shrinks after each API call.

![Binary search animation](278.gif)

**How to read it:** Green versions are good, red versions are bad, and the outlined version is the current midpoint. A bad midpoint moves the right boundary left; a good midpoint moves the left boundary right.

---

## 🧠 Key Takeaways

- Recognize monotonic conditions: all versions after the first bad version are bad.
- Use binary search when a decision lets you eliminate half of the search space.
- When the midpoint is bad, keep it as a candidate and continue left.
- When the midpoint is good, discard it and continue right.
- The answer is the **leftmost bad version**, not merely any bad version.

**Pattern to remember:** `GOOD → GOOD → ... → BAD → BAD → ...`

Happy coding! 🚀
