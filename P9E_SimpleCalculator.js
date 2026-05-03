/**
 * Simple Calculator Program
 * =========================
 * This calculator accepts two numbers from the method call,
 * performs arithmetic operations, returns the result,
 * and displays the result using another function.
 */

function add(numberOne, numberTwo) {
    return numberOne + numberTwo;
}

function subtract(numberOne, numberTwo) {
    return numberOne - numberTwo;
}

function multiply(numberOne, numberTwo) {
    return numberOne * numberTwo;
}

function divide(numberOne, numberTwo) {
    return numberOne / numberTwo;
}

function display(operationName, resultValue) {
    console.log(operationName + ' value is : ' + resultValue);
}

let additionValue = add(20, 5);
display('Addition', additionValue);

let subtractionValue = subtract(20, 5);
display('Subtraction', subtractionValue);

let multiplicationValue = multiply(20, 5);
display('Multiplication', multiplicationValue);

let divisionValue = divide(20, 5);
display('Division', divisionValue);
