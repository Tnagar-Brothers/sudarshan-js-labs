function login(userName, password, callback){
    setTimeout(() => {
        console.log(`Thanks for providing ${userName} and ${password}`);
    callback(firstName);
    }, 5000);
}
function loadHomePage(firstName){
    
    console.log(`Welcome ${firstName}`);
}
let firstName = 'Sudarshan'; 
login('JSKH', 'Password123', loadHomePage); 
