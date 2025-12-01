//if statement
let age = 18;
if (age >= 18) {
    console.log("eligible");

}

//if else statement
let age_ = 18;
if (age_ >= 18) {
    console.log("eligible");
}
else {
    console.log("not eligible");

}


//else if statement
let experience = 3;
if (12 > 1) {
    console.log("apply1");
}
else if (5 > 0) {
    console.log("apply2");
}
else if (experience = 3) {
    console.log("apply3");

}

//nested if
if (10 > 9) {
    console.log("hello");
    if (11 < 22) {
        console.log("byeu");

    }
}

//loops
//for loop
for (let a = 1; a <= 10; a++) {
    console.log(2 * a);

}

//nested loop
for (let i = 1; i <= 20; i++) {
    for (let j = 1; j <= 10; j++) {
        console.log(i * j);

    }
    console.log("--------------")
}

//while loop
let x=1;
while(x<=5){
    console.log("hello everyone");
    x++;
    
}

//prime number or not
let b=7;
let count=0;
for(let y=1;y<=b;y++){
    if(b%y==0){
        count++;
    }
}
if(count==2){
    console.log("prime number");
    
}
else{
    console.log("not prime number");
    
}

//do while loop

do{
    console.log("hello");
    
}while(1<0);