const name="keertan"
const repocount=50
console.log(name + repocount+" value");//not the most optimal method 

//string interpolation
console.log(`hello my name is ${name} and my repo count is  ${repocount}`);//backtricks , modern method 

//run this in the console og chrome to see the difference between string and string object
const gamename = new String("pubg")
console.log(gamename[0]);
console.log(gamename.__proto_); // it is an object and it has properties and methods like length, indexOf, etc

//some methods of prototype
console.log(gamename.length);
console.log(gamename.toUpperCase);

