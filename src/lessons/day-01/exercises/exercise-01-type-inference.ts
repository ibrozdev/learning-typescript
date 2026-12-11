
// ========================================
// Part A — Explicit Type Annotations
// ========================================

const explicitLearnerName: string = "Ibrahim Hassan";
const explicitAge: number = 27;
const explicitCountry: string = "Somalia";
const explicitIsStudent: boolean = true;
const explicitStudyHours: number = 3;


// ========================================
// Part B — Type Inference
// ========================================

const inferredLearnerName = "Ibrahim Hassan";
const inferredAge = 27;
const inferredCountry = "Somalia";
const inferredIsStudent = true;
const inferredStudyHours = 3;



let letAge : number = 34;
const constAge: number = 35


let studyHours = 3;
studyHours = 4;  //  valid  because we used let keyword to declare variable 
// studyHours = "Four"; // error because  of type error


letAge = 35; // valid 
// constAge = 46;  // This is an error because const variables cannot be reassigned.

// letAge = "thirty_five";  //this is an error because  of type , let allows reassignment, but the new value must still be compatible with the variable's type.

// constAge = "fourtySix"; // error because of type  and  the  original  issue is that constAge cannot be reassigned. The compiler reports the constant reassignment error.




// ========================================
// Part C — Testing Type Compatibility
// ========================================

let explicitScore: number = 90;


let inferredScore  = 87;


// Both variables are numbers. One received an explicit annotation, and the other received an inferred type.
// Both receive type checking.

// explicitScore = "eighty-five"; 
// inferredScore = "eighty-five"; 

// ========================================
// Part D — JavaScript Variable Scope
// ========================================

if (true) {
    var functionScoped = "I am accessible outside this block";
    let blockScopedLet = " I am block scoped ";
    const blockScopedConst  = " I am also block scoped ";

}

console.log(functionScoped); // valid 

// console.log(blockScopedConst); // error 

// console.log(blockScopedLet); // error 




