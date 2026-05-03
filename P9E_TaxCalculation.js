/**
 * Tax Calculation Program
 * =======================
 * This function calculates tax for a year
 * and returns the tax value.
 */

function calculateTax(yearlyIncome, taxPercentage) {
    return yearlyIncome * taxPercentage / 100;
}

function display(taxValue) {
    console.log('Tax value for the year is : ' + taxValue);
}

let taxAmount = calculateTax(500000, 10);
display(taxAmount);
