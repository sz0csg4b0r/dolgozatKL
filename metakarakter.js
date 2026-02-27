// let minta = /[a-z]/; // bármilyen kisbetű a-z között
// let szoveg = "ezegyszveg"; 

// console.log(szoveg.match(minta));

// let minta2 = /[a-z]/g; // bármilyen kisbetű a-z között
// console.log(szoveg.match(minta2));


// let minta3 = /^[a-z]+$/;
// console.log(szoveg.match(minta3));


let minta4 = /[0-9]/;
let szoveg3 = "Ez 1 szöveg"; 

console.log(szoveg3.match(minta4));


// [a-zA-Z] \w
// [^a-zA-Z] \W - ^tiltás : nem tartalmaz kisbetűt és nagybetű
// [0-9] \d
// [^0-9] \D    - ^tiltás : nem tartalmaz számokat
 
let minta5 = /[a-záéíőúóüöűA-ZÉÁŰÚŐÓÜÖÍ0-9]/g;
//a szöveg "csak" kis és nagybetűket tartalmaz valamint számokat
let szoveg4 = "67 Étterem";
console.log(szoveg4.match(minta5));








