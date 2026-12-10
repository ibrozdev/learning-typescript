// =========================================
// Part A — Objects
// =========================================

const leaner = {
    fullName : "ibrahim hassan ahmed",
    age: 27,
    country: "Somalia",
    isLearning: true,
    courseName: "TypeScript",
    email: "ibrahim.hassan@example.com"
}
//  1. 


// 2.








// 1. Access three properties using dot notation.
console.log(leaner.fullName);
console.log(leaner.courseName);
console.log(leaner.country);
// 2. Access two properties using bracket notation.
console.log(leaner["fullName"]);
console.log(leaner["courseName"]);
// 3. Change the learner's age.
leaner.age= 28;

// 4. Add an email property.


// 5. Try assigning a string to the age property and observe the compiler error.
// leaner.age = "twenty-eight";


// =============================
// Part B — Arrays
// =============================

const technologies = [
    "JavaScript",
    "TypeScript",
    "Node.js"
];

console.log("Original:", technologies);

// Add React
technologies.push("React");

console.log("After push:", technologies);

// Remove last element
const removedTechnology = technologies.pop();

console.log("Removed:", removedTechnology);
console.log("After pop:", technologies);


// Scores

const scores = [85, 90, 95];

scores.push(100);

const doubledScores = scores.map(score => score * 2);

const highScores = scores.filter(score => score > 85);

console.log("Original scores:", scores);
console.log("Doubled scores:", doubledScores);
console.log("High scores:", highScores);



// =============================
// Part C — Explain what you learned
// =============================



// Answer these questions in your own words:
// 1. What is an object in JavaScript?
    // An object is a collection of related data and functionality stored as key-value pairs. Keys (properties) are strings or Symbols, and values can be any data type—including numbers, strings, arrays, functions (methods), or other objects.
// 2. What is the difference between dot notation and bracket notation?
    // Both access or modify object properties, but they differ in syntax and flexibility:
// 3. Why can we modify an object declared with const?
    // const prevents reassigning the variable reference, not mutating the object's contents. When you declare const obj = { a: 1 }, the variable holds a fixed memory reference (pointer) to that object. You can freely add, update, or delete properties inside that memory location, as long as you do not try to point the variable to a completely new object (obj = { b: 2 }).
// 4. What does string[] mean in TypeScript?
    // string[] defines an array type that can only contain string elements. TypeScript will throw a compile-time error if you try to push or assign a number, boolean, or any non-string value into it.
// 5. What is the difference between map() and filter()?
    // Both are non-mutating array methods that return a new array, but they serve different purposes:
    // map() transforms every element: It runs a function on each item and returns a new array of the exact same length containing the transformed values.
    [1, 2, 3].map(n => n * 2); // [2, 4, 6]
    //filter() selects specific elements: It tests each item against a condition (returning true or false) and returns a new array containing only the original items that passed, usually resulting in a shorter array.
    [1, 2, 3, 4].filter(n => n > 2); // [3, 4]
