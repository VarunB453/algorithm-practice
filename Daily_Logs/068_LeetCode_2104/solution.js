/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
    const n = nums.length;

    const calc = (isMax) => {
        const st = [];
        let res = 0;
        for (let i = 0; i <= n; i++) {
            while (st.length > 0 && (i === n || (isMax ? nums[st[st.length - 1]] <= nums[i] : nums[st[st.length - 1]] >= nums[i]))) {
                const j = st.pop();
                const left = st.length === 0 ? -1 : st[st.length - 1];
                res += nums[j] * (j - left) * (i - j);
            }
            st.push(i);
        }
        return res;
    };

    return calc(true) - calc(false);
};
