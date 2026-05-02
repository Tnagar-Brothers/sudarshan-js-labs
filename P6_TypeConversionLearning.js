/**
 * Type Conversion
 * ===============
 *  - Converting one data type to an another data type
 * 
 * Types
 * =====
 * 1. Implicit Conversion (Our JS compiler will convert implicitively based on the operations)
 * 2. Explicit Conversion (User as to use the conversion explicitively)
 */

let add = "50" + 5;
console.log('Addition is : '+add);

/**
 * Implicit Conversion
 */
let sub = "50" - 5;
console.log('Substraction is : '+sub);

let mul = "50" * 5;
console.log('Multiplication is : '+mul);

let div = "50" / 5;
console.log('Division is : '+div); 

/**
 * Explicit Conversion
 */

let addition = Number("50") + 5;
console.log('Addition is : '+addition);
let height = "5.7";
console.log('Type of height is : '+typeof height);
let heightInNumber = Number(height);
console.log('Type of heightInNumber is : '+typeof heightInNumber);
console.log('Height in number : '+heightInNumber);

let time = "08:00";
console.log('Type of Time is : '+typeof time);
console.log('Time is : '+time);

let timeInNumber = Number(time);
console.log('Type of timeInNumber is : '+typeof timeInNumber);
console.log('TimeInNumber is : '+timeInNumber);