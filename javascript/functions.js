function otp(){
console.log("welcome to my world");
}
otp()

//addition
function Add(a,b){
    console.log(a+b);

}
Add(13,23);

//substraction
function Sub(a,b){
    console.log(a-b);

}
Sub(13,23);

//return

function mul(a,b){
    return a+b;

}
let a=mul(12,5);
console.log(a);

console.log("multiplication of a and b :" ,mul(15,5))

//arrow functions or shortand functions
//division
const div=(a,b)=>{
    return a+b
}
console.log("division of a + b :" ,div(19,56));

//...are rest parameters
function  bdd(a,b,...c){
    console.log(a,b,c);
    
}
bdd(1,2,34,5,5,5,6)