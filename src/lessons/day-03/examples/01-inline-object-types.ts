/**
 * Day 03 — Lesson 01
 * Example 01: Inline Object Types
 */

// ========================================
// Part A — Explicit Object Type Annotation
// ========================================

const leaner : {
    fullName : string,
    age : number,
    isLearning : boolean,   
    country: string,
    courseName : string 

} = {
    fullName:"eng ibrahim hassan ahmed",
    age: 27,
    isLearning: true,
    country: "somalia",
    courseName: "TypeScript"
}


// ========================================
// Part B — Accessing Object Properties
// ========================================

// Dot notation

console.log("Dot notation");

console.log("Full name :", leaner.fullName);
console.log("Age: ", leaner.age);
console.log("Country:", leaner.country);



// Bracket notation
console.log("Bracket notation");

console.log("Course:", leaner["courseName"]);
console.log("Learning status:",leaner["isLearning"]);


// ========================================
// Part C — Modifying Object Properties
// ========================================
leaner.age = 28;
leaner.fullName = "ibrahim ahmed";
console.log("update leaner:", leaner);


