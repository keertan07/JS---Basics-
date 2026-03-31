//Immediately invoked function expression (IIFE), it is a function that is executed immediately after it is defined, it is used to create a new scope and avoid polluting the global scope, it is also used to create a private variable that cannot be accessed from outside the function


//global scope ke pollution se bachne ke liye IIFE ka use kiya jata hai , kyuki ho skta hai ki humari website me bahut sare functions ho aur unke andar bahut sare variables ho, to agar hum unhe global scope me define karte hai to wo sabhi variables global scope me chala jayega aur wo sabhi variables ek dusre ke sath conflict kar sakte hai, to isliye IIFE ka use kiya jata hai taki hum apne variables ko private bana sake aur unhe global scope me na le jaye


// Immediately Invoked Function Expressions (IIFE)

// ()() , first parenthesis is used to define the function and second parenthesis is used to invoke the function immediately after it is defined

(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('hitesh')


//do IIFE ek saath likhne ke liye first vaale ke end mein ; (semicolon) lgte h.