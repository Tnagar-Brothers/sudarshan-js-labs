/**
 * Map : 
 *      --> Map will store the data in the form of Key-Value pair.
 *      --> In Map key should not be duplicated whereas value can be duplicated.
 * 
 * Diff between Object and Map
 *      -->  In Object Key should be a String and value can be any data type (number,array,object)
 *      -->  In Map Key and value can be any data type (number,array,object)
 *      --> In map we can not pass the value as a function
 */

let mapMentorDetails = new Map(); 
mapMentorDetails.set('Name','Mathan');
mapMentorDetails.set(1,'Manual Testing');
mapMentorDetails.set(2,'QTP');
mapMentorDetails.set(3,'Selenium');
mapMentorDetails.set(4,'Rest Assure');
mapMentorDetails.set(5,'Playwright');
mapMentorDetails.set("Year",2015);
console.log("Type of map is : "+typeof mapMentorDetails);
console.log(mapMentorDetails);

/**
 * To Retrive value from the map
 */

console.log("Training Started from : "+mapMentorDetails.get("Year"));
console.log("Current Training course is : "+mapMentorDetails.get(5));
console.log("Length of a map is : "+mapMentorDetails.size);

console.log("***************For Of***************");
for (const entry of mapMentorDetails) {
    console.log(entry);
}
console.log("***************May Keys***************");
for (const key of mapMentorDetails.keys()) {
    console.log(key)
}
console.log("***************Value Keys***************");
for (const value of mapMentorDetails.values()) {
    console.log(value)
}

