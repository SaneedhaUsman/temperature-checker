const temperatures = [24,56,78,12,-6,33,44,0,-2,-4,6,9];

let i=0;

while(i<temperatures.length){

    if(temperatures[i]>=50){

console.log("Day" , i ,": Heat Alert 🔥")

    }
    else if(temperatures[i]>=20){

        console .log ("day",i,": Nice Weather 🌤️")
  } 
  else if(temperatures[i]>=10){

    console.log("day",i,": It's  cold ❄️")
  }

  else if(temperatures[i]<=0){

    console .log ("day",i,": It's freezing 🥶")
 
  }
  else{
         console .log ("day",i,": It's very cold 🧊")

  }


     i++;


   }
 
 

// const temperatures = [24,56,78,12,-6,33,44,0,-2,-4];

// let i = 0;

// while (i < temperatures.length) {

//   if (temperatures[i] >= 50) {
//     console.log("Day", i, ": Heat Alert 🔥");
//   }
//   else if (temperatures[i] < 0) {
//     console.log("Day", i, ": It's freezing 🥶");
//   }
//   else if (temperatures[i] < 20) {
//     console.log("Day", i, ": It's cold ❄️");
//   }
//   else {
//     console.log("Day", i, ": Nice Weather 🌤️");
//   }

//   i++; 
// }

// const temperatures = [24,56,78,12,-6,33,44,0,-2,-4];

// let i = 0;

// while (i < temperatures.length) {

//   if (temperatures[i] >= 50) {
//     console.log("Day", i, ": Heat Alert 🔥");
//   }
//   else if (temperatures[i] < 0) {
//     console.log("Day", i, ": It's freezing 🥶");
//   }
//   else if (temperatures[i] < 20) {
//     console.log("Day", i, ": It's cold ❄️");
//   }
//   else {
//     console.log("Day", i, ": Nice Weather 🌤️");
//   }

//   i++;
// }

