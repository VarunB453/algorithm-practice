var characterReplacement = function(s, k) {
    const n = s.length;
    const freq = new Array(26).fill(0);

    let maxLen = 0;
    let maxFreq = 0;
    let left = 0;
    let right = 0;

    while (right < n) {
        const ch = s.charCodeAt(right) - 65;

        freq[ch]++;
        maxFreq = Math.max(maxFreq, freq[ch]);

        if ((right - left + 1) - maxFreq > k) {
            freq[s.charCodeAt(left) - 65]--;
            left++;
        }

        maxLen = Math.max(maxLen, right - left + 1);
        right++;
    }

    return maxLen;
};
