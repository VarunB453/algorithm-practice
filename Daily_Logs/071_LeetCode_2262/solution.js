/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
    const last = new Array(26).fill(0);
    let cur = 0, ans = 0;

    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97;
        cur += i + 1 - last[c];
        ans += cur;
        last[c] = i + 1;
    }

    return ans;
};
