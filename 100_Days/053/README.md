# LeetCode 567 — Permutation in String

[![LeetCode](https://img.shields.io/badge/LeetCode-567-orange?logo=leetcode)](https://leetcode.com/problems/permutation-in-string/)
[![Language](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Language](https://img.shields.io/badge/Python-3-blue?logo=python)](https://www.python.org/)

> **Topic:** Strings · Hash Maps · Sliding Window  
> **Difficulty:** Medium

---

## 🎯 Problem Statement

Given two strings `s1` and `s2`, return `true` if `s2` contains a permutation of `s1`; otherwise, return `false`.

A permutation is a rearrangement of all characters. Therefore, a substring of `s2` is a valid match when:

- Its length is exactly `s1.length`.
- It contains exactly the same character frequencies as `s1`.

The substring must be contiguous.

### Examples

| `s1` | `s2` | Output | Explanation |
|---|---|---:|---|
| `"ab"` | `"eidbaooo"` | `true` | `"ba"` is a permutation of `"ab"`. |
| `"ab"` | `"eidboaoo"` | `false` | No length-2 substring contains both `a` and `b`. |
| `"a"` | `"ab"` | `true` | The substring `"a"` is a permutation of itself. |

### Constraints (core implications)

- The strings may have different lengths.
- A valid candidate must have exactly the same length as `s1`.
- If `s1` is longer than `s2`, a match is impossible.

---

## 1. 🐢 Brute-Force Approach

### Intuition

Generate every substring of `s2` whose length equals `s1.length`. For each candidate:

1. Count the characters in `s1`.
2. Count the characters in the candidate substring.
3. Compare the two frequency maps.
4. Return `true` when the maps match; otherwise, continue.

A frequency map is necessary because permutations can have different character orders but identical character counts.

### JavaScript — Brute Force

```javascript
var checkInclusion = function(s1, s2) {
    const m = s1.length;
    const n = s2.length;

    if (m > n) return false;

    const target = {};

    for (const ch of s1) {
        target[ch] = (target[ch] || 0) + 1;
    }

    for (let start = 0; start <= n - m; start++) {
        const current = {};

        for (let j = start; j < start + m; j++) {
            const ch = s2[j];
            current[ch] = (current[ch] || 0) + 1;
        }

        if (isEqual(target, current)) {
            return true;
        }
    }

    return false;
};

function isEqual(a, b) {
    const keys = Object.keys(a);

    if (keys.length !== Object.keys(b).length) {
        return false;
    }

    for (const key of keys) {
        if (a[key] !== b[key]) {
            return false;
        }
    }

    return true;
}
```

### Complexity Analysis

Let:

- `n` = length of `s2`
- `m` = length of `s1`
- `k` = number of distinct characters in a candidate window

| Complexity | Cost | Reason |
|---|---|---|
| Time | `O((n - m + 1) × m)` | Rebuild a frequency map for every candidate window; comparison costs at most `O(m)`. |
| Space | `O(k)` | Store the target and current frequency maps. |

**Main limitation:** Most characters are counted again when consecutive candidate substrings overlap. This repeated work can be eliminated.

---

## 2. 💡 Optimization Hints

The key observation is that consecutive substrings overlap almost completely.

Instead of rebuilding the frequency map:

1. Maintain a window of exactly `s1.length` characters.
2. When moving the window one position right, add the newly entering character.
3. Remove the character leaving from the left.
4. Check whether the current window has the required frequencies.

This technique is called **Fixed-Size Sliding Window**.

### Why does this work?

Suppose:

```text
s1 = "ab"
s2 = "eidbaooo"
```

The candidate windows are:

```text
ei → id → db → ba → ao → oo → ...
```

Only two frequency updates are required for each slide:

- Increment the incoming character.
- Decrement the outgoing character.

There is no need to recount the entire window.

### 🧠 Important Interview Tips

- If the target substring must have a fixed length, consider a fixed-size sliding window.
- If order does not matter but character frequency does, use frequency counting.
- Handle `s1.length > s2.length` immediately.
- Remove zero-frequency entries when comparing JavaScript objects.
- For lowercase English letters, a 26-element array is sufficient.
- Avoid repeatedly comparing complete maps when a mismatch counter can maintain the answer incrementally.

---

## 3. 🔍 Analysis of the Submitted Solution

The submitted implementation already uses the correct sliding-window strategy:

- It creates frequency maps for the initial window.
- It adds the incoming character.
- It removes the outgoing character.
- It compares the updated window against the target.

This is a valid improvement over brute force.

### Complexity of the Submitted Implementation

Let `k` represent the number of distinct keys examined during a frequency-map comparison.

| Complexity | Cost |
|---|---|
| Time | `O(n × k)` in the general case |
| Space | `O(k)` for the two frequency maps |

For a fixed lowercase English alphabet, `k ≤ 26`, so the comparison cost is constant and the overall time complexity is `O(n)`.

**Further optimization:** Replace repeated object comparisons with a mismatch counter and two fixed-size frequency arrays. This gives linear time with constant auxiliary space.

---

## 4. 🚀 Optimal Approach — Sliding Window + Frequency Difference

### Core Idea

Use two arrays of size 26:

- `target`: frequency of each letter in `s1`.
- `window`: frequency of each letter in the current window of `s2`.

Maintain a variable called `matches`, representing the number of character positions whose frequencies are equal.

Since there are 26 lowercase English letters:

```text
matches === 26
```

means every character frequency matches.

### Algorithm

1. Return `false` if `s1` is longer than `s2`.
2. Build the frequency arrays for `s1` and the first window of `s2`.
3. Count how many of the 26 positions have equal frequencies.
4. If all 26 match, return `true`.
5. Slide the window:
   - Add the incoming character.
   - Update its contribution to `matches`.
   - Remove the outgoing character.
   - Update its contribution to `matches`.
6. Return `true` whenever `matches === 26`.
7. If no window matches, return `false`.

### JavaScript — Optimal Solution

```javascript
var checkInclusion = function(s1, s2) {
    const m = s1.length;
    const n = s2.length;

    if (m > n) return false;

    const target = new Array(26).fill(0);
    const window = new Array(26).fill(0);

    const getIndex = (ch) => ch.charCodeAt(0) - 97;

    // Build the initial frequency arrays.
    for (let i = 0; i < m; i++) {
        target[getIndex(s1[i])]++;
        window[getIndex(s2[i])]++;
    }

    // Count matching frequency positions.
    let matches = 0;

    for (let i = 0; i < 26; i++) {
        if (target[i] === window[i]) {
            matches++;
        }
    }

    if (matches === 26) return true;

    // Slide the fixed-size window.
    for (let right = m; right < n; right++) {
        const incoming = getIndex(s2[right]);
        const outgoing = getIndex(s2[right - m]);

        // Add the incoming character.
        if (window[incoming] === target[incoming]) {
            matches--;
        }

        window[incoming]++;

        if (window[incoming] === target[incoming]) {
            matches++;
        }

        // Remove the outgoing character.
        if (window[outgoing] === target[outgoing]) {
            matches--;
        }

        window[outgoing]--;

        if (window[outgoing] === target[outgoing]) {
            matches++;
        }

        if (matches === 26) {
            return true;
        }
    }

    return false;
};
```

### Why update `matches` before and after each change?

Consider a character whose target frequency is `2`.

If its current window frequency is also `2`, that position contributes one match.

When its frequency changes from `2` to `3`:

1. Remove its previous contribution: `matches--`.
2. Change the frequency.
3. Check the new frequency.
4. Since `3 !== 2`, it does not contribute a match.

The same procedure applies when removing a character.

This ensures that `matches` always represents the number of equal frequency positions.

---

## 5. 🐍 Python 3 — Optimal Solution

```python
class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        m, n = len(s1), len(s2)

        if m > n:
            return False

        target = [0] * 26
        window = [0] * 26

        for i in range(m):
            target[ord(s1[i]) - ord('a')] += 1
            window[ord(s2[i]) - ord('a')] += 1

        matches = sum(
            target[i] == window[i]
            for i in range(26)
        )

        if matches == 26:
            return True

        for right in range(m, n):
            incoming = ord(s2[right]) - ord('a')
            outgoing = ord(s2[right - m]) - ord('a')

            # Add incoming character.
            if window[incoming] == target[incoming]:
                matches -= 1

            window[incoming] += 1

            if window[incoming] == target[incoming]:
                matches += 1

            # Remove outgoing character.
            if window[outgoing] == target[outgoing]:
                matches -= 1

            window[outgoing] -= 1

            if window[outgoing] == target[outgoing]:
                matches += 1

            if matches == 26:
                return True

        return False
```

---

## 6. 🎬 Sliding Window Animation

The following walkthrough uses:

```text
s1 = "ab"
s2 = "eidbaooo"
```

Each frame represents one movement of the fixed-size window.

![Sliding Window Animation](567.gif)

### Step-by-Step Window Trace

| Step | Current Window | Match? |
|---:|---|---|
| 1 | `ei` | ❌ |
| 2 | `id` | ❌ |
| 3 | `db` | ❌ |
| 4 | `ba` | ✅ |

At the fourth window, the character frequencies match:

```text
s1 = "ab"  →  a: 1, b: 1
ba         →  a: 1, b: 1
```

Therefore, the answer is `true`.

---

## 7. ⏱️ Final Complexity Comparison

Let `n = s2.length`, `m = s1.length`.

| Approach | Time Complexity | Auxiliary Space |
|---|---|---|
| Brute Force | `O((n - m + 1) × m)` | `O(k)` |
| Submitted Sliding Window | `O(n × k)` | `O(k)` |
| Optimized Sliding Window | `O(n + 26)` = `O(n)` | `O(26)` = `O(1)` |

Here, `k` is the number of distinct characters represented in the frequency maps.

### Why is the optimal space complexity O(1)?

The optimized implementation always maintains two arrays of exactly 26 elements, regardless of input length.

Therefore, the auxiliary space remains constant.

---

## 8. 🏆 Key Takeaways

- **Brute force:** Rebuilds frequency maps for every candidate substring.
- **Sliding window:** Reuses the previous window's frequency information.
- **Frequency arrays:** Replace hash maps when the character set is fixed.
- **Mismatch counter:** Avoids comparing all 26 positions after every movement.
- **Fixed-size window:** Ensures every candidate has exactly the length of `s1`.

### Interview Pattern to Remember

Whenever a problem asks whether a string contains an anagram or permutation of another string, consider:

```text
Frequency Counting
       +
Fixed-Size Sliding Window
       +
Incremental Frequency Updates
```

<details>
<summary>Complexity in one sentence</summary>

The optimal algorithm processes each character of `s2` at most once after initialization and uses two fixed-size frequency arrays, resulting in **O(n) time and O(1) auxiliary space**.

</details>

---

**Final Verdict:** The submitted solution has the correct sliding-window foundation. The mismatch-counter implementation is the optimized version to remember for interviews. 🚀

**LeetCode:** [567. Permutation in String](https://leetcode.com/problems/permutation-in-string/)
