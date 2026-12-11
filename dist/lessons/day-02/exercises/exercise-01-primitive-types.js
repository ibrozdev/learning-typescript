// ========================================
// Part A — Explicit Type Annotations
// ========================================
let learnerName = "Ibrahim Hassan";
let age = 25;
let isLearning = true;
let phoneNumber = undefined;
let selectedCourse = null;
let accountBalance = 23456789n;
const userID = Symbol("userID");
const anotherUserId = Symbol("userID");
// ========================================
// Part B — Type Inference
// ========================================
let inferredLearnerName = "Ibrahim Hassan";
let inferredAge = 25;
let inferredIsLearning = true;
let inferredPhoneNumber = "+252610000000";
let inferredAccountBalance = 23456789n;
// Explicit union because we want both possible states.
let inferredSelectedCourse = null;
const inferredUserID = Symbol("userID");
const inferredAnotherUserId = Symbol("userID");
// ========================================
// Part C — Valid Assignments
// ========================================
learnerName = "Eng Ibroz";
age = 27;
phoneNumber = "+252610000000";
phoneNumber = undefined;
selectedCourse = "Python";
selectedCourse = null;
console.log(userID === anotherUserId);
// ========================================
// Part D — Runtime typeof Experiments
// ========================================
console.log("string:", typeof learnerName);
console.log("number:", typeof age);
console.log("boolean:", typeof isLearning);
console.log("undefined:", typeof undefined);
console.log("null:", typeof null);
console.log("bigint:", typeof accountBalance);
console.log("symbol:", typeof userID);
export {};
//# sourceMappingURL=exercise-01-primitive-types.js.map