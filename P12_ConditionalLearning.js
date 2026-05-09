/**
 * Conditional Statements:
 * ======================
 * - When we need to execute the statements based on some condition, then we can prefer conditional statement.
 * - Input of condition statements are boolean
 * 
 * Type of Statements are 
 * - If
 * - If else
 * - If elseif else
 * - switch case
 */

let login = true;

if(login){
    console.log('Gmail will not ask for user credentials in the personal laptop.');
}

let age = 18;

if(age > 17){
    console.log("Your illigible for voting.")
}else{
    console.log("Your not illigible for voting.")
}

let percentage = 85;

if(percentage >= 35 && percentage < 60){
    console.log("Student passed with Grade C")
}else if(percentage >= 60 && percentage < 80){
    console.log("Student passed with Grade B")
}else if(percentage >= 80 && percentage <= 100){
    console.log("Student passed with Grade A")
}else{
    console.log("Student is Failed.")
}

let browser = "Safari"; // chrome,firefox,edge,safari

switch (browser) {
    case "Chrome":
        console.log('The execution is happening in chrome browser')
        break;
    case "Safari":
        console.log('The execution is happening in safari browser')
        break;
    case "Firefox":
        console.log('The execution is happening in firefox browser')
        break;
    case "Edge":
        console.log('The execution is happening in edge browser')
        break;
    default:
        console.log('User option is wrong, So invoking the chrome browser')
        break;
}