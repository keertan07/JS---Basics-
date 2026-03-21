// array
//collection of multiple values in a single variable, mix of data types, ordered collection of data, mutable (can be changed), indexed (can access by index)
const myArr = [0, 1, 2, 3, 4, 5]
const myArr3 = [0, 1, 2, 3, 4, 5, true , "hitesh" ]

const myHeors = ["shaktiman", "naagraj"]

const myArr2 = new Array(1, 2, 3, 4)
console.log(myArr[1]);

// Array methods

myArr.push(6)
myArr.push(7)
myArr.pop()//will remove the last element of the array

myArr.unshift(9)//will add an element at the beginning of the array
myArr.shift()//will remove the first element of the array


//some quentioneer methods 
console.log(myArr.includes(9));
console.log(myArr.indexOf(3));

const newArr = myArr.join()

console.log(myArr);
console.log( newArr);


//slice, splice

console.log("A ", myArr);

const myn1 = myArr.slice(1, 3)//will return a copy of the array from index 1 to index 3 (not including index 3)

console.log(myn1);
console.log("B ", myArr);


const myn2 = myArr.splice(1, 3)//will remove the elements from index 1 to index 3 (not including index 3) and return the removed elements
console.log("C ", myArr);
console.log(myn2);

// 1. splice maupupulate the original array and return the removed elements, while slice will return a new array without modifying the original array.
// 2. in splice last range is included but in slice last range is not included.