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

