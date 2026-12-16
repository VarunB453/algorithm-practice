# 3. Longest Substring Without Repeating Characters

> **LeetCode #3** · **Difficulty: Medium** · **Topics: String, Hash
> Table, Sliding Window**\
> Find the length of the longest substring that contains no repeated
> characters.

------------------------------------------------------------------------

## 🌟 Problem intuition

A **substring** is a contiguous part of a string. The goal is to find
the maximum length of a contiguous window in which every character
appears only once.

**Example**

``` text
Input:  s = "abcabcbb"
Output: 3
Explanation: "abc" is the longest substring without repeating characters.
```

Other useful examples:

  Input          Output One longest valid substring
  ------------ -------- -----------------------------
  `"bbbbb"`         `1` `"b"`
  `"pwwkew"`        `3` `"wke"`
  `""`              `0` `""`

------------------------------------------------------------------------

## 1. 🐢 Brute-force approach --- check every starting position

The submitted solution uses this approach:

1.  Choose a starting index `i`.
2.  Create a fresh `Set` to track characters in the current substring.
3.  Move `j` forward while each character is new.
4.  Stop when a repeated character is found.
5.  Update the maximum length after each valid addition.

### JavaScript

``` javascript
/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let n = s.length;
    let res = 0;

    for (let i = 0; i < n; i++) {
        let charSet = new Set();

        for (let j = i; j < n; j++) {
            if (charSet.has(s[j])) {
                break;
            }

            charSet.add(s[j]);
            res = Math.max(res, j - i + 1);
        }
    }

    return res;
};
```

### Python 3

``` python
class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        res = 0

        for i in range(len(s)):
            char_set = set()

            for j in range(i, len(s)):
                if s[j] in char_set:
                    break

                char_set.add(s[j])
                res = max(res, j - i + 1)

        return res
```

### Complexity

-   **Time:** `O(n²)` in the worst case. There can be `n` starting
    positions, and each scan can traverse much of the remaining string.
-   **Auxiliary space:** `O(min(n, k))`, where `k` is the size of the
    character set, for the temporary set.

This is a correct solution, but repeatedly scanning overlapping
substrings does unnecessary work.

------------------------------------------------------------------------

## 2. 💡 Hints that lead to the optimal solution

Think about these questions before reading the implementation:

1.  When a repeated character appears, does the entire search need to
    restart?
2.  Can the current substring be represented by two pointers, `left` and
    `right`?
3.  Instead of storing only whether a character exists, what if its
    **most recent index** were stored?
4.  When a duplicate is found, how far must `left` move to make the
    window valid again?

**Key observation:** The next valid window starts after the previous
occurrence of the repeated character---but `left` must never move
backwards.

------------------------------------------------------------------------

## 3. 🚀 Optimal approach --- sliding window + last-seen index

Maintain a window `[left, right]` that always contains unique
characters.

-   `right` expands the window one character at a time.
-   A `Map` stores the most recent index at which each character
    appeared.
-   If the current character was previously seen **inside the current
    window**, move `left` to one position after that previous
    occurrence.
-   Update the character's last-seen index and calculate the window
    length.

The crucial condition is:

``` javascript
if (lastSeen.has(char) && lastSeen.get(char) >= left) {
    left = lastSeen.get(char) + 1;
}
```

The `>= left` check prevents a stale occurrence---one that is already
outside the current window---from moving `left` backwards.

### JavaScript --- optimal solution

``` javascript
/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    const lastSeen = new Map();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {
        const char = s[right];

        if (lastSeen.has(char) && lastSeen.get(char) >= left) {
            left = lastSeen.get(char) + 1;
        }

        lastSeen.set(char, right);
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
};
```

### Python 3 --- optimal solution

``` python
class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last_seen = {}
        left = 0
        max_length = 0

        for right, char in enumerate(s):
            if char in last_seen and last_seen[char] >= left:
                left = last_seen[char] + 1

            last_seen[char] = right
            max_length = max(max_length, right - left + 1)

        return max_length
```

### Complexity

Let `n` be the length of the string.

-   **Time:** `O(n)` average time. The right pointer visits each
    character once; hash-map operations take `O(1)` average time.
-   **Auxiliary space:** `O(min(n, k))`, where `k` is the number of
    possible distinct characters. At most one last-seen entry is stored
    per distinct character.

------------------------------------------------------------------------

## 4. 🎬 Sliding-window walkthrough

Consider `s = "abba"`.

The window is always the substring from `left` through `right`,
inclusive.

### Step-by-step frames

**Frame 1 --- read `a`**

``` text
a b b a
↑
L,R

Window: "a"     Length: 1     Maximum: 1
```

**Frame 2 --- expand to `b`**

``` text
a b b a
↑ ↑
L R

Window: "ab"    Length: 2     Maximum: 2
```

**Frame 3 --- another `b` is found**

The previous `b` is at index `1`, inside the current window. Move `left`
to index `2`.

``` text
a b b a
  ↑ ↑
  L R

Window: "b"     Length: 1     Maximum: 2
```

**Frame 4 --- read the final `a`**

The earlier `a` is at index `0`, which is already outside the current
window. Therefore, `left` does not move.

``` text
a b b a
  ↑   ↑
  L   R

Window: "ba"    Length: 2     Maximum: 2
```

```{=html}
<details>
```
```{=html}
<summary>
```
📊 Full trace
```{=html}
</summary>
```
  -------------------------------------------------------------------------
      `right`   Character    `left` after Current        Window     Maximum
                               processing window         length 
  ----------- -------------- ------------ --------- ----------- -----------
            0      `a`                  0 `"a"`               1           1

            1      `b`                  0 `"ab"`              2           2

            2      `b`                  2 `"b"`               1           2

            3      `a`                  2 `"ba"`              2           2
  -------------------------------------------------------------------------

Final answer: **`2`**.

```{=html}
</details>
```

------------------------------------------------------------------------

## 5. 🧠 Interview tips & common pitfalls

-   **Use a sliding window:** This problem asks for a longest contiguous
    substring with a validity condition. That is a strong signal to
    consider a sliding window.
-   **Store indices, not just presence:** A set can tell whether a
    duplicate exists, but a map tells exactly where the previous
    occurrence was.
-   **Never move `left` backwards:** Always check
    `lastSeen[char] >= left` before moving it.
-   **Update the map after handling the duplicate:** Store the current
    index so future characters use the latest occurrence.
-   **Use inclusive window length:** The length is `right - left + 1`.
-   **Empty input:** The initial maximum of `0` correctly handles an
    empty string.

### Why is the optimal solution linear?

Both pointers move only from left to right. The `right` pointer visits
each character once, and `left` never retreats. No character is
repeatedly scanned from the beginning of the string.

------------------------------------------------------------------------

## 6. ⚖️ Brute force vs. optimal

  -------------------------------------------------------------------------
  Approach        Main technique                  Time      Auxiliary space
  --------------- --------------- -------------------- --------------------
  Brute force     Try each start;              `O(n²)`       `O(min(n, k))`
                  grow a `Set`                         

  Optimal         Sliding               `O(n)` average       `O(min(n, k))`
                  window +                             
                  last-seen map                        
  -------------------------------------------------------------------------

## 🏁 Final takeaway

The key transformation is from **restarting a scan for every starting
index** to **maintaining one valid window and jumping the left boundary
past duplicates**.

Remember this pattern:

``` text
Duplicate inside window?
    Yes → left = previousIndex + 1
    No  → keep left where it is

Update last-seen index
Update maximum window length
```

**One pass. No backward movement. Linear time.** 🚀
