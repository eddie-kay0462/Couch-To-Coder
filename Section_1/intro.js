// ========================================
// COUCH TO CODER 2025 - SECTION 1: INTRO
// ========================================
// Welcome to your coding journey! 🚀
// This file will teach you the basics of JavaScript

// ========================================
// 1. WHAT IS JAVASCRIPT?
// ========================================
// JavaScript is a programming language that makes websites interactive.
// It runs in your web browser and can also run on servers (Node.js).

// ========================================
// 2. YOUR FIRST CODE - COMMENTS
// ========================================
// Comments are notes in your code that don't run
// They help you and others understand what your code does

// This is a single-line comment
/* This is a 
   multi-line comment */

// ========================================
// 3. VARIABLES - STORING INFORMATION
// ========================================
// Variables are like boxes that store information

// Creating variables (3 ways):
let myName = "Coder";           // Can be changed later
const myAge = 25;               // Cannot be changed (constant)
var oldWay = "not recommended"; // Old way, avoid using

// ========================================
// 4. DATA TYPES
// ========================================
// Different types of information you can store

// Strings (text)
let firstName = "John";
let lastName = 'Doe';           // Single or double quotes work
let greeting = `Hello ${firstName}!`; // Template literal (fancy string)

// Numbers
let age = 25;
let price = 19.99;
let temperature = -5;

// Booleans (true/false)
let isStudent = true;
let isWorking = false;

// Arrays (lists)
let colors = ["red", "green", "blue"];
let numbers = [1, 2, 3, 4, 5];

// Objects (collections of related data)
let person = {
    name: "Alice",
    age: 30,
    city: "New York"
};

// ========================================
// 5. PRINTING TO CONSOLE
// ========================================
// This is how you see your code working

console.log("Hello, World!");           // Basic printing
console.log("My name is:", firstName);  // Printing variables
console.log("I am", age, "years old");  // Multiple items

// ========================================
// 6. BASIC OPERATIONS
// ========================================

// Math operations
let a = 10;
let b = 5;

console.log("Addition:", a + b);        // 15
console.log("Subtraction:", a - b);     // 5
console.log("Multiplication:", a * b);  // 50
console.log("Division:", a / b);        // 2
console.log("Remainder:", a % b);       // 0 (modulo)

// String operations
let firstName2 = "Jane";
let lastName2 = "Smith";
let fullName = firstName2 + " " + lastName2;  // String concatenation
console.log("Full name:", fullName);

// ========================================
// 7. COMPARISONS
// ========================================
// Comparing values

let x = 5;
let y = 10;

console.log("Is x equal to y?", x === y);     // false
console.log("Is x less than y?", x < y);      // true
console.log("Is x greater than y?", x > y);   // false
console.log("Is x not equal to y?", x !== y); // true

// ========================================
// 8. CONDITIONAL STATEMENTS
// ========================================
// Making decisions in your code

let userAge = 18;

if (userAge >= 18) {
    console.log("You are an adult!");
} else if (userAge >= 13) {
    console.log("You are a teenager!");
} else {
    console.log("You are a child!");
}

// ========================================
// 9. FUNCTIONS
// ========================================
// Reusable blocks of code

// Basic function
function sayHello() {
    console.log("Hello there!");
}

// Function with parameters
function greet(name) {
    console.log("Hello, " + name + "!");
}

// Function that returns a value
function addNumbers(num1, num2) {
    return num1 + num2;
}

// Calling functions
sayHello();
greet("Bob");
let result = addNumbers(5, 3);
console.log("5 + 3 =", result);

// ========================================
// 10. LOOPS
// ========================================
// Repeating code

// For loop
console.log("Counting from 1 to 5:");
for (let i = 1; i <= 5; i++) {
    console.log("Number:", i);
}

// While loop
console.log("Counting down from 3:");
let count = 3;
while (count > 0) {
    console.log("Count:", count);
    count--;
}

// ========================================
// PRACTICE EXERCISES
// ========================================

// Exercise 1: Create variables for your information
// TODO: Replace these with your actual information
let yourName = "Your Name Here";
let yourAge = 0;
let yourFavoriteColor = "Your favorite color";

console.log("My name is", yourName);
console.log("I am", yourAge, "years old");
console.log("My favorite color is", yourFavoriteColor);

// Exercise 2: Create a function that calculates your age in days
function calculateAgeInDays(ageInYears) {
    return ageInYears * 365;
}

let ageInDays = calculateAgeInDays(yourAge);
console.log("You are approximately", ageInDays, "days old!");

// Exercise 3: Create an array of your hobbies
let hobbies = ["coding", "reading", "gaming"]; // Add your hobbies here
console.log("My hobbies are:", hobbies);

// Exercise 4: Loop through your hobbies
console.log("My hobbies:");
for (let i = 0; i < hobbies.length; i++) {
    console.log((i + 1) + ". " + hobbies[i]);
}

// ========================================
// NEXT STEPS
// ========================================
// 1. Run this file with Node.js: node intro.js
// 2. Try changing the values in the exercises
// 3. Experiment with the code
// 4. Move on to Section 2 when ready!

console.log("\n🎉 Congratulations! You've completed Section 1!");
console.log("You now know the basics of JavaScript!");
console.log("Keep practicing and happy coding! 💻");
