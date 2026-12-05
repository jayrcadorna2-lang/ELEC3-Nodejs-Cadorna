/*
 * Full Name: Jay-R Cadorna
 * Section: IV-BSIT-A
 * Activity Code: N1 - Project Setup and Package Management
 * Date: November 28, 2026
 */

function formatResult(operation, numbers, result) {
    const symbols = {
        add: "+",
        subtract: "-",
        multiply: "*",
        divide: "/",
        average: "average"
    };

    const expression = numbers.join(` ${symbols[operation]} `);

    return `${expression} = ${
        Number.isInteger(result)
            ? result
            : Number(result.toFixed(4))
    }`;
}

module.exports = formatResult;
