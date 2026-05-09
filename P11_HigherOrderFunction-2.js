/**
 * Higher Order Function
 *      - Passing one function as a parameter to a another function.
 *      - One function returning another function
 *  
 * Callback Function
 *      A Callback Function is a function that is passed as an argument to another function and is executed after 
 *      some operation.
 *      Callback is mainly used to handle te asynchronous function (async Flow)
 *  - Synchronus
 *  - Asynchronous
 * 
 *  - JavaScript is Synchronus by default, meaning its run the code line by line.
 *  - JavaScript will execute one task at a time.
 *  - JavaScript is Synchronus by default but browser web API and node API makes JS Async.
 *   What are all the ways to make JS Async
 *      - callbacks
 *      - promise, then and catch
 *      - async/await --> A better way to handle the promisr
 *      - Web API's (setTimeout,fetch)
 */

function greetFriend(friendName){
    console.log(`Hey  ${friendName}, Shall we go for a Walk.`)
}

function coffeeTime(friendName,callBack){
    setTimeout(() => {
        console.log(`Hey ${friendName}, Lets spend some Coffee Time.`);
        callBack(friendName);
    }, 5000);
}

function goodBye(friendName){
    console.log(`Nice to see you dear ${friendName}, Call me for next visit to india`);
}

let friendName = "Vijay";
// greetFriend(friendName);
// coffeeTime(friendName,goodBye);
//goodBye(friendName);

/**
 * Class Room Assignment
 * =====================
 * 1. Create a 2 function called "login" and "loadHomePage"
 * 2. login function should consume 3 parameters userName,password, callBack --> it should execute after 3Sec
 */

const addOperation = (a,b) => a + b;
const subOperation = (a,b) => a - b;
const mulOperation = (a,b) => a * b;
const divOperation = (a,b) => a / b;

function calculator(num1,num2,operation){
    return operation(num1,num2);
}

//console.log("Operation output is : "+calculator(100,30,mulOperation));

/**
 * Your an youtuber
 * 
 * --> UploadVideo
 * --> Publish a Video
 * --> Send Notification
 * 
 * Note: When we make a more call back chaining, Then it will end up in Call Back Hell. Which makes us to use Promisessss
 */

const data = "This video belongs to Call Back Learning";

function uploadVideo(data,publishCallBack,notifyCallBack){
    setTimeout(()=>{
        console.log(`${data} --> Uploading video is completed`);
        publishCallBack(data,notifyCallBack);
    },5000);
}

function publishingAVideo(data,notifyCallBack){
    setTimeout(()=>{
        console.log(`${data} --> Publishing the video is completed.`);
        notifyCallBack(data);
    },3000);
}

function sendNotification(data){
    console.log(`${data} --> Notification is send successfully.`)
}

uploadVideo(data,publishingAVideo,sendNotification);