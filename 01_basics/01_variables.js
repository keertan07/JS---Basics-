const accountId=144553
let accountEmail="keertancr7@gmail.com"
var accountPassword="123456"
accoiuntCity="Bangalore"

//accountId=123456
//(accountid is assignes as a constant variable and cannot be changed)
console.log(accountId);

// it means the rest can be changed 
// table is used to print the data in a tabular format all at onces
accountEmail="123@gmail.com"
accountPassword="654321"
accountCity="Mumbai"   
console.table([accountId,accountEmail,accountPassword,accountCity])

/*
prefer not to use var , becuase of the issue of block scope and functional scope, it can create bugs in the code and make it difficult to debug.
*/