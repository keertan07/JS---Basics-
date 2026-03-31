//we will never use var because of the issue of block scope and functional scope, it can create bugs in the code and make it difficult to debug.


//var c = 300//global scope
let a = 300
if (true) {//block scope 
    let a = 10
    const b = 20
    console.log("INNER: ", a);
    
}
console.log(a);



// console.log(a);
// console.log(b);
// console.log(c);

//nested function and scope
function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    console.log(website);//out of scope 

     two()
}

one()

if (true) {
    const username = "hitesh"
    if (username === "hitesh") {
        const website = " youtube"
        // console.log(username + website);
    }
    // console.log(website);//error out of scope 
}

// console.log(username);//error out of scope 


// ++++++++++++++++++ interesting ++++++++++++++++++


console.log(addone(5))

function addone(num){
    return num + 1
}



addTwo(5)
const addTwo = function(num){//hoisting 
    return num + 2
}