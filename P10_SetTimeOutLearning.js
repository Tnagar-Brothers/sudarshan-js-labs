/**
 * SetTimeout is a web API function to handle the Asyn Call
 *  - Java Script is a Single Threaded Language
 *  - It can execute one task at time and it wont wait for any response by default
 */

console.log("Enter username");
console.log("Enter password");
console.log("Click on Login");
setTimeout(()=>{
console.log("Get the Profile Details");
console.log("Get the Product history");
console.log("Get the Cancelled Order");
console.log("Get the Order Details");
},2000);

console.log("Home Page is Loaded");
 