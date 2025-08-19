/**
 * 8. Factorial
 * Calculates the factorial of a given number
 * @param {number} n - The input number
 * @returns {number} - The factorial of n
 */
function factorial(n) {
    if (n < 0) return null; // Factorial not defined for negative numbers
    if (n === 0 || n === 1) return 1;
    
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Recursive approach
function factorialRecursive(n) {
    if (n < 0) return null;
    if (n === 0 || n === 1) return 1;
    return n * factorialRecursive(n - 1);
}
