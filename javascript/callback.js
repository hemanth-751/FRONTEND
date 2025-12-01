function A(){
    console.log("welcome to my world");
    
}
function B(name,callback){
    console.log(name);
    callback();
}
B("rooman",()=>{ 
    console.log("whello everyone")
})
 
setTimeout(()=>{
    console.log("hello everyone");
    
},3000)

//
console.log(1);
console.log(2);
setTimeout(()=>{
    console.log(3)
},3000)//it will take 3 sec to execute
console.log(4);
console.log(5);


