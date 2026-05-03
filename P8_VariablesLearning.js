/**
 * Variables : It is a name which is given to the memory location.
 * Diff type of variables
 * - var(before 2015)
 *      - It will allow user to redeclare and redefine the variable value
 *      - We have 2 types of scope binded to var keyword
 *          - Global Scope
 *          - Functional Scope
 *      - Varible Hoisting is possible in var keyword
 * - let
 *      - It will allow user to redefine the variable value, but not to Redeclare.
 *      - We have 3 types of scope binded to let keyword
 *          - Global Scope
 *          - Functional Scope
 *          - Block Scope
 *      - Varible Hoisting is not possible in let keyword
 * - const
 *      - It will not allow user to Redeclare and redefine the variable value for premitive types.
 *      - We have 3 types of scope binded to const keyword
 *          - Global Scope
 *          - Functional Scope
 *          - Block Scope
 *      - Varible Hoisting is not possible in const keyword
 *      - When we declare the variable using const keyword then we have to define the value in the 
 *        same line.
 * 
 * Varibale Hoisting --> Using any variable before declaring it . 
 * // Declaring the variable without any keys like var,let and const is by default considered as Global Scope.
 */
console.log('Age is : '+age); // Variable Hoisting
var age = 10;
console.log('Type of Age is : '+typeof age);
console.log('Age is : '+age);
var age = "36";
console.log('Type of Age is : '+typeof age);
console.log('Age is : '+age);

function displayGlobalAge(){
    console.log('Global Age is : '+age);
}

displayGlobalAge();

function displayFunctionalAge(){
    var age = 18;
    console.log('Age inside the function is : '+age);
    if(age > 17){
        var major = true;
        console.log('Is a person major : '+major);
    }
     console.log('Is a person major : '+major);
}

displayFunctionalAge();
console.log('Global Age is : '+age);

//console.log('My Age is : '+myAge);//Let Variable Hoisting
let myAge = 36; // Global scope
console.log('Type of My Age is : '+typeof myAge);
console.log('My Age is : '+myAge);
myAge = "One";
console.log('My Age is : '+myAge);


function calculateAge(){ 
    let myAge;
    myAge = 18; // Local scope
    console.log('Type of Local Scope is : '+typeof myAge);
    console.log('Age inside the function is : '+myAge);
    if(myAge > 17){
        let major = true;
        console.log('Is a person major : '+major);
    }
     //console.log('Is a person major : '+major);
}

calculateAge(); 

const piValue = 3.14;
//piValue = 3.15;
console.log('Pi Value is '+piValue);