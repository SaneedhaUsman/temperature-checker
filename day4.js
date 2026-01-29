function outer() {
  return function inner() {
    console.log("Hello from inner");
  };
}

 const fn = outer(); 
 fn();  
 
 function sum(a,b){

    return(a+b)
 }

 console.log(sum(5,6));

function MakeMultiplier(x){

return function(y){

   return x*y;}

}
 console.log(MakeMultiplier(3)(6));

 const triple = MakeMultiplier(3);

 console.log(triple(6));

function sayHi (name){

    console.log("hello "+ name);
}
sayHi("Jacob");

function sayHi (name1){

    return function(name2){

      return  "Hello "+ name1 +name2 ;
    };
 }
 console.log(sayHi(John));
 const greet = sayHi("michael");
 console.log(greet("John"));

// for(i=1;i<=5;i++){

//   console.log(i);
// }

// let i= 1;
// while(i<=5){
// console.log(i);
// i++;

// }

// let i = 0;

// do{

//   console.log(i);
//   i++;
// }
//  while(i<6);

// let i = 10;

// do{

//   console.log(i);
//  i++;
// }
//  while(i<6);

// const student = {
// name : "Aloshi",
// age : 20,

// class : 11,

// grade :" A"

// }

// for(let key in student){

// console.log(key, student[key]);

// }


// const numbers = [10,20,30,40];

// for (let value of numbers){

//     console.log(value);
// }


// for( char of "JS") {

//     console .log(char);
// }

// for(let char of "FGHJK"){

//     console.log(char);
// }


// const fruits = ["apple", "banana", "mango"];

// for(let value of fruits){

// console.log(value);

// }

//  for(let i=0;i<fruits.length;i++){

//      console.log(i , fruits[i]);
//  }

// const marks = [78, 45, 92, 30, 66];

// for (let i = 0; i < marks.length; i++) {
//   if (marks[i] >= 50) {
//     console.log("Student", i, "Pass");
//   } else {
//     console.log("Student", i, "Fail");
//   }
// }


// const marks = [50,20,70,49,23,40,39,14];

// for (let i=0;i<marks.length;i++){

//     if(marks[i]>=40){

//        console.log("student",i,"pass");
//     }

//     else{

//         console.log("student",i,"fail");
//     }
// }
 
let day = 1;

switch(day){

    case 1 : console.log("monday");
    break;
    case 2 : console.log("tuesday");
    break;
    case 3 : console.log("wednesday");
    break;
    case 4 : console.log("thursday");
    break;
    case 5 : console.log("friday");
    break;
    case 6 : console.log("saturday");
    break;
    case 7 : console.log("sunday");
}

// let text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// console.log(text.length);

// console.log(text.charAt(24));

// console.log(text.charCodeAt("M"));


    




