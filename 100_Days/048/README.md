# 🍌 LeetCode 875 --- Koko Eating Bananas

> **Difficulty:** Medium\
> **Topics:** Binary Search, Arrays\
> **Language:** JavaScript (primary) · Python 3 (optional)

Koko can eat at a speed of `k` bananas per hour. For each pile, she
spends `ceil(pile / k)` hours, and she cannot switch piles within an
hour. The goal is to find the **minimum integer eating speed** that
allows her to finish all piles within `h` hours.

------------------------------------------------------------------------

## 💡 Key Observation

As the eating speed `k` increases, the total time required never
increases.

-   A small `k` may require more than `h` hours.
-   A sufficiently large `k` is always feasible.
-   Once a speed is feasible, every larger speed is also feasible.

This creates a **monotonic predicate**, making binary search on the
answer possible.

Define:

\[ hours(k) = `\sum`{=tex}\_{pile `\in `{=tex}piles}
`\left`{=tex}`\lceil `{=tex}`\frac{pile}{k}`{=tex}
`\right`{=tex}`\rceil`{=tex} \]

A speed is feasible when `hours(k) <= h`.

------------------------------------------------------------------------

## 1. 🐢 Brute-Force Approach

Try every possible eating speed, beginning at `1` and ending at the
largest pile. For each speed, calculate the total hours. Return the
first speed that takes no more than `h` hours.

### JavaScript

``` javascript
var minEatingSpeed = function(piles, h) {
    const maxPile = Math.max(...piles);

    for (let speed = 1; speed <= maxPile; speed++) {
        let hours = 0;

        for (const pile of piles) {
            hours += Math.ceil(pile / speed);
        }

        if (hours <= h) {
            return speed;
        }
    }

    return maxPile;
};
```

### Python 3

``` python
class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        for speed in range(1, max(piles) + 1):
            hours = sum((pile + speed - 1) // speed for pile in piles)

            if hours <= h:
                return speed

        return max(piles)
```

### Complexity

Let `n` be the number of piles and `M = max(piles)`.

-   **Time:** `O(n × M)` --- up to `M` candidate speeds are checked, and
    each check scans all `n` piles.
-   **Auxiliary space:** `O(1)`.

The brute-force method is straightforward, but checking every possible
speed is too slow when the largest pile is large.

------------------------------------------------------------------------

## 2. 🚀 Optimal Approach --- Binary Search on the Answer

Instead of testing every speed, binary search the range of possible
speeds:

-   `low = 1`: the minimum possible speed.
-   `high = max(piles)`: at this speed, every pile takes exactly one
    hour, so it is feasible when the input is valid.
-   `mid = floor((low + high) / 2)`: the candidate speed.

For each candidate:

1.  Calculate the hours needed for every pile.
2.  If the total is at most `h`, the candidate works. Store it as the
    current upper bound and search for a **smaller** speed.
3.  Otherwise, the speed is too slow. Search the **right half**.

When `low === high`, that value is the minimum feasible speed.

### JavaScript --- Optimal Solution

``` javascript
/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function(piles, h) {
    function canFinish(speed) {
        let hours = 0;

        for (const pile of piles) {
            hours += Math.ceil(pile / speed);
        }

        return hours <= h;
    }

    let low = 1;
    let high = Math.max(...piles);

    while (low < high) {
        const mid = Math.floor((low + high) / 2);

        if (canFinish(mid)) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }

    return low;
};
```

### Python 3 --- Optional

``` python
class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        def can_finish(speed: int) -> bool:
            hours = 0

            for pile in piles:
                hours += (pile + speed - 1) // speed

            return hours <= h

        low, high = 1, max(piles)

        while low < high:
            mid = (low + high) // 2

            if can_finish(mid):
                high = mid
            else:
                low = mid + 1

        return low
```

### Complexity

Let `n = len(piles)` and `M = max(piles)`.

-   **Time:** `O(n × log M)` --- binary search performs `O(log M)`
    checks, and each check scans `n` piles.
-   **Auxiliary space:** `O(1)` --- the feasibility check uses only a
    running hour count.

------------------------------------------------------------------------

## 3. 🎞️ Binary Search Animation --- Step by Step

Consider:

``` text
piles = [3, 6, 7, 11]
h = 8
```

For each pile, the required time is `ceil(pile / speed)`.

    Frame   `low`   `high`   `mid`         Hours needed Decision
  ------- ------- -------- ------- -------------------- -----------------------
        1       1       11       6    1 + 1 + 2 + 2 = 6 Feasible → `high = 6`
        2       1        6       3   1 + 2 + 3 + 4 = 10 Too slow → `low = 4`
        3       4        6       5    1 + 2 + 2 + 3 = 8 Feasible → `high = 5`
        4       4        5       4    1 + 2 + 2 + 3 = 8 Feasible → `high = 4`

**Search-window animation**

``` text
Start:       [1 ........... 11]
Frame 1:     [1 ..... 6]       speed 6 works
Frame 2:           [4 .. 6]    speed 3 fails
Frame 3:           [4 .. 5]    speed 5 works
Frame 4:           [4]         speed 4 works

Answer: 4 bananas/hour 🍌
```

At speed `4`, Koko needs `1 + 2 + 2 + 3 = 8` hours. A lower speed does
not satisfy the time limit, so `4` is the minimum feasible speed.

------------------------------------------------------------------------

## 4. 🧠 Tips, Tricks, and Interview Hints

**Hint 1 --- Identify the search space.**\
The answer is an integer speed between `1` and `max(piles)`, not an
index in the array.

**Hint 2 --- Look for monotonicity.**\
If a speed can finish the task, any faster speed can also finish it.
This is the key signal for binary search on the answer.

**Hint 3 --- Use ceiling division.**\
A partially eaten pile still consumes a full hour. In JavaScript, use
`Math.ceil(pile / speed)`. In Python, use integer ceiling division:
`(pile + speed - 1) // speed`.

**Hint 4 --- Keep the smallest feasible answer.**\
When `mid` works, set `high = mid`, not `high = mid - 1`. The current
speed may be the answer, so it must remain in the search interval.

**Hint 5 --- Move past an infeasible speed.**\
When `mid` fails, set `low = mid + 1`, because every speed at or below
`mid` is also too slow.

**Hint 6 --- Use the correct loop condition.**\
`while (low < high)` converges to one candidate. Returning `low` after
convergence gives the minimum feasible speed.

------------------------------------------------------------------------

## 5. ⚖️ Brute Force vs. Optimal

  -------------------------------------------------------------------------
  Approach                        Time      Auxiliary Space Main Idea
  --------------- -------------------- -------------------- ---------------
  Brute force               `O(n × M)`               `O(1)` Test every
                                                            speed

  Binary search         `O(n × log M)`               `O(1)` Search the
                                                            monotonic
                                                            feasibility
                                                            range
  -------------------------------------------------------------------------

## 6. ✅ Final Takeaway

The important pattern in this problem is **Binary Search on the
Answer**:

1.  Define a candidate answer.
2.  Build a function that checks whether the candidate is feasible.
3.  Establish whether feasibility is monotonic.
4.  Binary search for the first feasible candidate.

Whenever a problem asks for the *minimum value that satisfies a
condition* or the *maximum value that remains feasible*, check whether a
monotonic decision function can be constructed.

**Final answer for the example:** `4` bananas per hour. 🍌

Happy coding, and keep narrowing that search space! 🎯
