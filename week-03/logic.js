const mark = 80;
console.log(mark);

if(mark >= 75) {
    console.log("Distinction");
} else if (mark >= 60) {
    console.log("You passed the exam.");
} else {
    console.log("You failed the exam.");
}
// FizzBuzz
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }
}
// Multiplication table for 7
for (let i = 1; i <= 12; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}

let balance = 1000;
let months = 0;

while(balance < 2000) {
    balance = balance * 1.1;
    months++;
    console.log(`Balance: ${balance}`);
}
console.log(`Doubled after ${months} months`);
// FizzBuzz plan
// Go through the numbers 1 to 100
// If the number is divisible by 3 and 5, print "Fizzbuzz"
// Otherwise, if the number is divisible by 3, print "Fizz"
// Otherwise, if the number is divisible by 5, print "Buzz"
// Otherwise, print the number itself