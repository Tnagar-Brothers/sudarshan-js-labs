/**
 * Object
 *      --> It will store the data in the form of key-value pair.
 *      --> In Object, the key should always be a string and value can be any type
 *      --> In Object the key should always we a unique key and value can be duplicated
 */

let mentorDetails = {
    mentorName: "Mathan",
    trainingStartDate: 2011,
    trainerExperience: (currentYear) => currentYear - mentorDetails.trainingStartDate,
    location: "Chennai",
    courses: ["Manual Testing","QTP","UFT","Selenium-Java","Selenium-Python",'API Automation','Playwright-Java','Playwright-Ts'],
    professionalExp: [
        {
            companyName: "Quintegra Solutions",
            experience: 1.10
        }, 
        {
            companyName: "Verizon",
            experience: 6.8
        },
        {
            companyName: "CTS",
            experience: 5.8
        }
    ]
}

console.log('Type of TraininerDetails is : '+typeof mentorDetails);
console.log(mentorDetails);

/**
 * To retrive the data from an object we have 2 ways
 *  - .(dot notation)
 *  - [key]
 */

console.log("Mentor name : "+mentorDetails.mentorName);
console.log('Mentor Location : '+mentorDetails['location']);
console.log('Mentor Training Experience is : '+mentorDetails.trainerExperience(2026));
console.log('Mentor first training course is : '+mentorDetails.courses[0]);
console.log('Mentor 2nd commpany name  is : '+mentorDetails.professionalExp[1].companyName);

//  To add a new entry to an object
mentorDetails["Mobile"] = 9841140890;
mentorDetails["location"] = "Bangalore";
console.log(mentorDetails);
mentorDetails.mentorName = "Vijay";
console.log(mentorDetails);
mentorDetails.courses.push("Appium");
console.log(mentorDetails);

console.log("**************Object Methods*************");
console.log("**************Object Keys*************");
const keys = Object.keys(mentorDetails);
console.log(keys);
console.log("**************Object Values*************");
const values = Object.values(mentorDetails);
console.log(values);
console.log("**************Object Entries*************");
const entries = Object.entries(mentorDetails);
console.log(entries);
console.log("**************For In*************");
for (const key in mentorDetails) {
   
    console.log(key+'==>'+mentorDetails[key]);
    
}



