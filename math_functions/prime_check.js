/**
 * Prime Number Check
 * Checks if a number is prime or not
 * @param {number} num - The number to check
 * @returns {boolean} - True if prime, false otherwise
 */
function isPrime(num) {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    
    // Check odd divisors up to square root
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}