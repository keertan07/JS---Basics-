let score='33abc'
let score2=null
let score3=undefined
let score4=true
let score5="keertan"

console.log(typeof score);
console.log(typeof (score));

let valueInNumber=Number(score) // convert string to number
console.log(valueInNumber); //output is nan ie not a number because string is not pure number
console.log(typeof valueInNumber);

//conversions:
//"33"=>33
//"33abc"=>nan
//true=>1, false=>0

let isloggedIN = 1
let booleanIsLoggedIn=Boolean(isloggedIN) // convert number to boolean
console.log(booleanIsLoggedIn);

//in boolean coversion 
//1=>true
//0=>false
//""=>false
//"hitesh"=>true


let stringNumber = String(someNumber)
console.log(stringNumber);
console.log(typeof stringNumber);

// *********************** Operations ***********************

let value = 3
let negValue = -value
// console.log(negValue);

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);
// console.log(2/3);
// console.log(2%3);

let str1 = "hello"
let str2 = " hitesh"

let str3 = str1 + str2
// console.log(str3);

// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + 2 + 2);
// console.log(1 + 2 + "2");

// console.log( (3 + 4) * 5 % 3);

// console.log(+true);
// console.log(+"");

let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
++gameCounter;
console.log(gameCounter);

// link to study
// https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion