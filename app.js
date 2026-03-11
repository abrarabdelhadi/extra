// Q2
let num2 = prompt("Q2: Enter a number:");
alert("You entered: " + num2);

// Q3
let a3 = Number(prompt("Q3: Enter first number:"));
let b3 = Number(prompt("Q3: Enter second number:"));
let asc = a3 < b3 ? [a3, b3] : [b3, a3];
alert("Ascending order: " + asc.join(", "));

// Q4
let a4 = Number(prompt("Q4: Enter first number:"));
let b4 = Number(prompt("Q4: Enter second number:"));
let larger = a4 > b4 ? a4 : b4;
alert("Larger number is: " + larger);

// Q5
let a5 = Number(prompt("Q5: Enter first number:"));
let b5 = Number(prompt("Q5: Enter second number:"));
alert("Sum = " + (a5 + b5));

// Q6
let num6 = Number(prompt("Q6: Enter a number between 1 and 9:"));
let word;
switch(num6) {
    case 1: word = "ONE"; break;
    case 2: word = "TWO"; break;
    case 3: word = "THREE"; break;
    case 4: word = "FOUR"; break;
    case 5: word = "FIVE"; break;
    case 6: word = "SIX"; break;
    case 7: word = "SEVEN"; break;
    case 8: word = "EIGHT"; break;
    case 9: word = "NINE"; break;
    default: word = "PLEASE TRY AGAIN";
}
alert(word);