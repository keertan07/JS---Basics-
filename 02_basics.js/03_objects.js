//object made from constructor will be singleton but if we declare object like literals then singleton wont be formed
//object is a collection of key value pairs, unordered collection of data, mutable (can be changed), not indexed (cannot access by index)

//if declared like literals then singleton wont be formed 
// singleton
// Object.create//(constructor)

// object literals

const mySym = Symbol("key1")


const JsUser = {
    name: "Hitesh",
    "full name": "Hitesh Choudhary",
    [mySym]: "mykey1",//suntex for symbol key in object
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])//both are same but second one is used when we have space in key or when we want to access key dynamically
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])
// console.log(typeof (JsUser[mySym]))


JsUser.email = "hitesh@chatgpt.com"//value can be changed in object overwriting the existing value
// Object.freeze(JsUser)
JsUser.email = "hitesh@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());