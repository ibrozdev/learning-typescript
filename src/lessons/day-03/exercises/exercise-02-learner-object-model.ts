let learner :{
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
    LearnerId: "2b2",
    fullName : "ibrahim ",
    age: 27,
    isLearning: true,
    country: "Somali",
    totalStudyHours: 78,
    courseName: "TypeScript",

};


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

// =========================================
// Part E — Incorrect property assignments
// =========================================

// learner.age = "twenty-seven";
// learner.isLearning ="yes";




