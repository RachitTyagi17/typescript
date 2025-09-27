const user = {
    name:"Rachit",
    email:"Rachit@gmail.com",
    isActive:true
} 

function createUser({name , isPaid} : {name:string,isPaid:boolean}){

}



let newUser = {name:"rachit" , isPaid:false , email:"Rachityagi850@gmail.com"}

createUser({name:"rachit" , isPaid:false , })
createUser(newUser)

 function createCourse():{name:string,price:number}{
    return {name:"reactjs" , price:100}
 }

 type user2 = {
  readonly id:string,
    name:string,
    email:string,
    iscreditcard?:boolean,
 }

 let myUser : user2 = {
    id:"12345",
    name:"rachit",
    email:"r@r"
 }

 type cardnumber = {
    cardnumber:string
 }

 type cardexpiry = {
    cardexpiry:string
 }


 type carddetails = cardnumber & cardexpiry &{
    cardcvv :string
 }

//  myUser.id="r@r" this will give error because id is set to readonly and a readonly can not be changed







export {}


