/**
 * Truthy values
 * =============
 * - All the numbers(+ve & -ve) values are true
 * - All Strings are true value
 * - the boolean true
 * 
 * Falsy values
 * ============
 * - 0
 * - "",'',`` (back tick)
 * -  boolean false
 * - null
 * - undefined
 * - NaN (Not a number)
 * 
 * - Arithmetic
 *      +,-,*,/,%(modulus),**(Exponential - power)
 * - Assignment 
 *      =,+=,-=,*=,/=,%=,**=
 * - Comparison (boolean)
 *      ==,<,>,<=,>=,!=,===(strict mode)
 * - Logical Operator (boolean)
 *      (&&,||,!)
 * - Increament & Decreament Operator (i++ --> i = i+1,i--)
 * - Ternery Operator ?:
 */

let instituteName = undefined;

if(instituteName){
    console.log("It's a True Value")
}else{
    console.log("It's a Falsy Value")
}

let x = 10,y = 2;
console.log('Modulus is : '+(x%y));
console.log('Exponent is : '+(x**y));

x= x + 2;
console.log('X is : '+x);
x += 2; // x = x + 2;
console.log('X is : '+x);
x *= 2;
console.log('X is : '+x);
x /= 2; // x =x/2
console.log('X is : '+x);
x %= 2;
console.log('X is : '+x);

let age = '10';

/**
 * Non String Mode ==
 *      - It will compare only value and not type of value
 */
if(age == 10){
    console.log('Person is minor');
}else{
     console.log('Person is major');
} 

/**
 * String Mode ===
 *      - It will compare value as well as type of value
 */

if(age === 10){
    console.log('Person is minor');
}else{
     console.log('Person is major');
} 

let addValueCheck = 4 < 3 && 2 > 1; // false
console.log('And Logical Operator Check : '+addValueCheck);
let addValueTrueCheck = 4 > 3 && 2 > 1; // true && true
console.log('And Logical Operator Check : '+addValueTrueCheck);

let orValueCheck = 4 < 3 || 2 > 1; // false || true
console.log('OR Logical Operator Check : '+orValueCheck);
let orValueFalseCheck = 4 < 3 || 2 < 1; // false || false
console.log('OR Logical Operator Check : '+orValueFalseCheck);

let notValueCheck = !(4 < 3 || 2 > 1); // false || true
console.log('NOT Logical Operator Check : '+notValueCheck);