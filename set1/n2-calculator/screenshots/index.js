// Name: YOUR FULL NAME
// Section: IV-BSIT __
// Activity: N2 - Modular Calculator
// Date: YYYY-MM-DD

const operations = require("./operations");
const formatResult = require("./formatter");
const os = require("os");

const [operation, first, second] = process.argv.slice(2);
const a = Number(first);
const b = Number(second);

if (!operation || first === undefined || second === undefined ||
    !Number.isFinite(a) || !Number.isFinite(b)) {
  console.log("Usage: node index.js <add|subtract|multiply|divide|average> <number1> <number2>");
  process.exitCode = 1;
} else if (!Object.prototype.hasOwnProperty.call(operations, operation)) {
  console.log("Unknown operation. Choose add, subtract, multiply, divide, or average.");
  process.exitCode = 1;
} else {
  try {
    const result = operations[operation](a, b);
    console.log(formatResult(operation, a, b, result));
    console.log("Computer platform:", os.platform());
  } catch (error) {
    console.log("Error:", error.message);
    process.exitCode = 1;
  }
}
