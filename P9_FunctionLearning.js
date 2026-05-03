/**
 * Function :
 *      - A function is a reusable block of code to perform a certain task.
 *      - A function is declared by a function keyword followed by the name and followed by parantheses ().
 *     
 * Usage :
 *      - Reusable
 *      - clean and easy to maintain
 * 
 * Type of Functions in JS
 *  - Function Declaration
	- Function Expression
	- Anonymous Function
	- Arrow Function
	- Higher Order Function
		- Call Back
		- Promise
        - Async and aWait

    Different ways to implement the functions
        - Function without parameter --> When input is not changing
        - Function with paramter --> When input is keep changing
        - Function with Return Type --> When we need an output from the function.

    - Method or Function Overloading is not poosible in Java Script
 * 
 */

/**
 * Function Declaration  -->  Function without parameter
 */

function greetAmazon(){
    console.log('Welcome Guest User...');
}

/**
 * Invoking the function
 * Calling the function
 */

greetAmazon();

/**
 * Function Declaration  -->  Function with parameter
 * 
 * The term parameter represent the varaible declared as part of function declaration.
 * The term arguments represent the value we are passing while invoking the function
 */

function loggedInFlipkartGreet(username){
    //console.log('Hello '+username+',Welcome to Flipkart');
    console.log(`Hi ${username}, Welcome to Flipkart world`);
}

//loggedInFlipkartGreet();
loggedInFlipkartGreet('Harilakshmi');

function bookFlightTicket(passengerName,from,to,noOfPassengers,ticketNo){
    let economy = 8000;
    let businessClass = 16000;
    let ticketNumber = 'A'+ticketNo;
    console.log(`Passenger name ${passengerName} travelling from ${from} to ${to} reservation is booked and 
        ticketNumber is ${ticketNumber} and total pricing is ${noOfPassengers * economy}`);
    return ticketNumber;
}

bookFlightTicket('Sudharshan','Chennai','Tuticorin',5,10);

let cancelTicket = bookFlightTicket('Ravi Kumar','Bangalor','Chennai',9,5);

function cancelFlightTicket(ticketNumber){
    console.log(`Ticket Number ${ticketNumber} is cancelled successfully`);
}

cancelFlightTicket(cancelTicket);

/**
 * Class Room Assignment
 * 
 * Simple Calculator Program
Tasks:
Take two numbers and return an output
Perform:
Addition
Subtraction
Multiplication
Division
display
 */

/**
 * Can we have 2 return statement in the function ?
 * Yes We can, But only one should be executable
 */

function userValidation(){
    let username = "";
    if(username){
        return "User  name is valid";
    }else{
        return "User name is not valid"
    }
}

console.log(userValidation());

/**
 * Default Parameter
 */

function gmail(username = "HariLakshmi",password = "password123"){
    console.log("The default gmail login user is : "+username+" and password is : "+password);
}

gmail();
gmail("Ravi Kumar","Testing123");

/**
 * Optional Arguments
 */

function iplMatch(organizer,...friends){
  console.log(`Organizer Name is ${organizer}`);
  if(friends.length > 0){
    console.log(`IPL Friends Trip : ${friends}`);
  }else{
    console.log(`No Friends are joining with organizer`)
  }
}

iplMatch('Vasanth');
iplMatch('Sudharshan','Maru','Renu','Aravind');
//iplMatch('Rajesh',22,33,44);

/**
 * Function Expression/Anonymous Function
 * 
 * Usage is when we need to pass one function as a parameter to an another function.
 */

let square = function(inputValue){
    return inputValue * inputValue;
}

console.log(square);
console.log('Square of input  is : '+square(10));

/**
 * Arrow Function
 * 
 * - Instead of function keyword we have to use (=>) arrow
 * - When the function has only one line then it will by default have the Return keyword
 */

// let add = function(a,b){
//     return a+b;
// }

let add = (a,b) => a + b;

console.log('Addition is : '+add(10,20));

let fullName = (firstName,lastName) =>{
    let displayName = firstName+" "+lastName;
    return displayName;
}

console.log("Amzon display name is : "+fullName('Mathan',"Chandrasekaran"));

let calculateCurrentExperience = (yearOfJoining,currentYear) => currentYear - yearOfJoining;
console.log('My Experience is : '+calculateCurrentExperience(2011,2026));