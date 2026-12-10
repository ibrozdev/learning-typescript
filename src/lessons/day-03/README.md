# Day 03 — Object Types, Type Aliases and Interfaces

## 1. Daily Overview

**Phase:** Phase 1 — Foundations  
**Day:** 03 / 21  
**Duration:** 3 Hours  
**Main Focus:** TypeScript object types, type aliases, interfaces, optional properties and readonly properties.

### Learning Goal

Learn how to describe, organize and reuse object structures using TypeScript's type system.

By the end of this lesson, you should be able to define object types, create reusable type aliases and interfaces, specify optional and readonly properties, and understand how TypeScript checks object compatibility.

Our practical focus will be modelling real application data, using a learner/student as our initial example.

---

## 2. Learning Objectives

By the end of Day 03, you should be able to:

1. Understand object types in TypeScript.
2. Define objects using inline type annotations.
3. Understand object type inference.
4. Create reusable object structures using `type`.
5. Understand the purpose and syntax of interfaces.
6. Identify similarities and differences between interfaces and type aliases.
7. Define optional object properties using `?`.
8. Define readonly properties using `readonly`.
9. Understand TypeScript structural typing.
10. Understand excess property checking.
11. Extend interfaces using `extends`.
12. Combine object types using intersection types (`&`).
13. Understand how TypeScript checks object compatibility.
14. Design reusable and maintainable object models.

---

## 3. Lesson Breakdown

### Lesson 01 — TypeScript Object Types

**Topics:**

- What are object types?
- JavaScript objects vs TypeScript object types.
- Inline object type annotations.
- Object property names and their types.
- Object type inference.
- Property access and assignment.
- Required properties.
- Object structure and type compatibility.
- Understanding compiler errors involving objects.

**Practical work:**

- Define an object using inline type annotations.
- Create objects with different property types.
- Access and update properties.
- Experiment with incompatible property assignments.
- Observe how TypeScript infers object structures.
- Compare inferred object types with explicitly declared object types.

### Lesson 02 — Type Aliases (`type`)

**Topics:**

- What is a type alias?
- Why reusable types are important.
- Type alias syntax.
- Creating object types using `type`.
- Reusing type aliases across variables.
- Type aliases for primitive types.
- Introduction to union types.
- Introduction to intersection types (`&`).
- Organizing reusable type definitions.

**Practical work:**

- Create a `Learner` type.
- Create a `Course` type.
- Use type aliases when declaring objects.
- Reuse the same type across multiple objects.
- Combine object types using intersections.

Example:

```typescript
type Learner = {
    fullName: string;
    age: number;
    country: string;
};

const learner: Learner = {
    fullName: "Ibrahim Hassan",
    age: 27,
    country: "Somalia"
};
```

### Lesson 03 — Interfaces (`interface`)

**Topics:**

- What is an interface?
- Why interfaces exist.
- Interface declaration syntax.
- Defining object contracts.
- Reusing interfaces.
- Implementing consistent object structures.
- Interface extension using `extends`.
- Interface declaration merging (introduction).
- Structural typing.

**Practical work:**

- Create a `Learner` interface.
- Create multiple objects implementing the interface.
- Experiment with missing properties.
- Experiment with incompatible property values.
- Extend an interface.
- Observe how TypeScript checks structural compatibility.

Example:

```typescript
interface Learner {
    fullName: string;
    age: number;
    country: string;
}

const learner: Learner = {
    fullName: "Ibrahim Hassan",
    age: 27,
    country: "Somalia"
};
```

### Lesson 04 — Optional and Readonly Properties

**Topics:**

- Required properties.
- Optional properties.
- Optional property syntax (`?`).
- Readonly properties.
- Readonly property syntax.
- Difference between optional and nullable properties.
- `exactOptionalPropertyTypes`.
- Understanding property immutability at the type-checking level.
- Shallow vs deep immutability (introduction).

**Practical work:**

- Create objects with optional email properties.
- Create objects without optional properties.
- Attempt to assign values to readonly properties.
- Observe compiler errors.
- Experiment with optional properties and `undefined`.

Example:

```typescript
interface Learner {
    readonly learnerId: string;
    fullName: string;
    age: number;
    email?: string;
}

const learner: Learner = {
    learnerId: "LRN-001",
    fullName: "Ibrahim Hassan",
    age: 27
};

learner.fullName = "Ibrahim Ahmed"; // Valid

// learner.learnerId = "LRN-002"; // Error
```

### Lesson 05 — Structural Typing and Excess Property Checks

**Topics:**

- TypeScript's structural type system.
- Object compatibility.
- Required properties and compatibility.
- Excess property checking.
- Fresh object literals.
- Extra properties.
- Understanding why some objects are accepted while others produce errors.
- Introduction to index signatures.

**Practical work:**

- Assign objects with matching structures.
- Create objects with additional properties.
- Compare direct object assignment with assignment through an existing variable.
- Observe excess property errors.
- Understand why TypeScript focuses on object structure.

---

## 4. Core Concepts to Remember

| Concept | Purpose |
|---|---|
| Object type | Describes an object's properties and their types |
| Inline object type | Defines object structure directly in an annotation |
| Type alias | Gives a reusable name to a type |
| Interface | Defines a reusable object contract |
| Optional property (`?`) | Allows a property to be omitted |
| Readonly (`readonly`) | Prevents property reassignment through that type |
| Structural typing | Checks compatibility based on structure |
| Interface extension (`extends`) | Builds an interface from another interface |
| Intersection (`&`) | Combines multiple types |
| Excess property checking | Detects unexpected properties on fresh object literals |
| Index signature | Describes properties accessed through dynamic keys |

### Important distinctions

#### 1. Type Alias vs Interface

Both can describe object structures.

**Type alias:**

```typescript
type User = {
    name: string;
    age: number;
};
```

**Interface:**

```typescript
interface User {
    name: string;
    age: number;
}
```

Both are valid.

Important differences:

- Interfaces can be extended using `extends`.
- Interfaces support declaration merging.
- Type aliases can represent unions, intersections, primitives, tuples and other types.
- Type aliases cannot be reopened through declaration merging.

A useful starting guideline: prefer interfaces for object contracts and use type aliases when you need capabilities such as unions and intersections. The two are not competitors; they are complementary tools.

#### 2. Optional vs Nullable Properties

An optional property may be omitted:

```typescript
interface User {
    name: string;
    email?: string;
}
```

A nullable property explicitly permits null:

```typescript
interface User {
    name: string;
    email: string | null;
}
```

These represent different requirements.

With our `exactOptionalPropertyTypes: true` configuration, an optional property does not automatically permit explicitly assigning `undefined`.

#### 3. Readonly Properties

```typescript
interface User {
    readonly id: string;
    name: string;
}
```

The `id` property cannot be reassigned through this TypeScript type.

However, `readonly` is a type-checking restriction, not a runtime security mechanism or a deep immutability guarantee.

#### 4. Structural Typing

TypeScript mainly checks whether an object has the required compatible structure rather than requiring it to have a particular declared name or origin.

Two separately declared types can be compatible when their structures match.

#### 5. Excess Property Checks

When you assign a fresh object literal to a typed variable, TypeScript checks for unexpected property names.

This helps identify mistakes such as misspelling `email` as `emial`.

---

## 5. Project Files and Their Responsibilities

### Day 03 directory

```text
day-03/
├── README.md
├── examples/
│   ├── 01-inline-object-types.ts
│   ├── 02-type-aliases.ts
│   ├── 03-interfaces.ts
│   ├── 04-optional-readonly-properties.ts
│   └── 05-structural-typing.ts
├── exercises/
│   ├── exercise-01-objects-and-arrays.ts
│   └── exercise-02-learner-object-model.ts
└── solutions/
```

### File responsibilities

| File | Purpose |
|---|---|
| `01-inline-object-types.ts` | Demonstrates object type annotations |
| `02-type-aliases.ts` | Demonstrates reusable type aliases |
| `03-interfaces.ts` | Demonstrates interfaces and extension |
| `04-optional-readonly-properties.ts` | Demonstrates optional and readonly properties |
| `05-structural-typing.ts` | Demonstrates object compatibility and excess property checking |
| `exercise-01-objects-and-arrays.ts` | Previous JavaScript objects and arrays refresher |
| `exercise-02-learner-object-model.ts` | Independent TypeScript object modelling exercise |
| `solutions/` | Reviewed reference implementations |

---

## 6. Documentation and Learning Sources

Use official TypeScript documentation as the primary learning source.

### TypeScript — Primary documentation

**1. Object Types**

https://www.typescriptlang.org/docs/handbook/2/objects.html

Read about:

- Object properties.
- Optional properties.
- Readonly properties.
- Index signatures.
- Excess property checks.

**2. Everyday Types**

https://www.typescriptlang.org/docs/handbook/2/everyday-types.html

Read about:

- Object types.
- Type aliases.
- Interfaces.
- Differences between type aliases and interfaces.

**3. Type Compatibility**

https://www.typescriptlang.org/docs/handbook/type-compatibility.html

Read about:

- Structural compatibility.
- Object compatibility.
- Type relationships.

**4. Declaration Merging**

https://www.typescriptlang.org/docs/handbook/declaration-merging.html

Read about:

- Interface declaration merging.
- How multiple interface declarations can contribute to one interface.

**5. TSConfig — exactOptionalPropertyTypes**

https://www.typescriptlang.org/tsconfig/#exactOptionalPropertyTypes

Understand why optional properties and explicitly assigned `undefined` are treated differently in our project.

### JavaScript refresher — MDN

Use these resources only to refresh the JavaScript concepts required for this lesson.

**1. Working with Objects**

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects

**2. Property Accessors**

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors

**Learning rule:** Spend most of your documentation time on TypeScript. The JavaScript references are supporting material, not separate lessons.

---

## 7. Daily Study Schedule

Total available time: 180 minutes.

| Activity | Duration |
|---|---:|
| Previous lesson revision and JavaScript refresher | 15 minutes |
| TypeScript concepts and documentation | 45 minutes |
| Break | 10 minutes |
| Practical coding and demonstrations | 60 minutes |
| Independent exercises and challenges | 40 minutes |
| Revision and explain-back | 10 minutes |
| **Total** | **180 minutes** |

---

## 8. Practical Assignment — Learner Management Model

Build a small TypeScript data model representing learners in our training system.

### Task 1 — Inline Object Types

Create a learner object using inline object type annotations.

Include:

- `learnerId`
- `fullName`
- `age`
- `country`
- `isLearning`
- `courseName`

Give each property an appropriate type.

### Task 2 — Type Aliases

Create reusable types:

- `Learner`
- `Course`

Use them to create multiple objects.

### Task 3 — Interfaces

Create a `Learner` interface describing the same learner structure.

Create two learner objects that satisfy the interface.

### Task 4 — Optional and Readonly Properties

Modify the interface:

- Make `learnerId` readonly.
- Make `email` optional.
- Keep `fullName` required.

Test valid and invalid assignments.

Remember that our project uses `exactOptionalPropertyTypes: true`.

### Task 5 — Interface Extension

Create a second interface called `PremiumLearner` that extends `Learner`.

Add at least two additional properties.

### Task 6 — Structural Typing

Create an object with the required learner properties and additional properties.

Experiment with assigning it to a variable typed as `Learner`.

Compare this with passing an object literal containing unexpected properties directly.

### Task 7 — Compiler Experiments

Deliberately test:

- Missing required properties.
- Incorrect property types.
- Misspelled property names.
- Reassignment of readonly properties.
- Optional properties.
- Excess property checking.

Observe the compiler errors and explain why they happen.

Restore the correct code before completing the lesson.

---

## 9. Knowledge Assessment

Before completing Day 03, you should be able to answer:

1. What is an object type in TypeScript?
2. What is the difference between inline object types and type aliases?
3. What is the purpose of an interface?
4. What is the difference between `type` and `interface`?
5. Can type aliases represent types other than objects?
6. What does the `?` modifier do?
7. What is the difference between an optional property and a nullable property?
8. What does `readonly` do?
9. Does readonly guarantee deep immutability at runtime?
10. What is structural typing?
11. What is excess property checking?
12. How does `extends` work with interfaces?
13. What does the intersection operator `&` do?
14. What is the purpose of `exactOptionalPropertyTypes`?

---

## 10. Completion Criteria

Day 03 is considered complete when you can:

- Define object types independently.
- Create and reuse type aliases.
- Define interfaces for application data.
- Explain the differences between interfaces and type aliases.
- Implement optional and readonly properties.
- Extend interfaces.
- Explain structural typing.
- Identify excess property checking.
- Understand the distinction between optional and nullable properties.
- Build a reusable learner data model.
- Complete the practical assignment with successful TypeScript checks.

**Final deliverable:** A reusable, properly typed Learner Management data model demonstrating object types, type aliases, interfaces, optional properties, readonly properties and structural compatibility.

---

## 11. Notes and Important Takeaways

Record the following throughout the lesson:

- Important discoveries about interfaces and type aliases.
- Compiler errors and their explanations.
- Differences between optional and nullable properties.
- Examples of structural compatibility.
- Questions requiring further investigation.
- Practical decisions about designing reusable object models.

### Personal Notes

_Add your learning notes here._

---

**Day 03 Status:** Not started / In progress / Completed pending assessment.

**Next:** Day 04 — TypeScript Functions, Function Types, Parameters, Return Types and Callbacks.