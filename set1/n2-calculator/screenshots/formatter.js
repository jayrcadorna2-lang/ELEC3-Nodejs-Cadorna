// Name: YOUR FULL NAME
// Section: IV-BSIT __
// Activity: N2 - Modular Calculator
// Date: YYYY-MM-DD

function formatResult(operation, a, b, result) {
  const symbols = { add: "+", subtract: "-", multiply: "*", divide: "/", average: "average" };
  if (operation === "average") return `Average of ${a} and ${b} = ${result}`;
  return `${a} ${symbols[operation]} ${b} = ${result}`;
}

module.exports = formatResult;
