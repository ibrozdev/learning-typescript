const learner :{
    learnerId: string,
    fullName: string,
    age: number,
    isLearning: boolean,
    country: string,
    courseName: string,
    totalStudyHours:  number
}={
    learnerId: "2b1",
    fullName: "ibrahim",
    age:27,
    isLearning: true,
    country:"somalia",
    courseName: "Typescript",
    totalStudyHours: 65
}

console.log("init learner objec:", learner)

// =========================================
// Part B — Object type inference
// =========================================


const inferredLearner   ={
    learnerId: "2b2",
    fullName : "ibrahim ",
    age: 27,
    isLearning: true,
    country: "Somali",
    totalStudyHours: 78,
    courseName: "TypeScript",

};

console.log(inferredLearner.learnerId);
console.log(inferredLearner.fullName);
console.log(inferredLearner.age);
console.log(inferredLearner.courseName);


// =========================================
// Part C — Property access
// =========================================

console.log("LeanerId",learner.learnerId);
console.log("Leaner name of this object is ", learner.fullName);
console.log("is he learnig  this man ", learner["fullName"] , learner["isLearning"]);
console.log("What is total hour of this  course ", learner["courseName"] , "is", learner["totalStudyHours"]);


// =========================================
// Part D — Property modification
// =========================================

learner.fullName = "Eng abshir omar";
learner.totalStudyHours = 45;
console.log("Updated learner:", learner);

// =========================================
// Part E — Incorrect property assignments
// =========================================

// learner.age = "twenty-seven";
// learner.isLearning ="yes";



type Learner = {
    name: string;
    age: number;
    // country: string;
};



const learnerData = {
    name: "Ibrahim",
    age: 27,
    country: "Somalia"
};
// Temporary object deliberately missing the required `country` property:

const typedLearner: Learner = learnerData;


type LearnerShape = {
    name: string;
    age: number;
    country: string;
};

// @ts-expect-error TS2741: country is required.
const incompleteLearner: LearnerShape = {
    name: "Ibra",
    age: 26
};


// Compiler error (TS2741):
// property ' country ' is mussung in type  '{ name:string,age:number }'
// but required in type Learner


// =========================================
//  Part G — Explain your understanding
// =========================================

// 1. What is an inline object type?
    // An inline object type defines an object's property names and types
    // directly inside curly braces on a variable, parameter, or return type
    // instead of naming it first with `type` or `interface`
    // (for example: `const learner: { name: string; country: string } = ...`).

// 2. What is object type inference?
    // Object type inference happens when you leave out a type annotation and
    // TypeScript automatically builds the object's shape from the initial
    // values you assign to its properties (widening values like "Somalia"
    // to `string` because object properties can be changed later).

// 3. What is the difference between explicit object typing and inference?
    // Explicit object typing means you state the required shape upfront, so
    // TypeScript checks the object against your contract and catches missing
    // properties (like `country`), extra keys, or wrong value types right away.
    // With inference, TypeScript treats whatever properties you wrote in the
    // initial object as the type itself, so omitting `country` simply produces
    // a smaller inferred type without raising a missing-property error.





