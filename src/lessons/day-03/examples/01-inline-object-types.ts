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


// ========================================
// Part D — Type Compatibility Experiments
// ========================================
// Valid assignments

leaner.age = 30;
// Uncomment individually to observe compiler errors.

// leaner.age ="thirty";
// leaner.country = 252;
// leaner.isLearning = "yes";

// ========================================
// Part E — Object Type Inference
// ========================================

const inferredLearner = {
    name: "ibrahim hassan ahmed",
    age: 27,
    country: "somalia",
    islearning: true
};

// TypeScript infers the object's structure.

inferredLearner.age = 28;
// Uncomment individually to observe compiler errors.

// inferredLearner.age = "twenty-six";
// inferredLearner.email = "ibra@gmail.com";


// ========================================
// Part F — Required Properties
// ========================================

// This object satisfies the expected structure.

const secondLearner : {
    fName: string,
    age: number
}={
    fName: "ibrahim hassan ",
    age: 27
};
// Experiment: missing required property.

// const incompleteLearner :{
//     FullName: string,
//     age: number,
//     country: string
// }={
//     FullName: "ibrahim",
//     age: 32
// };

// ========================================
// Part G — Display Objects
// ========================================

console.log("Explicitly typed learner:", leaner);

console.log("Inferred learner:", inferredLearner);

console.log("Second learner:", secondLearner);


