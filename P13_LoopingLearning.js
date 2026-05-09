/**
 * Looping statement
 * ===================
 * - When we need to execute the statement for multiple times then we can use loooping statement
 * 
 * Looping statements are: 
 *  - for loop
 *  - for each
 *  - while loop
 *  - do while loop
 *  - break
 *  - continue
 */

for (let index = 0; index < 10; index++) {
    console.log('Looping index is : '+index);
    
}

// Break

console.log("***************Break Statement****************");

for (let index = 0; index < 10; index++) {
    console.log('Looping index is : '+index); //6 times
    if(index == 5){
        console.log("Index value is 5"); //1
        break;
    }
}

console.log("***************Continue Statement****************");

for (let index = 0; index < 10; index++) {
    if(index == 5){
        console.log("Index value is 5"); //1
        continue;
    }
    console.log('Looping index is : '+index); //9
}

console.log("***************While Loop****************");

let index = 0;
while (index < 10) {
     console.log('Looping index is : '+index); //
     index++;
}

console.log("*************** Do While Loop****************");

let doIndex = 10;

do {
    console.log('Looping index is : '+doIndex); //
    doIndex++;
} while (doIndex < 10);