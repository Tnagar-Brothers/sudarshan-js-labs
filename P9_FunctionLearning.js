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