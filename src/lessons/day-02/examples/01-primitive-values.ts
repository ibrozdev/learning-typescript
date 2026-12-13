/**
 * Day 02 — Example 01
 * JavaScript Primitive Values and TypeScript Annotations
 */

// ========================================
// Part A — The Seven Primitive Types
// ========================================


const leanerName  : string = "Eng ibrahim hassan ahmed";
const age : number = 27;
const isLearning : boolean = true;
const missingValue : undefined = undefined;
const emptySelection : null = null;
const accountBalance : bigint =  45678906567890n;
const leanerId : symbol = Symbol("leaner");


// ========================================
// Part B — Number: Integers and Decimals
// ========================================

const wholeNumber : number = 12;
const decimalNumber : number = 76.97;


console.log("Whole number ", wholeNumber);
console.log("Dicimal number " , decimalNumber);


// ========================================
// Part C — BigInt Arithmetic
// ========================================

const firstBalance : bigint = 100n;
const secondBalance : bigint = 200n;

const totalBalance : bigint = firstBalance + secondBalance;

console.log("first balance is ", firstBalance);
console.log("second balance is ", secondBalance);
console.log("total balance is " , totalBalance);

// Experiment: Uncomment to observe a TypeScript error.

// const invalidTotal = firstBalance + 200;

// const first: bigint = 100n;
// const second: number = 200;

// const result = first + second;

// ========================================
// Part D — Symbol Uniqueness
// ========================================

const firstSymbol : symbol = Symbol("user");
const secondSymbol: symbol = Symbol("user");


console.log("Are symbols equal:", firstSymbol === secondSymbol);

// Each Symbol() call creates a unique identity.

// Experiment with inferred unique symbol types:

const uniqueSymbolA = Symbol("user");
const uniqueSymbolB = Symbol("user");
// Uncomment to observe TS2367:
// console.log(uniqueSymbolA === uniqueSymbolB);


// ========================================
// Part E — Primitive Types vs Wrapper Objects
// ========================================


const primitiveString : string = "ibra";
const wrapperString : String = new String("ibra");

const wrapperNumber : Number = new Number(25);
const wrapperBoolean : Boolean = new Boolean(true);

console.log("Primitive String ", typeof primitiveString);
console.log("Wrapper String ", typeof wrapperString);
console.log("wrapper Number", typeof wrapperNumber);
console.log("wrapper Boolean ", typeof wrapperBoolean);

// Prefer lowercase primitive types:
// string, number, boolean.

// ========================================
// Part F — Runtime typeof Experiments
// ========================================

console.log("String ", typeof leanerName);
console.log("Number:", typeof age);
console.log("Boolean:", typeof isLearning);
console.log("Undefined:", typeof missingValue);
console.log("Bigint: ", accountBalance);
console.log("Null:", typeof emptySelection);
console.log("Symol:", typeof leanerId);


