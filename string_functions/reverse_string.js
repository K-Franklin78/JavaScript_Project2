/**
 * Reverse String Function
 * JavaScript Project 2 - String Manipulation
 */

function reverseString(str) {
    return str.split('').reverse().join('');
}

// Alternative implementation
function reverseStringLoop(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

// Test cases
console.log(reverseString("hello")); // "olleh"
console.log(reverseString("JavaScript")); // "tpircSavaJ"

module.exports = { reverseString, reverseStringLoop };