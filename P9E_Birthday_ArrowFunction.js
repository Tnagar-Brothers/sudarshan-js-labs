let age = (currentYear, dob) => currentYear - dob; 
console.log(`My age is ${age(2026,1990)}`);

let age2 = (currentYear, dob) => {
    return currentYear-dob;
}
console.log(`My age is ${age2(2026,2024)}`);