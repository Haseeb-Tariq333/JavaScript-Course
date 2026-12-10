let a = 5;
let b = 10;

//Operators
console.log("Addition: a+b = ", a+b);
console.log("Substraction a-b = ", a-b);
console.log("Multiplication a*b = ", a*b);
console.log("Division a/b = ", a/b);
console.log("Power a^b = ", a**b);

let cond1 = a > b;
let cond2 = a < b;
console.log("a && b = ", cond1 && cond2); // Both should be true
console.log("a || b = ", cond1 || cond2 ); // Only one should be true

// Practice If-else statements

console.log("Enter your choice = ");
let choice = "Division";

if (choice == "Addition"){
    console.log(a+b);
}
else if (choice == "Subtraction"){
    console.log(a-b);
}
else if(choice == "Multiplication"){
    console.log(a*b);
}
else if(choice == "Division"){
    console.log(a/b);
}

// Ternanry Operators
let age = 25;
result = age >= 18 ? "Adult" : "Not Adult";
console.log(result);


let num = 1234;
answer = num%2 === 0 ? "EVEN" : "ODD";
console.log(answer);


let x = 10;
let y = 20;
answer = choice == "Addition" ? x+y : x-y;
console.log(answer);

// Switch and Case Statements

ans = "mangoes";
switch (ans){
    case "apple":
        console.log("You got 3 apples");
    break;
    case "banana":
        console.log("You got 10 bananas");
    break;
    case "mangoes":
    case "papayas":
        console.log("You get no mangoes neither papayas");
    break;
    default:
        console.log("Give me your ans bruh!");
}



//Practice q1

let number = prompt("Enter a number : ");

check = number%5 === 0 ? console.log("Number is multiple of 5") : console.log("Number is not a multiple of 5");



//Practice Q2
let marks = 102;

if (marks >= 85 && marks <= 100){
    console.log("You got an A+ grade");
} else if (marks >= 80 && marks < 85){
    console.log("You got an A grade");
}else if (marks >= 75 && marks < 80){
    console.log("You got a B+ grade");
} else if(marks >= 70 && marks < 75){
    console.log("You got a B grade");
}else if (marks >= 65 && marks < 70){
    console.log("You got a C+ grade");
}else if(marks >= 60 && marks < 65){
    console.log("You got a C grade");
}else if(marks >= 55 && marks < 60){
    console.log("You got a D+ grade");
}else if(marks >= 50 && marks < 55){
    console.log("You got a D grade");
}else if(marks >= 0 && marks < 50){
    console.log("You got an F grade");
} else if(marks < 0 || marks > 100){
    console.log("Invalid marks");
}