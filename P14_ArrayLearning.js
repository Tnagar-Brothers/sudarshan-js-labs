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