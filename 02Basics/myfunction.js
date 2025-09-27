// correct way of declaring a function in typescript
function sum(num1, num2) {
    return num1 + num2;
}
//default value function declaration 
var userDetails = function (name, id, ispaid) {
    if (ispaid === void 0) { ispaid = false; }
};
userDetails("rachit", 10); // it is not giving error even if i didnt provide the value for ispaid because it is by default there 
// till now all the methods we declared are only using type safed parameters the return value is still not type safed 
// so lets go ahead and declare a full type safed function with both parameters and return type being type safed 
// normal function 
function getGreetings(greeting) {
    return "hey rachit ".concat(greeting);
}
getGreetings("good morning");
// arrow function
var getGreetingsarrow = function (greeting) {
    return "hey rachit ".concat(greeting);
};
getGreetingsarrow("good evening");
// one o=example of type string type inference is a array mapping 
var nums = [1, 2, 3];
nums.map(function (num) {
    console.log(num);
});
var names = ["rachit", "kartik", "Ayush"];
names.map(function (name) {
    return name;
});
