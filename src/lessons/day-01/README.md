## Day 1 — Lesson 2: Static typing, dynamic typing and type inference
** Concept 1: ** Dynamic typing vs static typing
First, consider JavaScript. 
**JavaScript:**

``` 
let age = 25;

age = "twenty-five";

age = true;
```

JavaScript allows this because the variable can hold values of different types during execution.
JavaScript is dynamically typed.
**Now consider TypeScript:**

```
let age: number = 25;

age = "twenty-five"; // Type error

age = true;          // Type error
```
TypeScript checks the variable's declared type and reports incompatible assignments.

TypeScript is statically typed.
