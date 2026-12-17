# 🔤 LeetCode 424 --- Longest Repeating Character Replacement

> **Pattern:** Sliding Window + Frequency Counting\
> **Difficulty:** Medium\
> **Language:** JavaScript (primary) · Python 3 (optional)

------------------------------------------------------------------------

## 🎯 Problem intuition

Given a string `s` containing uppercase English letters and an integer
`k`, find the length of the longest substring that can be made of one
repeated character by replacing at most `k` characters.

For any window:

\[ `\text{replacements needed}`{=tex} = `\text{window length}`{=tex} -
`\text{frequency of its most common character}`{=tex} \]

The window is valid when:

\[ (`\text{right}`{=tex} - `\text{left}`{=tex} + 1) -
`\text{maxFreq}`{=tex} `\le `{=tex}k \]

Example:

``` text
s = "AABABBA", k = 1
Answer = 4
```

One valid length-4 window is `"AABA"`: replace `B` with `A` to obtain
`"AAAA"`.

------------------------------------------------------------------------

## 1️⃣ Brute-force approach

### 💡 Idea

Enumerate every possible substring. For each substring:

1.  Count the frequency of each character.
2.  Find the most frequent character.
3.  Calculate how many replacements are required.
4.  If the required replacements are at most `k`, update the answer.

### JavaScript --- brute force

``` javascript
var characterReplacement = function(s, k) {
    let answer = 0;

    for (let left = 0; left < s.length; left++) {
        const freq = new Array(26).fill(0);
        let maxFreq = 0;

        for (let right = left; right < s.length; right++) {
            const index = s.charCodeAt(right) - 65;
            freq[index]++;
            maxFreq = Math.max(maxFreq, freq[index]);

            const windowLength = right - left + 1;
            const replacements = windowLength - maxFreq;

            if (replacements <= k) {
                answer = Math.max(answer, windowLength);
            }
        }
    }

    return answer;
};
```

### Complexity

-   **Time:** `O(n²)` --- there are `O(n²)` substrings, and each
    character is processed in constant time as the right boundary
    expands.
-   **Auxiliary space:** `O(1)` --- the frequency array has a fixed size
    of 26.

The brute-force solution is useful for understanding the validity
condition, but it repeats work across overlapping substrings.

------------------------------------------------------------------------

## 2️⃣ Optimization hints 🧠

Think about what makes a substring valid:

-   Only the most frequent character needs to remain unchanged.
-   Every other character can be replaced.
-   Therefore, the number of replacements is `window length - maxFreq`.
-   Instead of rebuilding every substring, maintain a window with two
    pointers.
-   Add the new right-side character to the frequency array.
-   If the window needs more than `k` replacements, move the left
    pointer forward once.
-   Track the largest valid window.

### ⭐ The key trick: do not recompute `maxFreq`

Maintain the largest frequency observed while expanding the window:

``` javascript
maxFreq = Math.max(maxFreq, freq[index]);
```

In this optimized approach, `maxFreq` is deliberately **not decreased**
when the left pointer moves.

It may become stale (larger than the true maximum frequency in the
current window), but this does not invalidate the final maximum-length
answer. It avoids repeatedly scanning all 26 frequencies.

The algorithm uses the condition:

``` javascript
if (windowLength - maxFreq > k) {
    // Move left forward once.
}
```

This implementation maintains the window size or reduces it by one per
iteration. It is sufficient for finding the maximum length, even though
a window can temporarily be invalid under the exact current frequencies.

------------------------------------------------------------------------

## 3️⃣ Optimal solution --- JavaScript 🚀

This is the supplied solution, with explanatory comments and descriptive
variable names.

``` javascript
var characterReplacement = function(s, k) {
    const n = s.length;
    const freq = new Array(26).fill(0);

    let maxLen = 0;
    let maxFreq = 0;
    let left = 0;
    let right = 0;

    while (right < n) {
        const ch = s.charCodeAt(right) - 65;

        // Include the right character in the window.
        freq[ch]++;
        maxFreq = Math.max(maxFreq, freq[ch]);

        // Too many replacements? Shrink from the left once.
        if ((right - left + 1) - maxFreq > k) {
            freq[s.charCodeAt(left) - 65]--;
            left++;
        }

        // Record the largest window found.
        maxLen = Math.max(maxLen, right - left + 1);
        right++;
    }

    return maxLen;
};
```

### Line-by-line reasoning

  -----------------------------------------------------------------------
  Code / operation                    Purpose
  ----------------------------------- -----------------------------------
  `freq[26]`                          Stores counts for `A` through `Z`.

  `left`, `right`                     Define the current sliding window.

  `freq[ch]++`                        Add the newly encountered
                                      character.

  `maxFreq`                           Tracks the highest frequency
                                      observed during expansion.

  `windowLength - maxFreq > k`        Detects when the replacement budget
                                      is exceeded.

  `left++`                            Removes one character from the
                                      window.

  `maxLen`                            Stores the best window length.
  -----------------------------------------------------------------------

### Complexity analysis

Let `n` be the length of the input string.

-   **Time complexity: `O(n)`**
    -   The right pointer visits each character once.
    -   The left pointer moves forward at most `n` times.
    -   Each iteration performs constant-time operations.
-   **Auxiliary space complexity: `O(1)`**
    -   The frequency array always contains exactly 26 entries.
    -   No additional data structure grows with the input size.

------------------------------------------------------------------------

## 4️⃣ Optional --- Python 3 🐍

``` python
class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        freq = [0] * 26

        left = 0
        max_freq = 0
        max_len = 0

        for right in range(len(s)):
            index = ord(s[right]) - ord('A')
            freq[index] += 1

            max_freq = max(max_freq, freq[index])

            if (right - left + 1) - max_freq > k:
                left_index = ord(s[left]) - ord('A')
                freq[left_index] -= 1
                left += 1

            max_len = max(max_len, right - left + 1)

        return max_len
```

**Complexity:** `O(n)` time and `O(1)` auxiliary space.

------------------------------------------------------------------------

## 5️⃣ Sliding-window animation 🎬

The animation uses `s = "AABABBA"` and `k = 1`. Follow the left and
right pointers as the window expands and contracts.

![Sliding window animation](424.gif)

### Manual walkthrough

  Right character   Window after adjustment     Best length
  ----------------- ------------------------- -------------
  `A`               `A`                                   1
  `A`               `AA`                                  2
  `B`               `AAB`                                 3
  `A`               `AABA`                                4
  `B`               `ABAB`                                4
  `B`               `BABB`                                4
  `A`               `ABBA`                                4

The maximum valid length is **4**.

------------------------------------------------------------------------

## 6️⃣ Interview tips & common pitfalls 🎓

### Remember these rules

1.  **Use a frequency array:** Since the input contains uppercase
    English letters, a 26-element array is sufficient.
2.  **Use the correct replacement formula:** `windowLength - maxFreq`.
3.  **Do not unnecessarily recalculate `maxFreq`:** The historical
    maximum-frequency technique keeps the solution linear.
4.  **Move the left pointer when necessary:** In the supplied
    implementation, shrink once per right-pointer iteration.
5.  **Update the answer after adjusting the window:** This preserves the
    intended maximum-window-length invariant.

### Common mistakes

-   Using `windowLength - maxFreq < k` instead of `<= k` for validity.
-   Recomputing all 26 frequencies for every window.
-   Forgetting to decrement the outgoing character's frequency.
-   Confusing a substring (contiguous) with a subsequence (not
    necessarily contiguous).
-   Assuming the maintained `maxFreq` must always equal the true maximum
    frequency in the current window.

------------------------------------------------------------------------

## 7️⃣ Final complexity comparison 📊

  Approach                           Time   Auxiliary space
  -------------------------- ------------ -----------------
  Brute force                     `O(n²)`            `O(1)`
  Optimized sliding window     **`O(n)`**        **`O(1)`**

## 🏁 Final takeaway

The central insight is:

\[
`\boxed{\text{Replacements} = \text{Window Length} - \text{Maximum Character Frequency}}`{=tex}
\]

Whenever a problem asks for the **longest substring satisfying a
condition involving character frequencies**, consider the sliding-window
pattern.

**Pattern to remember:** Expand → Count → Check → Shrink → Update
Answer.

Happy LeetCoding! 🚀
