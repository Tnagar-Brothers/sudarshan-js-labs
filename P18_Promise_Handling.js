/**
 * Promise : 
 *      - Promises are used to handle the Asyn call or operations in Javascript
 *      - Promises can be created using Promise constructor, which take 2 paramters as a call back function 
 *        resolved and reject.
 *      - Promises has 3 states : pending,fulfilled,rejected (error)
 *      - Handling the promise can be done using then() method for fulfilled and catch() method for rejected.
 *      - Promises can able do the chaining, meaning one promise can return anothor promise
 * 
 * Note : Promise with Sync code will get invoked implicitly
 * 
 */

// const syncCode = new Promise((resolve,reject) =>{
//     console.log('I am inside the promise in - Sync Code');
//     resolve('My Promise is fullfilled');
// })

const asyncCode = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve('My Promise is reject after 2 sec');
    },2000);
});

// asyncCode
// .then((resolvedMsg) => console.log(resolvedMsg))  
// .catch((error) => console.log(error));

/**
 * I am asking my friend to purchase iphone during Dec sales
 *  --> OrderSuccess --> I have pay back 
 *  --> OrderFailed --> Thanks notesss
 */

function iPhoneSalesPurchase(){
    return new Promise((resolve,reject) => {
        const orderStatus = false;
        setTimeout(()=>{
            if(orderStatus){
                resolve('Iphone 18 Pro is ordered successfully');
            }else{
                reject('Sorry, Not able to complete the product purchase.Will try in next sale')
            }
        },3000);
    })
}

function iPhoneBookingSuccess(resolvedMsg,amount){
    console.log(`${resolvedMsg}, Thanks buddy, I will transfer the amount ${amount} now.`)
}

function iPhoneBookingFailed(rejectMsg){
    console.log(`${rejectMsg}, Its ok. Thanks for Trying da.`)
}

// iPhoneSalesPurchase()
// .then((resolvedMsg) => iPhoneBookingSuccess(resolvedMsg,85000))
// .catch((rejectMsg)=> iPhoneBookingFailed(rejectMsg));

/**
 * TossCoin() before cricket match 
 * 
 */

/**
 * Promise Chaining
 */

const data = "This video belongs to Call Back Learning";

function uploadVideo(data){
    return new Promise((resolve)=>{
       setTimeout(()=>{
          console.log(`${data} uploading video is completed`);
          resolve(data);
       },5000)
    })
    
}

function publishingAVideo(data){
     return new Promise((resolve)=>{
       setTimeout(()=>{
           console.log(`${data} --> Publishing the video is completed.`);
          resolve(data);
       },3000)
    })
    
}

function sendNotification(data){
    console.log(`${data} --> Notification is send successfully.`)
}

// uploadVideo(data)
// .then((data) => publishingAVideo(data))
// .then((data) => sendNotification(data)) 
// .catch((error) => console.log(error));

/**
 * Promise Chaining is becoming completed when it is growing. To handle the promise better we have a new feature called
 * - async (async is the keyword used in function declaration to indicate the function is handling the promise using await keyword)
 * - await (await keyword should be used for the line which return a promise)
 * 
 * Note: async and await will make life easier when handling the promise instead of promise chaining
 */

function validateUserRole(userName){
    return new Promise((resolve,reject) => {
        setTimeout(()=>{
            if(userName === 'admin'){
                resolve('User is having full access to the application');
            }else{
                reject('User dont have full access')
            }
        },3000)
    })
}

function fetchUserData(message){
    return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            const dataLoaded = true;
            if(dataLoaded){
                resolve(`${message} --> User data is fetched successfully`);
            }else{
                reject(`${message} --> User data is not fetched successfully`);
            }
        },2000)
    })
}

function processData(message){
    return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            const processDataStatus = false;
            if(processDataStatus){
                resolve(`${message} --> User data is processed successfully`);
            }else{
                reject(`${message} --> User data is not processed successfully`);
            }
        },1000)
    })
}

// validateUserRole('admin')
// .then(resolvedMsg => fetchUserData(resolvedMsg))
// .then(resolvedMsg => processData(resolvedMsg))
// .then(resolvedMsg => console.log(resolvedMsg))
// .catch(errorMsg => console.log(errorMsg));  

/**
 * How we can handle the promise chaining using async and await
 */

async function validateUserAndProcessData(){
    try{
       const validateResult = await validateUserRole("admin");
       const fetchResult = await fetchUserData(validateResult);
       const processResult = await processData(fetchResult);
       console.log(await processResult)
    }catch(error){
        console.log(error);
    }
}
//validateUserAndProcessData();

/**
 * Promise In-Build methods
 * all()
 * allSettled()
 * race()
 * any()
 * resolved()
 * reject()
 */

/**
 * Promise.all()
 * ===========
 * The input for all() is a array of promises,It will execute all the promises in parallel and return the result only 
 * when all the promises are resolved or success. If anyone promise is rejected or failed then the entire promies is rejected
 */

// Promise.all([validateUserRole('admin'),fetchUserData("Data Fetched"),processData("Data Processed")])
// .then(result => console.log(result))
// .catch(error => console.log(error));  

/**
 * Promise.allSettled()
 * ===========
 * The input for allSettled() is an array of promises and It will wait for all the promise to be completed, regardless of
 * success or failure. 
 * It will return the result of individual promise
 * 
 */

// Promise.allSettled([validateUserRole('admin'),fetchUserData("Data Fetched"),processData("Data Processed")])
// .then(result => console.log(result))
// .catch(error => console.log(error));  

/**
 * Promise.race()
 * =============
 *  The input for race() is an array of promises, It will return the result of first completed promise irrespective 
 *  of resolved or rejected.
 */

// Promise.race([validateUserRole('admin'),fetchUserData("Data Fetched"),processData("Data Processed")])
// .then(result => console.log(result))
// .catch(error => console.log(error)); 

/**
 * Promise.any()
 * =============
 *  The input for any() is an array of promises, It will return the result of first completed resolved promise  
 * and it will skip the rejected one.
 *  If all the promises are rejected then it will throw the error
 */

Promise.any([validateUserRole('admin'),fetchUserData("Data Fetched"),processData("Data Processed")])
.then(result => console.log(result))
.catch(error => console.log(error)); 














