const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);//thsi keyword refers to the objectfrom which it is called, in this case it is user object so this.username will give us the username of the user object
        console.log(this);
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);

// function chai(){
//     let username = "hitesh"
//     console.log(this.username);
// }

// chai()

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);/ we cannot use this in function expression because it will refer to the global object and not the function itself
// }

//ARROW FUNCTION :
//does not have its own this keyword, it inherits the this keyword from the parent scope, in this case it will refer to the global object and not the function itself
const chai =  () => {
    let username = "hitesh"
    console.log(this);
}
// chai()



//explicite return:
// const addTwo = (num1, num2) => {// when return keyword is used , ans curly braces used
//     return num1 + num2
// }

//Implicite return:
// const addTwo = (num1, num2) =>  num1 + num2// when curly bracket are not used 
// const addTwo = (num1, num2) => ( num1 + num2 )//or when smily bracket are used

const addTwo = (num1, num2) => ({username: "hitesh"})


console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach(  ()=>()  )