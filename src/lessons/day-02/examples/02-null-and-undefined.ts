/**
 * Day 02 — Example 02
 * Null, Undefined and Strict Null Checking
 */

// ========================================
// Part A — Understanding Undefined
// ========================================


// A variable that can contain a string or undefined.

let phoneNumber : string | undefined = undefined;
console.log("Initial phone number: ", phoneNumber);

// asign a string 
phoneNumber = "+252628363523";

console.log("Assigned phone number:", phoneNumber);
// Assign undefined again.

phoneNumber = undefined;
console.log("Reset phone number: ", phoneNumber);


// ========================================
// Part B — Understanding Null
// ========================================

// Null represents intentional absence.

let selectedCourse : string |null = null
console.log("Initial selected course:", selectedCourse);
// Asign a course 

selectedCourse = "python bootcamp";
console.log("Selected course:" ,selectedCourse);
// Clear the selected course.

selectedCourse = null;
console.log("cleared course:", selectedCourse);

// ========================================
// Part C — Strict Null Checking
// ========================================

let leanerName :string = "ibrahim";

// These assignments are invalid.

// leanerName = null; // TS2322;
// leanerName = undefined // TS2322

// why ? 
//  leaner name is decleared as string .
//  it cannot receveive  null or undefined 



// ========================================
// Part D — Union Types
// ========================================

// A variable can accept multiple explicitly declared types.
let leanerAge :  number | null = null;
leanerAge = 27; // valid
console.log("leaner age  is : ", leanerAge);

leanerAge = null ; // valid
console.log( " idon't know my age : ", leanerAge);

let leanerEmail : string | undefined = undefined;
leanerEmail = "ibraahim3523@gmail.com"; // valid 
console.log("This is my email: ", leanerEmail);
leanerEmail = undefined; // valid
console.log("I don't have an email:", leanerEmail);


// ========================================
// Part E — Three Possible States
// ========================================

let assessmentScore : null | number | undefined = undefined;
console.log("Initial assessment score:", assessmentScore);
assessmentScore  = 98;
console.log("complete assessment score: ", assessmentScore);
assessmentScore  = null;
console.log("Assessment score cleared ", assessmentScore);
assessmentScore = undefined;
console.log("Assessment score unavailable:", assessmentScore);


// ========================================
// Part F — Runtime Type Inspection
// ========================================

console.log("Phone number:", typeof phoneNumber);

console.log("Selected course:", typeof selectedCourse);

console.log("Learner age:", typeof leanerAge);

console.log("Learner email:", typeof leanerEmail);

console.log("Null:", typeof null);

console.log("Undefined:", typeof undefined);