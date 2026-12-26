/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    const on = new Set();
    for (const x of bulbs) {
        if (!on.delete(x)) {
            on.add(x);
        }
    }

    return [...on].sort((a, b) => a - b);
};
