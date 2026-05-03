/**
 * User Validation Program
 * =======================
 * This function checks whether username length is more than 0
 * and password length is less than 8.
 * It returns true or false.
 */

function checkUserDetails(userName, password) {
    return userName.length > 0 && password.length < 8;
}

function display(resultValue) {
    console.log('User details validation result is : ' + resultValue);
}

let validationResult = checkUserDetails('Sudharshan', 'pass123');
display(validationResult);
