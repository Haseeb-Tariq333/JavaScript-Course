let marks = [20, 15, 15, 14, 10, 25];
console.log(marks);
console.log(marks.length);
console.log(marks[0]);
console.log(marks[4]);
marks[0] = 21;
console.log(marks[0]);

for(let i=0; i<marks.length; i++){
    console.log(marks[i]);
}



let nums = [85, 97, 44, 37, 76, 60];
let sum = 0; 
let avg = 0;

for(let i = 0; i < nums.length; i++){
    sum += nums[i];
}

avg = sum/nums.length;
console.log(avg);


// Question 2

price = [250, 645, 300, 900, 50];

for(let i = 0; i < price.length; i++){
    discount_amount = price[i]/10;
    discounted_price = price[i] - discount_amount;
    price[i] = discounted_price;
}
console.log(price);


let arr = [12,13,15,16,20];
arr.push(20,30);
console.log(arr);

arr.pop();
console.log(arr);


// Practice Problems

let companies = ["Microsoft", "Bloomberg", "Uber", "Google", "IBM", "Netflix"];
companies.push("Amazon");
companies.splice(0,1);
companies.splice(1,1, "OLA");


console.log(companies);
