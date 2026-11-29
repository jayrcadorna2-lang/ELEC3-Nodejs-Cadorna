/*
 * Full Name: Jay-R Cadorna
 * Section: IV-BSIT-A
 * Activity Code: N1 - Project Setup and Package Management
 * Date: November 28, 2026
 */

const os = require("os");

const operations = require("./operations");
const formatResult = require("./formatter");

const [, , operation, ...rawNumbers] = process.argv;

const allowedOperations = [
    "add",
    "subtract",
    "multiply",
    "divide",
    "average"
];

// Check if operation and numbers are provided
if (!operation || rawNumbers.length < 2) {
    console.log("Usage: node index.js <operation> <number1> <number2>");
    console.log("Available operations: add, subtract, multiply, divide, average");
    process.exit(1);
}

// Check unknown operations
if (!allowedOperations.includes(operation)) {
    console.error(`Error: Unknown operation "${operation}".`);
    process.exit(1);
}

// Convert command-line arguments into numbers
const numbers = rawNumbers.map(Number);

// Validate numbers
if (numbers.some(number => !Number.isFinite(number))) {
    console.error("Error: Please enter valid numbers.");
    process.exit(1);
}

// Perform calculation
try {
    const result = operations[operation](numbers);

    console.log("\n===== MODULAR CALCULATOR =====");
    console.log(formatResult(operation, numbers, result));

    console.log("\n===== SYSTEM INFORMATION =====");
    console.log("Operating System:", os.platform());
    console.log("Computer Name:", os.hostname());

} catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
}
