/**
 * Array 
 * --> Array is an Object
 * --> Array is used to store the collections of samme or diff type of data with a variable name.
 * --> In JS Arrayy will store the data in the form of an object
 * 
 * There are 2 ways to declare an array
 *  -  Array Litral []
 *  -  Using Array constructor function (Arrays Class)
 */
/**
 * Declaring an array using litral
 */
let marks = [58,62,70,69,75];
console.log('Type of marks is : '+typeof marks);
console.log(marks);

/**
 * Declaring an array using constructor function
 */

let kvInfo = new Array('KVInfo',1.3,9841140890,true);
console.log('Type of kvInfo is : '+typeof kvInfo);
console.log(kvInfo);

/**
 * To retrive value from an array
 * - Using index
 * - at method
 */

console.log('Retrive marks using index : '+marks[3]);
console.log('Retrive kvInfo value based in at() : '+kvInfo.at(2));

/**
 * To insert one or more entry to an array, we have 2 methods
 * 1. push() --> It will add a new entry to the end of an array
 * 2. unshift() --> It will add a new entry to the begining of an array
 */

console.log(kvInfo.push("Selenium","Playwright",15000));
console.log(kvInfo);

console.log(kvInfo.unshift("Online"));
console.log(kvInfo);

/**
 * To remove a entry from an array we have 2 methods
 * 1. pop() --> It ill remove an entry from the end of an array and it will return the removed entry
 * 2. shift() --> It ill remove an entry from the begining of an array and it will return the removed entry
 */

console.log('Remove a value from an array using pop : '+kvInfo.pop())
console.log('Remove a value from an array using shift : '+kvInfo.shift())
console.log(kvInfo);

console.log('To find the length of an array : '+kvInfo.length);

console.log('To find the entry in an array is : '+kvInfo.includes(1.3));
console.log('To find the entry in an array is : '+kvInfo.includes(true,2));

/**
 * Slice --> Slice method will return the element based on start and end index
 */

console.log("Slice : "+kvInfo.slice());
console.log("Slice with start index: "+kvInfo.slice(2));
console.log("Slice with start and end index: "+kvInfo.slice(2,4));
console.log("Slice with -index: "+kvInfo.slice(-1));
console.log("Slice with -index: "+kvInfo.slice(-2));

/**
 * Converting array to a string
 */

const arrayAsString = kvInfo.toString();
console.log(arrayAsString);

const toStringWithDelimiter = kvInfo.join("*");
console.log(toStringWithDelimiter);

/**
 * To replace an entry in an array
 */

kvInfo[0] = "KVINFO";
console.log(kvInfo);

/**
 * Splice()
 * - It will add or remove or replace value from an array
 * - splice(startindex,deleteIndexCount,Value to be inserted)
 */

kvInfo.splice(4,2,"Selenium-Java","Playwright-TS");
console.log(kvInfo);

console.log("**********************For Loop************************");
for (let index = 0; index < kvInfo.length; index++) {
    const element = kvInfo[index];
    console.log(element);
    }

console.log("*******************For Of********************");
for (const element of kvInfo) {
    console.log(element);
}

console.log("*******************For Each********************");
marks.forEach(mark =>{
    if(mark >= 35){
        console.log("Student passed the subject : "+mark);
    }else{
        console.log("Student failed in the subject : "+mark);
    }
})

/**
 * map():
 * - Map method wil accept the call back function to perform some manipulation of each element presence in an array and
 *   it will return back as an array
 */

let savingTransactionInINR = [500000,3000000,-35000,-85000,15000,700000,75000,19000];
let inrToCadConversion = 0.015;
let nriAccInCad = [];
for (const trasaction of savingTransactionInINR) {
    nriAccInCad.push(trasaction * inrToCadConversion);
}
console.log(nriAccInCad);

let mapNRIToCad = savingTransactionInINR.map(trasaction => trasaction * inrToCadConversion);
console.log(mapNRIToCad);

/**
 * filter():
 * - filter() method will accept the callback fn to perform some filtering for each element of an array and return the result
 *   as an array
 */

const depositTransaction = mapNRIToCad.filter(trasaction => trasaction > 0); 
const withDrawTransaction = mapNRIToCad.filter(trasaction => trasaction < 0); 
console.log('Deposited Transactions : '+depositTransaction);
console.log('With Draw Transactions : '+withDrawTransaction);

/**
 * Reduce():
 * - reduce() will accept the callback to perform some maipulation and will return as a single value.
 */

let accBalance = mapNRIToCad.reduce((accumulator,trasaction) => accumulator + trasaction);
console.log('Account Balance is : '+accBalance);