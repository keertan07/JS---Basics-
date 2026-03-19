//simple camparisons
console.log(2>1);
console.log(2>=1);
console.log(2<1);
console.log(2<=1);
console.log(2==1);
console.log(2!=1);

//camparison of string with numbers
//here js automatically converts string to number and then compares
// console.log("2" > 1);
// console.log("02" > 1);

/*
The reason is that an equality check == and comparisons > < >= <= work differently.
Comparisons convert null to a number, treating it as 0.
That’s why (3) null >= 0 is true and (1) null > 0 is false.
*/

//note , we have to avoid these type of conversions , like null and undefined to number, because it can give unexpected results, so we should use strict equality check === instead of == to avoid type conversion and get expected results
console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);

console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined < 0);

//normal equality check, this will give result true as it does type conversion and then check
console.log('2'==2);


// === strict check does not do type conversion, it checks both value and type
console.log("2" === 2);
