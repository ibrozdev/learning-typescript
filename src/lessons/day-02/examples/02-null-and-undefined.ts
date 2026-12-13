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


