// correct way of declaring a function in typescript
function sum (num1:number , num2:number){ 
    return num1 + num2 
}


//default value function declaration 
let userDetails = (name:string,id:number,ispaid:boolean=false) =>{}

userDetails("rachit" , 10 ) // it is not giving error even if i didnt provide the value for ispaid because it is by default there 


// till now all the methods we declared are only using type safed parameters the return value is still not type safed 
// so lets go ahead and declare a full type safed function with both parameters and return type being type safed 

// normal function 
function  getGreetings (greeting : string):string{ // here function will only return value of type string
    return `hey rachit ${greeting}`
}
getGreetings("good morning")

// arrow function
let getGreetingsarrow = (greeting:string):string =>{
    return `hey rachit ${greeting}`
}

getGreetingsarrow("good evening")

// one o=example of type string type inference is a array mapping 

let nums = [1,2,3]
nums.map((num)=>{ // typescript automatically inference the num type to be a number because array nums is consist of numbers 
    console.log(num)
})

let names =["rachit" , "kartik" , "Ayush"]

names.map((name):string=>{// here also typescript automatically finds that name is of string type and this method we make the return type also type safe
    return name
})





