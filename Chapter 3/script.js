// ------ lOOPS -------- //

// For loop

for (let i = 0; i<5; i++){
    console.log("HELLO!!")
}

// Multiplication table 
for (let a = 1; a <=5; a++){
    console.log("Multiplication Table for ", a, " : ");
    for (let num = 1; num <= 10; num++){
    console.log(a, " x ", num, " = ", a*num);
    }
}

// Sum of numbers upto a specefic number
let sum = 0;
let num = 10;
for (let i = 0; i<num; i++){
    sum += i;
}
console.log(sum);



// While Loops 
let i = 0;
while(i<10){
    console.log("hello");
    i++;
}


// For loops for strings
let str1 = "Haseeb";
for (let i of str1){
    console.log(i);
}

let marks = [1,2,3,4,5];
for (let i in marks){
    console.log(marks[i]);
} 

// Practice questions

for (let i = 0; i <= 100; i++){
    if(i%2 == 0){
        console.log(i);
    }
}



/// Question 2////

// number = prompt("Enter a number : ");
let number = 10;    
let gameNum = 25

if(number == gameNum){
    console.log("You enteres the correct number");
} else if(number > gameNum){
    console.log("You enteres greater number");
} else if(number < gameNum ){
    console.log("Your enter a lesser number");  
}




// Strings

let str = "Haseeb Tariq";
console.log(str.length);
console.log(str[0]);
console.log(str[-1]);

//escape chars = \n, \t, 

// string methods
console.log(str.toLowerCase());
console.log(str.toUpperCase());
console.log(str.trim());

console.log(str.slice(2,7));
console.log(str.concat(str1));
console.log(str.charAt(1));
console.log(str.replace("e", "m"))



// Practice Problems 
fullName = prompt("Enter your fullname = ");


endNum  = fullName.length
fullName = fullName.trim();
fullName = fullName.replaceAll(" ", "");
fullName = fullName.toLowerCase();
fullName = fullName.concat(endNum);


symbol = "@";

fullName = symbol.concat(fullName);
console.log(fullName);
