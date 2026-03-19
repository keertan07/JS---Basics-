/*1.there are two types of data-primitive and nonprimitive 
primitive data types are- number, string, boolean, null, undefined and symbol
non primitive data type is object
2. the difference is of call by value and call by reference, call by value is for primitive data types and call by reference is for non primitive data types, in call by value a copy of the value is created and stored in a different memory location, so when we change the value of one variable it does not affect the other variable, but in call by reference both variables point to the same memory location, so when we change the value of one variable it also changes the value of the other variable because both variables are pointing to the same memory location.
*/

//jis trh se data ko memory mein  rkha jata h and acces kiya jata h us basis pr 2 hote h primitive and non primitive

// #PRIMITIVE


//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 3456543576654356754n



// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3



//TYPES OF MEMORY - stack and heap
/* 
stack - used in all primitive data types 
heap - in non primitive 
*/

let youtubename="hiteshchoudhary"
let anothername = youtubename
console.log(anothername);
youtubename="BOOGEYMAN"
console.log(youtubename); // it will not change because it is stored in different memory location
console.log(anothername); // it will not change because it is stored in different memory location


let user={
    email:"user@gmail.com",
    upi:"1234"
}
let user2=user
user2.email="admin@gmail.com"
console.log(user.email);
console.log(user2.email);// it will change because both user and user2 are pointing to the same memory location
