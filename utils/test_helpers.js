/**
 * Test Helper Functions
 * JavaScript Project 2 - Utilities
 */

function runTest(testName, actualResult, expectedResult) {
    const passed = JSON.stringify(actualResult) === JSON.stringify(expectedResult);
    console.log(`${passed ? '✅' : '❌'} ${testName}`);
    if (!passed) {
        console.log(`   Expected: ${expectedResult}`);
        console.log(`   Got: ${actualResult}`);
    }
}

function runTestSuite(suiteName, tests) {
    console.log(`\n🧪 Running ${suiteName} Tests:`);
    console.log('-'.repeat(30));
    tests.forEach(test => {
        runTest(test.name, test.actual, test.expected);
    });
}

module.exports = { runTest, runTestSuite };
