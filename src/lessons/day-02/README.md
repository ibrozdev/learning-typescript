# Day 02 — Primitive Types and Type Safety

## 1. Daily Overview

**Phase:** Phase 1 — Foundations  
**Day:** 02 / 21  
**Duration:** 3 Hours  
**Main Focus:** Understanding JavaScript primitive values and their corresponding TypeScript primitive types, type compatibility, and strict null checking.

### Learning Goal

Understand the seven JavaScript primitive types, how TypeScript represents them, how to declare variables using primitive type annotations, and how TypeScript protects variables from incompatible assignments.

By the end of this lesson, you should be able to confidently use TypeScript primitive types, distinguish between `null` and `undefined`, work with `bigint` and `symbol`, and understand the relationship between compile-time types and runtime values.

---

## 2. Learning Objectives

By the end of Day 02, you should be able to:

1. Identify the seven primitive data types in JavaScript.
2. Understand the corresponding TypeScript primitive types.
3. Use `string`, `number`, and `boolean` correctly.
4. Understand why JavaScript uses `number` for both integers and floating-point values.
5. Distinguish between `null` and `undefined`.
6. Understand TypeScript's strict null checking.
7. Use union types to represent values that can be null or undefined.
8. Understand the purpose of `bigint` and its differences from `number`.
9. Understand symbols and their uniqueness.
10. Explain the difference between `symbol` and `unique symbol`.
11. Use JavaScript's `typeof` operator to inspect runtime values.
12. Understand the special behavior of `typeof null`.
13. Distinguish TypeScript primitive types from JavaScript wrapper objects such as `String`, `Number`, and `Boolean`.
14. Explain the difference between a variable's declared type and its current runtime value.

---

## 3. Lesson Breakdown

### Lesson 01 — JavaScript Primitive Types

**Topics:**

- What are primitive values?
- Primitive values vs objects.
- Introduction to JavaScript's seven primitive types.
- Strings and textual data.
- Numbers and numeric values.
- Boolean values.
- Undefined values.
- Null values.
- BigInt.
- Symbols.

**JavaScript refresher:**

Review how JavaScript represents primitive values and how the `typeof` operator identifies their runtime types.

**Practical work:**

- Declare variables representing primitive values.
- Inspect values using `typeof`.
- Compare primitive values.
- Observe the behavior of `typeof null`.
- Understand the uniqueness of symbols.

### Lesson 02 — TypeScript Primitive Type Annotations

**Topics:**

- Type annotations for primitive values.
- `string`
- `number`
- `boolean`
- `undefined`
- `null`
- `bigint`
- `symbol`
- Primitive types vs wrapper object types.
- Explicit annotations vs inferred primitive types.

**Practical work:**

- Create variables using explicit primitive annotations.
- Create equivalent variables using type inference.
- Assign compatible values.
- Experiment with incompatible assignments.
- Compare `number` and `bigint`.
- Observe compiler diagnostics.

### Lesson 03 — Null, Undefined and Strict Null Checking

**Topics:**

- Understanding `null`.
- Understanding `undefined`.
- Differences between missing values and intentional absence.
- `strictNullChecks`.
- The effect of `strict: true`.
- Introduction to union types.
- `string | null`.
- `string | undefined`.
- Handling optional or missing values.

**Practical work:**

- Declare variables that can contain null.
- Declare variables that can contain undefined.
- Assign incompatible values.
- Compare declarations using `null` and `string | null`.
- Observe how TypeScript prevents invalid assignments.

### Lesson 04 — Symbols, BigInt and Runtime Type Inspection

**Topics:**

- Creating symbols.
- Symbol uniqueness.
- Symbol descriptions.
- `symbol` vs `unique symbol` (introduction).
- BigInt literals and the `n` suffix.
- BigInt arithmetic.
- Number vs BigInt.
- JavaScript's `typeof` operator.
- Runtime behavior vs TypeScript's static type system.

**Practical work:**

- Create unique symbols.
- Compare two symbols with identical descriptions.
- Understand TypeScript's `TS2367` diagnostic for distinct unique symbols.
- Perform BigInt operations.
- Experiment with incompatible BigInt and number operations.
- Inspect all seven primitive values using `typeof`.

---

## 4. Core Concepts to Remember

| Type | Purpose | Example |
|---|---|---|
| `string` | Textual data | `"Ibrahim"` |
| `number` | Numeric values | `27`, `3.14` |
| `boolean` | Logical values | `true`, `false` |
| `undefined` | Unassigned or missing value | `undefined` |
| `null` | Intentional absence of a value | `null` |
| `bigint` | Large integers | `123456789n` |
| `symbol` | Unique primitive identifiers | `Symbol("id")` |

### Important JavaScript concepts

**1. Primitive values**

JavaScript has seven primitive types. Primitive values are immutable and are not objects.

**2. Number**

JavaScript does not have separate primitive `int` and `float` types. Both use `number`.

**3. Null vs Undefined**

- `undefined`: A value is missing or has not been assigned.
- `null`: An intentional absence of a value.

**4. BigInt**

BigInt represents integers beyond the safe integer range of the ordinary JavaScript number type.

A BigInt literal uses the `n` suffix:

```typescript
const balance: bigint = 123456789n;
```

BigInt and number cannot be directly mixed in arithmetic.

**5. Symbol**

Every call to `Symbol()` creates a unique symbol, even when two symbols have the same description.

**6. TypeScript primitive type names**

Prefer lowercase primitive types:

- `string` instead of `String`.
- `number` instead of `Number`.
- `boolean` instead of `Boolean`.
- `symbol` instead of `Symbol`.
- `bigint` instead of `BigInt`.

**7. Strict null checking**

With `strict: true`, TypeScript enables strict null checking.

For example:

```typescript
let learnerName: string = "Ibrahim";

// Error:
learnerName = null;
```

To allow both values:

```typescript
let learnerName: string | null = null;

learnerName = "Ibrahim";
```

**8. Runtime typeof behavior**

| Primitive value | `typeof` result |
|---|---|
| String | `"string"` |
| Number | `"number"` |
| Boolean | `"boolean"` |
| Undefined | `"undefined"` |
| Null | `"object"` |
| BigInt | `"bigint"` |
| Symbol | `"symbol"` |

Important: `typeof null` returning `"object"` is a historical JavaScript behavior. Null is still a primitive value.

---

## 5. Project Files and Their Responsibilities

### Day 02 directory

```text
day-02/
├── README.md
├── examples/
│   ├── 01-primitive-values.ts
│   └── 02-null-and-undefined.ts
├── exercises/
│   └── exercise-01-primitive-types.ts
└── solutions/
```

### File responsibilities

| File | Purpose |
|---|---|
| `01-primitive-values.ts` | Demonstrates the seven JavaScript primitive values and TypeScript annotations |
| `02-null-and-undefined.ts` | Demonstrates null, undefined and strict null checking |
| `exercise-01-primitive-types.ts` | Independent primitive type exercises |
| `solutions/` | Reviewed solutions and reference implementations |

---

## 6. Documentation and Learning Sources

Use official documentation as the primary learning source.

### TypeScript documentation

1. [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
2. [TypeScript Handbook — Basic Types and Types](https://www.typescriptlang.org/docs/handbook/intro.html)
3. [TypeScript Compiler Options — strictNullChecks](https://www.typescriptlang.org/tsconfig/#strictNullChecks)
4. [TypeScript Compiler Options — strict](https://www.typescriptlang.org/tsconfig/#strict)
5. [TypeScript — Do's and Don'ts](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)

### JavaScript refresher — MDN

Read the following documentation to reinforce the underlying JavaScript behavior.

1. [JavaScript Data Types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures)
2. [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)
3. [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)
4. [Boolean](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean)
5. [Undefined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)
6. [Null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)
7. [BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt)
8. [Symbol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol)
9. [typeof Operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)

**Learning rule:** TypeScript remains our primary focus. Use MDN to understand JavaScript runtime behavior where necessary.

---

## 7. Daily Study Schedule

Total available time: 180 minutes.

| Activity | Duration |
|---|---:|
| Review previous concepts | 15 minutes |
| TypeScript concepts and documentation | 45 minutes |
| Break | 10 minutes |
| Practical coding | 60 minutes |
| Independent exercises | 40 minutes |
| Revision and explain-back | 10 minutes |
| **Total** | **180 minutes** |

---

## 8. Practical Assignment

### Task 1 — Primitive Type Declarations

- [x] Declare a string variable.
- [x] Declare a number variable.
- [x] Declare a boolean variable.
- [x] Declare an undefined-capable variable.
- [x] Declare a null-capable variable.
- [x] Declare a BigInt variable.
- [x] Declare Symbol variables.

### Task 2 — Type Compatibility

- [x] Assign compatible values.
- [x] Experiment with string-to-number assignments.
- [x] Experiment with number-to-BigInt assignments.
- [x] Understand compiler diagnostic `TS2322`.
- [x] Understand unique symbol comparison diagnostic `TS2367`.

### Task 3 — Runtime Experiments

- [x] Inspect primitive values using `typeof`.
- [x] Observe `typeof null`.
- [x] Compare two symbols with the same description.
- [x] Experiment with BigInt operations.
- [x] Observe the difference between declared types and runtime values.

---

## 9. Knowledge Assessment

Before completing Day 02, you should be able to answer:

1. What are primitive values in JavaScript?
    
2. How many primitive types does JavaScript have?
3. What is the difference between `number` and `bigint`?
4. Why does JavaScript use `number` for both integers and decimals?
5. What is the difference between `null` and `undefined`?
6. What is the purpose of `strictNullChecks`?
7. Why do we use lowercase `string` instead of `String`?
8. What is a Symbol?
9. Why are two symbols with the same description not equal?
10. What is the difference between `symbol` and `unique symbol`?
11. What does `typeof null` return?
12. Why can `typeof` results differ from TypeScript's declared types?

---

## 10. Completion Criteria

Day 02 is considered complete when you can:

- Identify and explain all seven JavaScript primitive types.
- Use their corresponding TypeScript primitive annotations.
- Explain the difference between null and undefined.
- Understand strict null checking.
- Use union types to represent nullable or optional values.
- Explain the differences between number and BigInt.
- Understand symbol uniqueness.
- Interpret the results of the JavaScript `typeof` operator.
- Identify and explain type incompatibility errors.
- Complete the primitive type exercises independently.

**Final deliverable:** A completed primitive types exercise, successful TypeScript compilation, and a working JavaScript runtime demonstration of all seven primitive types.

---

## 11. Notes and Important Takeaways

Use this section to document:

- Primitive type concepts that were difficult to understand.
- Differences between JavaScript runtime types and TypeScript annotations.
- Compiler errors and their explanations.
- Useful examples of null and undefined.
- Important observations about BigInt and Symbol.
- Questions to revisit.

### Personal Notes

    1. Primitive values are immutable, non-object values that are copied by value.
    2. JavaScript has seven primitive types: `string`, `number`, `boolean`, `undefined`, `null`, `bigint`, and `symbol`.
    3. `number` represents integers and decimals using JavaScript's numeric representation, while `bigint` represents arbitrarily large integers and uses the `n` suffix.
    4. JavaScript has a single primitive numeric type, `number`, for both integers and decimals.
    5. `undefined` means a value is missing or was never assigned, while `null` means no value was intentionally assigned.
    6. `strictNullChecks` prevents `null` and `undefined` from being assigned to types that do not include them.
    7. Lowercase `string` is the primitive type. Uppercase `String` is the wrapper object type, so primitive types should be used for variables and parameters.
    8. A Symbol is a primitive identifier that is guaranteed to be unique.
    9. Two symbols with the same description are not equal because every call to `Symbol()` creates a distinct symbol value.
    10. `symbol` represents any symbol value, while `unique symbol` represents a specific symbol constant known to the compiler.
    11. `typeof null` returns `"object"` because of JavaScript's historical behavior. `null` is still a primitive value.
    12. `typeof` reports the runtime value, while TypeScript declared types describe the value at compile time. A variable can have a broader declared type than its current runtime value.

---

**Day 02 Status:** Practical exercises and runtime demonstrations completed; final assessment approval pending.

**Next:** Day 03 — TypeScript Object Types, Interfaces and Type Aliases.