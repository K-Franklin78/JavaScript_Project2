/**
 * 2. Count Characters
 * Counts the number of characters in a string
 * @param {string} str - The input string
 * @returns {number} - The character count
 */
function countCharacters(str) {
    return str.length;
}

// Enhanced version that counts only letters (excluding spaces and punctuation)
function countLettersOnly(str) {
    return str.replace(/[^a-zA-Z]/g, '').length;
}