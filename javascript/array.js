// // let a=[1,2,3,4,5,6,7,8,true,Boolean,"fvddf"]

// let a=[1,2,3,4,5,6,7,8]
// console.log(a.length);
// for(let i=0;i<=a.length;i++){
//     console.log(a[i]);  
// }

// //map method and callback function

// let b=[1,2,3,4,5,6,7,8,9]
// b.map((i,j)=>{
//     console.log(i*2);
// }
// )

// //filter
// let c=[1,2,3,4,5,6,7,8,9]
// let d=c.filter((i)=>{
//     return i>3;
    
    
// })
// console.log(d);

//////////////
let e=[1,2,3,4,5,6,7,8,9]
let f=e.filter((i)=>{
    return i%2==0;
    
    
})
console.log(f);

//reduce
//sum of the number
let sum=0;
sum=e.reduce((previous,current)=>{
    return previous*current;
    
})
console.log(sum);
