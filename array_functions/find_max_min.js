/**
 * Find Maximum and Minimum Functions
 * JavaScript Project 2 - Array Operations
 * @param {number[]} arr - Array of numbers
 * @returns {number} - The maximum value
 */

function findMaximum(arr) {
    if (arr.length === 0) return null;
    return Math.max(...arr);
}

function findMinimum(arr) {
    if (arr.length === 0) return null;
    return Math.min(...arr);
}

// Combined function
function findMaxMin(arr) {
    if (arr.length === 0) return { max: null, min: null };
    return {
        max: Math.max(...arr),
        min: Math.min(...arr)
    };
}

// Test cases
const testArr = [3, 7, 1, 9, 4];
console.log('Max:', findMaximum(testArr)); // 9
console.log('Min:', findMinimum(testArr)); // 1

module.exports = { findMaximum, findMinimum, findMaxMin };