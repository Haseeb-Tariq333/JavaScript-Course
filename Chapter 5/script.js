function myFunction(msg){
    console.log(msg);
}


myFunction("My name is haseeb tariq");


function sum(a,b){
    console.log(a+b);
}

sum(4,5);

function mul(a,b){
    m = a*b;
    return m;
}

console.log(mul(2,10));


// Arrow Function
const add = (a,b) => {
    console.log(a+b);
}

add(5,5);



const arrowMul = (a,b) => {
    console.log(a*b);
};

arrowMul(2,10);


const arrowfunc = (a, b) => {
    console.log(a*b);
}; 


//Practice

function vowvelCount(str) {
    console.log(str)
    let vowvel = str.replace("aeiou", "");
    countVowvel = str.length - vowvel.length
    console.log(countVowvel)
}

vowvelCount("Haseeb");

let count = 0;

function practice(word){
    let word1 = word.toLowerCase();
    for(let i = 0; i < word.length; i++){
    if(word1[i] === "a" || word1[i] === "e" || word1[i] === "i" || word1[i] === "o" || word1[i] === "u")
            count++;
    }
    console.log(count);
}
practice("JAvaScript");

// For each Functions

console.log("For each function")
let arr = [1,2,3,4,5];

arr.forEach(function printVal(val){
    console.log(val**2);
});

// Array Methods 
// maps
let nums = [10,20,30,40,50];
nums.map((val) => {
    console.log(val);
})
// filter method
let evenarr = nums.filter((val) => {
    return val%2 === 0  ;
})
console.log(evenarr);


// reduce method
let output = nums.reduce((prev, crr) => prev = prev + crr);
console.log(output/nums.length);



//Practice Question

let marks = [200, 25,34, 554,32,23];

let ninetyPlus = marks.filter((val) => {
    return val > 90;
})
console.log(ninetyPlus);



// Question 2 

let input = prompt("Enter a number");
let arr2 = [];

for(let i = 1; i <= input; i++){
        arr2.push(i);
}
console.log(arr2);

let sumArr = arr2.reduce((prev, crr) => {
    return prev + crr;
})
console.log(`Sum of array integers =  ${sumArr}`);

let prodArr = arr2.reduce((prev, crr) => {
    return prev*crr;
})
console.log(`Product of array intgers = ${prodArr}`);