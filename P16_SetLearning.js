/**
 * Set :
 *      - Set is the data structure which is used to store the unique values
 *      - Set is mainly used to store and retrive the values
 */

let menus = new Set(['Idly','Dosa','Egg Dosa','Podi Dosa','Chapathi','Poori','Pongal','Dosa','Idly']);
console.log("Type f Menu is : "+typeof menus);
console.log(menus);
menus.add('Idiyappam');
console.log(menus);
menus.delete('Poori');
console.log(menus);
console.log('Size of a set is : '+menus.size);
console.log('Is element presence : '+menus.has('Dosa'));
console.log("************For Of*************");
for (const menu of menus) {
    console.log(menu);
}
