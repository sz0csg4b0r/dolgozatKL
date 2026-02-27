//
// . + ? * 
//
// 2, 5 

let minta = /ba{2,5}/;
let minta2 = /ba{2,5}[^a]/;
let szoveg = 'banán';
let szoveg2 = 'baaaaaanán';

console.log(szoveg.match(minta));

console.log(szoveg2.match(minta));
console.log(szoveg2.match(minta2));