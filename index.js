// console.log("hello world");

// let a = 71;
// let b = 121;

// console.log(a < b ? "Correct" : "Incorrect");

// let a = 2;
// let b = 5;

// console.log(a + b);


// let num = 4567;
// let res = num / 1000;
// console.log(Math.floor(res));

// let x = 5;
// if(x > 10){
//     console.log('x is greater than 10 ');
// }
// else if (x <= 10) {
//     console.log('x is less than or equal 10');

// }
// else  {
//     console.log('x is less than or equal 10');

// }

let marks = 30;
let grade;
switch(true){
    case marks >= 41 && marks <= 50:
        grade = "A";
        break;
    case marks >= 31 && marks <= 40:
        grade = "B";
        break; 
        
    case marks >= 21 && marks <= 30:
        grade = "C";
        break; 
    case marks >= 11 && marks <= 20:
        grade = "D";
        break; 
    case marks >= 0 && marks <= 10:
        grade = "E";
        break;
        default:
            grade = "Invalid Number"
            break;

}
console.log(grade);




