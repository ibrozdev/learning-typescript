
// ========================================
// Part A — Explicit Type Annotations
// ========================================

let learnerName: string = "Ibrahim Hassan";
let age: number = 25;
let isLearning: boolean = true;
let phoneNumber: string | undefined = undefined;
let selectedCourse: string | null = null;
let accountBalance: bigint = 23456789n;

const userID: symbol = Symbol("userID");
const anotherUserId: symbol = Symbol("userID");


// ========================================
// Part B — Type Inference
// ========================================

let inferredLearnerName = "Ibrahim Hassan";
let inferredAge = 25;
let inferredIsLearning = true;
let inferredPhoneNumber = "+252610000000";
let inferredAccountBalance = 23456789n;

// Explicit union because we want both possible states.
let inferredSelectedCourse: string | null = null;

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


