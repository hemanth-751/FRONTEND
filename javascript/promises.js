const p = new Promise((resolve,rejected)=>{
if(10>5){
resolve("it is greater");
}
else{
    rejected("it is not greater");
}
})
p.then((msg)=>{
    console.log(msg);
})
p.catch((err)=>{
    console.log(err);
})
