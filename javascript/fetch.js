const a= await fetch("https://dummyjson.com/users")
const res=await a.json()
console.log(res);