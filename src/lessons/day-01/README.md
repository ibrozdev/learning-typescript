# Day 01 — TypeScript Foundations & Type Inference

## 1. Daily Overview

**Phase:** Phase 1 — Foundations  
**Day:** 01 / 21  
**Duration:** 3 Hours  
**Main Focus:** Understanding TypeScript, its development environment, compiler, static typing, and type inference.

### Learning Goal

Understand what TypeScript is, how it works with JavaScript, how to configure a TypeScript project, and how to use the TypeScript compiler to check and compile code.

By the end of this lesson, you should be able to create a TypeScript project, write basic TypeScript code, identify type errors, and explain how TypeScript generates JavaScript.

---

## 2. Learning Objectives

By the end of Day 01, you should be able to:

1. Explain what TypeScript is and why it was created.
2. Understand the relationship between TypeScript and JavaScript.
3. Distinguish between static typing and dynamic typing.
4. Understand the TypeScript compilation process.
5. Explain the roles of Node.js, npm, and the TypeScript compiler.
6. Configure a basic TypeScript project.
7. Understand the purpose of `package.json` and `tsconfig.json`.
8. Use the TypeScript compiler (`tsc`) to check and compile source files.
9. Understand type annotations and type inference.
10. Explain how TypeScript detects incompatible assignments.
11. Understand the differences between `let` and `const` and how JavaScript scope rules apply.

---

## 3. Lesson Breakdown

### Lesson 01 — Introduction to TypeScript and Environment Setup

**Topics:**

- What is TypeScript?
- Why TypeScript exists.
- TypeScript vs JavaScript.
- TypeScript as a superset of JavaScript.
- Static type checking.
- TypeScript compilation.
- TypeScript development workflow.
- Node.js and npm.
- Local vs global package installation.
- Introduction to the TypeScript compiler (`tsc`).

**Practical work:**

- Create the project directory.
- Organize the learning workspace.
- Initialize the npm project.
- Install TypeScript locally.
- Create and understand `package.json`.
- Configure `tsconfig.json`.
- Write the first TypeScript program.
- Compile TypeScript into JavaScript.
- Execute the generated JavaScript with Node.js.

**Important commands:**

```bash
npm init

npm install --save-dev typescript

npx tsc --version

npm run check

npm run build
```

### Lesson 02 — Static Typing, Dynamic Typing and Type Annotations

**Topics:**

- Static typing.
- Dynamic typing.
- What are types?
- Type annotations.
- Primitive type annotations: `string`, `number`, `boolean`.
- Type compatibility.
- Variable declarations with `let` and `const`.
- Block scope and redeclaration.
- Compiler errors and diagnostics.

**Practical work:**

- Declare variables with explicit type annotations.
- Assign compatible values.
- Experiment with incompatible assignments.
- Understand TypeScript error `TS2322`.
- Understand constant reassignment error `TS2588`.
- Understand redeclaration error `TS2451`.

### Lesson 03 — Type Inference

**Topics:**

- What is type inference?
- How TypeScript infers types automatically.
- Explicit annotations vs inferred types.
- Inference with `let`.
- Inference with `const`.
- Literal types and type widening (introductory).
- Type safety without explicit annotations.

**Practical work:**

- Create variables using explicit annotations.
- Create equivalent variables using type inference.
- Compare compiler behavior.
- Test incompatible assignments.
- Observe how TypeScript infers variable types.

---

## 4. Core Concepts to Remember

| Concept | Explanation |
|---|---|
| TypeScript | JavaScript with a static type system |
| Static typing | Checking type compatibility before execution |
| Dynamic typing | Values can have different types during execution |
| Type annotation | Explicitly specifying a variable's type |
| Type inference | TypeScript automatically determining types |
| Type checking | Checking whether values are compatible with their types |
| Compiler (`tsc`) | Checks TypeScript and generates JavaScript |
| Type erasure | Ordinary TypeScript type annotations are removed during compilation |
| `rootDir` | Root directory of TypeScript source files |
| `outDir` | Destination directory for generated files |
| `strict` | Enables strict type-checking options |

### Important distinction

TypeScript types provide static checking during development and compilation. They do not automatically validate values at runtime.

JavaScript remains responsible for the runtime behavior of the generated program.

---

## 5. Project Files and Their Responsibilities

### Project configuration

| File | Responsibility |
|---|---|
| `package.json` | Project metadata, dependencies and npm scripts |
| `package-lock.json` | Records resolved dependency versions |
| `tsconfig.json` | TypeScript compiler configuration |
| `README.md` | Main project documentation |

### Day 01 files

| File | Purpose |
|---|---|
| `examples/01-first-program.ts` | First TypeScript program and basic annotations |
| `exercises/exercise-01-type-inference.ts` | Independent annotation and inference exercises |
| `solutions/` | Reviewed exercise solutions and reference implementations |

---

## 6. Documentation and Learning Sources

Use official documentation as the primary learning source.

### TypeScript documentation

1. [TypeScript Handbook — Introduction](https://www.typescriptlang.org/docs/handbook/intro.html)
2. [TypeScript for JavaScript Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
3. [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
4. [Type Inference](https://www.typescriptlang.org/docs/handbook/type-inference.html)
5. [TSConfig Reference](https://www.typescriptlang.org/tsconfig/)

### JavaScript refresher — MDN

Read these only to refresh the JavaScript concepts required for this lesson.

1. [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
2. [JavaScript Data Types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures)
3. [let Declaration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
4. [const Declaration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)

**Learning rule:** TypeScript is the primary subject. JavaScript documentation supports our understanding of the underlying language.

---

## 7. Daily Study Schedule

Total available time: 180 minutes.

| Activity | Duration |
|---|---:|
| Review and JavaScript refresher | 15 minutes |
| TypeScript concepts and documentation | 45 minutes |
| Break | 10 minutes |
| Practical coding | 60 minutes |
| Independent exercises | 40 minutes |
| Revision and explain-back | 10 minutes |
| **Total** | **180 minutes** |

---

## 8. Practical Assignment

Complete the following:

### Task 1 — TypeScript Setup

- [x] Initialize the npm project.
- [x] Install TypeScript locally.
- [x] Configure `tsconfig.json`.
- [x] Create the npm scripts.
- [x] Verify TypeScript compiler installation.

### Task 2 — First TypeScript Program

- [x] Write a TypeScript file.
- [x] Compile it into JavaScript.
- [x] Inspect the generated JavaScript.
- [x] Execute the generated program using Node.js.
- [x] Observe type erasure.

### Task 3 — Type Annotations and Inference

- [x] Create explicitly typed variables.
- [x] Create variables using type inference.
- [x] Test valid assignments.
- [x] Test incompatible assignments.
- [x] Understand compiler diagnostics.

---

## 9. Knowledge Assessment

Before completing Day 01, you should be able to answer:

1. What is TypeScript, and why do developers use it?
2. What is the difference between JavaScript and TypeScript?
3. What is static typing?
4. What is dynamic typing?
5. What happens during TypeScript compilation?
6. What is the responsibility of the `tsc` compiler?
7. What is the difference between `package.json` and `tsconfig.json`?
8. What is the difference between type annotations and type inference?
9. Does every TypeScript variable require an explicit type annotation?
10. What happens to TypeScript type annotations after compilation?

---

## 10. Completion Criteria

Day 01 is considered complete when you can:

- Explain TypeScript and its relationship with JavaScript.
- Configure and initialize a TypeScript project independently.
- Explain the purpose of the main project configuration files.
- Write and compile basic TypeScript programs.
- Understand the difference between static and dynamic typing.
- Use type annotations and type inference correctly.
- Identify and explain common compiler errors.
- Complete the practical exercises independently.

**Final deliverable:** A working TypeScript development environment, a compiled first program, and a completed type-inference exercise.

---

## 11. Notes and Important Takeaways

Use this section to record:

- Concepts that were difficult to understand.
- Important discoveries.
- Compiler errors and their explanations.
- Questions to revisit.
- Additional examples worth remembering.

### Personal Notes

_Add your learning notes here._

---

**Day 01 Status:** Learning completed subject to final assessment approval.

**Next:** Day 02 — Primitive Types, Type Annotations and Type Safety.