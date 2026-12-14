var findMaxAverage = function(nums, k) {
    let i = 0;
    let sum = 0;
    let maxAvg = -Infinity;

    for (let j = 0; j < nums.length; j++) {
        sum += nums[j];

        if (j - i + 1 === k) {
            maxAvg = Math.max(maxAvg, sum / k);
            sum -= nums[i];
            i++;
        }
    }

    return maxAvg;
};
