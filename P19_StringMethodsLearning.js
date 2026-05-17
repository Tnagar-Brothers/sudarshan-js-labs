/**
 * String
 *      -> Sequance of characters or array of characters
 *      -> Diff ways of declaring the string
 *          - ''
 *          - ""
 *          - `` (backtick)
 * 
 * Escape Sequance
 * ===============
 *      --> \n (new line)
 *      --> \t (Tab space or 8 space)
 *      --> \\ (back slash)
 */

console.log('I am student of "KV Info Tech", and trained by "Mathan".');
const institueName = "KV Info";
let firstLetter = institueName[0];
let lastLetter = institueName[institueName.length - 1];
console.log('First Letter is : '+firstLetter);
console.log('Last Letter is : '+lastLetter);

console.log("To lower case : "+institueName.toLowerCase());
console.log("To upper case : "+institueName.toUpperCase());
console.log('Include method : '+institueName.includes("Info"));
console.log('Sub String method : '+institueName.substring(3));
console.log('Sub String method : '+institueName.substring(3,6));

console.log('Starts With : '+institueName.startsWith("KV"));
console.log('Starts With : '+institueName.startsWith("KV",3));
console.log('Ends With : '+institueName.endsWith("fo"));
console.log('Replace method : '+institueName.replace('Info','INFO'));

let date = "17-05-2026";
let dateSplit = date.split('-');
console.log(dateSplit[1]);

let dateSplitChar = date.split('');
console.log(dateSplitChar);

console.log('Repeate method : '+institueName.repeat(5))