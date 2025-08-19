/**
 * 7. Filter Array
 * Filters elements from an array based on a given condition
 * @param {Array} arr - The input array
 * @param {Function} condition - The filtering condition
 * @returns {Array} - The filtered array
 */
function filterArray(arr, condition) {
    return arr.filter(condition);
}

// Specific filter examples
function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

function filterPositiveNumbers(arr) {
    return arr.filter(num => num > 0);
}

function filterLongStrings(arr, minLength = 3) {
    return arr.filter(str => str.length > minLength);
}
